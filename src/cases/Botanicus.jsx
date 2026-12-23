import Compare from '../components/Compare.jsx';
import Swap from '../components/Swap.jsx';
import { work } from '../content.js';
import { Decision, Problem, Result, Solution } from './blocks.jsx';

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
      <Solution>
        <Decision title="Open with an invitation" text="“Art you walk with” tells you what you’ll do, not who they are.">
          <Compare {...home} />
        </Decision>
        <Decision layout="flip" title="Four pages become one story" text="A short timeline, and a tribute to the founder.">
          <Swap
            ratio="900 / 885"
            after={{ src: '/images/botanicus/after-about.webp', alt: 'The new About page, with a four-step timeline and a tribute card over a forest photo.' }}
            before={{ src: '/images/botanicus/before-history.webp', alt: 'The old history page, a long column of small text.' }}
          />
        </Decision>
        <Decision layout="side" title="“How would you like to join?”" text="One form for volunteers, artists, donors and hosts.">
          <Swap
            ratio="900 / 598"
            after={{ src: '/images/botanicus/after-contact.webp', alt: 'The new contact page, with a single form on a gold background.' }}
            before={{ src: '/images/botanicus/before-contact.webp', alt: 'The old contact page, with an email address and a zoomed-out highway map.' }}
          />
        </Decision>
      </Solution>
      <Result
        lead="It’s live, and it finally looks as alive as they are."
        text="Launched in November 2026, so there’s no visitor data yet."
        quote="She quickly grasped our vision and provided brilliant suggestions to modernize and update our website."
        by="Lorraine Maltese, artistic director"
        next="Watch a first-time visitor try to sign up."
      />
    </>
  );
}
