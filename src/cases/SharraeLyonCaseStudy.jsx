import React, { useEffect, useRef, useState } from 'react';
import './SharraeLyonCaseStudy.css';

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

const IMPACT_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'c', label: 'Critical' },
  { id: 'h', label: 'High' },
  { id: 'm', label: 'Medium' },
];

const AUDIT_ISSUES = [
  {
    id: 'hero-contrast',
    severity: 'c',
    severityLabel: 'Critical',
    area: 'Hero',
    title: 'The headline disappears into the photo',
    summary:
      'White text sat directly on a detailed, colourful photo with nothing behind it. The same problem showed up on "Your Guide" and "Why This Work Matters".',
    fix: 'a dark or green overlay at 30–40% opacity, or lower image opacity in GoHighLevel, so the headline and buttons stand out.',
    img: '/images/sharrae/b-hero.webp',
    alt: 'Audit screenshot: the hero, with white headline and italic text placed straight onto a photo of hands holding palm leaves, outlined in red.',
    width: 900,
    height: 371,
  },
  {
    id: 'nav-overlap',
    severity: 'h',
    severityLabel: 'High',
    area: 'Navigation',
    title: '"Classes" and "Services" mean the same thing',
    summary: "Two menu links overlapped, so visitors couldn't tell where to find the packages.",
    fix: 'remove "Classes" and send everyone to services and booking.',
    img: '/images/sharrae/b-nav.webp',
    alt: 'Audit screenshot: the menu reads About us, Services, Classes, Pricing, Team, Contact us.',
    width: 842,
    height: 130,
  },
  {
    id: 'bold-hierarchy',
    severity: 'h',
    severityLabel: 'High',
    area: 'Content',
    title: 'Bold body text blends into the headings',
    summary:
      'Whole paragraphs were bold, so nothing stood out, and the "15 years of experience" stat sat alone on the page.',
    fix: 'unbold body text and fold the 15-year stat into the section it supports.',
    img: '/images/sharrae/b-bold.webp',
    alt: 'Audit screenshot: the Why Story as Medicine section, where most of the body paragraphs are bold and the heading letters overlap.',
    width: 738,
    height: 625,
  },
  {
    id: 'offer-buttons',
    severity: 'm',
    severityLabel: 'Medium',
    area: 'Offerings & buttons',
    title: '"The Story Dose" with no explanation, and six button labels',
    summary:
      "The main offer had a name but no description. And the buttons said six different things, so visitors weren't sure which one to press.",
    fix: 'a subhead explaining the one-time $500 sample session, and one label for every primary button: "Book Alignment Call".',
    img: '/images/sharrae/b-dose.webp',
    alt: 'Audit screenshot: the heading Our Partnership Offerings, then The Story Dose in large type with no description under it.',
    width: 711,
    height: 325,
  },
  {
    id: 'pixelated-logos',
    severity: 'm',
    severityLabel: 'Medium',
    area: 'Images',
    title: 'Pixelated logos and photos',
    summary:
      'Some partner logos and photos were uploaded as Canva screenshots, so they looked blurry and less credible.',
    fix: 're-upload logos and graphics from the original vector or PNG files.',
  },
];

const OLD_CTAS = [
  {
    src: '/images/sharrae/b-cta1.webp',
    alt: 'Request a Session For Your Organization',
    width: 475,
    height: 60,
  },
  {
    src: '/images/sharrae/b-cta2.webp',
    alt: 'Book an Experiential Workshop',
    width: 342,
    height: 63,
  },
  {
    src: '/images/sharrae/b-cta3.webp',
    alt: 'Inquire Today!',
    width: 227,
    height: 75,
  },
  {
    src: '/images/sharrae/b-cta4.webp',
    alt: 'Book Your Session Today!',
    width: 282,
    height: 65,
  },
  {
    src: '/images/sharrae/b-cta5.webp',
    alt: 'Apply Today!',
    width: 211,
    height: 67,
  },
  {
    src: '/images/sharrae/b-cta6.webp',
    alt: 'Book Your Discovery Call',
    width: 278,
    height: 66,
  },
];

