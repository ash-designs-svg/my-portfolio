import React, { useEffect, useRef, useState } from 'react';
import './NmcdCaseStudy.css';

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
  { id: 'all', label: 'All' },
  { id: 'd', label: 'Desktop' },
  { id: 'm', label: 'Mobile' },
];

const AUDIT_ISSUES = [
  {
    id: 'lavender-contrast',
    screen: 'd',
    sevClass: 'c',
    sevLabel: 'Accessibility',
    pg: 'Desktop · Buttons',
    title: 'Light purple buttons fail contrast',
    description:
      'White text on the #8475B6 purple measures 4.0:1, below the 4.5:1 WCAG 2.1 AA minimum for small text.',
    fix: 'darken the purple, or use dark text, to reach at least 4.5:1.',
  },
  {
    id: 'button-weight',
    screen: 'd',
    sevClass: 'h',
    sevLabel: 'Hierarchy',
    pg: 'Desktop · Hero',
    title: 'Two buttons with the same weight',
    description:
      '"Request Proposal" and "Book a Call" sat side by side with similar visual weight, so neither read as the main action.',
    fix: 'a solid primary button for the proposal and an outlined secondary for the call.',
  },
  {
    id: 'dated-circle-photo',
    screen: 'd',
    sevClass: 'm',
    sevLabel: 'Visual',
    pg: 'Desktop · Hero',
    title: 'A dated circular photo',
    description:
      'The thick-bordered circle crop felt heavy and old-fashioned for a modern consultancy.',
    fix: 'a rounded rectangle or a floating cut-out.',
  },
  {
    id: 'logo-lost',
    screen: 'd',
    sevClass: 'm',
    sevLabel: 'Branding',
    pg: 'Desktop · Header',
    title: 'The logo gets lost',
    description: 'The logo was small and lost against the white header.',
    fix: 'a larger logo with more space around it.',
  },
  {
    id: 'clustered-menu',
    screen: 'd',
    sevClass: 'm',
    sevLabel: 'Navigation',
    pg: 'Desktop · Menu',
    title: 'Clustered menu links',
    description: 'Menu items were packed to the right with no clear hover state.',
    fix: 'more spacing and a visible hover, like a colour change or underline.',
  },
  {
    id: 'centred-text-walls',
    screen: 'd',
    sevClass: 'h',
    sevLabel: 'Readability',
    pg: 'Desktop · Services',
    title: 'Walls of centred text',
    description:
      'Long centred paragraphs in "Led by Experience" and "Services" were hard to scan, and card text sat tight to the edges.',
    fix: 'left-align long paragraphs, bold key phrases, add card padding.',
  },
  {
    id: 'partner-logos',
    screen: 'd',
    sevClass: 'm',
    sevLabel: 'Visual',
    pg: 'Desktop · Logos',
    title: 'Partner logos compete for attention',
    description:
      'Logos of different shapes and colours made the "Worked With" row look cluttered.',
    fix: 'greyscale at 50% opacity, full colour on hover.',
  },
  {
    id: 'mobile-button-spacing',
    screen: 'm',
    sevClass: 'c',
    sevLabel: 'Accessibility',
    pg: 'Mobile · Buttons',
    title: 'Buttons too close to tap safely',
    description: 'Stacked buttons in Services were close enough to tap the wrong one.',
    fix: '12–16px between stacked buttons and a 44px minimum height.',
  },
  {
    id: 'scroll-fatigue',
    screen: 'm',
    sevClass: 'h',
    sevLabel: 'Length',
    pg: 'Mobile · Services',
    title: 'Scroll fatigue',
    description: 'Services and Testimonials each took 4–5 swipes to get past.',
    fix: 'a swipeable carousel for services and a one-at-a-time testimonial slider.',
  },
  {
    id: 'mobile-centred-paragraphs',
    screen: 'm',
    sevClass: 'm',
    sevLabel: 'Readability',
    pg: 'Mobile · Body text',
    title: 'Centred paragraphs on a narrow screen',
    description: 'Every line started in a different place, which makes reading tiring.',
    fix: 'left-align body text longer than 3 lines, keep headlines centred.',
  },
  {
    id: 'mobile-hero-photo',
    screen: 'm',
    sevClass: 'm',
    sevLabel: 'Hierarchy',
    pg: 'Mobile · Hero',
    title: 'The photo takes half the first screen',
    description: 'The hero image pushed the headline and button down.',
    fix: 'a smaller hero image, and a hamburger menu in the thumb zone.',
  },
];

