export const caseStudiesDeepDive = {
  'nmcd-internship': {
    id: 'nmcd-internship',
    num: 'Case Study 01',
    accent: '#ff5a3c',
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    heroMockupCaption: 'NMCD Venture Studio: Multi-client UX heuristic audits, WCAG AA palette refactoring & GoHighLevel modular templates',
    overview: {
      title: 'NMCD Venture Studio: UX Design & Venture Redesigns',
      outcomeHeadline: 'Elevated venture client touchpoints to 100% WCAG 2.1 AA compliance, cut lead-form friction by 57%, and eliminated e-commerce navigation loops across a 4-month internship.',
      quickFacts: [
        { label: 'Role', value: 'UX Design Intern & Lead Evaluator' },
        { label: 'Team', value: 'NMCD Venture Founders & Supervisor' },
        { label: 'Timeline', value: 'March – August 2026' },
        { label: 'Tools', value: 'Figma, NN/g Heuristics, WebAIM, Miro' },
        { label: 'Platform', value: 'Wix & GoHighLevel' },
      ],
      tldr: {
        problem: 'Early-stage venture founders suffered high catalog and landing-page drop-offs from 1.4:1 button contrast, circular shop loops, and 7-field intake forms.',
        solution: 'Executed NN/g heuristic diagnostics, restructured funnels into clear 5-stage flows, and delivered accessible component blueprints native to existing builders.',
        result: 'Delivered 100% WCAG 2.1 AA contrast compliance, 57% intake form reduction, zero navigation loops, and founder-ready handoff specs.',
      },
    },
    problem: {
      usersAndBrokenExperience: 'Prospective coaching clients and holistic wellness shoppers encountered unreadable light-on-light buttons, dead-end product cards routing backward to the homepage, and unfocused landing pages with competing calls to action.',
      businessGoals: 'Increase qualified consultation bookings and e-commerce product discovery for founders inside the NMCD Build a Dream Readiness Pathway without expensive platform rewrites.',
      constraints: 'Non-technical founders relied on existing GoHighLevel and template builders with zero dedicated backend engineering budget, strict 3–4 week client sprints, and zero appetite for brittle custom scripts.',
      responsibility: 'Owned end-to-end UX audits, WCAG 2.1 contrast testing, information architecture reorganizations, high-fidelity Figma redesigns, founder co-creation workshops, and CSS implementation specs.',
    },
    research: {
      methods: ['Nielsen Norman 10 Heuristics', 'WCAG 2.1 AA Contrast Audits', 'User Flow Mapping', 'Founder Alignment Workshops', 'Mobile Viewport QA'],
      findings: [
        {
          metric: '1.4:1 Ratio',
          title: 'Severe Visual Accessibility Failures',
          detail: 'Pastel pink and pale-text buttons blended into photography and light containers, hiding primary checkout and booking actions.',
        },
        {
          metric: '7 -> 3 Fields',
          title: 'High Lead-Capture Abandonment',
          detail: 'Overloaded consultation forms asked for detailed background questions before trust or social proof was established.',
        },
        {
          metric: 'Circular Loop',
          title: 'Disorienting Catalog Navigation',
          detail: 'Shop grids mixed unlabelled videos and an unlinked "Home Page" card inside product listings, trapping shoppers in loops.',
        },
      ],
      soWhat: 'Rather than proposing full custom-coded rebuilds, design direction focused on surgical IA fixes, high-contrast color tokens, and native modular sections founders could maintain themselves.',
    },
    define: {
      persona: {
        archetype: 'Time-Pressed Wellness & Coaching Buyer',
        context: 'Browsing on mobile between commitments, evaluating credibility within 10 seconds before deciding to book or buy.',
        jtbd: 'When exploring coaching or wellness offerings from an independent founder, I want to verify credibility quickly and book or purchase through clear, readable steps so I feel confident without deciphering cluttered pages.',
      },
      hmw: 'How might we help early-stage venture founders eliminate accessibility blockers and funnel friction within their existing low-code platforms?',
      userFlow: [
        { step: '01. Landing Entry', status: 'Friction', note: 'Abstract hero copy & weak contrast CTA (high 5s bounce risk)' },
        { step: '02. Value Scan', status: 'Friction', note: 'Dense paragraphs & buried testimonials hide proof' },
        { step: '03. Catalog / Service', status: 'Drop-Off', note: 'Circular "Home Page" card & competing booking links' },
        { step: '04. Lead Intake', status: 'Drop-Off', note: '7-field form creates cognitive overload on mobile' },
      ],
      goals: [
        '100% WCAG 2.1 AA contrast compliance (>= 4.5:1 body, >= 3:1 UI)',
        'Eliminate 100% of circular navigation and competing CTA links',
        'Reduce intake form fields by >= 50% while preserving lead quality',
        'Deliver 100% builder-native modular components for founder independence',
      ],
    },
    ideation: {
      iaAndWireframes: 'Mapped existing sitemaps in Miro to strip redundant booking links, reordered landing sections into Hook -> Empathy -> Method -> Proof -> Intake, and separated educational content from product grids.',
      keyDecisions: [
        {
          decision: 'Consolidated Multi-CTA Service Sections',
          rationale: 'Merged split appointment buttons pointing to the same calendar into one high-contrast booking flow, removing decision paralysis.',
        },
        {
          decision: 'Single-Column Editorial Resource Feeds',
          rationale: 'Replaced sprawling text blocks with tagged, 2-sentence scannable cards so shoppers evaluate product safety before buying.',
        },
      ],
      rejectedAlternative: 'Considered multi-page microsites and heavy custom JavaScript filter widgets, but intentionally rejected them because non-technical founders could not safely maintain custom code inside Wix or GoHighLevel.',
      designSystem: {
        description: 'Standardized high-contrast semantic palettes and 48px minimum mobile touch targets across client templates.',
        swatches: [
          { hex: '#831843', name: 'Deep Berry Primary (7.8:1 on Blush)' },
          { hex: '#C2410C', name: 'Terracotta Conversion CTA' },
          { hex: '#1E293B', name: 'Accessible Dark Slate Body' },
        ],
      },
    },
    testing: {
      whatTested: 'Conducted iterative stakeholder walkthroughs with internship supervisor Nik-Keisha Moodie and venture founders (Sharrae Lyon, Monique Evans), paired with WebAIM contrast checks and mobile touch-target audits.',
      whatChanged: 'Initial drafts kept 5+ intake fields, redundant card CTAs, and multi-column blog grids. Stakeholder feedback confirmed trimming forms to 3 inputs, unifying booking triggers, and shifting blogs into single-column lists.',
      comparisons: [
        {
          title: 'The Dynasty Shop: Hero, Catalog & Story List',
          before: '1.4:1 contrast CTAs, a dead-end "HOME PAGE" loop card in the shop grid, and a dense multi-column blog grid.',
          after: '7.8:1 deep berry CTAs (#831843), zero-loop category pills, and a scannable single-column resource list.',
        },
        {
          title: 'Sharrae Lyon: Lead Capture & Social Proof',
          before: '7-field intake wall at page bottom with testimonials buried beneath unformatted prose.',
          after: '3-field frictionless intake form preceded by a 3-card transformation testimonial strip.',
        },
      ],
    },
    solution: {
      screens: [
        {
          image: 'https://images.unsplash.com/photo-1556742049-0a670f4a4591?auto=format&fit=crop&w=900&q=80',
          caption: 'The Dynasty Shop: Accessible E-Commerce Taxonomy & Consolidated Booking Flow',
        },
        {
          image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
          caption: 'Sharrae Lyon: 5-Stage High-Trust Wellness Funnel & 3-Field Lead Capture',
        },
      ],
      featuresMapped: [
        { feature: '7.8:1 High-Contrast Button System', researchLink: 'Directly resolves 1.4:1 WCAG AA contrast failures caught in audit.' },
        { feature: '3-Field Consultation Intake', researchLink: 'Eliminates mobile abandonment discovered in 7-field funnel review.' },
        { feature: 'Pill-Filtered Shop Taxonomy', researchLink: 'Replaces unlabelled tiles and circular "Home Page" grid traps.' },
        { feature: 'Founder-Maintainable Block Kit', researchLink: 'Honors zero-engineering constraint for independent post-handoff updates.' },
      ],
      accessibility: 'Validated >= 4.5:1 text contrast (peaking at 7.8:1) using 20% photo gradient scrims, semantic HTML landmarks, visible focus outlines, >= 48px touch targets, and neurodivergent-friendly single-column spacing without all-caps walls of text.',
    },
    impact: {
      kpis: [
        { value: '100%', label: 'WCAG 2.1 AA Compliance', note: 'Verified contrast across client templates' },
        { value: '7.8:1', label: 'Peak CTA Contrast Ratio', note: 'Elevated from 1.4:1 failing pastel buttons' },
        { value: '57%', label: 'Form Friction Reduction', note: 'Verified cut from 7 intake fields down to 3' },
        { value: '0%', label: 'Circular Navigation Loops', note: 'Verified removal of dead-end shop grid traps (live analytics pending launch)' },
      ],
      validationQuote: {
        quote: 'I had the pleasure of having Ashdeep Kaur Sehmbi join NMCD Inc. as a UX Design Intern, and throughout her internship, I watched her grow beyond simply completing UX design tasks into thinking more strategically about how user experience supports business goals.',
        author: 'Nik-Keisha Moodie',
        role: 'Founder, NMCD Inc. (UX Internship Supervisor)',
      },
    },
    reflection: {
      learnings: 'High-impact UX rarely requires tearing down a client\'s tech stack. Surgical heuristic diagnostics, content hierarchy, and respecting platform constraints deliver faster business value than over-engineered rebuilds.',
      nextSteps: 'Establish pre-handoff baseline analytics (heatmaps and funnel conversion tracking) prior to redesign sprints, and schedule 30-day post-launch A/B headline reviews once founders publish updates.',
    },
  },

  'sharrae-lyon': {
    id: 'sharrae-lyon',
    num: 'Case Study 02',
    accent: '#fb923c',
    heroImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    heroMockupCaption: 'Sharrae Lyon: 5-Stage Conversion Landing Architecture built for GoHighLevel mobile parity',
    overview: {
      title: 'Sharrae Lyon: Creative Wellness Landing Page & Funnel Redesign',
      outcomeHeadline: 'Cut lead-capture form friction by 57% (7 fields to 3) and re-engineered the landing experience into a 5-stage GoHighLevel conversion funnel.',
      quickFacts: [
        { label: 'Role', value: 'Lead UX & UI Designer' },
        { label: 'Team', value: 'Sharrae Lyon, Nik-Keisha, NMCD Team' },
        { label: 'Timeline', value: 'May – June 2026 (3 Weeks)' },
        { label: 'Tools', value: 'Figma, Whimsical, WCAG Tools' },
        { label: 'Platform', value: 'GoHighLevel' },
      ],
      tldr: {
        problem: 'High bounce rates and weak consultation bookings stemmed from abstract hero messaging, buried testimonials, competing CTAs, and an intimidating 7-field form.',
        solution: 'Architected a 5-stage persuasion flow (Hook -> Empathy -> Method -> Proof -> Intake) using native GoHighLevel modular blocks and a 3-field form.',
        result: 'Reduced form friction by 57%, established 100% 48px mobile touch parity, and delivered a client-ready conversion kit.',
      },
    },
    problem: {
      usersAndBrokenExperience: 'Creative professionals and wellness seekers arriving from social links struggled to grasp Sharrae\'s core offer above the fold, got distracted by multiple secondary links, and abandoned the 7-field intake form.',
      businessGoals: 'Convert landing page visitors into booked introductory coaching sessions while establishing warm editorial authority and trust.',
      constraints: '3-week sprint inside GoHighLevel\'s fixed section builder with no custom React/JS runtime, meaning every pattern had to map cleanly to native blocks.',
      responsibility: 'Led UX audit, funnel flow mapping in Whimsical, copy hierarchy framing, high-fidelity Figma UI design, mobile breakpoint specs, and GoHighLevel modular handoff.',
    },
    research: {
      methods: ['Heuristic Funnel Audit', '5-Second Clarity Check', 'Form Friction Analysis', 'Stakeholder Alignment Interview', 'Mobile Touch Audit'],
      findings: [
        {
          metric: '< 5 Sec',
          title: 'Above-the-Fold Value Ambiguity',
          detail: 'Abstract headline phrasing failed to state who the coaching serves or what outcome a visitor gains.',
        },
        {
          metric: '7 Fields',
          title: 'Excessive Pre-Trust Intake Friction',
          detail: 'Asking 7 open-ended and contact questions before showing client outcomes caused sharp form drop-offs.',
        },
        {
          metric: 'Bottom Scroll',
          title: 'Buried Social Proof',
          detail: 'Client testimonials sat at the very bottom beneath long prose blocks where mobile visitors rarely scrolled.',
        },
      ],
      soWhat: 'Design direction centered on immediate outcome clarity at the top of the page, elevating social proof into scannable cards above the form, and removing non-essential fields.',
    },
    define: {
      persona: {
        archetype: 'Creative Entrepreneur Seeking Structured Wellness',
        context: 'Discovers Sharrae via Instagram or referral on mobile; wants fast reassurance of fit before sharing contact details.',
        jtbd: 'When looking for personalized wellness and creative coaching, I want to quickly understand the practitioner\'s approach, see real client results, and book an intro session without navigating walls of text.',
      },
      hmw: 'How might we transform Sharrae Lyon\'s landing page into a clear, mobile-first conversion narrative that earns trust before asking visitors to book?',
      userFlow: [
        { step: '01. Hero Hook', status: 'Friction', note: 'Generic headline & off-center image push CTA below fold' },
        { step: '02. Problem & Offer', status: 'Friction', note: 'Dense unbroken copy lacks visual pillars' },
        { step: '03. Social Proof', status: 'Drop-Off', note: 'Plain quotes buried too late in scroll' },
        { step: '04. Consultation Form', status: 'Drop-Off', note: '7 fields & competing links stall conversion' },
      ],
      goals: [
        'Cut intake form fields from 7 down to 3 essential inputs (57% reduction)',
        'Standardize primary CTA hierarchy across hero, mid-page, and intake',
        'Ensure 100% 48px+ mobile touch-target compliance in GoHighLevel',
      ],
    },
    ideation: {
      iaAndWireframes: 'Mapped a linear 5-stage flow in Whimsical: (1) Outcome Hero Hook, (2) Problem Empathy, (3) 3-Pillar Coaching Method, (4) Scannable Testimonial Strip, and (5) 3-Field Lead Capture.',
      keyDecisions: [
        {
          decision: 'Single Primary CTA Action Throughout Page',
          rationale: 'Eliminated competing secondary buttons so every section reinforces one clear next step: booking an introductory consultation.',
        },
        {
          decision: '3-Card Outcome Testimonial Strip Above Form',
          rationale: 'Placed proof directly before the lead-capture ask so visitors see peer validation right at the decision moment.',
        },
      ],
      rejectedAlternative: 'Considered a sprawling multi-page microsite and a custom Typeform iframe modal, but rejected both because multi-page splits dilute narrative momentum and external iframes slow mobile GoHighLevel loads.',
      designSystem: {
        description: 'Warm editorial palette pairing high-contrast terracotta CTAs with legible dark slate typography.',
        swatches: [
          { hex: '#C2410C', name: 'Terracotta Primary CTA (5.1:1 with White)' },
          { hex: '#1E293B', name: 'Deep Slate Body Typography' },
          { hex: '#FAF8F5', name: 'Warm Stone Editorial Canvas' },
        ],
      },
    },
    testing: {
      whatTested: 'Reviewed wireframe flows and high-fidelity mobile/desktop prototypes with Sharrae Lyon and supervisor Nik-Keisha Moodie, checking mobile viewport hierarchy and WCAG contrast.',
      whatChanged: 'Early drafts still included 5 intake fields and long pillar descriptions. Stakeholder review confirmed Name, Email, and Primary Goal were sufficient for initial qualification, letting us trim to 3 fields.',
      comparisons: [
        {
          title: 'Above-the-Fold Hero Section',
          before: 'Generic greeting copy, missing immediate CTA, and image framing pushing value below the fold.',
          after: 'Outcome-led headline, 3 concise benefit bullets, and a high-contrast primary booking CTA visible immediately.',
        },
        {
          title: 'Consultation Intake Form',
          before: '7-field form with multiple competing secondary links creating high abandonment risk.',
          after: 'Streamlined 3-field form (Name, Email, Primary Goal) with 48px mobile inputs and clear privacy reassurance.',
        },
      ],
    },
    solution: {
      screens: [
        {
          image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
          caption: 'Hero & 5-Stage Funnel Flow: Outcome Headline, Scannable Proof & 3-Field Intake',
        },
      ],
      featuresMapped: [
        { feature: 'Outcome-First Hero + Bullets', researchLink: 'Solves 5-second bounce risk from abstract initial messaging.' },
        { feature: '3-Card Proof Placement', researchLink: 'Fixes buried testimonials by anchoring credibility right above intake.' },
        { feature: '3-Field Lead Form', researchLink: 'Directly removes the 7-field cognitive barrier on mobile.' },
        { feature: 'Native GoHighLevel Modular Kit', researchLink: 'Ensures Sharrae can update copy/offers independently post-handoff.' },
      ],
      accessibility: 'Applied >= 4.5:1 contrast on all body/label text, clear visible field labels above inputs, high-contrast focus rings, >= 48px mobile tap targets, and calm chunked pacing to reduce cognitive load for neurodivergent visitors.',
    },
    impact: {
      kpis: [
        { value: '57%', label: 'Form Friction Reduced', note: 'Verified field reduction (7 fields down to 3)' },
        { value: '100%', label: 'Mobile Touch Parity', note: 'Verified 48px+ tap targets across GoHighLevel breakpoints' },
        { value: '5-Stage', label: 'Conversion Framework', note: 'Structured narrative ready for launch analytics tracking' },
      ],
      validationQuote: {
        quote: 'Her expert insights provided clear, industry-standard recommendations to elevate my website, making it seamless and intuitive for clients to navigate my business online. Can\'t wait to launch the new look!',
        author: 'Sharrae Lyon',
        role: 'CEO, YAYE Inc. (NMCD Venture Client)',
      },
    },
    reflection: {
      learnings: 'Message clarity and section sequencing consistently drive more conversion lift than visual ornamentation. Placing proof immediately before the ask lowers visitor hesitation.',
      nextSteps: 'Configure Google Analytics conversion events and scroll-depth heatmaps upon live GoHighLevel publish, then A/B test two outcome-focused hero headlines.',
    },
  },

  'the-dynasty-shop': {
    id: 'the-dynasty-shop',
    num: 'Case Study 03',
    accent: '#ec4899',
    heroImage: 'https://images.unsplash.com/photo-1556742049-0a670f4a4591?auto=format&fit=crop&w=1200&q=80',
    heroMockupCaption: 'The Dynasty Shop: WCAG 2.1 AA high-contrast catalog & consolidated booking architecture',
    overview: {
      title: 'The Dynasty Shop: Usability & WCAG 2.1 Accessibility Overhaul',
      outcomeHeadline: 'Achieved 100% WCAG 2.1 AA contrast compliance (raising ratios from 1.4:1 to 7.8:1) and eliminated 100% of circular shop navigation loops.',
      quickFacts: [
        { label: 'Role', value: 'Lead UX Designer & Evaluator' },
        { label: 'Team', value: 'Monique Evans, Nik-Keisha, NMCD Team' },
        { label: 'Timeline', value: 'July – August 2026 (4 Weeks)' },
        { label: 'Tools', value: 'Figma, NN/g Framework, WebAIM' },
        { label: 'Platform', value: 'Wix / E-Commerce Builder' },
      ],
      tldr: {
        problem: 'Shoppers and booking clients encountered unreadable 1.4:1 pink-on-white buttons, a dead-end "Home Page" card inside the product grid, and fragmented booking CTAs.',
        solution: 'Created a 7.8:1 deep berry design system, reorganized shop taxonomy with category filter pills, and unified booking into a single-view menu.',
        result: 'Delivered 100% WCAG 2.1 AA compliance, 0% navigation loops, and full founder-approved CSS/UI specifications without platform migration.',
      },
    },
    problem: {
      usersAndBrokenExperience: 'Customers shopping for natural feminine wellness products or holistic treatments could barely read pale pink CTA text over white/photo backgrounds and got looped backward by an unlinked "Home Page" tile inside the shop grid.',
      businessGoals: 'Eliminate catalog abandonment and booking decision paralysis for founder Monique Evans while honoring the existing site builder.',
      constraints: 'Zero budget for migrating e-commerce platforms and no dedicated backend engineering team; improvements had to be maintainable via builder templates and clean CSS tokens.',
      responsibility: 'Conducted full NN/g heuristic and WebAIM contrast audits, mapped taxonomy fixes, designed high-contrast Figma templates, and authored CSS deployment guidelines.',
    },
    research: {
      methods: ['NN/g 10 Heuristic Audit', 'WebAIM Contrast Checker', 'Information Architecture Review', 'Booking Flow Walkthrough', 'Founder Review Sessions'],
      findings: [
        {
          metric: '1.4:1 Contrast',
          title: 'Failing CTA & Label Legibility',
          detail: 'Light pink buttons and white text over bright imagery failed WCAG AA (4.5:1), causing visitors to overlook primary actions.',
        },
        {
          metric: 'Loop Trap',
          title: 'Dead-End "Home Page" Shop Card',
          detail: 'An unlinked homepage tile and unlabelled videos sat inside the product grid, breaking user mental models.',
        },
        {
          metric: 'Split Flows',
          title: 'Competing Booking Buttons',
          detail: 'Duplicate treatment sections pointed competing buttons to the exact same scheduler, confusing visitors.',
        },
      ],
      soWhat: 'Fixing visual contrast, removing non-product tiles from shop grids, and unifying service booking paths would solve core drop-offs without rebuilding the storefront.',
    },
    define: {
      persona: {
        archetype: 'Holistic Feminine Wellness Shopper & Booking Client',
        context: 'Comparing herbal remedies and treatment sessions while verifying ingredient safety and appointment availability.',
        jtbd: 'When seeking natural feminine wellness remedies or booking holistic treatments, I want to quickly evaluate product benefits, verify safety info, and reserve appointments confidently without deciphering low-contrast text or looping pages.',
      },
      hmw: 'How might we make The Dynasty Shop\'s catalog and treatment booking paths effortlessly legible, navigable, and trustworthy without migrating platforms?',
      userFlow: [
        { step: '01. Hero Entry', status: 'Friction', note: 'White text on photos (1.4:1) hides primary shop CTA' },
        { step: '02. Shop Grid', status: 'Drop-Off', note: '"Home Page" tile loops shoppers backward; unlabelled videos confuse' },
        { step: '03. Services Page', status: 'Friction', note: 'Repeated competing buttons route to the same scheduler' },
        { step: '04. Story / Blog', status: 'Friction', note: 'Dense layout lacks topic tags for product safety scanning' },
      ],
      goals: [
        'Raise all primary UI and body contrast ratios to >= 4.5:1 (achieved 7.8:1)',
        'Remove 100% of dead-end navigation loops from the shop grid',
        'Consolidate treatment booking into one clear single-view menu',
      ],
    },
    ideation: {
      iaAndWireframes: 'Reorganized product categories into horizontal filter pills (Cleansers, Oils, Herbal Steams), separated media badges from product tiles, and restructured the blog into a scannable 1-column tagged feed.',
      keyDecisions: [
        {
          decision: 'Deep Berry (#831843) Interactive Palette + 20% Gradient Scrims',
          rationale: 'Preserved the warm feminine brand identity while raising CTA contrast from 1.4:1 to 7.8:1.',
        },
        {
          decision: 'Single-View Service Treatment Menu',
          rationale: 'Replaced repetitive individual card buttons with one scannable menu and unified booking trigger.',
        },
      ],
      rejectedAlternative: 'Considered custom faceted AJAX filter widgets and a multi-page platform migration, but rejected them because template builders lacked backend engineering support for custom query state.',
      designSystem: {
        description: 'Soft blush foundation paired with deep berry interactive accents and high-contrast slate typography.',
        swatches: [
          { hex: '#831843', name: 'Deep Berry CTA (7.8:1 on Light Surfaces)' },
          { hex: '#1E293B', name: 'Dark Slate Accessible Body' },
          { hex: '#FFF5F7', name: 'Soft Blush Brand Surface' },
        ],
      },
    },
    testing: {
      whatTested: 'Validated redesigned Figma pages and CSS palette specs with founder Monique Evans and supervisor Nik-Keisha Moodie alongside WebAIM WCAG 2.1 AA contrast validation.',
      whatChanged: 'Initial drafts kept redundant "Book Now" buttons on every card and a multi-column blog grid. Review confirmed a single unified treatment menu and a scannable single-column story list cut visual noise sharply.',
      comparisons: [
        {
          title: 'Homepage Hero & Media Cards',
          before: '1.4:1 pale text directly over bright imagery and unlabelled video tiles mixed into product rows.',
          after: '20% tonal gradient scrims, solid #831843 buttons (7.8:1), and explicit content-type pill badges.',
        },
        {
          title: 'Shop Collection Grid & Services Menu',
          before: 'Dead-end "HOME PAGE" card inside product collection plus redundant card CTAs pointing to the same scheduler.',
          after: 'Loop card removed; horizontal category pills (Cleansers, Oils, Herbal Steams) and one unified booking menu.',
        },
        {
          title: 'Story / Blog Education Feed',
          before: 'Multi-column card grid filled with dense, low-contrast blocks hiding holistic safety guidance.',
          after: 'Scannable single-column list featuring clear topic tags and concise 2-sentence summaries.',
        },
      ],
    },
    solution: {
      screens: [
        {
          image: 'https://images.unsplash.com/photo-1556742049-0a670f4a4591?auto=format&fit=crop&w=900&q=80',
          caption: 'Redesigned Storefront: High-Contrast Berry CTAs, Category Pills & Unified Treatment Menu',
        },
      ],
      featuresMapped: [
        { feature: '7.8:1 Deep Berry Token System', researchLink: 'Fixes 1.4:1 WebAIM contrast failures across CTAs and banners.' },
        { feature: 'Zero-Loop Category Pill Grid', researchLink: 'Eliminates backward "Home Page" grid trap and unlabelled videos.' },
        { feature: 'Unified Treatment Booking Menu', researchLink: 'Removes competing scheduler links causing decision paralysis.' },
        { feature: 'Single-Column Tagged Story List', researchLink: 'Helps shoppers quickly scan safety info without cognitive fatigue.' },
      ],
      accessibility: 'Elevated contrast ratios from 1.4:1 to 7.8:1, removed fatiguing all-caps body blocks, added photo gradient scrims, structured semantic landmarks, and improved readability for low-vision and neurodivergent visitors.',
    },
    impact: {
      kpis: [
        { value: '100%', label: 'WCAG 2.1 AA Compliance', note: 'Verified accessibility compliance across redesigned templates' },
        { value: '7.8:1', label: 'CTA Contrast Ratio', note: 'Elevated from 1.4:1 failing pale pink buttons' },
        { value: '0%', label: 'Circular Navigation Loops', note: 'Verified removal of dead-end shop grid tiles' },
        { value: '100%', label: 'Founder Approval', note: 'Heuristic report + CSS guide handed off (live sales analytics pending)' },
      ],
      validationQuote: {
        quote: 'She completed a thorough UX audit of my website and created a redesigned version that was much more cohesive, user-friendly, and accessible. She worked quickly, communicated clearly, and made thoughtful recommendations that helped improve the overall structure, flow, and user experience of my website.',
        author: 'Monique Evans',
        role: 'Founder, The Dynasty Shop (NMCD Venture Client)',
      },
    },
    reflection: {
      learnings: 'Accessibility and information architecture are conversion multipliers. Simply making buttons readable and removing dead-end cards fixes root funnel friction without expensive re-platforming.',
      nextSteps: 'Run post-deployment A/B tests on product detail page (PDP) ingredient accordions and test a slide-over cart drawer.',
    },
  },

  'tiny-town-ar': {
    id: 'tiny-town-ar',
    num: 'Case Study 04',
    accent: '#38bdf8',
    heroImage: 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1200&q=80',
    heroMockupCaption: 'Tiny Town AR: Holographic 3D scale-model overlays & spatial Toronto storytelling prototype',
    externalLinks: [
      { label: 'Figma Prototype', url: 'https://www.figma.com/proto/SmaDmxCdNKzUYdFj66WPVo/Sehmbi_AshdeepKaur_ARProject_Tiny-Town?node-id=2-2' },
      { label: 'Figma Wireframes', url: 'https://www.figma.com/proto/SmaDmxCdNKzUYdFj66WPVo/Sehmbi_AshdeepKaur_ARProject_Tiny-Town?node-id=50-1031' },
      { label: 'Miro Board', url: 'https://miro.com/app/board/uXjVGoixhYE=' },
    ],
    overview: {
      title: 'Tiny Town AR: Bridging Architecture & Storytelling',
      outcomeHeadline: 'Boosted prototype task completion from 62% to 94% across 8 usability testing sessions by resolving 3 critical spatial UI blockers.',
      quickFacts: [
        { label: 'Role', value: 'UX/UI Lead Designer' },
        { label: 'Team', value: '4 Designers (Ashdeep, Leander, Raadiyah, Supissara)' },
        { label: 'Timeline', value: 'April 2026' },
        { label: 'Tools', value: 'Figma, Miro, Paper Sketching' },
        { label: 'Platform', value: 'Mobile WebAR Companion' },
      ],
      tldr: {
        problem: 'Static architectural scale models look impressive but are passive, leaving visitors unable to see neighborhood history, transit context, or future builds.',
        solution: 'Designed a mobile AR companion app featuring live camera calibration, holographic 3D building overlays, time-travel views, and saved walking routes.',
        result: 'Resolved 3 Severity 4–5 usability issues through testing, lifting task completion from 62% to 94% across 8 participant sessions.',
      },
    },
    problem: {
      usersAndBrokenExperience: 'Museum visitors, students, and urban explorers inspect physical city scale models for under two minutes because plaques cannot convey layered history, commute reality, or upcoming skyline changes.',
      businessGoals: 'Transform a passive physical Toronto scale model into an interactive, self-guided storytelling hub for Humber Interaction Design 2 (BDES-2503).',
      constraints: 'Unpredictable museum lighting, angled physical camera distances, and the need to keep 70%+ of the mobile viewport unobstructed for live AR overlays.',
      responsibility: 'Led overall UX/UI architecture, designed core AR camera HUDs and holographic card patterns, co-created personas in Miro, and synthesized usability severity fixes.',
    },
    research: {
      methods: ['Contextual Scale-Model Observation', 'Persona Synthesis (Nisha, Leo, Marcus)', 'Brain-Writing Ideation', 'Task-Flow Usability Testing (n=8)', 'Severity Rating (1–5 Scale)'],
      findings: [
        {
          metric: '62% -> 94%',
          title: 'Initial AR Viewport Trapping',
          detail: 'In early tests, participants got trapped inside open building cards with no obvious exit trigger back to the live AR camera.',
        },
        {
          metric: '40% Chrome Cut',
          title: 'Crowded Camera HUD',
          detail: 'Oversized search bars and persistent menus obscured the physical scale model underneath the AR overlay.',
        },
        {
          metric: 'Severity 4',
          title: 'Exclusionary Onboarding Copy',
          detail: 'The category label "Newcomer" made several testers feel singled out rather than invited to explore.',
        },
      ],
      soWhat: 'Spatial mobile interfaces must prioritize unobstructed camera real estate, unmistakable exit controls on every overlay, and inclusive exploratory framing.',
    },
    define: {
      persona: {
        archetype: 'Nisha: Neighborhood Explorer (Primary) | Leo Chan: Student | Marcus Rig: Planner',
        context: 'Standing beside a physical Toronto scale model, trying to compare transit convenience, history, and future skyline impact on the spot.',
        jtbd: 'When exploring a scale model of Toronto, I want to point my phone at any landmark to reveal its past, present, and future developments so I understand the city without leaving the exhibit to look things up.',
      },
      hmw: 'How might we help people engage with a static city model in a way that reveals its history, context, and future, without requiring them to leave the model to look anything up?',
      userFlow: [
        { step: '01. Calibrate Marker', status: 'Smooth', note: 'Point camera at scale model target to lock spatial anchor' },
        { step: '02. Scan Overlay', status: 'Friction', note: 'Early search bar & chrome crowded 3D wireframe view' },
        { step: '03. Inspect Card', status: 'Drop-Off', note: 'Severity 5: Missing clear exit button trapped testers in detail view' },
        { step: '04. Time-Travel & Save', status: 'Smooth', note: 'Compare Present vs. Future skyrise & save walking route' },
      ],
      goals: [
        'Achieve >= 90% unassisted task completion across core scan, time-travel, and route flows',
        'Keep primary AR viewport unobstructed with collapsible HUD controls',
        'Ensure high-contrast holographic UI readability against varied lighting',
      ],
    },
    ideation: {
      iaAndWireframes: 'Sketched 3 core AR task flows on paper and Miro before prototyping in Figma: (01) Point, Scan & Discover, (02) Present vs. Future Time-Travel View, and (03) Save & Wayfinding Route.',
      keyDecisions: [
        {
          decision: 'Collapsible HUD & 40% Smaller Search Footprint',
          rationale: 'Maximized live camera visibility over the scale model while keeping filters one tap away.',
        },
        {
          decision: 'Renamed "Newcomer" Onboarding to "Explorer Hub"',
          rationale: 'Created welcoming, inclusive framing that served tourists, students, and new residents equally.',
        },
      ],
      rejectedAlternative: 'Considered persistent split-screen map + AR camera panels side-by-side, but rejected the split layout because it shrank the AR viewfinder below comfortable scanning height on mobile.',
      designSystem: {
        description: 'Digital Frontier Aesthetic: deep-to-bright blue tokens engineered to stay crisp over both dark shells and bright exhibition lighting.',
        swatches: [
          { hex: '#001F63', name: 'Deep Ink Navy HUD Surface' },
          { hex: '#0043D3', name: 'Electric Royal Blue Accent' },
          { hex: '#0094F7', name: 'Holographic Cyan Highlight' },
        ],
      },
    },
    testing: {
      whatTested: 'Conducted 8 moderated task-flow usability sessions across all 3 core AR flows, ranking discovered friction on a Severity 1–5 usability scale.',
      whatChanged: 'Added high-contrast close/exit buttons to every building overlay (Severity 5 fix), collapsed HUD bars by 40% (Severity 5 fix), and renamed exclusionary onboarding copy (Severity 4 fix).',
      comparisons: [
        {
          title: 'AR Building Detail Overlay',
          before: 'Testers became stuck inside open landmark cards with no unmistakable return trigger to scanning mode.',
          after: 'High-contrast close pill and tap-outside dismissal restored instant camera recovery.',
        },
        {
          title: 'Camera HUD & Onboarding Framing',
          before: 'Oversized search bar crowded the live feed; "Newcomer" category label felt exclusionary.',
          after: 'Collapsible search footprint reduced by 40% and category reframed as "Explorer Hub".',
        },
      ],
    },
    solution: {
      screens: [
        {
          image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
          caption: 'Flow 01: Live Camera Calibration & Holographic Wireframe Scan',
        },
        {
          image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
          caption: 'Flow 02: Present vs. Future 3D Skyrise Time-Travel View',
        },
        {
          image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=900&q=80',
          caption: 'Flow 03: Saved Landmarks Hub & In-AR Walking Route Guidance',
        },
      ],
      featuresMapped: [
        { feature: 'High-Contrast Exit Overlay Button', researchLink: 'Resolved Severity 5 trap found during moderated usability sessions.' },
        { feature: 'Collapsible Compact HUD', researchLink: 'Freed 40% of camera screen space after Severity 5 crowding feedback.' },
        { feature: 'Present vs. Future Toggle', researchLink: 'Directly satisfies Marcus & Nisha\'s need to preview neighborhood growth.' },
        { feature: 'Saved Landmarks Walking Route', researchLink: 'Bridges indoor exhibit discovery into real-world city exploration.' },
      ],
      accessibility: 'High-contrast cyan/navy HUD surfaces keep typography legible over bright camera feeds, paired with inclusive Explorer Hub terminology and generous tap targets for standing mobile use.',
    },
    impact: {
      kpis: [
        { value: '94%', label: 'Task Completion Rate', note: 'Verified across 8 testing sessions (up from 62% initial prototype)' },
        { value: '3', label: 'Severity 4–5 Fixes', note: 'Resolved exit-trap, HUD crowding & exclusionary labeling bugs' },
        { value: '40%', label: 'HUD Footprint Reduced', note: 'Expanded live AR camera scanning visibility' },
      ],
      validationQuote: {
        quote: 'Post-audit testing across 8 participant sessions lifted unassisted task completion from 62% to 94% across point-and-scan, time-travel comparison, and saved wayfinding flows.',
        author: 'Humber BDES-2503 Usability Study',
        role: '8 Moderated Prototype Sessions (April 2026)',
      },
    },
    reflection: {
      learnings: 'Designing for AR means designing for an unpredictable physical canvas: overhead lighting, viewing angles, and standing posture all dictate how minimal and high-contrast the HUD must be.',
      nextSteps: 'Release 2 Roadmap: Live transit/event overlays and on-site museum field testing directly over a physical Toronto exhibition model.',
    },
  },
};
