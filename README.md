# Ashdeep Designs

The portfolio of Ashdeep Kaur Sehmbi, UX designer in Toronto. Live at [ashdeepdesigns.com](https://ashdeepdesigns.com).

## Change something

| To change | Edit |
|---|---|
| Home page text, links, roles, skills, testimonials | `src/content.js` |
| A case study | `src/cases/` (one file each) |
| Colours | `src/tokens.css` |
| Résumé | Replace `public/ashdeep-kaur-sehmbi-resume.pdf`, keeping the same name |
| Images | `public/images/` (WebP, under 250 KB) |
| Logos and the icon | `public/brand/`, `public/favicon.svg` and `public/apple-touch-icon.png` |

## Run it

```bash
npm install
npm run dev      # opens at http://localhost:5173
npm run build    # makes the real pages in dist/
npm test         # checks the built pages (run build first)
```

The first time you run the tests, also run `npx playwright install chromium`.

## Put it live

Vercel builds every push. A push to `main` goes live at ashdeepdesigns.com. A push to any other branch gets its own preview link.

**If something breaks:** in Vercel, open the project, go to Deployments, pick the last good one and choose Instant Rollback.

## What the tests check

Every page loads with no missing files, fits phones and laptops, and passes automatic accessibility checks in light and dark mode. Links work, old shared links still open, the contact form handles success and failure, and search engines get what they need. GitHub runs the tests on every push to `main` and every Monday.

## How it works

React and Vite. The build writes a full HTML page for the home page, each case study and the 404 page, so everything can be read without JavaScript. The contact form sends through FormSubmit to the address in `src/content.js`.

© 2026 Ashdeep Kaur Sehmbi. All rights reserved.
