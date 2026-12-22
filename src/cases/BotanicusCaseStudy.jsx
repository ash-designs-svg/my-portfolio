import React, { useEffect, useRef, useState } from 'react';
import './BotanicusCaseStudy.css';

const SECTIONS = [
  { id: 'summary', label: '01. Overview' },
  { id: 'constraints', label: '02. Problem & context' },
  { id: 'audit', label: '03. Research & discovery' },
  { id: 'ia', label: '04. Define' },
  { id: 'process', label: '05. Ideation & process' },
  { id: 'before-after', label: '06. Final solution' },
  { id: 'impact', label: '07. Impact & results' },
  { id: 'reflection', label: '08. Reflection' },
];

const ROLES = ['Costumes', 'Puppetry', 'Music', 'Site Crew'];

const SWATCH_DATA = [
  ['Forest Canopy', '#1E382B', 'Structure, dark containers, primary text', '#FAF7F0', '#FAF7F0', 'text on Parchment'],
  ['Warm Parchment', '#FAF7F0', 'Page background (replaces white)', '#1E382B', null, null],
  ['Pure Studio', '#FFFFFF', 'Cards and form inputs', '#1E382B', null, null],
  ['Ochre Clay', '#AB5529', 'Primary buttons and active states', '#FFFFFF', '#FFFFFF', 'white button text'],
  ['Ochre Light', '#C76A3B', 'Large accents and illustration', '#1E382B', '#FAF7F0', 'for large text only'],
  ['Wildflower Gold', '#E3B13C', 'Season badges, dandelion accents', '#1E382B', '#1E382B', 'Forest text on Gold'],
  ['Pressed Fiber', '#E5DEC9', '1px borders and dividers', '#1E382B', null, null],
  ['Moss Slate', '#5A655E', 'Metadata and form labels', '#FFFFFF', '#FAF7F0', 'text on Parchment'],
];

const LEGACY_NODES = [
  ['Home', 0],
  ['About', 0],
  ['Who We Are', 1],
  ['History', 1],
  ['Mission & Vision', 1],
  ["Kristen's Obituary", 1],
  ['Projects', 0],
  ['Art Club', 1],
  ['Teaching Garden', 1],
  ['The Archway', 1],
  ['Fieldhouse Study', 1],
  ['Archives', 0],
  ['Contact', 0],
];

