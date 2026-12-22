import ContrastDemo from '../components/ContrastDemo.jsx';
import Swap from '../components/Swap.jsx';
import { Decision, Problem, Result, Shot, Solution } from './blocks.jsx';

export default function Dynasty() {
  return (
    <>
      <Problem lead="Shoppers couldn’t read the buttons, and one shop tile sent them back to the start.">
        <p className="case-text">
          Monique Evans runs this wellness store on her own, without a developer. So every fix had to
          be something she could change herself in Shopify.
        </p>
        <Shot className="shot-small" src="/images/dynasty/b-book.webp" w={730} h={293} alt="The old booking banner, with a pale pink View All Services button and white text." />
      </Problem>
      <Solution>
        <Decision
          title="Keep the pink, fix the buttons"
          text="Blush pink is Monique’s brand, so it stayed. I added one strong colour, Deep Berry, for everything you can click."
        >
          <Shot src="/images/dynasty/new-buttons.webp" w={900} h={445} alt="The live booking page, with a solid berry View All Services button on white." />
        </Decision>
      </Solution>
      <ContrastDemo title="Try the fix yourself" source={false} />
      <div className="shell case-continue">
        <Decision
          layout="side"
          title="Close the loop in the shop"
          text="One collection tile was labelled “Home Page,” and tapping it threw shoppers out of the shop. I swapped it for Best Sellers and added filters above the grid."
        >
          <Swap
            ratio="900 / 640"
            after={{ src: '/images/dynasty/new-shop.webp', alt: 'The live shop page, with filters and a Best Sellers collection.' }}
            before={{ src: '/images/dynasty/b-shop.webp', alt: 'The old shop page, with a tile labelled Home Page circled in red.' }}
          />
        </Decision>
      </div>
      <Result
        lead="Button contrast went from 2.0:1 to 9.6:1, and Monique has made it live."
        text="The new booking buttons, shop filters and Best Sellers tile are all on her store today. I don’t have sales or booking numbers yet."
        quote="She worked quickly, communicated clearly, and made thoughtful recommendations that helped improve the overall structure, flow, and user experience of my website."
        by="Monique Evans, founder of The Dynasty Shop"
        next="Compare shop and booking clicks before and after in Shopify analytics, and finish the last fix on the list: blog titles that are still in hard-to-read capitals."
      />
    </>
  );
}
