import fs from 'node:fs';
import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { RESUME, work } from '../src/content.js';

const pages = [{ path: '/', heading: /./ }, ...work.map((w) => ({ path: `/work/${w.id}/`, heading: w.title }))];

for (const { path, heading } of pages) {
  test(`${path} loads, fits the screen and has no broken files`, async ({ page }) => {
    const problems = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    await page.goto(path);
    await expect(page.locator('h1')).toHaveText(heading);
    // Scroll the whole page so lazy images load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    await page.waitForLoadState('networkidle');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(problems).toEqual([]);
  });

  for (const theme of ['light', 'dark']) {
    test(`${path} passes accessibility checks in ${theme} mode`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('ashdeep_theme', t), theme);
      await page.goto(path);
      // The old pink button on the Dynasty page is hard to read on purpose: it's the "before" sample.
      const { violations } = await new AxeBuilder({ page }).exclude('.contrast li:first-child span').analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
}

test('every internal link and file exists', async ({ page, request }) => {
  const links = new Set([RESUME]);
  for (const { path } of pages) {
    await page.goto(path);
    for (const href of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href').split('#')[0]))) links.add(href || '/');
  }
  for (const link of links) {
    const url = link.startsWith('/work/') && !link.endsWith('/') ? `${link}/` : link;
    expect((await request.get(url)).status(), link).toBe(200);
  }
});

test('links shared before the rebuild still work', async ({ page }) => {
  await page.goto(`/?project=${work[0].id}`);
  await expect(page).toHaveURL(new RegExp(`/work/${work[0].id}`));
});

test('contact form says when it worked, and keeps the message when it did not', async ({ page }) => {
  let ok = true;
  // Fake the form service, so tests never send real messages.
  await page.route('**/formsubmit.co/**', (route) =>
    route.fulfill({ headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' }, json: { success: String(ok), message: 'Test' } })
  );
  await page.goto('/');
  const write = async () => {
    await page.getByLabel('Your name').fill('Sam');
    await page.getByLabel('Your email').fill('sam@example.com');
    await page.getByLabel('Message').fill('Hello there');
    await page.getByRole('button', { name: 'Send message' }).click();
  };
  await write();
  await expect(page.getByText('Message sent.')).toBeVisible();
  ok = false;
  await write();
  await expect(page.getByRole('link', { name: 'email it to me' })).toHaveAttribute('href', /Hello%20there/);
  await expect(page.getByLabel('Message')).toHaveValue('Hello there');
});

test('search engines get a sitemap, structured data and a real 404 page', async () => {
  const read = (f) => fs.readFileSync(`dist/${f}`, 'utf8');
  const sitemap = read('sitemap.xml');
  expect(read('robots.txt')).toContain('sitemap.xml');
  for (const file of ['index.html', ...work.map((w) => `work/${w.id}/index.html`)]) {
    const html = read(file);
    expect(sitemap).toContain(`<loc>${html.match(/rel="canonical" href="([^"]+)"/)[1]}</loc>`);
    expect(() => JSON.parse(html.match(/application\/ld\+json">([\s\S]*?)<\/script>/)[1])).not.toThrow();
    const image = html.match(/property="og:image" content="https:\/\/[^/]+([^"]+)"/)[1];
    expect(fs.existsSync(`dist${image}`), image).toBe(true);
  }
  expect(read('404.html')).toContain('noindex');
  expect(read('404.html')).toContain('This page isn’t here');
});