const SOLUTION_TABS = [
  {
    id: 'hero',
    label: 'Readable hero',
    lead: 'The headline now sits on a dark overlay (option 2) or on its own plain background (option 1), with one clear button.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/sharrae/b-hero.webp',
        alt: 'Before: white text on a busy photo.',
        width: 900,
        height: 371,
        caption: 'Live page, audit',
      },
      {
        kind: 'd',
        tag: 'Option 1',
        src: '/images/sharrae/o1-hero.webp',
        alt: 'Option 1 hero: photos on the left, dark headline and an Apply Now button on a light background on the right.',
        width: 900,
        height: 631,
        caption: 'Text off the photo',
      },
      {
        kind: 'd',
        tag: 'Option 2',
        src: '/images/sharrae/o2-hero.webp',
        alt: 'Option 2 hero: white text over a photo with a dark green overlay.',
        width: 896,
        height: 363,
        caption: 'Overlay behind the text',
      },
    ],
  },
  {
    id: 'nav',
    label: 'Simpler menu',
    lead: '"Classes" is gone, and the menu ends in the one action that matters.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/sharrae/b-nav.webp',
        alt: 'Before: About us, Services, Classes, Pricing, Team, Contact us.',
        width: 842,
        height: 130,
        caption: 'Six links, two overlapping',
      },
      {
        kind: 'd',
        tag: 'Option 1',
        src: '/images/sharrae/o1-nav.webp',
        alt: 'Option 1 menu: About, Offerings, Testimonials, Contact Us, and an Apply Now button.',
        width: 900,
        height: 93,
        caption: 'Four links + Apply Now',
      },
      {
        kind: 'd',
        tag: 'Option 2',
        src: '/images/sharrae/o2-nav.webp',
        alt: 'Option 2 menu: About, Offerings, Process, Contact, and a Book Alignment Call button.',
        width: 896,
        height: 75,
        caption: 'Four links + Book Alignment Call',
      },
    ],
  },
  {
    id: 'why',
    label: 'Clear hierarchy',
    lead: 'Body text is regular weight, and the 15+ years stat now sits inside the section it supports.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/sharrae/b-bold.webp',
        alt: 'Before: bold paragraphs under an overlapping heading.',
        width: 738,
        height: 625,
        caption: 'All bold',
      },
      {
        kind: 'd',
        tag: 'Option 1',
        src: '/images/sharrae/o1-why.webp',
        alt: 'Option 1: Why Story as Medicine with regular-weight text, a 15+ years stat card and a photo.',
        width: 900,
        height: 435,
        caption: 'Stat inside the section',
      },
      {
        kind: 'd',
        tag: 'Option 2',
        src: '/images/sharrae/o2-why.webp',
        alt: 'Option 2: Why Story as Medicine with regular-weight text, a 15+ years stat callout and a photo.',
        width: 896,
        height: 399,
        caption: 'Stat inside the section',
      },
    ],
  },
  {
    id: 'offer',
    label: 'Explained offer',
    lead: 'Each offer now says what it is. In option 2, the Story Dose is labelled as the $500 sample session and the entry point.',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/sharrae/b-dose.webp',
        alt: 'Before: The Story Dose heading with no description.',
        width: 711,
        height: 325,
        caption: 'Name, no description',
      },
      {
        kind: 'd',
        tag: 'Option 1',
        src: '/images/sharrae/o1-offer.webp',
        alt: 'Option 1: three offering cards, each with an icon, a description and a short outcome line, then one Apply Now button.',
        width: 900,
        height: 578,
        caption: 'Three described offers',
      },
      {
        kind: 'd',
        tag: 'Option 2',
        src: '/images/sharrae/o2-offer.webp',
        alt: 'Option 2: The Story Dose card, marked Entry Gateway, with $500 Sample Session and a 90-minute description, next to Program Containers, 4, 8 or 12-week programs.',
        width: 896,
        height: 529,
        caption: '$500 sample session explained',
      },
    ],
  },
];

