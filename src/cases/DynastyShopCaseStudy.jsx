import React, { useEffect, useRef, useState } from 'react';
import './DynastyShopCaseStudy.css';

const SECTIONS = [
  { id: 'overview', label: '01. Overview' },
  { id: 'problem', label: '02. Problem & context' },
  { id: 'research', label: '03. Research & discovery' },
  { id: 'define', label: '04. Define' },
  { id: 'process', label: '05. Ideation & process' },
  { id: 'solution', label: '06. Final solution' },
  { id: 'impact', label: '07. Impact & results' },
  { id: 'reflection', label: '08. Reflection' },
];

const AUDIT_FILTERS = [
  { id: 'all', label: 'All pages' },
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'book', label: 'Book Services' },
  { id: 'story', label: 'Our Story' },
  { id: 'blog', label: 'Blog' },
];

const AUDIT_ISSUES = [
  {
    id: 'home-contrast',
    page: 'home',
    pageLabel: 'Home',
    severity: 'c',
    severityLabel: 'Critical',
    title: 'The hero text and button blend into the photo',
    summary: 'White text sits on a busy photo, and the main button is pink with thin white text.',
    heuristic: 'Cut the clutter (H8) · WCAG 2.1 contrast',
    fix: 'a soft dark overlay behind the text and a solid Deep Berry button.',
    img: '/images/dynasty/b-homebtn.webp',
    alt: 'Audit screenshot: a bright pink Find your essentials button with thin white text.',
    width: 561,
    height: 155,
  },
  {
    id: 'home-ebook',
    page: 'home',
    pageLabel: 'Home',
    severity: 'h',
    severityLabel: 'High',
    title: 'A guide hides among the products',
    summary: '"Is My Coochie Normal?" is an e-book and video, but it looks exactly like a product card.',
    heuristic: "Same look, same behaviour (H4) · Speak the shopper's language (H2)",
    fix: 'a "Guide & Video" badge so people know where it leads before they tap.',
    img: '/images/dynasty/b-grid.webp',
    alt: "Audit screenshot: an e-book called Is My Coochie Normal? sits in the product row next to a yoni cleanser, with no label saying it's a guide.",
    width: 900,
    height: 641,
  },
  {
    id: 'home-bold-wall',
    page: 'home',
    pageLabel: 'Home',
    severity: 'm',
    severityLabel: 'Medium',
    title: 'A bold wall of text',
    summary: 'Every paragraph under "Natural Feminine Products You Can Trust" was bold, so nothing stood out.',
    heuristic: 'Cut the clutter (H8)',
    fix: 'two-sentence paragraphs, normal weight body text and more line spacing.',
  },
  {
    id: 'shop-loop',
    page: 'shop',
    pageLabel: 'Shop',
    severity: 'c',
    severityLabel: 'Critical',
    title: 'A shop tile that sends you back home',
    summary: 'One collection tile was labelled "Home Page". Shoppers who tapped it were thrown out of the shop and back to the start.',
    heuristic: 'Same look, same behaviour (H4) · Always offer a way forward (H3)',
    fix: 'replace it with a real collection: Best Sellers.',
    img: '/images/dynasty/b-shop.webp',
    alt: 'Audit screenshot: the Shop by Collection grid with a tile labelled Home Page, circled in red.',
    width: 900,
    height: 333,
  },
  {
    id: 'shop-filters',
    page: 'shop',
    pageLabel: 'Shop',
    severity: 'h',
    severityLabel: 'High',
    title: "Every collection looks the same, and there's no filter",
    summary: "Essentials, Shop All and Kits & Bundles all used nearly the same product photo, and shoppers couldn't narrow by type.",
    heuristic: "Show options, don't make people remember (H6)",
    fix: 'a distinct photo for each collection and filter pills above the grid.',
  },
  {
    id: 'book-buttons',
    page: 'book',
    pageLabel: 'Book Services',
    severity: 'c',
    severityLabel: 'Critical',
    title: "Booking buttons that don't look clickable",
    summary: '"Book your experience" and "View all services" were pale pink with white text (2.0:1), and both opened the same booking calendar.',
    heuristic: 'Same look, same behaviour (H4) · WCAG 2.1 contrast',
    fix: 'solid Deep Berry buttons with white text, and clear labels for where each one goes.',
    img: '/images/dynasty/b-book.webp',
    alt: 'Audit screenshot: Facials, Waxing and Massage banner with a pale pink View all services button.',
    width: 730,
    height: 293,
  },
  {
    id: 'book-reviews',
    page: 'book',
    pageLabel: 'Book Services',
    severity: 'm',
    severityLabel: 'Medium',
    title: 'One-line reviews and an uneven layout',
    summary: 'Reviews had a single letter for an avatar and one short line, which is thin proof for an intimate service.',
    heuristic: "Show options, don't make people remember (H6)",
    fix: 'fuller reviews tagged with the service, like "Verified client: yoni steam", in an even two-column layout.',
  },
  {
    id: 'story-end',
    page: 'story',
    pageLabel: 'Our Story',
    severity: 'h',
    severityLabel: 'High',
    title: 'The story ends with nowhere to go',
    summary: "After reading Monique's story, visitors hit the bottom of the page with no next step.",
    heuristic: 'Always offer a way forward (H3)',
    fix: 'a closing banner: "Ready to begin your wellness ritual? Shop Founder\'s Favourites."',
  },
  {
    id: 'story-disclaimer',
    page: 'story',
    pageLabel: 'Our Story',
    severity: 'm',
    severityLabel: 'Medium',
    title: 'The health disclaimer was buried',
    summary: '"I\'m not a medical professional" sat inside normal paragraph text near the bottom of the page.',
    heuristic: 'Make help easy to find (H10)',
    fix: 'a clearly styled callout box, so the disclaimer builds trust instead of hiding.',
    img: '/images/dynasty/b-story.webp',
    alt: 'Audit screenshot: the Our Story page, a long pink text column where the health disclaimer is just another paragraph near the end.',
    width: 467,
    height: 617,
  },
  {
    id: 'blog-caps',
    page: 'blog',
    pageLabel: 'Blog',
    severity: 'c',
    severityLabel: 'Critical',
    title: '15+ titles in condensed capitals',
    summary: 'Every article title was in tall, narrow ALL CAPS, which is tiring to read and hard to scan.',
    heuristic: 'Cut the clutter (H8)',
    fix: 'Title Case headings, keeping capitals only for short topic tags.',
    img: '/images/dynasty/b-blog.webp',
    alt: 'Audit screenshot: a grid of blog cards with titles in tall condensed capital letters and tiny pink Read more links.',
    width: 900,
    height: 639,
  },
  {
    id: 'blog-search',
    page: 'blog',
    pageLabel: 'Blog',
    severity: 'h',
    severityLabel: 'High',
    title: 'Faint "Read more" links and no search',
    summary: 'Links were pale pink on white, and there was no way to search or filter articles by topic, like cramps or pH.',
    heuristic: 'Show options (H6) · Make help easy to find (H10)',
    fix: 'darker "Read article →" links, a search bar and topic filter pills.',
  },
];