const TESTING_FINDINGS = [
  {
    theme: 'Which button?',
    severity: 'High',
    happened:
      'Participants were confused between "Book a Strategy Call" and "Request Proposal".',
    recommendation: 'One primary action, or explain the difference.',
  },
  {
    theme: 'Hard-to-read italics',
    severity: 'Medium',
    happened: 'Italic text in Services was hard to read.',
    recommendation: 'No italics for body text, bold key terms.',
  },
  {
    theme: 'No contact info',
    severity: 'Medium',
    happened:
      "Several people looked for contact or location details in the footer and didn't find them.",
    recommendation: 'A contact section and a full footer.',
  },
  {
    theme: 'Blurry images',
    severity: 'Medium',
    happened:
      'One person found the deep purple distracting and noticed blurred text in images.',
    recommendation: 'Check contrast, re-export images at high resolution.',
  },
  {
    theme: 'Proof builds trust',
    severity: 'Low',
    happened: 'Testimonials and partner logos built trust for every participant.',
    recommendation: 'Show partner logos high on the page.',
  },
];

const SOLUTION_TABS = [
  {
    id: 'land',
    label: 'NMCD landing page',
    lead: 'The hero photo is now a cut-out instead of a framed circle, the logo is bigger, the menu has room to breathe, and the page ends with real contact details.',
    layout: 'cmp',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/nmcd/w-before-top.webp',
        alt: 'Before: the hero with a circular framed photo and two similar buttons.',
        width: 900,
        height: 560,
        caption: 'Original',
        clip: false,
      },
      {
        kind: 'd',
        tag: 'After audit',
        src: '/images/nmcd/w-audit-top.webp',
        alt: 'After the audit: the hero with a large rectangular photo and a bigger logo.',
        width: 900,
        height: 560,
        caption: 'After the audit',
        clip: false,
      },
      {
        kind: 'd',
        tag: 'After testing',
        src: '/images/nmcd/w-hero.webp',
        alt: 'After testing: the hero with a cut-out photo on navy.',
        width: 900,
        height: 563,
        caption: 'After testing',
        clip: false,
      },
    ],
  },
  {
    id: 'mob',
    label: 'Mobile',
    lead: "On mobile, the page got a hamburger menu, swipeable service cards and a one-at-a-time testimonial slider, so it's much shorter. Scroll inside each phone.",
    layout: 'two',
    maxWidth: '720px',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/nmcd/w-mob-before.webp',
        alt: 'Original mobile page: every section stacked, with three long service cards and two long testimonials, making the page very long.',
        width: 390,
        height: 8908,
        caption: 'Original mobile page',
        clip: true,
      },
      {
        kind: 'd',
        tag: 'After',
        src: '/images/nmcd/w-mob-after.webp',
        alt: 'Redesigned mobile page: a hamburger menu, a single swipeable service card with dots, stacked full-width buttons and one testimonial with dots.',
        width: 390,
        height: 3335,
        caption: 'Redesigned mobile page',
        clip: true,
      },
    ],
  },
  {
    id: 'hh',
    label: 'Higher Heights',
    lead: 'For Higher Heights I evaluated the funnel page and sketched a sample of how it could look: a clear headline, one strong button, numbered steps and the safety message right under the form.',
    layout: 'cmp',
    shots: [
      {
        kind: 'b',
        tag: 'Before',
        src: '/images/nmcd/hh-before.webp',
        alt: 'Higher Heights hero before: the headline Understand Your Financial Position in Minutes on the left and a large square logo competing on the right.',
        width: 900,
        height: 410,
        caption: 'Logo competes with the headline',
        clip: false,
      },
      {
        kind: 'd',
        tag: 'Sample page',
        src: '/images/nmcd/hh-after.webp',
        alt: 'My sample page: a small header logo, the headline with three checkmarked benefits, a Start My Financial Assessment button, numbered How It Works steps and a short testimonial.',
        width: 487,
        height: 735,
        caption: 'My sample landing page',
        clip: false,
      },
      {
        kind: 'd',
        tag: 'Sample form',
        src: '/images/nmcd/hh-form.webp',
        alt: 'My sample lead form: full name, email, phone marked optional, a Get My Free Snapshot button and a secure, private infrastructure note.',
        width: 606,
        height: 782,
        caption: 'Optional phone, safety note under the button',
        clip: false,
      },
    ],
  },
];

