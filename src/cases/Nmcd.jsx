import Count from '../components/Count.jsx';
import ScrollRace from '../components/ScrollRace.jsx';
import { Decision, Problem, Result, Shot, Solution } from './blocks.jsx';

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
      <Solution>
        <Decision layout="side" title="Swipe, don’t scroll" text="Swipeable services, smaller photos, tighter testimonials.">
          <ScrollRace />
        </Decision>
        <Decision title="“Where do I contact her?”" text="Testers kept looking in the footer. So I put the answer there.">
          <Shot src="/images/nmcd/new-footer.webp" w={900} h={240} alt="The new footer, with contact details, quick links and social icons on navy." />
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
        lead="How testers rated it for ease of use."
        text="Four people tried it. They called it “regal,” “commanding” and “trustworthy.”"
        quote="I watched her grow beyond simply completing UX design tasks into thinking more strategically."
        by="Nik-Keisha Moodie, founder of NMCD Inc."
        next="Test one clear hero button. Testers still hesitated between two."
      />
    </>
  );
}
