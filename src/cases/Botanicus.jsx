import Compare from '../components/Compare.jsx';
import Swap from '../components/Swap.jsx';
import { work } from '../content.js';
import { Hours, Notes, SiteTree } from '../components/process.jsx';
import { Decision, Problem, Process, Result, Shot, Solution, Step } from './blocks.jsx';

const home = work.find((w) => w.id === 'botanicus-art-ensemble');
const beats = [
  { line: 'You hear about giant puppets parading through a Toronto park. You look them up.', src: '/images/botanicus/before-home.webp', mood: 'curious', alt: 'The old home page, with a faint title over a photo.' },
  { line: 'You get a wall of text.', src: '/images/botanicus/before-history.webp', zoom: 1.15, focus: '50% 40%', mood: 'sleepy', alt: 'The old history page, a long column of small text.' },
  { line: 'You want to join in. You get a map of the lake.', src: '/images/botanicus/before-contact.webp', zoom: 1.5, focus: '50% 78%', mood: 'dizzy', alt: 'The old contact page, with a zoomed-out highway map of the Toronto shoreline.' },
];

export default function Botanicus() {
  return (
    <>
      <Problem beats={beats} />
      <Process lead="No event dates and very few photos.">
        <Step title="I started with research" text="My timesheet: 80 hours planned, 95 logged. The first two weeks went to the audit, benchmark and personas, before I drew anything.">
          <Hours phases={[['Week 1: plan', 4], ['Week 2: audit, personas', 21.5], ['Week 3: sketches', 11], ['Week 4: prototype', 9.5], ['Weeks 5 to 8', 49]]} />
        </Step>
        <Step title="I designed for two visitors" text="Two personas, a volunteer and a grant officer, built from my call with the artistic director.">
          <Notes notes={['Are beginners welcome?', 'How much time will it take?', 'Is this group still active?']} />
        </Step>
        <Step title="I cut the map down" text="Old project pages became sections, so nobody has to dig two levels down.">
          <SiteTree
            title="Before"
            note="14 pages, and the way to join was a plain email address."
            rows={[
              ['Home'],
              ['About', ['Who We Are', 'History', 'Mission & Vision', 'Kristen’s Obituary', 'Our Supporters']],
              ['Projects', ['Art Club', 'Teaching Garden', 'The Archway', 'Fieldhouse Study', 'Festivals & Events', 'Community Visioning 2016']],
              ['Archives'],
              ['Contact'],
            ]}
          />
          <SiteTree
            after
            title="After"
            note="5 pages, all in the menu. Plain text is a section on that page."
            rows={[
              ['Home', ['Art you walk with', 'Our story', 'Gather, move, co-create']],
              ['About', ['Our mission', '20-year timeline', 'Tribute to Kristen Fahrig']],
              ['Gallery', ['Photos from past events']],
              ['Projects', ['Archway, Art Club, Teaching Garden, Festivals & Events, Fieldhouse Study']],
              ['Contact Us', ['One form for everyone']],
            ]}
          />
        </Step>
        <Step title="I tried the idea in a prototype" text="Gather, move, co-create. Three steps explain the event to someone who has never seen one. The photos are left out here.">
          <Shot src="/images/botanicus/prototype.webp" w={900} h={1087} alt="My first Botanicus prototype, with the headline Art You Walk With and three cards: Gather, Move and Co-create." />
        </Step>
      </Process>
      <Solution>
        <Decision title="Open with an invitation" text="“Art you walk with” tells you what you’ll do, not who they are.">
          <Compare {...home} />
        </Decision>
        <Decision layout="flip" title="Four pages become one story" text="A short timeline, and a tribute to the founder.">
          <Swap
            ratio="900 / 816"
            after={{ src: '/images/botanicus/after-about.webp', alt: 'The new About page, with a four-step timeline and a tribute card over a forest photo.' }}
            before={{ src: '/images/botanicus/before-history.webp', alt: 'The old history page, a long column of small text.' }}
          />
        </Decision>
        <Decision layout="side" title="“How would you like to participate?”" text="One form for volunteers, artists, donors and hosts.">
          <Swap
            ratio="900 / 531"
            after={{ src: '/images/botanicus/after-contact.webp', alt: 'The new contact page, with a single form on a gold background.' }}
            before={{ src: '/images/botanicus/before-contact.webp', alt: 'The old contact page, with an email address and a zoomed-out highway map.' }}
          />
        </Decision>
      </Solution>
      <Result
        lead="The site finally looked as alive as they are."
        text="I handed it over in November 2026, and the client runs it now. I don’t have visitor data."
        quote="She quickly grasped our vision and provided brilliant suggestions to modernize and update our website."
        by="Lorraine Maltese, artistic director"
        learned="When a client can’t give you dates or photos, design for the gap instead of hiding it."
        next="Watch a first-time visitor try to sign up."
      />
    </>
  );
}
