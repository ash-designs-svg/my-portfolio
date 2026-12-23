import ContrastDemo from '../components/ContrastDemo.jsx';
import Count from '../components/Count.jsx';
import Swap from '../components/Swap.jsx';
import { Decision, Problem, Result, Shot, Solution } from './blocks.jsx';

const beats = [
  { line: 'You want to book a massage.', src: '/images/dynasty/b-book.webp', focus: '50% 50%', mood: 'curious', alt: 'The old booking banner for facials, waxing and massage.' },
  { line: 'Can you read that button?', src: '/images/dynasty/b-book.webp', zoom: 2.2, focus: '50% 92%', mood: 'squint', alt: 'A close-up of the pale pink button with white text.' },
  { line: 'You try the shop instead. One tile says “Home Page.” You tap it, and you’re back at the start.', src: '/images/dynasty/b-shop.webp', zoom: 1.1, focus: '62% 60%', mood: 'dizzy', alt: 'The old shop, with a tile labelled Home Page circled in red.' },
];

export default function Dynasty() {
  return (
    <>
      <Problem beats={beats} ratio="2.1 / 1" />
      <Solution>
        <Decision title="Keep the pink. Fix the button." text="Pink is the brand, so it stayed. Deep Berry now marks everything you can click.">
          <Shot src="/images/dynasty/new-buttons.webp" w={900} h={445} alt="The live booking page, with a solid berry View All Services button on white." />
        </Decision>
      </Solution>
      <ContrastDemo title="Try the fix yourself" source={false} />
      <div className="shell case-continue">
        <Decision layout="side" title="No more way back to the start" text="Best Sellers replaced the “Home Page” tile. The founder made the change herself, no developer needed.">
          <Swap
            ratio="900 / 640"
            after={{ src: '/images/dynasty/new-shop.webp', alt: 'The live shop page, with filters and a Best Sellers collection.' }}
            before={{ src: '/images/dynasty/b-shop.webp', alt: 'The old shop page, with a tile labelled Home Page circled in red.' }}
          />
        </Decision>
      </div>
      <Result
        stat={<>2.0 to <Count from={2} to={9.6} /></>}
        lead="Button contrast, before and after. WCAG asks for 4.5."
        text="It’s live on her store today. I don’t have sales or booking numbers yet."
        quote="She worked quickly, communicated clearly, and made thoughtful recommendations."
        by="Monique Evans, founder of The Dynasty Shop"
        next="Compare booking clicks before and after in Shopify."
      />
    </>
  );
}
