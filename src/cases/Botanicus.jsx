import Compare from '../components/Compare.jsx';
import Swap from '../components/Swap.jsx';
import { work } from '../content.js';
import { Decision, Problem, Result, Solution } from './blocks.jsx';

const home = work.find((w) => w.id === 'botanicus-art-ensemble');

export default function Botanicus() {
  return (
    <>
      <Problem lead="A lively arts group looked like it had closed.">
        <p className="case-text">
          Botanicus makes giant puppets and parades that travel through a Toronto park, with the
          audience walking along. But the site still showed COVID pause notices and 2021 dates, and
          nothing told visitors they could join in.
        </p>
      </Problem>
      <Solution>
        <Decision
          title="Open with an invitation"
          text="The old home page introduced the organization. The new one tells you what you’ll do: “Art you walk with.” Drag to compare them."
        >
          <Compare {...home} />
        </Decision>
        <Decision
          layout="flip"
          title="Turn four About pages into one story"
          text="The history was a wall of text with more than 50 names. I merged four pages into a short timeline and a tribute to founder Kristen Fahrig."
        >
          <Swap
            ratio="900 / 885"
            after={{ src: '/images/botanicus/after-about.webp', alt: 'The new About page, with a four-step timeline and a tribute card over a forest photo.' }}
            before={{ src: '/images/botanicus/before-history.webp', alt: 'The old history page, a long column of small text.' }}
          />
        </Decision>
        <Decision
          layout="side"
          title="Ask how people want to take part"
          text="A loose email address and a highway map became one form. You choose how you’d like to join: volunteer, artist, donor or host."
        >
          <Swap
            ratio="900 / 598"
            after={{ src: '/images/botanicus/after-contact.webp', alt: 'The new contact page, with a single form on a gold background.' }}
            before={{ src: '/images/botanicus/before-contact.webp', alt: 'The old contact page, with an email address and a zoomed-out highway map.' }}
          />
        </Decision>
      </Solution>
      <Result
        lead="The new site is live, and it looks as alive as the group behind it."
        text="It went live on Wix in November 2026, so there’s no visitor data yet."
        quote="She quickly grasped our vision and provided brilliant suggestions to modernize and update our website."
        by="Lorraine Maltese, artistic director of Botanicus Art Ensemble"
        next="Track how many people sign up through the new form, and watch a first-time visitor and a funder each try to find their way in."
      />
    </>
  );
}
