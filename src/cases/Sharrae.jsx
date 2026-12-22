import Compare from '../components/Compare.jsx';
import OneLabel from '../components/OneLabel.jsx';
import Swap from '../components/Swap.jsx';
import { work } from '../content.js';
import { Decision, Problem, Result, Solution } from './blocks.jsx';

const hero = work.find((w) => w.id === 'sharrae-lyon');

export default function Sharrae() {
  return (
    <>
      <Problem lead="The page had one job, and six different buttons for it.">
        <p className="case-text">
          Sharrae Lyon runs storytelling workshops for organizations. Her page exists to get them to
          book a first call, but every button said something different, and the headline disappeared
          into a busy photo.
        </p>
      </Problem>
      <Solution>
        <Decision
          title="Six labels become one"
          text="Visitors shouldn’t have to wonder whether “Inquire,” “Apply” and “Book” lead to different places. I chose one label for the main action."
        >
          <OneLabel />
        </Decision>
        <Decision
          title="Put the words where people can read them"
          text="A dark green overlay sits behind the headline, so the photo sets the mood without competing with the text. Sharrae can adjust it herself in GoHighLevel."
        >
          <Compare {...hero} />
        </Decision>
        <Decision
          layout="side"
          title="Say what the offer is"
          text="“The Story Dose” had a name and no explanation. Now it’s a 90-minute, $500 sample session, shown next to the longer programs it leads to."
        >
          <Swap
            ratio="896 / 529"
            after={{ src: '/images/sharrae/o2-offer.webp', alt: 'The new offer section, with a Story Dose card explaining the $500 sample session.' }}
            before={{ src: '/images/sharrae/b-dose.webp', alt: 'The old offer section: the words The Story Dose with no description.' }}
          />
        </Decision>
      </Solution>
      <Result
        lead="Sharrae approved the direction, and the launch is next."
        text="I designed two versions and walked her through both in a live demo. The page isn’t live yet, so there are no booking numbers to share."
        quote="Her expert insights provided clear, industry-standard recommendations to elevate my website, making it seamless and intuitive for clients to navigate my business online."
        by="Sharrae Lyon, CEO of YAYE Inc."
        next="Once it launches, test it with an older reader and someone on a phone, and track how many visitors book a call."
      />
    </>
  );
}
