import ScrollRace from '../components/ScrollRace.jsx';
import { Decision, Problem, Result, Shot, Solution } from './blocks.jsx';

export default function Nmcd() {
  return (
    <>
      <Problem lead="Busy visitors couldn’t scan the page, and on a phone it went on and on.">
        <p className="case-text">
          NMCD trains organizations and founders, and this page is where they decide to get in touch.
          Long centred paragraphs hid the services, and on mobile the services and testimonials took
          four to five swipes each.
        </p>
      </Problem>
      <Solution>
        <Decision
          layout="side"
          title="Cut the phone page by almost two thirds"
          text="I turned the long stack of service cards into one swipeable card, shrank the photos and tightened the testimonials."
        >
          <ScrollRace />
        </Decision>
        <Decision
          title="“Where do I contact her?”"
          text="Several people in testing looked in the footer for contact details and found none. I gave them a full footer with email, address, phone and links."
        >
          <Shot src="/images/nmcd/new-footer.webp" w={900} h={240} alt="The new footer, with contact details, quick links and social icons on navy." />
        </Decision>
        <Decision
          layout="flip"
          title="Teach founders to spot it themselves"
          text={
            <>
              The same few problems kept showing up across NMCD’s sister sites. So I designed a
              one-hour UX workshop and co-ran it with founder Nik-Keisha Moodie.{' '}
              <a href="https://drive.google.com/file/d/1oKbcXzZyit8qNYeh8r_ex0ZiuOotGDqg/view" target="_blank" rel="noopener noreferrer">
                See the slides
              </a>
              .
            </>
          }
        >
          <Shot src="/images/nmcd/s01.webp" w={900} h={507} alt="Title slide: UX Workshop, Building Your Digital Home, UX for Landing Pages." />
        </Decision>
      </Solution>
      <Result
        lead="Testers rated the redesign 4.8 out of 5 for ease of use."
        text="Four people tried it: business owners, social media managers and consultants. They called it “regal,” “commanding” and “trustworthy.”"
        quote="I watched her grow beyond simply completing UX design tasks into thinking more strategically about how user experience supports business goals."
        by="Nik-Keisha Moodie, founder of NMCD Inc."
        next="Testers also hesitated between the two hero buttons, “Request Custom Proposal” and “Book a Strategy Call.” I recommended one main action with a darker, higher-contrast button, and I’d test that version next."
      />
    </>
  );
}