const SWATCH_DATA = [
  ['Blush', '#FDF2F8', 'Page background', '#831843', 'berry text'],
  ['Blush Deep', '#FCE7F3', 'Cards and sections', '#831843', 'berry text'],
  ['Deep Berry', '#831843', 'Buttons, active pills, headings', '#FFFFFF', 'white text'],
  ['Slate', '#1E293B', 'Body text', '#FDF2F8', 'on Blush'],
  ['Alert Blush', '#FEF2F2', 'Disclaimer callout', '#1E293B', 'slate text'],
];

const COLLECTION_PILLS = [
  'All collections',
  'Essentials',
  'Kits & Bundles',
  'Steaming',
  'Best Sellers',
];

const SOLUTION_TABS = [
  {
    id: 'home',
    label: 'Home',
    lead: 'A soft overlay keeps the hero readable, the button is solid, and the e-book now wears a "Guide & Video" badge.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/dynasty/b-grid.webp',
        alt: 'Before: the e-book card mixed into the product row with no label.',
        width: 900,
        height: 641,
        caption: 'Audit, Aug 2026',
      },
      {
        kind: 'd',
        tag: 'My redesign',
        src: '/images/dynasty/m-home.webp',
        alt: 'Redesign: hero with a pink overlay, the headline Feel Like Royalty Inside and Out and a Shop Remedies button, then a product grid where the guide card has a Guide and Video badge.',
        width: 900,
        height: 628,
        caption: 'Page design',
      },
      {
        kind: 'n',
        tag: 'Live today',
        src: '/images/dynasty/l-home.webp',
        alt: 'Live home page: hero with a pink overlay, the heading Feminine Wellness and Intimate Care, and a white Find Your Essentials button.',
        width: 900,
        height: 562,
        caption: 'thedynastyshop.com, Dec 2026',
      },
    ],
  },
  {
    id: 'shop',
    label: 'Shop',
    lead: 'The "Home Page" tile is gone, Best Sellers takes its place, and filter pills sit above the grid.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/dynasty/b-shop.webp',
        alt: 'Before: the collection grid with a Home Page tile.',
        width: 900,
        height: 333,
        caption: 'Audit, Aug 2026',
      },
      {
        kind: 'd',
        tag: 'My redesign',
        src: '/images/dynasty/m-shop.webp',
        alt: 'Redesign: Shop by Collection with filter pills and five collection tiles, including a highlighted Best Sellers tile.',
        width: 900,
        height: 957,
        caption: 'Page design',
      },
      {
        kind: 'n',
        tag: 'Live today',
        src: '/images/dynasty/l-shop.webp',
        alt: 'Live shop page: filter pills above a grid of collections with distinct photos, including Best Sellers.',
        width: 900,
        height: 843,
        caption: 'thedynastyshop.com, Dec 2026',
      },
    ],
  },
  {
    id: 'book',
    label: 'Book Services',
    lead: 'Solid berry buttons, reviews tagged by service, and a clear "No walk-ins" banner. The live page follows option 1.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/dynasty/b-book.webp',
        alt: 'Before: a pale pink View All Services button.',
        width: 730,
        height: 293,
        caption: 'Audit, Aug 2026',
      },
      {
        kind: 'd',
        tag: 'My redesign',
        src: '/images/dynasty/m-book1.webp',
        alt: 'Redesign option 1: two service sections with berry buttons, reviews and a berry banner.',
        width: 900,
        height: 1425,
        caption: 'Page design, option 1',
      },
      {
        kind: 'n',
        tag: 'Live today',
        src: '/images/dynasty/l-book.webp',
        alt: 'Live Book Services page: two service sections with berry buttons, three reviews tagged Verified steam client and Verified facial client, and a berry No Walk-Ins Accepted banner.',
        width: 900,
        height: 1244,
        caption: 'thedynastyshop.com, Dec 2026',
      },
    ],
  },
  {
    id: 'story',
    label: 'Our Story',
    lead: 'My design added a disclaimer callout and a closing banner. Monique has since rewritten the page with value cards and an About the Founder section.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/dynasty/b-story.webp',
        alt: 'Before: a long text column with the disclaimer as plain text.',
        width: 467,
        height: 617,
        caption: 'Audit, Aug 2026',
      },
      {
        kind: 'd',
        tag: 'My redesign',
        src: '/images/dynasty/m-story.webp',
        alt: "Redesign: the founder story, a highlighted disclaimer box with a berry left border, and a berry banner reading Ready to Begin Your Wellness Ritual? with a Shop Founder's Favorites button.",
        width: 900,
        height: 1039,
        caption: 'Page design',
      },
      {
        kind: 'n',
        tag: 'Live today',
        src: '/images/dynasty/l-story.webp',
        alt: 'Live Our Story page: a heading Our Commitment to Natural Feminine Wellness, a product photo with text, and three value cards.',
        width: 900,
        height: 984,
        caption: 'thedynastyshop.com, Dec 2026',
      },
    ],
  },
  {
    id: 'blog',
    label: 'Blog',
    lead: 'Search, topic filters and a featured article are live. Titles are still in capitals, so that fix is next.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/dynasty/b-blog.webp',
        alt: 'Before: blog cards with condensed all-caps titles.',
        width: 900,
        height: 639,
        caption: 'Audit, Aug 2026',
      },
      {
        kind: 'd',
        tag: 'My redesign',
        src: '/images/dynasty/m-blog1.webp',
        alt: 'Redesign option 1: The Wellness Center with a featured article, search and topic pills, and Title Case headings.',
        width: 900,
        height: 1233,
        caption: 'Page design, option 1',
      },
      {
        kind: 'n',
        tag: 'Live today',
        src: '/images/dynasty/l-blog.webp',
        alt: 'Live blog: The Wellness Center with a featured article, a search box and topic filter, and article titles still in capitals.',
        width: 900,
        height: 914,
        caption: 'thedynastyshop.com, Dec 2026',
      },
    ],
  },
];