const NEW_PAGES = [
  ['Home', 'Moving hero · Walk-along theatre explainer · Season card · Craft carousel · Funder strip · Instagram feed'],
  ['About Us', 'Living ethos · Interactive timeline 2003 → today · Founder tribute · Governance'],
  ['What We Do', 'Walk-along theatre & parades · Community art & living gardens · Park advocacy'],
  ['Gallery & Archives', 'Filterable masonry of reels and photos · PDF report shelf'],
  ['Contact & Visit', 'Multi-intent form · Transit and wayfinding card · Participation FAQ'],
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

const DANDELION_RAYS = Array.from({ length: 36 }, (_, i) => {
  const angle = (i / 36) * Math.PI * 2;
  return {
    x: (100 + Math.cos(angle) * 70).toFixed(1),
    y: (100 + Math.sin(angle) * 70).toFixed(1),
  };
});

export default function BotanicusCaseStudy({ onClose }) {
  const rootRef = useRef(null);
  const navRef = useRef(null);
  const [activeSection, setActiveSection] = useState('summary');
  const [selectedRoles, setSelectedRoles] = useState(['Costumes']);
  const [comparePos, setComparePos] = useState(30);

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
    if (activeSection === 'summary') {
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
      setActiveSection(id);
    }
  };

  const toggleRole = (role) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  return (
    <div ref={rootRef} className="botanicus-cs">
      <a
        className="skip"
        href="#botanicus-main"
        onClick={(e) => handleNavClick(e, 'botanicus-main')}
      >
        Skip to the case study
      </a>

      <header className="hero" aria-labelledby="botanicus-title">
        <svg className="dandelion" viewBox="0 0 200 200" aria-hidden="true">
          <g stroke="#E3B13C" strokeWidth="1.2" fill="none">
            {DANDELION_RAYS.map((pt, idx) => (
              <React.Fragment key={idx}>
                <line x1="100" y1="100" x2={pt.x} y2={pt.y} />
                <circle cx={pt.x} cy={pt.y} r="4" />
              </React.Fragment>
            ))}
            <line x1="100" y1="100" x2="100" y2="200" />
          </g>
        </svg>

        <div className="wrap">
          <div>
            <p className="label">Case study · UX placement · Completed November 2026</p>
            <h1 id="botanicus-title" tabIndex={-1}>Art You Walk With</h1>
            <p className="sub">
              Redesigning Botanicus Art Ensemble&apos;s website so first-time visitors know
              they&apos;re invited to take part, not just watch.
            </p>
            <dl className="facts">
              <div>
                <dt>Role</dt>
                <dd>UX/UI designer, Wix build</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>Botanicus Art Ensemble</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>80-hour placement</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Wix Studio</dd>
              </div>
            </dl>
            <p style={{ marginTop: '22px' }}>
              <a
                className="livelink"
                href="https://malteselorraine.wixsite.com/botanicalae"
                target="_blank"
                rel="noopener"
              >
                View the live site ↗
                <span className="sr"> (opens in a new tab)</span>
              </a>
            </p>
          </div>

          <div
            className="phone"
            role="img"
            aria-label="Mobile mockup of the redesigned home page: a vertical reel with the headline Art You Walk With, a 2026 Season in Creation badge, and two buttons, Volunteer / Join In and Support Our Mission."
          >
            <div className="bar">
              <span className="logo">Botanicus</span>
              <span>☰</span>
            </div>
            <div className="reel">
              <div className="txt">
                <span className="badge">● 2026 SEASON IN CREATION</span>
                <span className="t">Art You Walk With</span>
                <div className="ctas">
                  <span className="pill solid">Volunteer / Join In</span>
                  <span className="pill ghost">Support Our Mission</span>
                </div>
              </div>
            </div>
          </div>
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

        <main id="botanicus-main" tabIndex={-1} className="content">
          <section className="block" id="summary" aria-labelledby="sumT">
            <div className="wrap">
              <div className="head">
                <p className="label">01 / Overview</p>
                <h2 id="sumT">How do you explain walk-along theatre on a website?</h2>
                <p>
                  Botanicus is a Toronto non-profit that makes giant puppets, wearable art, acoustic
                  music and mini-parades in MacGregor Playground. The old website made it look
                  closed.
                </p>
              </div>
              <div className="tldr">
                <div>
                  <h3>Problem</h3>
                  <p>
                    COVID pause notices, 2021 dates and dense text made a living arts group look
                    defunct. Visitors couldn&apos;t tell they were welcome to join in.
                  </p>
                </div>
                <div>
                  <h3>Approach</h3>
                  <p>
                    A Nielsen Norman heuristic audit, a benchmark against two local peers, two
                    personas, and a consolidated five-page structure.
                  </p>
                </div>
                <div>
                  <h3>Result</h3>
                  <p>
                    A new site built in Wix Studio with a dual &quot;volunteer or support&quot;
                    path, a reels-first media system and an accessible colour system, delivered in
                    80 hours.
                  </p>
                </div>
              </div>
              <figure className="phases">
                <figcaption className="label">80 hours across five phases</figcaption>
                <ol className="phbar">
                  <li style={{ flex: 15, '--c': '#1E382B', '--t': '#FAF7F0' }}>
                    <b>Discover</b>
                    <span>15 h</span>
                  </li>
                  <li style={{ flex: 15, '--c': '#5A655E', '--t': '#FFFFFF' }}>
                    <b>Define</b>
                    <span>15 h</span>
                  </li>
                  <li style={{ flex: 20, '--c': '#AB5529', '--t': '#FFFFFF' }}>
                    <b>Design &amp; prototype</b>
                    <span>20 h</span>
                  </li>
                  <li style={{ flex: 18, '--c': '#E3B13C', '--t': '#1E382B' }}>
                    <b>Build in Wix</b>
                    <span>18 h</span>
                  </li>
                  <li style={{ flex: 12, '--c': '#E5DEC9', '--t': '#1E382B' }}>
                    <b>Synthesis</b>
                    <span>12 h</span>
                  </li>
                </ol>
                <p className="caption">
                  Discover: heuristic audit, benchmark, stakeholder questions. Define: personas,
                  journeys, sitemap. Design: UI kit, wireframes, responsive mockups. Build: Wix
                  production, breakpoint QA, SEO and accessibility tuning. Synthesis: client
                  recommendations and this case study.
                </p>
              </figure>
            </div>
          </section>

          <section className="block" id="constraints" aria-labelledby="conT">
            <div className="wrap">
              <div className="head">
                <p className="label">02 / Problem &amp; context</p>
                <h2 id="conT">Three real constraints, three design answers.</h2>
                <p>Each answer is shown as the component I designed for it in the prototype.</p>
              </div>
              <div className="cons">
                <article className="con">
                  <div className="txt">
                    <h3>No confirmed event dates</h3>
                    <div className="pair">
                      <p>
                        <span className="tag prob">Constraint</span>
                        <br />
                        The 2026 season was still being planned, so there was nothing to put in a
                        calendar.
                      </p>
                      <p>
                        <span className="tag fix">Design answer</span>
                        <br />
                        Replace the empty calendar with a live &quot;Season in Creation&quot;
                        status, a rehearsal-room preview, and an email alert so interest isn&apos;t
                        lost.
                      </p>
                    </div>
                  </div>
                  <div className="demo">
                    <div
                      className="mini"
                      role="img"
                      aria-label="Card mockup: 2026 Season in Creation badge, heading In the Rehearsal Room, an email field and a Get Notified When Dates Drop button."
                    >
                      <span className="badge">● 2026 SEASON IN CREATION</span>
                      <span className="h">In the Rehearsal Room</span>
                      <span className="note">
                        Puppets are being built and routes walked. Be first to hear when dates are
                        set.
                      </span>
                      <div className="field">
                        <span>your@email.com</span>
                        <span className="pill solid" style={{ flex: 'none' }}>
                          Get Notified When Dates Drop
                        </span>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="con">
                  <div className="txt">
                    <h3>Two audiences, two goals</h3>
                    <div className="pair">
                      <p>
                        <span className="tag prob">Constraint</span>
                        <br />
                        Botanicus needs hands-on volunteers and institutional funders, and the old
                        site served neither.
                      </p>
                      <p>
                        <span className="tag fix">Design answer</span>
                        <br />
                        A dual-intent header and hero: a solid &quot;Volunteer / Join In&quot; pill
                        for the community and a ghost &quot;Support Our Mission&quot; button for
                        funders, backed by a trust strip of 20+ years of public funding.
                      </p>
                    </div>
                  </div>
                  <div className="demo">
                    <div
                      className="mini"
                      role="img"
                      aria-label="Mockup: Volunteer / Join In primary button beside Support Our Mission ghost button, above a strip naming Toronto Arts Council, Ontario Arts Council, Ontario Trillium Foundation and City of Toronto."
                    >
                      <div className="row">
                        <span className="pill solid">Volunteer / Join In</span>
                        <span className="pill ghost2">Support Our Mission</span>
                      </div>
                      <span className="note">Supported for 20+ years by</span>
                      <div className="trust">
                        <span>Toronto Arts Council</span>
                        <span>Ontario Arts Council</span>
                        <span>Ontario Trillium Foundation</span>
                        <span>City of Toronto</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article className="con">
                  <div className="txt">
                    <h3>Few wide photos, lots of reels</h3>
                    <div className="pair">
                      <p>
                        <span className="tag prob">Constraint</span>
                        <br />
                        There were few high-resolution landscape photos, but the team posts
                        Instagram Reels regularly.
                      </p>
                      <p>
                        <span className="tag fix">Design answer</span>
                        <br />
                        A reels-first media system: 9:16 vertical containers with a 20px radius and
                        a dark bottom scrim, so captions stay readable and the movement of the work
                        comes through.
                      </p>
                    </div>
                  </div>
                  <div className="demo">
                    <div
                      className="reels"
                      role="img"
                      aria-label="Three vertical 9 by 16 reel tiles labelled Puppets, Parade and Workshop, each with a dark gradient at the bottom behind the label."
                    >
                      <span
                        style={{
                          background:
                            'radial-gradient(circle at 40% 35%,#E3B13C 0 14%,transparent 15%),linear-gradient(160deg,#5E8A6C,#1E382B)',
                        }}
                      >
                        <em>Puppets</em>
                      </span>
                      <span
                        style={{
                          background:
                            'radial-gradient(circle at 60% 40%,#C76A3B 0 18%,transparent 19%),linear-gradient(160deg,#7A5B3E,#1E382B)',
                        }}
                      >
                        <em>Parade</em>
                      </span>
                      <span
                        style={{
                          background:
                            'radial-gradient(circle at 45% 50%,#E5DEC9 0 16%,transparent 17%),linear-gradient(160deg,#3E6B52,#14241C)',
                        }}
                      >
                        <em>Workshop</em>
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="block" id="audit" aria-labelledby="audT">
            <div className="wrap">
              <div className="head">
                <p className="label">03 / Research &amp; discovery · Heuristic evaluation</p>
                <h2 id="audT">Three reasons the old site pushed people away.</h2>
              </div>
              <div className="audit">
                <article className="finding">
                  <p className="heur">Visibility of system status</p>
                  <h3>It looked abandoned</h3>
                  <ul>
                    <li>COVID-19 pause notices still up</li>
                    <li>Target dates from 2021</li>
                    <li>Latest report from 2016</li>
                  </ul>
                </article>
                <article className="finding">
                  <p className="heur">Aesthetic and minimalist design · WCAG 1.4.3</p>
                  <h3>Text you couldn&apos;t read</h3>
                  <ul>
                    <li>Thin light-grey and white uppercase text over busy photos</li>
                    <li>No gradient scrims behind captions</li>
                  </ul>
                </article>
                <article className="finding">
                  <p className="heur">Recognition rather than recall</p>
                  <h3>Too much to take in</h3>
                  <ul>
                    <li>50+ unlinked names on the History page</li>
                    <li>Small, uncaptioned thumbnail grids</li>
                    <li>Contact emails scattered across pages</li>
                    <li>A zoomed-out highway map screenshot</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          <section className="block" id="people" aria-labelledby="pepT">
            <div className="wrap">
              <div className="head">
                <p className="label">03 / Research &amp; discovery · Personas and benchmark</p>
                <h2 id="pepT">Designing for a stitcher and a grant officer.</h2>
              </div>
              <div className="personas">
                <article className="persona">
                  <div className="top">
                    <span
                      className="avatar"
                      style={{ background: '#E3B13C', color: '#1E382B' }}
                      aria-hidden="true"
                    >
                      ML
                    </span>
                    <div>
                      <h3>Maya Lin, 27</h3>
                      <p className="who">Hands-on community volunteer · West-end Toronto</p>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>Wants</dt>
                      <dd>Tactile, creative weekend involvement in her neighbourhood.</dd>
                    </div>
                    <div>
                      <dt>Worries</dt>
                      <dd>Are beginners welcome? How much time will it take?</dd>
                    </div>
                  </dl>
                  <div>
                    <p className="label" style={{ marginBottom: '6px' }}>
                      What the site gives her
                    </p>
                    <ul className="gets">
                      <li>&quot;Volunteer / Join In&quot; first</li>
                      <li>Gather → Move → Co-Create walkthrough</li>
                      <li>Role chips: Costumes, Puppetry, Music, Site Crew</li>
                      <li>Participation FAQ</li>
                    </ul>
                  </div>
                </article>

                <article className="persona">
                  <div className="top">
                    <span
                      className="avatar"
                      style={{ background: '#1E382B', color: '#FAF7F0' }}
                      aria-hidden="true"
                    >
                      EV
                    </span>
                    <div>
                      <h3>Elena Vance, 44</h3>
                      <p className="who">Arts grant evaluator and sponsor · Municipal foundation</p>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>Wants</dt>
                      <dd>
                        To confirm continuity, governance and a municipal track record within 60
                        seconds.
                      </dd>
                    </div>
                    <div>
                      <dt>Worries</dt>
                      <dd>
                        Outdated content that suggests the organisation has stopped operating.
                      </dd>
                    </div>
                  </dl>
                  <div>
                    <p className="label" style={{ marginBottom: '6px' }}>
                      What the site gives her
                    </p>
                    <ul className="gets">
                      <li>&quot;Support Our Mission&quot; path</li>
                      <li>20+ year funder strip</li>
                      <li>Leadership and governance cards</li>
                      <li>Report shelf with PDF downloads</li>
                    </ul>
                  </div>
                </article>
              </div>

              <h3 className="subh">Competitive benchmark: Toronto community arts</h3>
              <div
                className="tablewrap"
                tabIndex={0}
                role="region"
                aria-label="Competitive benchmark table"
              >
                <table className="bm">
                  <thead>
                    <tr>
                      <th scope="col">Dimension</th>
                      <th scope="col">Botanicus before</th>
                      <th scope="col">Clay &amp; Paper Theatre</th>
                      <th scope="col">Jamii Esplanade</th>
                      <th scope="col" className="ours">
                        My strategy
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Value proposition</th>
                      <td>Administrative blurb: &quot;We are artists, musicians…&quot;</td>
                      <td>
                        Action first: &quot;Building, rehearsing and performing in full public
                        view.&quot;
                      </td>
                      <td>
                        Inclusive hook: &quot;Claiming public spaces to bring arts at no cost.&quot;
                      </td>
                      <td className="ours">
                        &quot;Art You Walk With: Participatory Outdoor Spectacle in Toronto&quot;
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">When there&apos;s no event</th>
                      <td>Outdated COVID-19 pause notice</td>
                      <td>Seasonal staple cards (Day of Delight, Night of Dread)</td>
                      <td>Workshop listings with waitlist sign-ups</td>
                      <td className="ours">
                        &quot;In the Rehearsal Room&quot; card plus &quot;Notify me when dates
                        drop&quot;
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Funding and support</th>
                      <td>Unlinked grant logos, no way to give</td>
                      <td>Donate in the nav, pay-what-you-can, partner tiers</td>
                      <td>Clear metrics for funders (2,500+ participants)</td>
                      <td className="ours">A support path split for donors and grant evaluators</td>
                    </tr>
                    <tr>
                      <th scope="row">Volunteer onboarding</th>
                      <td>A plain email address</td>
                      <td>Roles listed: performers, puppet builders, site crew, interns</td>
                      <td>Drop-in sign-ups with clear time commitments</td>
                      <td className="ours">
                        Multi-select roles: Costumes, Puppets, Music, Site Crew
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="block" id="ia" aria-labelledby="iaT">
            <div className="wrap">
              <div className="head">
                <p className="label">04 / Define · Information architecture</p>
                <h2 id="iaT">Four About pages became one story.</h2>
                <p>
                  The legacy About section was split across four pages. I merged them into one
                  narrative and organised the site into five clear destinations.
                </p>
              </div>

              <figure className="ia" style={{ margin: 0 }}>
                <svg viewBox="0 0 980 470" role="img" aria-labelledby="iaDesc">
                  <desc id="iaDesc">
                    Diagram. Left: four legacy pages, Who We Are, History, Mission and Vision, and
                    Founder obituary, all point into one About Us page. Right: the new five-page
                    sitemap: Home, About Us, What We Do, Gallery and Archives, and Contact and
                    Visit, each with its key sections listed.
                  </desc>
                  <defs>
                    <marker
                      id="ah"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto"
                    >
                      <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
                    </marker>
                  </defs>

                  <text
                    x="20"
                    y="24"
                    fontSize="12"
                    letterSpacing="1.5"
                    fill="var(--muted)"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    LEGACY SITE
                  </text>

                  {LEGACY_NODES.map(([label, indent], i) => {
                    const y = 38 + i * 31;
                    const x = indent ? 44 : 20;
                    const w = indent ? 170 : 194;
                    const isAboutChild = indent === 1 && i >= 2 && i <= 5;
                    return (
                      <React.Fragment key={label}>
                        <rect
                          x={x}
                          y={y}
                          width={w}
                          height={25}
                          rx={6}
                          fill={indent ? 'var(--soft)' : 'var(--card)'}
                          stroke={isAboutChild ? 'var(--clay)' : 'var(--line)'}
                          strokeDasharray={indent ? '4 3' : '0'}
                        />
                        <text
                          x={x + 10}
                          y={y + 17}
                          fontSize="12.5"
                          fontWeight={indent ? 400 : 600}
                          fill="var(--ink)"
                        >
                          {label}
                        </text>
                        {indent ? (
                          <path
                            d={`M32 ${y - 6} V ${y + 12} H ${x}`}
                            fill="none"
                            stroke="var(--line)"
                          />
                        ) : null}
                        {isAboutChild ? (
                          <path
                            d={`M214 ${y + 12} C 250 ${y + 12}, 250 145, 288 145`}
                            fill="none"
                            stroke="var(--clay)"
                            strokeWidth="1.8"
                          />
                        ) : null}
                      </React.Fragment>
                    );
                  })}

                  <rect x="288" y="118" width="150" height="54" rx="10" fill="var(--ink)" />
                  <text
                    x="363"
                    y="150"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="600"
                    fill="var(--card)"
                  >
                    About Us
                  </text>
                  <text x="288" y="196" fontSize="12.5" fill="var(--muted)">
                    <tspan x="288" dy="0">
                      4 pages merged into
                    </tspan>
                    <tspan x="288" dy="18">
                      one narrative
                    </tspan>
                  </text>

                  <text
                    x="500"
                    y="24"
                    fontSize="12"
                    letterSpacing="1.5"
                    fill="var(--muted)"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    NEW SITEMAP
                  </text>

                  {NEW_PAGES.map(([title, desc], i) => {
                    const y = 44 + i * 82;
                    const highlight = title === 'About Us';
                    return (
                      <React.Fragment key={title}>
                        <rect
                          x="500"
                          y={y}
                          width="460"
                          height="66"
                          rx="10"
                          fill="var(--card)"
                          stroke={highlight ? 'var(--ink)' : 'var(--line)'}
                          strokeWidth={highlight ? 2 : 1}
                        />
                        <rect
                          x="500"
                          y={y}
                          width="6"
                          height="66"
                          rx="3"
                          fill={highlight ? 'var(--clay)' : '#E3B13C'}
                        />
                        <text
                          x="522"
                          y={y + 26}
                          fontSize="15"
                          fontWeight="600"
                          fill="var(--ink)"
                        >
                          {i + 1}. {title}
                        </text>
                        <text x="522" y={y + 48} fontSize="12" fill="var(--muted)">
                          {desc}
                        </text>
                      </React.Fragment>
                    );
                  })}

                  <path
                    d={`M438 145 L 494 ${44 + 82 + 33}`}
                    stroke="var(--ink)"
                    strokeWidth="1.8"
                    fill="none"
                    markerEnd="url(#ah)"
                  />
                </svg>
              </figure>

              <h3 className="subh" id="jT">
                Two journeys, before and after
              </h3>
              <div className="journeys">
                <article className="journey" aria-labelledby="j1">
                  <h4 id="j1">Maya, volunteer: Instagram Reel → bio link → site → sign-up</h4>
                  <ol className="jgrid">
                    <li>
                      <span className="stage">1. Discover</span>
                      <p className="was">Sees a Reel of performers in costume.</p>
                      <p className="now">Same Reel, same excitement.</p>
                    </li>
                    <li>
                      <span className="stage">2. Land</span>
                      <p className="was">Static text homepage, low-contrast photos.</p>
                      <p className="now">
                        Lands on an &quot;Art You Walk With&quot; hero built for mobile.
                      </p>
                    </li>
                    <li>
                      <span className="stage">3. Explore</span>
                      <p className="was">Hunts for &quot;Join us&quot;, finds a COVID warning.</p>
                      <p className="now">
                        Taps &quot;Volunteer / Join In&quot; and sees the roles.
                      </p>
                    </li>
                    <li>
                      <span className="stage">4. Act</span>
                      <p className="was">Copies a loose email address, hesitates, leaves.</p>
                      <p className="now">Short form: name, email, interests, availability.</p>
                    </li>
                  </ol>
                </article>

                <article className="journey" aria-labelledby="j2">
                  <h4 id="j2">Elena, grant evaluator: due diligence in 60 seconds</h4>
                  <ol className="jgrid">
                    <li>
                      <span className="stage">1. First scan</span>
                      <p className="was">2016 reports, 2021 dates, no recent milestones.</p>
                      <p className="now">An active season status and a live Instagram feed.</p>
                    </li>
                    <li>
                      <span className="stage">2. Governance</span>
                      <p className="was">Unstyled roster mixed with volunteer names.</p>
                      <p className="now">Clear cards for directors, board and advisors.</p>
                    </li>
                    <li>
                      <span className="stage">3. Track record</span>
                      <p className="was">Long architectural text, broken layouts.</p>
                      <p className="now">A structured timeline and the Fieldhouse study.</p>
                    </li>
                    <li>
                      <span className="stage">4. Verdict</span>
                      <p className="was">Flags the group as possibly inactive.</p>
                      <p className="now">Confirms an active, long-running organisation.</p>
                    </li>
                  </ol>
                </article>
                <p className="caption">
                  <span className="key was">Before</span>{' '}
                  <span className="key now">After</span> From the Phase 2 journey maps.
                </p>
              </div>
            </div>
          </section>

          <section className="block" id="process" aria-labelledby="promT">
            <div className="wrap">
              <div className="head">
                <p className="label">05 / Ideation &amp; process · Explaining the format</p>
                <h2 id="promT">Explaining walking theatre in three steps.</h2>
                <p>
                  Botanicus performs &quot;promenade&quot; theatre: the show moves through the park
                  and the audience walks along with it. First-time visitors didn&apos;t know that,
                  so the home page explains it in three simple steps and shows that anyone can join
                  in.
                </p>
              </div>
              <ol className="steps">
                <li>
                  <h3>Gather</h3>
                  <p>
                    Meet at MacGregor Playground, 346 Lansdowne Ave. No tickets, no experience
                    needed.
                  </p>
                </li>
                <li>
                  <h3>Move</h3>
                  <p>
                    Walk with giant puppets, wearable art and acoustic music as the story travels
                    through the park.
                  </p>
                </li>
                <li>
                  <h3>Co-Create</h3>
                  <p>Join a mini-parade, carry a puppet or help build the next one.</p>
                </li>
              </ol>
            </div>
          </section>

          <section className="block dsys" id="system" aria-labelledby="dsT">
            <div className="wrap">
              <div className="head">
                <p className="label">05 / Ideation &amp; process · Design system</p>
                <h2 id="dsT">Handmade feel, easy to read.</h2>
                <p>
                  Earthy colours from the park and the costume studio, an expressive serif for
                  storytelling, and a calm sans-serif for everything people need to read.
                </p>
              </div>

              <ul className="swatches" id="swatches">
                {SWATCH_DATA.map(([name, hex, role, chipText, pairFg, pairNote]) => {
                  const isOnParchment =
                    name === 'Forest Canopy' ||
                    name === 'Moss Slate' ||
                    name === 'Ochre Light';
                  let ratio = null;
                  if (pairFg) {
                    const bg = isOnParchment ? '#FAF7F0' : hex;
                    const fg = isOnParchment ? hex : pairFg;
                    const value = contrastRatio(fg, bg);
                    const lvl =
                      value >= 7
                        ? 'AAA'
                        : value >= 4.5
                          ? 'AA'
                          : value >= 3
                            ? 'AA large'
                            : 'decorative';
                    ratio = {
                      text: `${value.toFixed(1)}:1 ${lvl} · ${pairNote}`,
                      warn: value < 4.5,
                    };
                  }
                  return (
                    <li className="sw" key={name}>
                      <span className="chip" style={{ background: hex, color: chipText }}>
                        Aa
                      </span>
                      <span className="info">
                        <b>{name}</b>
                        <code>{hex}</code>
                        <span>{role}</span>
                        {ratio ? (
                          <span className={`ratio${ratio.warn ? ' warn' : ''}`}>
                            {ratio.text}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="typespec">
                <div>
                  <small>Display · Cinzel Decorative · Hero 52/36px</small>
                  <span className="folk">Festa Botanica</span>
                </div>
                <div>
                  <small>Body and UI · Plus Jakarta Sans · 16px / 1.6</small>
                  <span className="sans">
                    Bring your hands and your curiosity. We&apos;ll teach you to stitch, carry and
                    play.
                  </span>
                </div>
              </div>

              <div className="kit">
                <div>
                  <h3>Buttons · 30px pill radius</h3>
                  <div className="btnrow">
                    <button className="kbtn" type="button">
                      Volunteer / Join In
                    </button>
                    <button className="kbtn ghost" type="button">
                      Support Our Mission
                    </button>
                  </div>
                  <h3 style={{ marginTop: '22px' }} id="chipsT">
                    Volunteer role chips · multi-select
                  </h3>
                  <div className="chips" role="group" aria-labelledby="chipsT">
                    {ROLES.map((role) => (
                      <button
                        key={role}
                        type="button"
                        aria-pressed={selectedRoles.includes(role)}
                        onClick={() => toggleRole(role)}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                  <p className="selnote" id="selnote" aria-live="polite">
                    Selected: {selectedRoles.length ? selectedRoles.join(', ') : 'none'}
                  </p>
                </div>

                <div>
                  <h3>Progressive disclosure · FAQ accordion</h3>
                  <div className="acc">
                    <details open>
                      <summary>Do I need any experience?</summary>
                      <p>Example content: no. Every workshop starts with the basics.</p>
                    </details>
                    <details>
                      <summary>How much time does it take?</summary>
                      <p>
                        Example content: drop in for a single session or join for the season.
                      </p>
                    </details>
                    <details>
                      <summary>Where do we meet?</summary>
                      <p>MacGregor Playground, 346 Lansdowne Ave, Toronto.</p>
                    </details>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="block" id="before-after" aria-labelledby="baT">
            <div className="wrap">
              <div className="head">
                <p className="label">06 / Final solution</p>
                <h2 id="baT">From &quot;paused&quot; to &quot;come walk with us&quot;.</h2>
                <p>Drag the handle, or focus it and use the arrow keys.</p>
              </div>

              <div className="compare" id="cmp" style={{ '--pos': `${comparePos}%` }}>
                <div className="pane before" id="paneBefore">
                  <img
                    src="/images/botanicus/before-home.webp"
                    alt="Before: a faint uppercase title over a photo and a short administrative paragraph."
                    width={1024}
                    height={640}
                  />
                </div>
                <div className="pane after" id="paneAfter">
                  <img
                    src="/images/botanicus/after-home.webp"
                    alt="The redesigned Botanicus home page: the headline Art You Walk With over a photo of performers in the park."
                    width={1024}
                    height={640}
                    loading="lazy"
                  />
                </div>
                <span className="tagc" style={{ left: '14px' }}>
                  Before
                </span>
                <span className="tagc" style={{ right: '14px' }}>
                  After
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={comparePos}
                  onChange={(e) => setComparePos(Number(e.target.value))}
                  id="cmpRange"
                  aria-label="Compare home pages. Before: a faint uppercase title over a photo and a short administrative paragraph. After: the headline Art You Walk With over a photo with a dark overlay."
                  aria-valuetext={`${comparePos}% after, ${100 - comparePos}% before`}
                />
                <div className="handle">
                  <span className="knob" aria-hidden="true">
                    ⇆
                  </span>
                </div>
              </div>
              <p className="caption" id="cmpCap">
                Home page: legacy site (left) and the live redesign (right).
              </p>

              <div className="pairs">
                <figure className="pair2">
                  <figcaption>
                    <h3>History → About</h3>
                    <p>
                      A text wall with 50+ names became a four-step timeline and a tribute to
                      founder Kristen Fahrig.
                    </p>
                  </figcaption>
                  <div className="two">
                    <div>
                      <span className="tagb">Before</span>
                      <img
                        src="/images/botanicus/before-history.webp"
                        alt="Legacy History page: long unbroken paragraphs of small text."
                        width={900}
                        height={937}
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <span className="tagb now">After</span>
                      <img
                        src="/images/botanicus/after-about.webp"
                        alt="New About page: a vertical timeline from 2003 to today, then a card honouring Kristen Fahrig, 1957 to 2017."
                        width={900}
                        height={885}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </figure>

                <figure className="pair2">
                  <figcaption>
                    <h3>Contact → Let&apos;s Chat</h3>
                    <p>
                      Highway map screenshots and a loose email became one form that asks how
                      you&apos;d like to take part: volunteer, artist, donate or host.
                    </p>
                  </figcaption>
                  <div className="two">
                    <div>
                      <span className="tagb">Before</span>
                      <img
                        src="/images/botanicus/before-contact.webp"
                        alt="Legacy Contact page: a satellite photo header, two sentences and a zoomed-out map screenshot."
                        width={897}
                        height={1024}
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <span className="tagb now">After</span>
                      <img
                        src="/images/botanicus/after-contact.webp"
                        alt="New Contact page: a Let's Chat form with name, email, a participation choice and a message."
                        width={900}
                        height={598}
                        loading="lazy"
                      />
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </section>

          <section className="block" id="impact" aria-labelledby="outT">
            <div className="wrap">
              <div className="head">
                <p className="label">07 / Impact &amp; results</p>
                <h2 id="outT">A site that looks as alive as the ensemble.</h2>
              </div>
              <figure className="quote" style={{ margin: 0 }}>
                <blockquote>
                  <p>
                    “Ashdeep was exceptional to work with! She quickly grasped our vision and
                    provided brilliant suggestions to modernize and update our website. She was
                    especially thoughtful and sensitive to our accessibility needs, ensuring the
                    site is easy to navigate, fast, and fully accommodating for neurodivergent and
                    visually impaired visitors. Her attention to detail was fastidious, and the
                    final result exceeded all our expectations. Highly recommended!”
                  </p>
                </blockquote>
                <figcaption>
                  <span className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>{' '}
                  <strong>Lorraine Maltese</strong>, Artistic Director, Botanicus Art Ensemble ·
                  Google review
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="block" id="reflection" aria-labelledby="refT">
            <div className="wrap">
              <div className="head">
                <p className="label">08 / Reflection</p>
                <h2 id="refT">Designing for uncertainty.</h2>
              </div>
              <div className="reflect" style={{ marginTop: 0 }}>
                <div>
                  <h3>What I learned</h3>
                  <p>
                    When a client can&apos;t give you dates or photos, design for the uncertainty
                    instead of hiding it. A &quot;Season in Creation&quot; status and reels-first
                    layout turned two gaps into reasons to follow along.
                  </p>
                </div>
                <div>
                  <h3>What I&apos;d do next</h3>
                  <p>
                    Track sign-ups by intent from the multi-intent contact form, and run a short
                    test with a first-time visitor and a funder to check they find their path within
                    60 seconds.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="botanicus-footer">
        <div className="wrap">
          Case study by Ashdeep Kaur Sehmbi · Botanicus Art Ensemble, Toronto · botanicusart.com
        </div>
      </footer>
    </div>
  );
}
