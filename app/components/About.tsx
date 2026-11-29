import PeacockCorner from './PeacockCorner'
import PeacockAccent from './PeacockAccent'
import FeatherBg from './FeatherBg'

export default function About() {
  return (
    <section id="about" className="about-section">
      <PeacockCorner />
      <PeacockAccent mirror />
      <PeacockAccent className="pa-about-tl" />
      <PeacockAccent mirror className="pa-about-mr" />
      <FeatherBg />
      <div className="section-label">About <span className="section-label-jp">परिचय</span></div>
      <div className="about-grid">
        <div className="about-text">
          <h2 className="section-title">
            Photographer.<br /><em>Nerd.</em><br />Traveler.
          </h2>
          <p>
            I grew up with my mom, sister and dad. They taught me to slow down and
            actually pay attention. To ask questions. To care about the things most people gloss over.
            That stuck with me.
          </p>
          <p>
            I love cities. The way they smell in the morning, the way they look at night,
            the way every neighborhood has its own rhythm. New Delhi is where I&apos;m from.
            San Francisco is where I landed. Both feel like home in completely different ways.
          </p>
          <p>
            When I&apos;m not at my desk, I&apos;m usually wandering some neighborhood with a camera.
            I shoot on a Fujifilm X-T6, mostly in black and white. Photography slows me down
            in a good way — you notice things you&apos;d otherwise walk right past.
          </p>
          <p>
            I ride my bike whenever I can. The Golden Gate loop, the Marin Headlands, wherever
            the road goes. There&apos;s something about covering ground on a bike that makes a city
            make sense in a way a car never does.
          </p>
          <p>
            I cook things that take too long, drink coffee I&apos;ve thought too hard about, and
            go down rabbit holes on mechanical keyboards and fountain pens. These are not
            productive hobbies. That&apos;s the point.
          </p>
          <p>
            Still figuring most of it out, honestly.
          </p>
        </div>
        <div className="about-facts">
          <div className="fact-row">
            <span className="fact-label">Based in</span>
            <span className="fact-value">San Francisco, CA</span>
          </div>
          <div className="fact-row">
            <span className="fact-label">From</span>
            <span className="fact-value">New Delhi, India</span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Hobbies</span>
            <span className="fact-value">
              Photography<br />
              Road cycling<br />
              Cooking<br />
              Making Coffee<br />
              Collecting Pens<br />
              Building Keyboards
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Favorite Films</span>
            <span className="fact-value">
              Ratatouille<br />
              Inception<br />
              The Holiday
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Favorite Music</span>
            <span className="fact-value">
              Vampire Weekend<br />
              Backstreet Boys<br />
              Michael Jackson<br />
              Khalid
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Favorite Cameras</span>
            <span className="fact-value">
              Sony A7ii<br />
              Fujifilm X-T6
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Favorite Bike</span>
            <span className="fact-value">Trek Domane</span>
          </div>
        </div>
      </div>

    </section>
  )
}