function luminance(hex) {
  return [1, 3, 5]
    .map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    })
    .reduce((acc, v, idx) => acc + v * [0.2126, 0.7152, 0.0722][idx], 0);
}

function contrastRatio(a, b) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

export default function DynastyShopCaseStudy({ onClose }) {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeSection, setActiveSection] = useState('overview');
  const [auditFilter, setAuditFilter] = useState('all');
  const [selectedPill, setSelectedPill] = useState('All collections');
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return undefined;

    const scrollContainer = rootEl.closest('.modal-container');
    const getTopRelative = (el) => {
      if (!scrollContainer) return el.getBoundingClientRect().top + window.scrollY;
      const cRect = scrollContainer.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      return eRect.top - cRect.top + scrollContainer.scrollTop;
    };

    const handleScroll = () => {
      const scrollTop = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
      const marker = scrollTop + 140;
      let currentIdx = 0;

      SECTIONS.forEach((sec, idx) => {
        const target = rootEl.querySelector(`#${sec.id}`);
        if (target && getTopRelative(target) <= marker) {
          currentIdx = idx;
        }
      });

      const nextId = SECTIONS[currentIdx].id;
      setActiveSection((prev) => (prev === nextId ? prev : nextId));
    };

    const targetScroller = scrollContainer || window;
    targetScroller.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      targetScroller.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 1000) return;
    const navEl = navRef.current;
    if (!navEl) return;
    if (activeSection === 'overview') {
      navEl.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    const activeLink = navEl.querySelector(`a[href="#${activeSection}"]`);
    if (!activeLink) return;

    const leftEdge = activeLink.offsetLeft - 16;
    const rightEdge = activeLink.offsetLeft + activeLink.offsetWidth + 16;
    if (leftEdge < navEl.scrollLeft) {
      navEl.scrollTo({ left: Math.max(0, leftEdge), behavior: 'smooth' });
    } else if (rightEdge > navEl.scrollLeft + navEl.clientWidth) {
      navEl.scrollTo({ left: rightEdge - navEl.clientWidth, behavior: 'smooth' });
    }
  }, [activeSection]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = rootRef.current?.querySelector(`#${id}`);
    if (el) {
      el.scrollIntoView({ block: 'start' });
      if (SECTIONS.some((s) => s.id === id)) {
        setActiveSection(id);
      }
    }
  };

  const visibleIssues = AUDIT_ISSUES.filter(
    (issue) => auditFilter === 'all' || issue.page === auditFilter
  );
  const sevCounts = visibleIssues.reduce(
    (acc, issue) => {
      acc[issue.severity] += 1;
      return acc;
    },
    { c: 0, h: 0, m: 0 }
  );
  const countParts = [];
  if (sevCounts.c) countParts.push(`${sevCounts.c} critical`);
  if (sevCounts.h) countParts.push(`${sevCounts.h} high`);
  if (sevCounts.m) countParts.push(`${sevCounts.m} medium`);
  const countSummary = `Showing ${visibleIssues.length} of 11: ${countParts.join(', ')}.`;

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % SOLUTION_TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + SOLUTION_TABS.length) % SOLUTION_TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = SOLUTION_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = SOLUTION_TABS[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div ref={rootRef} className="dynasty-cs">
      <a
        className="skip"
        href="#dynasty-main"
        onClick={(e) => handleNavClick(e, 'dynasty-main')}
      >
        Skip to the case study
      </a>

      <header className="hero" aria-labelledby="dynasty-title">
        <div className="wrap">
          <div>
            <p className="label">Case study · NMCD Inc. UX internship · August 2026</p>
            <h1 id="dynasty-title" tabIndex={-1}>
              The Dynasty Shop: <em>pretty in pink, hard to read.</em>
            </h1>
            <p className="sub">
              A usability and accessibility audit of a Toronto wellness brand&apos;s Shopify store.
              I fixed unreadable buttons, a shop page that sent people back home, and a confusing
              booking page, without moving her store to a new platform.
            </p>
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>Lead UX designer &amp; evaluator</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>Monique Evans, founder</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>4 weeks, Jul–Aug 2026</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>Shopify</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Figma, WebAIM, HTML/CSS</dd>
              </div>
              <div>
                <dt>Method</dt>
                <dd>NN/g 10 usability heuristics</dd>
              </div>
            </dl>
          </div>
          <figure className="pc">
            <div className="screen">
              <div className="chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>thedynastyshop.com</span>
              </div>
              <img
                src="/images/dynasty/l-home.webp"
                alt="The Dynasty Shop home page today: a pink hero with the heading Feminine Wellness and Intimate Care and a Find Your Essentials button."
                width={900}
                height={562}
              />
            </div>
            <div className="stand" aria-hidden="true" />
            <figcaption>
              <a
                className="livelink"
                href="https://thedynastyshop.com/"
                target="_blank"
                rel="noopener"
              >
                View the live site ↗
                <span className="sr"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="layout wrap">
        <aside className="side">
          <nav ref={navRef} aria-label="Case study sections">
            <a
              className="back"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onClose?.();
              }}
            >
              ← Back to all projects
            </a>
            <ol id="sideNav">
              {SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    aria-current={activeSection === sec.id ? 'true' : undefined}
                    onClick={(e) => handleNavClick(e, sec.id)}
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <main id="dynasty-main" tabIndex={-1} className="content">
          <section className="block" id="overview" aria-labelledby="ovT">
            <div className="wrap">
              <div className="head">
                <p className="label">01 / Overview</p>
                <h2 id="ovT">A beautiful store that was getting in its own way.</h2>
                <p>
                  The Dynasty Shop sells natural feminine care products across Canada and the US,
                  and books yoni steams, facials, waxing and massage at a studio in Scarborough.
                  Founder Monique Evans came to NMCD&apos;s venture program wanting her site to
                  feel easier to use. This was an improvement project, not a rebuild: everything had
                  to work inside her existing Shopify theme.
                </p>
              </div>
              <div className="cards3">
                <div className="card">
                  <h3>Problem</h3>
                  <p>
                    Pale pink buttons were hard to read, a &quot;Home Page&quot; tile inside the
                    shop sent shoppers back to the start, and two booking buttons led to the same
                    calendar.
                  </p>
                </div>
                <div className="card">
                  <h3>What I did</h3>
                  <p>
                    Audited 5 pages against the NN/g usability heuristics and WCAG 2.1, ranked 11
                    issues by severity, and designed fixes for every page in her existing brand.
                  </p>
                </div>
                <div className="card">
                  <h3>Result</h3>
                  <p>
                    Button contrast went from 2.0:1 to 9.6:1, the shop loop is gone, and Monique has
                    since put many of the fixes live on her store.
                  </p>
                </div>
              </div>
              <ol className="tl" aria-label="Project timeline">
                <li>
                  <b>July</b>
                  <span>Walked through 5 pages on desktop and mobile</span>
                </li>
                <li>
                  <b>Aug 4</b>
                  <span>Client consultation with Monique</span>
                </li>
                <li>
                  <b>Aug 5</b>
                  <span>Heuristic evaluation report</span>
                </li>
                <li>
                  <b>Aug 6</b>
                  <span>Design walkthrough and handoff</span>
                </li>
              </ol>
            </div>
          </section>

          <section className="block" id="problem" aria-labelledby="prT">
            <div className="wrap">
              <div className="head">
                <p className="label">02 / Problem &amp; context</p>
                <h2 id="prT">Who shops here, and what got in their way.</h2>
              </div>
              <div className="cards2">
                <div className="card">
                  <h3>The people</h3>
                  <h4>Shoppers and spa clients</h4>
                  <p>
                    Women comparing natural remedies, often for something personal like cramps or pH
                    balance, who need to trust what they read. And local clients who want to book a
                    treatment quickly.
                  </p>
                </div>
                <div className="card">
                  <h3>The business goal</h3>
                  <h4>Fewer people giving up</h4>
                  <p>
                    Monique wanted shoppers to find products and book appointments without getting
                    lost or second-guessing which button to press.
                  </p>
                </div>
                <div className="card">
                  <h3>The constraint</h3>
                  <h4>One founder, no developer</h4>
                  <p>
                    Monique runs the Shopify store herself. A custom booking widget or a move to a
                    new platform was off the table, so every fix had to be something she could change
                    in theme settings, colours, copy and section order.
                  </p>
                </div>
                <div className="card">
                  <h3>My part</h3>
                  <h4>Lead evaluator and designer</h4>
                  <p>
                    I ran the heuristic and contrast audits, wrote the report, designed all 5 pages
                    in HTML/CSS and Figma, and walked Monique and my supervisor Nik-Keisha Moodie
                    through the changes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="research" aria-labelledby="reT">
            <div className="wrap">
              <div className="head">
                <p className="label">03 / Research &amp; discovery</p>
                <h2 id="reT">11 issues across 5 pages, ranked by how much they hurt.</h2>
                <p>
                  I checked each page against Nielsen Norman Group&apos;s usability heuristics, a
                  standard checklist of what makes a site easy to use, and measured colour contrast
                  with WebAIM. These are the rules that came up most, in plain words.
                </p>
              </div>
              <ul className="heur">
                <li>
                  <b>Speak the shopper&apos;s language</b>
                  <span>H2 · Match the real world</span>
                </li>
                <li>
                  <b>Always offer a way forward</b>
                  <span>H3 · User control &amp; freedom</span>
                </li>
                <li>
                  <b>Same look, same behaviour</b>
                  <span>H4 · Consistency &amp; standards</span>
                </li>
                <li>
                  <b>Show options, don&apos;t make people remember</b>
                  <span>H6 · Recognition over recall</span>
                </li>
                <li>
                  <b>Cut the clutter</b>
                  <span>H8 · Minimalist design</span>
                </li>
                <li>
                  <b>Make help easy to find</b>
                  <span>H10 · Help &amp; documentation</span>
                </li>
              </ul>

              <h3 className="subh">Explore the findings</h3>
              <div className="filters" role="group" aria-label="Filter findings by page">
                {AUDIT_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={auditFilter === f.id}
                    onClick={() => setAuditFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="sevkey" id="count" aria-live="polite">
                {countSummary}
              </p>
              <div className="issues" id="issues">
                {AUDIT_ISSUES.map((issue) => {
                  const isHidden = auditFilter !== 'all' && issue.page !== auditFilter;
                  return (
                    <article className="issue" key={issue.id} hidden={isHidden}>
                      {issue.img ? (
                        <figure>
                          <img
                            src={issue.img}
                            alt={issue.alt}
                            width={issue.width}
                            height={issue.height}
                            loading="lazy"
                          />
                        </figure>
                      ) : null}
                      <div className="body">
                        <div className="top">
                          <span className={`sev ${issue.severity}`}>{issue.severityLabel}</span>
                          <span className="pg">{issue.pageLabel}</span>
                        </div>
                        <h3>{issue.title}</h3>
                        <p>{issue.summary}</p>
                        <p className="h">{issue.heuristic}</p>
                        <p className="fx">
                          <b>Fix:</b> {issue.fix}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="block" id="define" aria-labelledby="deT">
            <div className="wrap">
              <div className="head">
                <p className="label">04 / Define</p>
                <h2 id="deT">Fix the cheapest, most harmful problems first.</h2>
                <p>
                  Monique needed a plan she could work through on her own. I plotted each fix by how
                  much effort it takes against how much it helps, then grouped them into three
                  phases.
                </p>
              </div>
              <figure className="matrix" style={{ margin: 0 }}>
                <svg viewBox="0 0 720 420" role="img" aria-labelledby="mxT mxD">
                  <title id="mxT">Effort and impact of the five main fixes</title>
                  <desc id="mxD">
                    Low effort, high impact: remove the Home Page tile, and darken pink buttons. Low
                    effort, medium impact: Title Case blog headings, and the Our Story closing
                    banner and disclaimer box. Medium effort, high impact: filter pills on the Shop
                    and Blog pages.
                  </desc>
                  <rect
                    x="80"
                    y="20"
                    width="300"
                    height="170"
                    rx="10"
                    style={{ fill: 'color-mix(in srgb,var(--good) 12%,transparent)' }}
                  />
                  <text x="96" y="44" fontSize="13" fontWeight="600" style={{ fill: 'var(--good)' }}>
                    DO FIRST
                  </text>
                  <line
                    x1="80"
                    y1="360"
                    x2="700"
                    y2="360"
                    style={{ stroke: 'var(--muted)' }}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="80"
                    y1="360"
                    x2="80"
                    y2="20"
                    style={{ stroke: 'var(--muted)' }}
                    strokeWidth="1.5"
                  />
                  <line
                    x1="390"
                    y1="20"
                    x2="390"
                    y2="360"
                    style={{ stroke: 'var(--line)' }}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="80"
                    y1="190"
                    x2="700"
                    y2="190"
                    style={{ stroke: 'var(--line)' }}
                    strokeDasharray="4 4"
                  />
                  <text
                    x="390"
                    y="395"
                    textAnchor="middle"
                    fontSize="14"
                    style={{ fill: 'var(--muted)' }}
                  >
                    Effort →
                  </text>
                  <text
                    x="200"
                    y="382"
                    textAnchor="middle"
                    fontSize="13"
                    style={{ fill: 'var(--muted)' }}
                  >
                    Low
                  </text>
                  <text
                    x="560"
                    y="382"
                    textAnchor="middle"
                    fontSize="13"
                    style={{ fill: 'var(--muted)' }}
                  >
                    Medium
                  </text>
                  <text
                    x="30"
                    y="190"
                    textAnchor="middle"
                    fontSize="14"
                    style={{ fill: 'var(--muted)' }}
                    transform="rotate(-90 30 190)"
                  >
                    Impact →
                  </text>
                  <text
                    x="64"
                    y="110"
                    textAnchor="end"
                    fontSize="13"
                    style={{ fill: 'var(--muted)' }}
                  >
                    High
                  </text>
                  <text
                    x="64"
                    y="280"
                    textAnchor="end"
                    fontSize="13"
                    style={{ fill: 'var(--muted)' }}
                  >
                    Med
                  </text>
                  <g fontSize="14">
                    <circle cx="130" cy="90" r="9" style={{ fill: 'var(--berry)' }} />
                    <text x="148" y="95" style={{ fill: 'var(--ink)' }}>
                      Remove &quot;Home Page&quot; tile
                    </text>
                    <circle cx="130" cy="140" r="9" style={{ fill: 'var(--berry)' }} />
                    <text x="148" y="145" style={{ fill: 'var(--ink)' }}>
                      Darken pink buttons
                    </text>
                    <circle cx="130" cy="250" r="9" style={{ fill: 'var(--muted)' }} />
                    <text x="148" y="255" style={{ fill: 'var(--ink)' }}>
                      Blog titles to Title Case
                    </text>
                    <circle cx="130" cy="300" r="9" style={{ fill: 'var(--muted)' }} />
                    <text x="148" y="305" style={{ fill: 'var(--ink)' }}>
                      Story banner + disclaimer box
                    </text>
                    <circle cx="440" cy="110" r="9" style={{ fill: 'var(--berry)' }} />
                    <text x="458" y="115" style={{ fill: 'var(--ink)' }}>
                      Filter pills (Shop, Blog)
                    </text>
                  </g>
                </svg>
              </figure>
              <div className="tablewrap" tabIndex={0} role="region" aria-label="Phased action plan">
                <table className="phtable">
                  <thead>
                    <tr>
                      <th scope="col">Phase</th>
                      <th scope="col">Page</th>
                      <th scope="col">Fix</th>
                      <th scope="col">Effort / impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Shop</td>
                      <td>Replace the &quot;Home Page&quot; tile with Best Sellers</td>
                      <td>Low / High</td>
                    </tr>
                    <tr>
                      <th scope="row">1</th>
                      <td>All pages</td>
                      <td>Darken pink buttons and body text to pass WCAG AA</td>
                      <td>Low / High</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Blog</td>
                      <td>Switch 15+ titles from ALL CAPS to Title Case</td>
                      <td>Low / Medium</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Our Story</td>
                      <td>Add a closing banner and a styled disclaimer box</td>
                      <td>Low / Medium</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Shop &amp; Blog</td>
                      <td>Add category and topic filter pills</td>
                      <td>Medium / High</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="subh">Where shoppers got stuck, and what changes</h3>
              <ol className="jgrid">
                <li>
                  <span className="stage">1. Land on home</span>
                  <p className="was">Can&apos;t read the white text or find the main button.</p>
                  <p className="now">
                    A soft overlay and a solid button: &quot;Shop remedies →&quot;.
                  </p>
                </li>
                <li>
                  <span className="stage">2. Browse the shop</span>
                  <p className="was">Taps &quot;Home Page&quot; and ends up back at the start.</p>
                  <p className="now">Filter pills and a Best Sellers collection.</p>
                </li>
                <li>
                  <span className="stage">3. Book a treatment</span>
                  <p className="was">Two pale buttons. Are they different calendars?</p>
                  <p className="now">Clear berry buttons and reviews tagged by service.</p>
                </li>
                <li>
                  <span className="stage">4. Learn and trust</span>
                  <p className="was">ALL CAPS titles, no search, a buried disclaimer.</p>
                  <p className="now">Readable titles, topic filters, a visible disclaimer.</p>
                </li>
              </ol>
              <p className="caption">
                <span className="was" style={{ display: 'inline', padding: '2px 8px' }}>
                  Before
                </span>{' '}
                <span className="now" style={{ display: 'inline', padding: '2px 8px' }}>
                  After
                </span>
              </p>
            </div>
          </section>

          <section className="block" id="process" aria-labelledby="ipT">
            <div className="wrap">
              <div className="head">
                <p className="label">05 / Ideation &amp; process</p>
                <h2 id="ipT">Two pages, two options each.</h2>
                <p>
                  For the two pages with the most content, I designed a version that keeps
                  Monique&apos;s current structure and a version that reorganises it. That way she
                  could choose how much to change.
                </p>
              </div>
              <div className="opts">
                <article className="opt" aria-labelledby="o1">
                  <h3 id="o1">Book Services</h3>
                  <div className="two">
                    <figure tabIndex={0} className="shot clip">
                      <span className="tagb d">Option 1</span>
                      <img
                        src="/images/dynasty/m-book1.webp"
                        alt="Option 1 design: yoni steam and facials in two clear sections, each with a solid berry button, then client reviews tagged by service and a berry No Walk-Ins Accepted banner."
                        width={900}
                        height={1425}
                        loading="lazy"
                      />
                      <figcaption>Keeps two sections, fixes the buttons and reviews.</figcaption>
                    </figure>
                    <figure tabIndex={0} className="shot clip">
                      <span className="tagb d">Option 2</span>
                      <img
                        src="/images/dynasty/m-book2.webp"
                        alt="Option 2 design: one Service and Treatment Menu with category tabs and a two-column grid of four treatments, with one booking button at the top and one at the bottom."
                        width={900}
                        height={1112}
                        loading="lazy"
                      />
                      <figcaption>One treatment menu with tabs and a single booking button.</figcaption>
                    </figure>
                  </div>
                </article>
                <article className="opt" aria-labelledby="o2">
                  <h3 id="o2">Blog (&quot;The Wellness Center&quot;)</h3>
                  <div className="two">
                    <figure tabIndex={0} className="shot clip">
                      <span className="tagb d">Option 1</span>
                      <img
                        src="/images/dynasty/m-blog1.webp"
                        alt="Option 1 design: a featured article on top, a search bar with topic pills, then a three-column grid with Title Case headings."
                        width={900}
                        height={1233}
                        loading="lazy"
                      />
                      <figcaption>
                        Featured article, search and topic pills, readable grid.
                      </figcaption>
                    </figure>
                    <figure tabIndex={0} className="shot clip">
                      <span className="tagb d">Option 2</span>
                      <img
                        src="/images/dynasty/m-blog2.webp"
                        alt="Option 2 design: a single column of articles, one per row, each with a topic tag, read time, title and summary."
                        width={900}
                        height={1012}
                        loading="lazy"
                      />
                      <figcaption>One article per row with read times, easiest to scan.</figcaption>
                    </figure>
                  </div>
                </article>
                <p className="note">
                  <strong>What I ruled out:</strong> custom filter widgets and a custom booking
                  system. They would have needed a developer to build and maintain, and Monique runs
                  the store on her own. Everything I proposed can be done in Shopify&apos;s theme
                  editor.
                </p>
              </div>
            </div>
          </section>

          <section className="block dsys" id="system" aria-labelledby="dsT">
            <div className="wrap">
              <div className="head">
                <p className="label">Design system</p>
                <h2 id="dsT">Keep the pink. Fix the buttons.</h2>
                <p>
                  The blush pink is Monique&apos;s brand, so it stayed. I added one strong colour,
                  Deep Berry, for everything you can click, so actions stand out and pass contrast.
                </p>
              </div>
              <ul className="swatches" id="swatches">
                {SWATCH_DATA.map(([name, hex, role, pairColor, pairLabel]) => {
                  const ratio = contrastRatio(hex, pairColor);
                  const level = ratio >= 7 ? 'AAA' : 'AA';
                  return (
                    <li className="sw" key={name}>
                      <span className="chip" style={{ background: hex, color: pairColor }}>
                        Aa
                      </span>
                      <span className="info">
                        <b>{name}</b>
                        <code>{hex}</code>
                        <span>{role}</span>
                        <span className="ratio">
                          {ratio.toFixed(1)}:1 {level} · {pairLabel}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="demo">
                <div
                  className="btntest"
                  style={{
                    gridColumn: '1 / -1',
                    maxWidth: 'none',
                    boxShadow: 'none',
                    border: '1px solid #F3CFE0',
                  }}
                >
                  <h3>Button contrast: can you read it?</h3>
                  <div className="row">
                    <svg
                      viewBox="0 0 360 52"
                      role="img"
                      aria-label="Before: a pale pink button with white text reading View all services. Contrast 2.0 to 1, which fails WCAG AA."
                    >
                      <rect width="360" height="52" rx="4" fill="#FE98C8" />
                      <text
                        x="180"
                        y="31"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontFamily="Jost, sans-serif"
                        fontWeight="600"
                        fontSize="14"
                        letterSpacing="1"
                      >
                        VIEW ALL SERVICES
                      </text>
                    </svg>
                    <div className="meta">
                      <span>Before: pale pink</span>
                      <b className="fail">2.0:1 fails</b>
                    </div>
                  </div>
                  <div className="row">
                    <span className="realbtn">VIEW ALL SERVICES →</span>
                    <div className="meta">
                      <span>
                        After: Deep Berry <code>#831843</code>
                      </span>
                      <b className="pass">9.6:1 passes</b>
                    </div>
                  </div>
                  <small>
                    WCAG AA asks for at least 4.5:1 for normal text. Measured from the audit
                    screenshot and the live site.
                  </small>
                </div>
                <div>
                  <h3>Filter pills (try them)</h3>
                  <div className="pills" role="group" aria-label="Example collection filter">
                    {COLLECTION_PILLS.map((pill) => (
                      <button
                        key={pill}
                        type="button"
                        aria-pressed={selectedPill === pill}
                        onClick={() => setSelectedPill(pill)}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                  <p className="pnote" id="pnote" aria-live="polite">
                    Showing: {selectedPill}
                  </p>
                </div>
                <div>
                  <h3>Content badge</h3>
                  <div className="pcard">
                    <span className="ph" aria-hidden="true" />
                    <span>
                      <span className="badge">Guide &amp; Video</span>
                    </span>
                    <b>Is My Coochie Normal? Understanding Your Body</b>
                    <a href="#solution" onClick={(e) => handleNavClick(e, 'solution')}>
                      Watch &amp; read guide →
                    </a>
                  </div>
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <h3>Disclaimer callout</h3>
                  <p className="callout">
                    <b>Important medical and health disclaimer:</b> I am not a medical
                    professional. Before using any natural product, always read the labels and
                    consult your healthcare provider.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="solution" aria-labelledby="soT">
            <div className="wrap">
              <div className="head">
                <p className="label">06 / Final solution</p>
                <h2 id="soT">Five pages: before, my redesign, and live today.</h2>
                <p>
                  Pick a page. Each one shows the audit screenshot, my design, and what&apos;s on
                  Monique&apos;s site now. Scroll inside a screenshot to see more of it.
                </p>
              </div>
              <div className="tabs" role="tablist" aria-label="Pages">
                {SOLUTION_TABS.map((tab, index) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`t-${tab.id}`}
                      aria-controls={`p-${tab.id}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {SOLUTION_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <div
                    key={tab.id}
                    className="panel"
                    role="tabpanel"
                    id={`p-${tab.id}`}
                    aria-labelledby={`t-${tab.id}`}
                    tabIndex={0}
                    hidden={!selected}
                  >
                    <p className="lead">{tab.lead}</p>
                    <div className="three">
                      {tab.shots.map((shot) => (
                        <figure key={shot.src} tabIndex={0} className="shot">
                          <span className={`tagb ${shot.kind}`}>{shot.tag}</span>
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                          />
                          <figcaption>{shot.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="block" id="impact" aria-labelledby="imT">
            <div className="wrap">
              <div className="head">
                <p className="label">07 / Impact &amp; results</p>
                <h2 id="imT">Readable, loop-free, and partly live.</h2>
              </div>
              <p>
                Button contrast went from 2.0:1 to 9.6:1, the shop has no loops left, and all 11
                issues were handed off with fixes. Most of the quick wins are already live.
              </p>
              <h3 className="subh" style={{ marginTop: '28px' }}>
                What Monique has put live since the handoff
              </h3>
              <ul className="adopt">
                <li>
                  <span className="st live">Live</span>
                  <span>
                    &quot;Home Page&quot; tile replaced by Best Sellers
                    <small>Shop</small>
                  </span>
                </li>
                <li>
                  <span className="st live">Live</span>
                  <span>
                    Collection filter pills above the grid
                    <small>Shop</small>
                  </span>
                </li>
                <li>
                  <span className="st live">Live</span>
                  <span>
                    Solid Deep Berry booking buttons and banner
                    <small>Book Services</small>
                  </span>
                </li>
                <li>
                  <span className="st live">Live</span>
                  <span>
                    Fuller reviews tagged by service
                    <small>Book Services</small>
                  </span>
                </li>
                <li>
                  <span className="st live">Live</span>
                  <span>
                    Featured article, search and topic filter
                    <small>Blog</small>
                  </span>
                </li>
                <li>
                  <span className="st not">Not yet</span>
                  <span>
                    Blog titles in Title Case
                    <small>Blog</small>
                  </span>
                </li>
                <li>
                  <span className="st not">Not yet</span>
                  <span>
                    Solid hero button and closing banner on Our Story
                    <small>Home, Our Story</small>
                  </span>
                </li>
              </ul>
              <p className="caption">
                Checked against thedynastyshop.com on Dec 3, 2026. I don&apos;t have sales or
                booking numbers yet.
              </p>
              <figure className="quote">
                <blockquote>
                  <p>
                    “I highly recommend Ashdeep for UX and website design work. She completed a
                    thorough UX audit of my website and created a redesigned version that was much
                    more cohesive, user-friendly, and accessible. She worked quickly, communicated
                    clearly, and made thoughtful recommendations that helped improve the overall
                    structure, flow, and user experience of my website.”
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Monique Evans</strong>, Founder, The Dynasty Shop · LinkedIn recommendation
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="block" id="reflection" aria-labelledby="rfT">
            <div className="wrap">
              <div className="head">
                <p className="label">08 / Reflection</p>
                <h2 id="rfT">Design for the team that keeps the site running.</h2>
              </div>
              <div className="reflect">
                <div>
                  <h3>What I learned</h3>
                  <p>
                    The fixes that went live first were the ones I designed to fit her Shopify theme:
                    colours, labels and one swapped tile. A ranked plan, with options that fit the
                    current layout, turned my audit into real changes faster than a full redesign
                    would have.
                  </p>
                </div>
                <div>
                  <h3>What I&apos;d do next</h3>
                  <p>
                    Finish the Title Case blog titles and the solid hero button, then compare shop
                    clicks and booking clicks before and after with Shopify analytics, so the impact
                    is measured and not just visible.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="dynasty-footer">
        <div className="wrap">
          Case study by Ashdeep Kaur Sehmbi · The Dynasty Shop, Scarborough, Toronto · NMCD Inc. UX
          internship
        </div>
      </footer>
    </div>
  );
}
