import Count from '../components/Count.jsx';
import Swap from '../components/Swap.jsx';
import { Contrast, Matrix, Options } from '../components/process.jsx';
import { Decision, Problem, Process, Result, Shot, Solution, Step } from './blocks.jsx';

const beats = [
  { line: 'You want to book a massage.', src: '/images/dynasty/b-book.webp', focus: '50% 50%', mood: 'curious', alt: 'The old booking banner for facials, waxing and massage.' },
  { line: 'Can you read that button?', src: '/images/dynasty/b-book.webp', zoom: 2.2, focus: '50% 92%', mood: 'squint', alt: 'A close-up of the pale pink button with white text.' },
  { line: 'You try the shop instead. One tile says “Home Page.” You tap it, and you’re back at the start.', src: '/images/dynasty/b-shop.webp', zoom: 1.1, focus: '62% 60%', mood: 'dizzy', alt: 'The old shop, with a tile labelled Home Page circled in red.' },
];

export default function Dynasty() {
  return (
    <>
      <Problem beats={beats} ratio="2.1 / 1" />
      <Process lead="Eleven problems, one founder, no developer. So what comes first?">
        <Step title="I walked the store like a shopper" text="Five pages, on desktop and phone, checked against usability heuristics and WCAG 2.1.">
          <Shot src="/images/dynasty/report.webp" w={1124} h={707} alt="A page from my audit report. A tile called Home Page sits among the products, and the fix is to replace it with a category like Best Sellers." />
        </Step>
        <Step title="I ranked every fix" text="Here are five of the eleven. High impact, low effort went first. Those are the ones that went live first, too.">
          <Matrix
            fixes={[
              { name: 'Darken the buttons', x: 20, y: 14, first: true },
              { name: 'Swap the Home Page tile', x: 27, y: 32, first: true },
              { name: 'Add filters', x: 76, y: 22 },
              { name: 'Fix ALL CAPS titles', x: 22, y: 62 },
              { name: 'Style the disclaimer', x: 34, y: 80 },
            ]}
          />
        </Step>
        <Step title="I gave her a choice" text="One version kept her layout, one reorganized it. I ruled out custom booking tools, because she’d need a developer to run them.">
          <Options
            options={[
              { name: 'Option 1', note: 'Keeps her two sections. The live page follows this one.', src: '/images/dynasty/m-book1.webp', alt: 'Option 1 for the booking page, with two clear sections.', chosen: true },
              { name: 'Option 2', note: 'One treatment menu with tabs.', src: '/images/dynasty/m-book2.webp', alt: 'Option 2 for the booking page, a tabbed treatment menu.' },
            ]}
          />
        </Step>
      </Process>
      <Solution>
        <Decision title="Keep the pink. Fix the button." text="Pink is the brand, so it stayed. Deep Berry now marks everything you can click.">
          <Shot src="/images/dynasty/new-buttons.webp" w={900} h={445} alt="The live booking page, with a solid berry View All Services button on white." />
          <Contrast
            label="View all services"
            items={[
              { hex: '#fe99c9', ratio: '2.0 to 1', verdict: 'Old pink. Fails WCAG AA.' },
              { hex: '#831843', ratio: '9.6 to 1', verdict: 'Deep Berry. Passes, with room to spare.' },
            ]}
          />
        </Decision>
        <Decision layout="side" title="No more way back to the start" text="Best Sellers replaced the “Home Page” tile. The founder made the change herself, no developer needed.">
          <Swap
            ratio="900 / 640"
            after={{ src: '/images/dynasty/new-shop.webp', alt: 'The live shop page, with filters and a Best Sellers collection.' }}
            before={{ src: '/images/dynasty/b-shop.webp', alt: 'The old shop page, with a tile labelled Home Page circled in red.' }}
          />
        </Decision>
      </Solution>
      <Result
        stat={<>2.0 to <Count from={2} to={9.6} /></>}
        lead="Button contrast, before and after. WCAG asks for 4.5."
        text="It’s live on her store today. I don’t have sales or booking numbers yet."
        quote="She worked quickly, communicated clearly, and made thoughtful recommendations."
        by="Monique Evans, founder of The Dynasty Shop"
        learned="The fixes that went live first were the ones designed to fit her theme. A plan people can use beats a perfect redesign."
        next="Compare booking clicks before and after in Shopify."
      />
    </>
  );
}