export default function NmcdCaseStudy({ onClose, onSelectProjectId }) {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const tabRefs = useRef([]);
  const [activeSection, setActiveSection] = useState('overview');
  const [auditFilter, setAuditFilter] = useState('all');
  const [showAllFindings, setShowAllFindings] = useState(false);
  const [activeTab, setActiveTab] = useState('land');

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

  const matchingIssues = AUDIT_ISSUES.filter(
    (issue) => auditFilter === 'all' || issue.screen === auditFilter
  );
  const visibleIssues =
    auditFilter === 'all' && !showAllFindings ? matchingIssues.slice(0, 4) : matchingIssues;
  const screenCounts = visibleIssues.reduce(
    (acc, issue) => {
      acc[issue.screen] += 1;
      return acc;
    },
    { d: 0, m: 0 }
  );
  const countParts = [];
  if (screenCounts.d) countParts.push(`${screenCounts.d} desktop`);
  if (screenCounts.m) countParts.push(`${screenCounts.m} mobile`);
  const countSummary =
    auditFilter === 'all' && !showAllFindings
      ? `Showing ${visibleIssues.length} of ${AUDIT_ISSUES.length}: ${countParts.join(', ')} (expand to view all 11).`
      : `Showing ${visibleIssues.length} of ${AUDIT_ISSUES.length}: ${countParts.join(', ')}.`;

  const handleTabKeyDown = (e, index) => {
    const k = e.key;
    let nextIndex = null;
    if (k === 'ArrowRight') nextIndex = (index + 1) % SOLUTION_TABS.length;
    else if (k === 'ArrowLeft') nextIndex = (index - 1 + SOLUTION_TABS.length) % SOLUTION_TABS.length;
    else if (k === 'Home') nextIndex = 0;
    else if (k === 'End') nextIndex = SOLUTION_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = SOLUTION_TABS[nextIndex];
      setActiveTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleClientCardClick = (e, projectId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onSelectProjectId) {
      e.preventDefault();
      onSelectProjectId(projectId);
    }
  };

  return (
    <div ref={rootRef} className="nmcd-cs">
      <a className="skip" href="#main" onClick={(e) => handleNavClick(e, 'main')}>
        Skip to the case study
      </a>

      <header className="hero" aria-labelledby="nmcd-title">
        <div className="wrap">
          <div>
            <p className="label">Case study · UX Design Internship · March–August 2026</p>
            <h1 id="nmcd-title" tabIndex={-1}>
              NMCD Inc.: <em>making the front door easier to walk through.</em>
            </h1>
            <p className="sub">
              A 224-hour UX internship with Nik-Keisha Moodie&apos;s coaching and consulting
              company. I audited, tested and redesigned the NMCD landing page, built its design
              system, reviewed the sister sites in its ecosystem, taught founders UX in a workshop,
              and audited two client ventures.
            </p>
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>UX Design Intern</dd>
              </div>
              <div>
                <dt>Organization</dt>
                <dd>NMCD Inc., founder Nik-Keisha Moodie</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>Mar–Aug 2026, 224 hours</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>GoHighLevel, Shopify</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Figma, Trello, GoHighLevel page builder</dd>
              </div>
              <div>
                <dt>Method</dt>
                <dd>Heuristic audits, usability testing, WCAG 2.1</dd>
              </div>
            </dl>
          </div>
          <figure className="pc">
            <div className="screen">
              <div className="chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>NMCD Inc. · redesigned landing page</span>
              </div>
              <img
                src="/images/nmcd/w-hero.webp"
                alt="Redesigned NMCD landing page: Nik-Keisha Moodie on a deep navy hero with the headline Training, Facilitation, and Capacity Building for Organizations and Teams, two buttons, and an Organizations We've Worked With logo row below."
                width={900}
                height={563}
              />
            </div>
            <div className="stand" aria-hidden="true" />
            <figcaption>
              <a
                className="livelink"
                href="https://www.nmcdinc.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View the live site ↗<span className="sr"> (opens in a new tab)</span>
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

        <main id="main" tabIndex={-1} className="content">
          <section className="block" id="overview" aria-labelledby="ovT">
            <div className="wrap">
              <div className="head">
                <p className="label">01 / Overview</p>
                <h2 id="ovT">One internship, one company, a whole ecosystem.</h2>
                <p>
                  NMCD Inc. runs workshops, consulting and capacity-building programs for
                  organizations and founders. It&apos;s also the front door to a family of ventures:
                  DreamBuilder Suite, the Higher Heights Experience and the Building A Dream
                  Foundation. I joined as a UX Design Intern for a 224-hour placement through the
                  Longo Centre MatchUp program, tracked week by week from March 9 to August 8, 2026.
                </p>
              </div>
              <div className="cards3">
                <div className="card">
                  <h3>Problem</h3>
                  <p>
                    NMCD&apos;s pages had low-contrast buttons, two competing calls to action and
                    hard-to-scan text. The same problems showed up across its sister sites and the
                    founders it supports.
                  </p>
                </div>
                <div className="card">
                  <h3>What I did</h3>
                  <p>
                    Built a design system, audited and redesigned the landing page, tested it with
                    4 people, reviewed 3 ecosystem sites, redesigned a program application form and
                    ran a UX workshop for founders.
                  </p>
                </div>
                <div className="card">
                  <h3>Result</h3>
                  <p>
                    Testers rated the redesigned page 4.8 out of 5. Each ecosystem site got a
                    written fix list, and two client ventures got full audits and redesigns.
                  </p>
                </div>
              </div>
              <ol className="tl6" aria-label="Internship timeline, March to August 2026">
                <li>
                  <b>Mar 9–15</b>
                  <span>Design system</span>
                </li>
                <li>
                  <b>Mar 16–22</b>
                  <span>Landing page audit and wireframes</span>
                </li>
                <li>
                  <b>Mar 23–29</b>
                  <span>Usability testing</span>
                </li>
                <li>
                  <b>Mar 30–Apr 12</b>
                  <span>Program application redesign</span>
                </li>
                <li>
                  <b>May–Jun</b>
                  <span>Story as Medicine audit</span>
                </li>
                <li>
                  <b>Jul–Aug</b>
                  <span>The Dynasty Shop audit</span>
                </li>
              </ol>
            </div>
          </section>

          <section className="block" id="problem" aria-labelledby="prT">
            <div className="wrap">
              <div className="head">
                <p className="label">02 / Problem &amp; context</p>
                <h2 id="prT">The front door to a family of ventures.</h2>
                <p>
                  Nik-Keisha&apos;s brief described NMCD as the entry point to a group of ventures,
                  with the goal of designing &quot;one connected experience.&quot; My work touched
                  almost every part of it.
                </p>
              </div>
              <div className="eco">
                <div className="door">
                  <span className="label">The front door</span>
                  <h3>NMCD Inc.</h3>
                  <p>
                    Workshops, consulting and capacity building for organizations and teams. My work:
                    design system, landing page audit and redesign, usability testing, application
                    form, UX workshop.
                  </p>
                </div>
                <ul aria-label="The ventures NMCD connects to">
                  <li>
                    <em>Diagnostics</em>
                    <b>DreamBuilder Suite</b>
                    <span>
                      Business, financial and funding-readiness assessments. My work: heuristic
                      evaluation of 3 pages.
                    </span>
                  </li>
                  <li>
                    <em>Personal finance</em>
                    <b>Higher Heights Experience</b>
                    <span>
                      A financial snapshot funnel. My work: UX evaluation and a sample redesign.
                    </span>
                  </li>
                  <li>
                    <em>Community</em>
                    <b>Building A Dream Foundation</b>
                    <span>
                      A nonprofit for aspiring founders. My work: heuristic reviews of three team
                      redesigns.
                    </span>
                  </li>
                  <li>
                    <em>Client ventures</em>
                    <b>The Dynasty Shop, Story as Medicine</b>
                    <span>
                      Founders in NMCD&apos;s programs. My work: full audits and redesigns.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="cards2" style={{ marginTop: '20px' }}>
                <div className="card">
                  <h3>The people</h3>
                  <h4>Organizations and founders</h4>
                  <p>
                    Corporations, public institutions and entrepreneurship programs looking for
                    training, and early-stage founders joining NMCD&apos;s programs. Many are busy
                    and scan quickly.
                  </p>
                </div>
                <div className="card">
                  <h3>The business goal</h3>
                  <h4>Start a conversation</h4>
                  <p>
                    The landing page asks organizations to request a custom proposal or book a
                    strategy call. The ventures ask founders to start an assessment or apply.
                  </p>
                </div>
                <div className="card">
                  <h3>The constraint</h3>
                  <h4>No-code builders</h4>
                  <p>
                    NMCD and its ventures run on GoHighLevel, with CRM pipelines behind the forms.
                    Client stores run on Shopify. Every fix had to work inside those builders,
                    without a developer.
                  </p>
                </div>
                <div className="card">
                  <h3>My part</h3>
                  <h4>From intern to UX lead</h4>
                  <p>
                    On my first call with Nik-Keisha, I spotted spacing and testimonial alignment
                    issues on a program landing page and asked for a UX-focused role. She agreed,
                    and every project after that was UX work.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="research" aria-labelledby="reT">
            <div className="wrap">
              <div className="head">
                <p className="label">03 / Research &amp; discovery</p>
                <h2 id="reT">Audit it, test it, then look next door.</h2>
                <p>I used three methods, each building on the one before.</p>
              </div>
              <div className="methods">
                <div>
                  <b>Heuristic audit</b>
                  <span>
                    The NMCD landing page, desktop and mobile, against usability heuristics and WCAG
                    2.1.
                  </span>
                </div>
                <div>
                  <b>Usability testing</b>
                  <span>4 participants, 4 tasks, think-aloud, on the Figma prototype.</span>
                </div>
                <div>
                  <b>Ecosystem reviews</b>
                  <span>
                    DreamBuilder Suite, Higher Heights and three Building A Dream redesigns.
                  </span>
                </div>
              </div>

              <h3 className="subh">The landing page audit</h3>
              <div className="filters" role="group" aria-label="Filter audit findings by screen size">
                {AUDIT_FILTERS.map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    aria-pressed={auditFilter === btn.id}
                    onClick={() => setAuditFilter(btn.id)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <p className="sevkey" id="count" aria-live="polite">
                {countSummary}
              </p>
              <div className="issues" id="issues">
                {AUDIT_ISSUES.map((issue, idx) => {
                  const isVisible =
                    auditFilter === 'all'
                      ? showAllFindings || idx < 4
                      : issue.screen === auditFilter;
                  return (
                    <article key={issue.id} className="issue" hidden={!isVisible}>
                      <div className="body">
                        <div className="top">
                          <span className={`sev ${issue.sevClass}`}>{issue.sevLabel}</span>
                          <span className="pg">{issue.pg}</span>
                        </div>
                        <h4>{issue.title}</h4>
                        <p>{issue.description}</p>
                        <p className="fx">
                          <b>Fix:</b> {issue.fix}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
              {auditFilter === 'all' && (
                <div style={{ marginTop: '18px' }}>
                  <button
                    type="button"
                    className="findings-toggle"
                    aria-expanded={showAllFindings}
                    aria-controls="issues"
                    onClick={() => setShowAllFindings((prev) => !prev)}
                  >
                    {showAllFindings ? 'Show fewer findings' : 'Show all 11 findings'}
                  </button>
                </div>
              )}

              <h3 className="subh">Usability testing</h3>
              <div className="score">
                <strong>
                  4.8<small>/5</small>
                </strong>
                <div>
                  <p>
                    Average ease-of-use rating from 4 participants: business owners, social media
                    managers and consultants. Each did a 10-second first impression, found corporate
                    workshop topics, judged whether NMCD felt trustworthy, and showed how
                    they&apos;d request a quote.
                  </p>
                  <ul className="words" aria-label="Words participants used for the brand">
                    <li>&quot;regal&quot;</li>
                    <li>&quot;commanding&quot;</li>
                    <li>&quot;trustworthy&quot;</li>
                  </ul>
                </div>
              </div>
              <div
                className="tablewrap"
                tabIndex={0}
                role="region"
                aria-label="Usability testing findings"
              >
                <table className="phtable">
                  <thead>
                    <tr>
                      <th scope="col">Theme</th>
                      <th scope="col">Severity</th>
                      <th scope="col">What happened</th>
                      <th scope="col">Recommendation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TESTING_FINDINGS.map((row) => (
                      <tr key={row.theme}>
                        <th scope="row">{row.theme}</th>
                        <td>{row.severity}</td>
                        <td>{row.happened}</td>
                        <td>{row.recommendation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="subh">Next door: the ecosystem sites</h3>
              <div className="cards3">
                <div className="card">
                  <h3>DreamBuilder Suite</h3>
                  <h4>3 pages, 2 critical issues</h4>
                  <p>
                    White text on light gold buttons on the home and assessment pages, a mandatory
                    phone field on the sign-up form, typos in the assessment cards, and no progress
                    indicator.
                  </p>
                </div>
                <div className="card">
                  <h3>Higher Heights</h3>
                  <h4>5 heuristics, 1 funnel</h4>
                  <p>
                    A logo competing with the headline, a muted button that blended into the
                    background, decorative photos instead of product visuals, and the &quot;Safe
                    &amp; secure&quot; message hidden in tiny text.
                  </p>
                </div>
                <div className="card">
                  <h3>Building A Dream</h3>
                  <h4>3 team redesigns</h4>
                  <p>
                    I reviewed three team redesigns of the foundation site against usability
                    heuristics. The common issues were inconsistent button styles, missing hover
                    states and busy hero images.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="define" aria-labelledby="deT">
            <div className="wrap">
              <div className="head">
                <p className="label">04 / Define</p>
                <h2 id="deT">One question to design around.</h2>
                <p>
                  Across NMCD and its sister sites, the same issues kept coming back: buttons that
                  were hard to read, more than one &quot;next step&quot;, and forms that asked too
                  much. So I framed the work around one question.
                </p>
              </div>
              <div className="hmw" style={{ marginTop: 0 }}>
                <span className="label">How might we</span>
                <p>
                  How might we make every NMCD page readable for everyone, clear about the one next
                  step, and safe-feeling to fill in, using tools a small team can maintain without a
                  developer?
                </p>
              </div>
            </div>
          </section>

          <section className="block" id="process" aria-labelledby="ipT">
            <div className="wrap">
              <div className="head">
                <p className="label">05 / Ideation &amp; process</p>
                <h2 id="ipT">Start with the system, then redesign the page.</h2>
                <p>
                  I built the design system first, so every later fix had the same colours, type,
                  spacing and buttons to draw from.
                </p>
              </div>
            </div>
            <div className="wrap dsys" style={{ paddingBlock: '32px' }}>
              <div className="head">
                <p className="label">Design system</p>
                <h2>NMCD&apos;s brand, written down.</h2>
                <p>
                  Modern, minimalist and professional, with a strategic and structured tone. Built in
                  Figma.
                </p>
              </div>
              <ul className="swatches" aria-label="Brand colours">
                <li className="sw">
                  <span className="chip" style={{ background: '#14123A', color: '#FFFFFF' }}>
                    Aa
                  </span>
                  <span className="info">
                    <b>Navy</b>
                    <code>#14123A</code>
                    <span className="ratio">White text 17.8:1, passes</span>
                  </span>
                </li>
                <li className="sw">
                  <span className="chip" style={{ background: '#8475B6', color: '#FFFFFF' }}>
                    Aa
                  </span>
                  <span className="info">
                    <b>Lavender</b>
                    <code>#8475B6</code>
                    <span className="ratio" style={{ color: '#B42318' }}>
                      White text 4.0:1, fails for small text
                    </span>
                  </span>
                </li>
                <li className="sw">
                  <span
                    className="chip"
                    style={{
                      background: '#FFFFFF',
                      color: '#14123A',
                      borderBottom: '1px solid #E0DDEC',
                    }}
                  >
                    Aa
                  </span>
                  <span className="info">
                    <b>White</b>
                    <code>#FFFFFF</code>
                    <span className="ratio">Navy text 17.8:1, passes</span>
                  </span>
                </li>
                <li className="sw">
                  <span className="chip" style={{ background: '#000000', color: '#FFFFFF' }}>
                    Aa
                  </span>
                  <span className="info">
                    <b>Black</b>
                    <code>#000000</code>
                    <span className="ratio">White text 21:1, passes</span>
                  </span>
                </li>
              </ul>
              <div className="tokens">
                <div>
                  <b>Headings</b>
                  <span className="t1">Instrument Serif</span>
                  <span>H1 52px, H2 40px</span>
                </div>
                <div>
                  <b>Body, buttons, menu</b>
                  <span className="t2" style={{ fontSize: '1.4rem' }}>
                    Hanken Grotesk
                  </span>
                  <span>16px body and buttons, Inter Medium 16px for the menu</span>
                </div>
                <div>
                  <b>Spacing</b>
                  <span>An 8-point scale: 4, 8, 16, 24, 32, 48, 64, 96</span>
                  <span className="space" aria-hidden="true">
                    <i style={{ width: 4, height: 4 }} />
                    <i style={{ width: 8, height: 8 }} />
                    <i style={{ width: 16, height: 16 }} />
                    <i style={{ width: 24, height: 24 }} />
                    <i style={{ width: 32, height: 32 }} />
                    <i style={{ width: 48, height: 48 }} />
                  </span>
                </div>
                <div>
                  <b>Grid</b>
                  <span>12 columns, 1200px container, 24px gutters, 80 / 40 / 20px margins</span>
                </div>
              </div>
              <div className="btncmp">
                <div>
                  <small>Original primary button</small>
                  <svg
                    width={236}
                    height={44}
                    viewBox="0 0 236 44"
                    role="img"
                    aria-label="Original button: Request Custom Proposal, white text on lavender"
                  >
                    <rect width="236" height="44" rx="16" fill="#8475B6" />
                    <text
                      x="118"
                      y="27"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Hanken Grotesk, system-ui, sans-serif"
                      fontSize="15"
                      fontWeight="600"
                    >
                      Request Custom Proposal
                    </text>
                  </svg>
                  <small className="f">White on lavender, 4.0:1, fails</small>
                </div>
                <div>
                  <small>Suggested primary button</small>
                  <span className="nb new">Request Custom Proposal</span>
                  <small className="p">White on navy, 17.8:1, passes</small>
                </div>
                <div>
                  <small>Suggested secondary button</small>
                  <span className="nb sec">Book a Strategy Call</span>
                  <small className="p">Navy on white with a navy border</small>
                </div>
              </div>
              <div className="two" style={{ marginTop: '20px' }}>
                <figure className="shot">
                  <img
                    src="/images/nmcd/ds-photo.webp"
                    alt="Design system page: the original photo with a thick lavender frame next to the suggested version with rounded corners and a soft drop shadow."
                    width={900}
                    height={446}
                    loading="lazy"
                  />
                  <figcaption>Photo style: original frame vs suggested rounded corners</figcaption>
                </figure>
                <figure className="shot">
                  <img
                    src="/images/nmcd/ds-cards.webp"
                    alt="Design system components: a testimonial card with a large quote mark and photo, and a service card with a heading, checklist and two buttons, with 35px card corners."
                    width={900}
                    height={609}
                    loading="lazy"
                  />
                  <figcaption>
                    Testimonial and service cards: 35px corners, 16px button corners
                  </figcaption>
                </figure>
              </div>
            </div>
            <div className="wrap">
              <h3 className="subh">Three versions of the landing page</h3>
              <p className="caption" style={{ margin: '0 0 14px' }}>
                The original, my redesign after the audit, and the version after usability testing.
                Scroll inside each one.
              </p>
              <div className="three">
                <figure tabIndex={0} className="shot">
                  <span className="tagb b">Before</span>
                  <img
                    src="/images/nmcd/w-before.webp"
                    alt="Original NMCD landing page: a circular photo in the hero, two lavender and white buttons, a logo row, Led by Experience with a framed photo, three service cards, a Develop Your People section and two testimonials."
                    width={900}
                    height={2164}
                    loading="lazy"
                  />
                  <figcaption>Original</figcaption>
                </figure>
                <figure tabIndex={0} className="shot">
                  <span className="tagb d">After audit</span>
                  <img
                    src="/images/nmcd/w-audit.webp"
                    alt="Redesign after the audit: a rectangular hero photo, larger logo, roomier menu, Led by Experience with a cut-out photo, and service cards with more padding."
                    width={900}
                    height={2127}
                    loading="lazy"
                  />
                  <figcaption>After the audit</figcaption>
                </figure>
                <figure tabIndex={0} className="shot">
                  <span className="tagb d">After testing</span>
                  <img
                    src="/images/nmcd/w-tested.webp"
                    alt="Redesign after testing: a cut-out hero photo, a new NMCD in Action photo section, testimonials, and a full navy footer with contact email, address and phone, quick links and social icons."
                    width={900}
                    height={2662}
                    loading="lazy"
                  />
                  <figcaption>After usability testing</figcaption>
                </figure>
              </div>

              <h3 className="subh">The program application form</h3>
              <div className="formgrid">
                <figure tabIndex={0} className="shot clip">
                  <span className="tagb b">Before</span>
                  <img
                    src="/images/nmcd/lcb-form.webp"
                    alt="Original Lean Capacity Builder application: a block of program text, name, phone, email and business fields, a list of seven challenge checkboxes, and a navy Secure My Spot button."
                    width={900}
                    height={908}
                    loading="lazy"
                  />
                  <figcaption>The original one-page form</figcaption>
                </figure>
                <div>
                  <p>
                    The application for the Lean Capacity Builder program opened with a wall of text,
                    asked people to read seven checkboxes, and only mentioned the $100 deposit in the
                    fine print above the &quot;Secure My Spot&quot; button. I split it into three
                    short steps.
                  </p>
                  <ol className="steps3">
                    <li>
                      <b>Who you are</b>
                      <span>
                        Name, business email and business name, under a photo of Nikki and a friendly
                        headline.
                      </span>
                    </li>
                    <li>
                      <b>Where it hurts</b>
                      <span>
                        Challenges grouped into icon tiles instead of seven checkboxes, plus one open
                        question.
                      </span>
                    </li>
                    <li>
                      <b>Your commitment</b>
                      <span>
                        A clear list of what&apos;s included, the $100 deposit up front, and a
                        &quot;Confirm My Enrollment&quot; button.
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="solution" aria-labelledby="soT">
            <div className="wrap">
              <div className="head">
                <p className="label">06 / Final solution</p>
                <h2 id="soT">What I delivered, page by page.</h2>
                <p>Pick a deliverable to see it.</p>
              </div>
              <div className="tabs" role="tablist" aria-label="Deliverables">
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
                    <div
                      className={tab.layout}
                      style={tab.maxWidth ? { maxWidth: tab.maxWidth } : undefined}
                    >
                      {tab.shots.map((shot) => (
                        <figure
                          key={`${tab.id}-${shot.src}`}
                          className={shot.clip ? 'shot clip' : 'shot'}
                          tabIndex={shot.clip ? 0 : undefined}
                        >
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

              <h3 className="subh">Teaching it: a UX workshop for founders</h3>
              <p style={{ marginBottom: '16px' }}>
                I designed a 1-hour workshop, &quot;Building Your Digital Home: UX for Landing
                Pages&quot;, and co-facilitated it with Nik-Keisha for founders in NMCD&apos;s
                programs. Participants came with pre-work (their offer, their audience and the one
                action they want) and mapped it into a landing page flow during the session.
              </p>
              <ul className="pillars">
                <li>
                  <b>Why UX matters for business</b>
                  <span>
                    &quot;Looks good&quot; vs &quot;works well&quot;: UX as hospitality that builds
                    trust and respects visitors&apos; time.
                  </span>
                </li>
                <li>
                  <b>How a landing page should flow</b>
                  <span>
                    Hero, problem and solution, social proof, one call to action, built on
                    scannability, hierarchy and consistency.
                  </span>
                </li>
                <li>
                  <b>Hands-on audit exercises</b>
                  <span>
                    Participants mapped their own page flow, then reviewed a peer&apos;s page with
                    my 5-check audit.
                  </span>
                </li>
              </ul>
              <div className="deck">
                <figure>
                  <img
                    src="/images/nmcd/s01.webp"
                    alt="Title slide: UX Workshop, Building Your Digital Home: UX for Landing Pages, presented by Ashdeep Kaur Sehmbi, on a purple gradient."
                    width={900}
                    height={507}
                    loading="lazy"
                  />
                </figure>
                <div>
                  <p className="label">Workshop deck · 15 slides</p>
                  <p>
                    The visitor&apos;s journey, the hero section, one goal per page, three core
                    principles, and two hands-on exercises.
                  </p>
                  <a
                    className="decklink"
                    href="https://drive.google.com/file/d/1oKbcXzZyit8qNYeh8r_ex0ZiuOotGDqg/view"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View the full deck ↗<span className="sr"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>

              <h3 className="subh">Making it repeatable</h3>
              <p>
                After the workshop, I wrote a playbook so founders could keep getting help: a QR
                code on the last slide leads to a short form, then a 5-check review and a short video
                walkthrough with three quick fixes.
              </p>
              <ol className="flow" aria-label="Post-workshop support flow">
                <li>Learn</li>
                <li>Apply</li>
                <li>Get feedback</li>
                <li>Improve</li>
                <li>Continue</li>
              </ol>
            </div>
          </section>

          <section className="block" id="impact" aria-labelledby="imT">
            <div className="wrap">
              <div className="head">
                <p className="label">07 / Impact &amp; results</p>
                <h2 id="imT">What came out of 224 hours.</h2>
              </div>
              <ul className="stats">
                <li>
                  <strong>224 hrs</strong>
                  <span>over 22 weeks, March 9 to August 8</span>
                </li>
                <li>
                  <strong>4.8/5</strong>
                  <span>average ease-of-use rating from 4 testers</span>
                </li>
                <li>
                  <strong>3 sites</strong>
                  <span>in the NMCD ecosystem reviewed, each with a fix list</span>
                </li>
                <li>
                  <strong>2 clients</strong>
                  <span>audited and redesigned end to end</span>
                </li>
              </ul>

              <h3 className="subh">What testing changed</h3>
              <ul className="roadmap">
                <li>
                  <q>Where do I contact her?</q>
                  <span>A full footer with email, address, phone and quick links.</span>
                  <span className="st done">In the redesign</span>
                </li>
                <li>
                  <q>Images look a bit blurry.</q>
                  <span>Background-free, sharp photos instead of framed shapes.</span>
                  <span className="st done">In the redesign</span>
                </li>
                <li>
                  <q>Which button do I press?</q>
                  <span>One primary action, or a clear label for each.</span>
                  <span className="st rec">Recommended</span>
                </li>
                <li>
                  <q>I can&apos;t see the text clearly.</q>
                  <span>No italics in body text, and a larger body size.</span>
                  <span className="st rec">Recommended</span>
                </li>
              </ul>

              <h3 className="subh">Client ventures from the same internship</h3>
              <p>
                Two founders in NMCD&apos;s programs got full audits and redesigns. Each has its own
                case study.
              </p>
              <div className="clients">
                <a
                  className="client"
                  href="/?project=the-dynasty-shop"
                  onClick={(e) => handleClientCardClick(e, 'the-dynasty-shop')}
                >
                  <span className="ci">
                    <img
                      src="/images/nmcd/c-dynasty.webp"
                      alt=""
                      width={900}
                      height={562}
                      loading="lazy"
                    />
                  </span>
                  <span className="cb">
                    <span className="label">Shopify · Jul–Aug 2026</span>
                    <h4>The Dynasty Shop</h4>
                    <span>
                      An 11-finding audit and page redesigns for Monique Evans&apos; online store.
                      Button contrast went from 2.0:1 to 9.6:1.
                    </span>
                    <span className="go">Read the case study →</span>
                  </span>
                </a>
                <a
                  className="client"
                  href="/?project=sharrae-lyon"
                  onClick={(e) => handleClientCardClick(e, 'sharrae-lyon')}
                >
                  <span className="ci">
                    <img
                      src="/images/nmcd/c-sharrae.webp"
                      alt=""
                      width={896}
                      height={363}
                      loading="lazy"
                    />
                  </span>
                  <span className="cb">
                    <span className="label">GoHighLevel · May–Jun 2026</span>
                    <h4>Story as Medicine</h4>
                    <span>
                      A friction audit and two landing page options for Sharrae Lyon, turning six
                      button labels into one clear next step.
                    </span>
                    <span className="go">Read the case study →</span>
                  </span>
                </a>
              </div>

              <figure className="quote">
                <blockquote>
                  <p>
                    “I had the pleasure of having Ashdeep Kaur Sehmbi join NMCD Inc. as a UX Design
                    Intern, and throughout her internship, I watched her grow beyond simply
                    completing UX design tasks into thinking more strategically about how user
                    experience supports business goals. Ashdeep contributed to several projects,
                    including UX research and user testing, heuristic evaluations, landing page
                    optimization, design systems, and user journey mapping.”
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Nik-Keisha Moodie</strong>, Founder, NMCD Inc. (UX Internship Supervisor)
                  · LinkedIn recommendation
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="block" id="reflection" aria-labelledby="rfT">
            <div className="wrap">
              <div className="head">
                <p className="label">08 / Reflection</p>
                <h2 id="rfT">Fix the system, then teach it.</h2>
              </div>
              <div className="reflect">
                <div>
                  <h3>What I learned</h3>
                  <p>
                    The same few problems showed up on nearly every site: low-contrast buttons,
                    unclear next steps, hard-to-scan text. Fixing them once in a design system, then
                    teaching founders to spot them themselves, reached further than fixing one page
                    at a time.
                  </p>
                </div>
                <div>
                  <h3>What I&apos;d do next</h3>
                  <p>
                    Connect the ventures into one journey. Nik-Keisha&apos;s brief imagined one
                    application that guides each founder to the right program, whether that&apos;s
                    DreamBuilder Suite, Higher Heights or the foundation. I&apos;d map that path end
                    to end, test it with founders and corporate partners, and use GoHighLevel&apos;s
                    pipelines to see where people drop off.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="nmcd-footer">
        <div className="wrap">
          Case study by Ashdeep Kaur Sehmbi · NMCD Inc. UX Design Internship, 2026
        </div>
      </footer>
    </div>
  );
}