export default function SharraeLyonCaseStudy({ onClose }) {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeSection, setActiveSection] = useState('overview');
  const [impactFilter, setImpactFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('hero');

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
    (issue) => impactFilter === 'all' || issue.severity === impactFilter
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
  const countSummary = `Showing ${visibleIssues.length} of 5: ${countParts.join(', ')}.`;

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
    <div ref={rootRef} className="sharrae-cs">
      <a
        className="skip"
        href="#sharrae-main"
        onClick={(e) => handleNavClick(e, 'sharrae-main')}
      >
        Skip to the case study
      </a>

      <header className="hero" aria-labelledby="sharrae-title">
        <div className="wrap">
          <div>
            <p className="label">Case study · NMCD Inc. UX internship · May–June 2026</p>
            <h1 id="sharrae-title" tabIndex={-1}>
              Story as Medicine: <em>six buttons, one next step.</em>
            </h1>
            <p className="sub">
              A UX audit and landing page redesign for storyteller and facilitator Sharrae Lyon. The
              page had one job, getting organizations to book an Alignment Call, but six different
              button labels and hard-to-read text were getting in the way.
            </p>
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>Lead UX &amp; UI designer</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>Sharrae Lyon, founder</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>3 weeks, May–Jun 2026</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>GoHighLevel</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Figma, WebAIM</dd>
              </div>
              <div>
                <dt>Method</dt>
                <dd>Friction audit, WCAG 2.1</dd>
              </div>
            </dl>
          </div>
          <figure className="pc">
            <div className="screen">
              <div className="chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>Story as Medicine · option 2</span>
              </div>
              <img
                src="/images/sharrae/o2-hero.webp"
                alt="Redesigned hero, option 2: the title Story as Medicine over a photo with a dark green overlay, and two buttons, Book Alignment Call and Explore Offerings."
                width={896}
                height={363}
              />
            </div>
            <div className="stand" aria-hidden="true" />
            <figcaption />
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

        <main id="sharrae-main" tabIndex={-1} className="content">
          <section className="block" id="overview" aria-labelledby="ovT">
            <div className="wrap">
              <div className="head">
                <p className="label">01 / Overview</p>
                <h2 id="ovT">A landing page with one goal and too many doors.</h2>
                <p>
                  Story as Medicine offers narrative workshops and storytelling programs for
                  organizations. The landing page exists to get partner organizations to book an
                  Alignment Call, the first step toward the $500 &quot;Story Dose&quot; sample
                  session. Sharrae came to me through NMCD&apos;s Build a Dream Readiness Pathway
                  program.
                </p>
              </div>
              <div className="cards3">
                <div className="card">
                  <h3>Problem</h3>
                  <p>
                    White text sat on busy photos, the nav had both &quot;Classes&quot; and
                    &quot;Services&quot;, body text was all bold, and six buttons used six different
                    labels.
                  </p>
                </div>
                <div className="card">
                  <h3>What I did</h3>
                  <p>
                    Audited the page against accessibility and usability principles, wrote a friction
                    report with 5 ranked issues, and designed two responsive page options.
                  </p>
                </div>
                <div className="card">
                  <h3>Result</h3>
                  <p>
                    Every primary button now says the same thing, the hero is readable, and I
                    walked Sharrae through the full redesign in a live demo.
                  </p>
                </div>
              </div>
              <ol className="tl" aria-label="Project steps, May to June 2026">
                <li>
                  <b>Audit</b>
                  <span>Reviewed the live landing page</span>
                </li>
                <li>
                  <b>Report</b>
                  <span>Friction report with 5 ranked issues</span>
                </li>
                <li>
                  <b>Design</b>
                  <span>Two responsive page options</span>
                </li>
                <li>
                  <b>Handoff</b>
                  <span>Live demo walkthrough with Sharrae</span>
                </li>
              </ol>
            </div>
          </section>

          <section className="block" id="problem" aria-labelledby="prT">
            <div className="wrap">
              <div className="head">
                <p className="label">02 / Problem &amp; context</p>
                <h2 id="prT">Who visits, and what they need to do.</h2>
              </div>
              <div className="cards2">
                <div className="card">
                  <h3>The people</h3>
                  <h4>Partner organizations</h4>
                  <p>
                    Teams that serve young adults, seniors and artists, deciding whether to bring
                    Sharrae in. Some readers are older, and many scan quickly on their phones.
                  </p>
                </div>
                <div className="card">
                  <h3>The business goal</h3>
                  <h4>Book an Alignment Call</h4>
                  <p>
                    The Alignment Call leads to the $500 Story Dose sample session, and from there to
                    longer programs. Every section should point to that one call.
                  </p>
                </div>
                <div className="card">
                  <h3>The constraint</h3>
                  <h4>Built in GoHighLevel</h4>
                  <p>
                    Sharrae manages the page in GoHighLevel&apos;s section builder, so every fix had
                    to be something she could change there: overlays, image opacity, text weight,
                    labels and section order.
                  </p>
                </div>
                <div className="card">
                  <h3>My part</h3>
                  <h4>Lead UX &amp; UI designer</h4>
                  <p>
                    I ran the audit, wrote the friction report, designed both page options and
                    presented them to Sharrae and my supervisor Nik-Keisha Moodie.
                  </p>
                </div>
              </div>
              <h3 className="subh">The four principles behind the audit</h3>
              <p className="caption" style={{ margin: '0 0 14px' }}>
                I framed the work as &quot;digital hospitality&quot;: making every visitor feel
                welcome and never unsure of what to do next.
              </p>
              <ul className="principles">
                <li>
                  <b>Accessibility &amp; contrast</b>
                  <span>
                    Text meets WCAG contrast, especially for older readers and quick mobile scanners.
                  </span>
                </li>
                <li>
                  <b>Visual hierarchy</b>
                  <span>
                    Font sizes and weights make the important things stand out on their own.
                  </span>
                </li>
                <li>
                  <b>Consistency</b>
                  <span>The same menu and the same button wording everywhere, so no one hesitates.</span>
                </li>
                <li>
                  <b>Clarity</b>
                  <span>Services are explained plainly, and images are sharp, not pixelated.</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="block" id="research" aria-labelledby="reT">
            <div className="wrap">
              <div className="head">
                <p className="label">03 / Research &amp; discovery</p>
                <h2 id="reT">Five friction points, ranked by impact.</h2>
                <p>
                  Each finding comes from my friction report, with the screenshot I captured from
                  the live page.
                </p>
              </div>
              <div className="filters" role="group" aria-label="Filter findings by impact">
                {IMPACT_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={impactFilter === f.id}
                    onClick={() => setImpactFilter(f.id)}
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
                  const isHidden = impactFilter !== 'all' && issue.severity !== impactFilter;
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
                          <span className="pg">{issue.area}</span>
                        </div>
                        <h3>{issue.title}</h3>
                        <p>{issue.summary}</p>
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
                <h2 id="deT">Six ways to say &quot;book a call&quot;.</h2>
                <p>
                  The clearest finding was the buttons. These are the six labels I found on the live
                  page, all leading toward the same next step.
                </p>
              </div>
              <div className="ctawall">
                <div className="wall" role="list" aria-label="The six button labels on the original page">
                  {OLD_CTAS.map((cta) => (
                    <img
                      key={cta.src}
                      role="listitem"
                      src={cta.src}
                      alt={cta.alt}
                      width={cta.width}
                      height={cta.height}
                      loading="lazy"
                    />
                  ))}
                </div>
                <div className="one">
                  <span className="label">My recommendation</span>
                  <span className="onebtn">Book Alignment Call</span>
                  <p>
                    One action, used for every primary button, so visitors always know what happens
                    next.
                  </p>
                </div>
              </div>
              <h3 className="subh">From finding to fix</h3>
              <div
                className="tablewrap"
                tabIndex={0}
                role="region"
                aria-label="Findings mapped to principles and fixes"
              >
                <table className="phtable">
                  <thead>
                    <tr>
                      <th scope="col">Finding</th>
                      <th scope="col">Principle</th>
                      <th scope="col">Fix</th>
                      <th scope="col">Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Hero text on busy photo</th>
                      <td>Accessibility &amp; contrast</td>
                      <td>30–40% overlay behind text</td>
                      <td>Critical</td>
                    </tr>
                    <tr>
                      <th scope="row">&quot;Classes&quot; + &quot;Services&quot;</th>
                      <td>Consistency</td>
                      <td>Remove &quot;Classes&quot;</td>
                      <td>High</td>
                    </tr>
                    <tr>
                      <th scope="row">Bold body text</th>
                      <td>Visual hierarchy</td>
                      <td>Unbold paragraphs, fold in the 15-year stat</td>
                      <td>High</td>
                    </tr>
                    <tr>
                      <th scope="row">Story Dose unexplained, 6 labels</th>
                      <td>Clarity, consistency</td>
                      <td>$500 sample session subhead, one button label</td>
                      <td>Medium</td>
                    </tr>
                    <tr>
                      <th scope="row">Pixelated logos</th>
                      <td>Clarity</td>
                      <td>Re-upload from source files</td>
                      <td>Medium</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="block" id="process" aria-labelledby="ipT">
            <div className="wrap">
              <div className="head">
                <p className="label">05 / Ideation &amp; process</p>
                <h2 id="ipT">Two directions for the same page.</h2>
                <p>
                  I designed two full page options so Sharrae could choose a direction. Both apply
                  every fix from the report. Scroll inside each one to see the whole page.
                </p>
              </div>
              <div className="two">
                <figure tabIndex={0} className="shot clip">
                  <span className="tagb d">Option 1</span>
                  <img
                    src="/images/sharrae/o1-full.webp"
                    alt="Option 1, full page: a split hero with the headline Your Story is Medicine. Reclaim Your Power. and an Apply Now button, Why Story as Medicine with the 15+ years stat, three offerings (The Story Hour, The Story Drop, 1:1 Mentorships), a three-step process, FAQs, partner logos and testimonials."
                    width={900}
                    height={3991}
                    loading="lazy"
                  />
                  <figcaption>
                    Warm and personal, with &quot;Apply Now&quot; as the one button.
                  </figcaption>
                </figure>
                <figure tabIndex={0} className="shot clip">
                  <span className="tagb d">Option 2</span>
                  <img
                    src="/images/sharrae/o2-full.webp"
                    alt="Option 2, full page: a hero with a green overlay and a Book Alignment Call button, Why Story as Medicine with the 15+ years stat, two offerings (The Story Dose $500 sample session, marked Entry Gateway, and Program Containers), a three-step Path to Partnership, and a closing Book Alignment Call band."
                    width={896}
                    height={1874}
                    loading="lazy"
                  />
                  <figcaption>
                    Organization-focused, built around &quot;Book Alignment Call&quot;.
                  </figcaption>
                </figure>
              </div>
              <div
                className="tablewrap"
                tabIndex={0}
                role="region"
                aria-label="How the two options differ"
                style={{ marginTop: '20px' }}
              >
                <table className="diff">
                  <thead>
                    <tr>
                      <th scope="col" />
                      <th scope="col">Option 1</th>
                      <th scope="col">Option 2</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Hero</th>
                      <td>Split layout: photos left, dark text on a light background right</td>
                      <td>Full-width photo with a dark green overlay</td>
                    </tr>
                    <tr>
                      <th scope="row">Main button</th>
                      <td>&quot;Apply Now&quot;, repeated through the page</td>
                      <td>&quot;Book Alignment Call&quot; in the menu, hero and closing band</td>
                    </tr>
                    <tr>
                      <th scope="row">Offerings</th>
                      <td>Story Hour, Story Drop, 1:1 Mentorships</td>
                      <td>Story Dose ($500 sample session) and Program Containers</td>
                    </tr>
                    <tr>
                      <th scope="row">Extra trust</th>
                      <td>FAQs, partner logos, testimonials</td>
                      <td>15+ years stat, three-step path</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="block" id="solution" aria-labelledby="soT">
            <div className="wrap">
              <div className="head">
                <p className="label">06 / Final solution</p>
                <h2 id="soT">Each fix, before and after.</h2>
                <p>Pick a fix to compare the original page with both options.</p>
              </div>
              <div className="tabs" role="tablist" aria-label="Fixes">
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
                    <div className="cmp">
                      {tab.shots.map((shot) => (
                        <figure key={`${tab.id}-${shot.src}`} className="shot">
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
                <h2 id="imT">One clear path to the Alignment Call.</h2>
                <p>
                  Six button labels became one, the hero text no longer sits on a busy photo, and
                  every finding has a fix Sharrae can make in GoHighLevel herself. I handed off a
                  5-issue friction report and two responsive page options, then walked her through
                  the whole redesign in a live demo.
                </p>
              </div>
              <figure className="quote" style={{ marginTop: 0 }}>
                <blockquote>
                  <p>
                    “Participating in Nik-Keisha Moodie’s Build a Dream Readiness Pathway program gave
                    me the incredible opportunity to receive a UI/UX design audit from Ashdeep. Her
                    expert insights provided clear, industry-standard recommendations to elevate my
                    website, making it seamless and intuitive for clients to navigate my business
                    online. Can&apos;t wait to launch the new look!”
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Sharrae Lyon</strong>, CEO, YAYE Inc. · LinkedIn recommendation
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="block" id="reflection" aria-labelledby="rfT">
            <div className="wrap">
              <div className="head">
                <p className="label">08 / Reflection</p>
                <h2 id="rfT">Consistency is a kindness.</h2>
              </div>
              <div className="reflect">
                <div>
                  <h3>What I learned</h3>
                  <p>
                    The fix with the biggest effect was also the smallest: using the same words on
                    every button. Visitors shouldn&apos;t have to wonder whether &quot;Inquire&quot;,
                    &quot;Apply&quot; and &quot;Book&quot; lead to different places.
                  </p>
                </div>
                <div>
                  <h3>What I&apos;d do next</h3>
                  <p>
                    Once the new page launches, test it with an older reader and a mobile visitor,
                    and track how many visitors book an Alignment Call in GoHighLevel.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="sharrae-footer">
        <div className="wrap">
          Case study by Ashdeep Kaur Sehmbi · Story as Medicine, Sharrae Lyon · NMCD Inc. UX
          internship
        </div>
      </footer>
    </div>
  );
}
