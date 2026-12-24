import OneLabel, { LabelPile } from '../components/OneLabel.jsx';
import Swap from '../components/Swap.jsx';
import { work } from '../content.js';
import { Options, Pins } from '../components/process.jsx';
import { Decision, Problem, Process, Result, Solution, Step } from './blocks.jsx';

const hero = work.find((w) => w.id === 'sharrae-lyon');
const beats = [
  { line: 'Your team could use a storytelling workshop. You land here.', src: '/images/sharrae/b-hero.webp', mood: 'curious', focus: '30% 50%', alt: 'The old hero, with text over a busy photo.' },
  { line: 'What does it say?', src: '/images/sharrae/b-hero.webp', zoom: 2, focus: '22% 62%', mood: 'squint', alt: 'A close-up of the text over the photo, hard to read.' },
  { line: 'Never mind. You’re ready to book. Which button?', scene: <LabelPile />, mood: 'dizzy' },
];

export default function Sharrae() {
  return (
    <>
      <Problem beats={beats} ratio="2 / 1" />
      <Process lead="Two weeks, five findings, two directions.">
        <Step title="I found where people get stuck" text="Five issues, ranked by how much they get in the way. Three are right here.">
          <Pins
            src="/images/sharrae/b-hero.webp"
            alt="The original hero with three numbered findings."
            ratio="900 / 371"
            pins={[
              { x: 57, y: 18, text: 'White text sits straight on a busy photo.' },
              { x: 57, y: 50, text: 'Bold everywhere, so nothing stands out.' },
              { x: 40, y: 80, text: 'One of six different button labels on the page.' },
            ]}
          />
        </Step>
        <Step title="I took it in two directions" text="Same fixes, two moods. I walked Sharrae through both, live.">
          <Options
            options={[
              { name: 'Light', note: 'Warm and personal, with the words on white. Sharrae chose this one.', src: '/images/sharrae/o1-top.webp', alt: 'The light page design, from the hero to the offerings.', chosen: true },
              { name: 'Green', note: 'Calm and structured, made for organizations.', src: '/images/sharrae/o2-full.webp', alt: 'The green page design.' },
            ]}
          />
        </Step>
      </Process>
      <Solution>
        <Decision title="Six labels become one" text="One name for the main action, so nobody has to guess.">
          <OneLabel />
        </Decision>
        <Decision title="Let people read it" text="The words moved off the photo and onto plain white.">
          <Swap ratio="900 / 531" after={hero.after} before={hero.before} />
        </Decision>
        <Decision layout="side" title="Say what it is" text="Offers were only names, like “The Story Dose.” Now each one gets a line that says what you’ll do.">
          <Swap
            ratio="900 / 530"
            after={{ src: '/images/sharrae/o1-cards.webp', alt: 'Three offers, The Story Hour, The Story Drop and 1:1 Mentorships, each with a short description, above one Apply Now button.' }}
            before={{ src: '/images/sharrae/b-dose.webp', alt: 'The old offer section: the words The Story Dose with no description.' }}
          />
        </Decision>
      </Solution>
      <Result
        lead="Sharrae chose this direction. Launch is next."
        text="It isn’t live yet, so there are no booking numbers to share."
        quote="Her expert insights provided clear, industry-standard recommendations to elevate my website."
        by="Sharrae Lyon, CEO of YAYE Inc."
        learned="The clearest fix was also the smallest: the same words on every main button."
        next="Test it with an older reader, then count booked calls."
      />
    </>
  );
}
