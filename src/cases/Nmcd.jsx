import Count from '../components/Count.jsx';
import ScrollRace from '../components/ScrollRace.jsx';
import { Findings, Notes, Pins, Screens, Versions } from '../components/process.jsx';
import { Decision, Problem, Process, Result, Shot, Solution, Step } from './blocks.jsx';

const OLD = '/images/nmcd/w-mob-before.webp';
const beats = [
  { line: 'You’re on your phone between meetings. Can this company train your team?', src: OLD, focus: '50% 0%', mood: 'curious', alt: 'The top of the old mobile page.' },
  { line: 'You scroll. And scroll.', src: OLD, focus: '50% 45%', mood: 'unsure', alt: 'The middle of the old mobile page, with card after card.' },
  { line: 'Eleven screens later, you’ve forgotten the question.', src: OLD, focus: '50% 100%', mood: 'dizzy', alt: 'The end of the old mobile page.' },
];

export default function Nmcd() {
  return (
    <>
      <Problem beats={beats} frame="phone" />
      <Process lead="Look, ask, change, repeat.">
        <Step title="I audited the page" text="Eleven findings across desktop and mobile. Here are four from the first screen.">
          <Pins
            src="/images/nmcd/w-before-top.webp"
            alt="The original NMCD home page, with four numbered findings."
            ratio="900 / 560"
            pins={[
              { x: 17, y: 7, text: 'The logo gets lost in the header.' },
              { x: 80, y: 13, text: 'Menu links are packed together, with no clear hover.' },
              { x: 11, y: 62, text: 'The framed circle photo feels heavy and dated.' },
              { x: 95, y: 74, text: 'Two buttons with the same weight. Which comes first?' },
            ]}
          />
        </Step>
        <Step title="I set up a small system" text="Colours, type and an 8-point grid in Figma, so every later fix matched.">
          <Shot src="/images/nmcd/ds-style.webp" w={900} h={705} alt="The colour and type pages from the design system: navy, white, lavender and black, with heading, body and button styles." />
          <Shot src="/images/nmcd/ds-cards.webp" w={900} h={609} alt="Testimonial and service card components from the design system." />
        </Step>
        <Step title="I watched four people use it" text="Four tasks each on a Figma prototype, thinking out loud.">
          <Notes notes={['Where do I contact her?', 'I’m looking for evidence.', 'Images look a bit blurry.', 'I can’t see the text clearly.']} />
        </Step>
        <Step title="Then I changed it again" text="Three fixes came straight from the test. One is still open.">
          <Findings
            caption="From my usability testing report"
            rows={[
              ['People mixed up “Request Proposal” and “Book a Strategy Call”', 'High', 'Still open. The page has two buttons, so this is my next test.'],
              ['No contact details in the footer', 'Medium', 'Added a footer with contact details and links.'],
              ['Italics in Services were hard to read', 'Medium', 'Removed the italics and bolded the key lines.'],
              ['Photos looked blurry', 'Medium', 'Replaced them with sharp cut-outs.'],
            ]}
          />
          <Versions
            ratio="900 / 562"
            versions={[
              { name: 'Original', src: '/images/nmcd/w-before-top.webp', alt: 'The original hero with a framed circle photo.', note: 'A small logo and a heavy circular frame.' },
              { name: 'After the audit', src: '/images/nmcd/w-audit-top.webp', alt: 'The hero after the audit, with a rectangular photo.', note: 'A bigger logo, more room in the menu and a plain photo.' },
              { name: 'After testing', src: '/images/nmcd/w-hero.webp', alt: 'The hero after testing, with a cut-out photo on navy.', note: 'A sharper, cut-out photo, after a tester said images looked blurry.' },
            ]}
          />
        </Step>
      </Process>
      <Solution>
        <Decision title="Count the screens" text="Both pages on the same phone (390 by 844), cut at every screen.">
          <Screens title="Old page" src="/images/nmcd/w-mob-before.webp" height={8908} />
          <Screens title="My redesign" src="/images/nmcd/w-mob-after.webp" height={3335} />
        </Decision>
        <Decision layout="side" title="Swipe, don’t scroll" text="Swipeable services, smaller photos, tighter testimonials.">
          <ScrollRace />
        </Decision>
        <Decision
          layout="side"
          title="Make a money form feel safe"
          text="I evaluated Higher Heights, a tool that gives people a snapshot of their finances. In my sample redesign, you see how long it takes, the phone number is optional and the privacy note sits right by the button."
        >
          <Shot className="shot-form" src="/images/nmcd/money-form.webp" w={578} h={638} alt="My sample form for a financial snapshot, with a time estimate, an optional phone field and a privacy note under the button." />
        </Decision>
        <Decision
          layout="flip"
          title="Then I taught founders to spot it"
          text={
            <>
              A one-hour workshop, co-run with NMCD’s founder.{' '}
              <a href="https://drive.google.com/file/d/1oKbcXzZyit8qNYeh8r_ex0ZiuOotGDqg/view" target="_blank" rel="noopener noreferrer">
                See the slides
              </a>
            </>
          }
        >
          <Shot src="/images/nmcd/s01.webp" w={900} h={507} alt="Title slide: UX Workshop, Building Your Digital Home, UX for Landing Pages." />
        </Decision>
      </Solution>
      <Result
        stat={<><Count to={4.8} /> out of 5</>}
        lead="The average rating from my usability test."
        text="Four people is a small group, so I read it as a good sign, not final proof. They called the brand “regal,” “commanding” and “trustworthy.”"
        quote="I watched her grow beyond simply completing UX design tasks into thinking more strategically."
        by="Nik-Keisha Moodie, founder of NMCD Inc."
        learned="The same problems showed up on every site. Fixing the system, then teaching it, went further than fixing one page."
        next="Test one clear hero button. Testers still hesitated between two."
      />
    </>
  );
}
