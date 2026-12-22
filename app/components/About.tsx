import PeacockCorner from './PeacockCorner'
import PeacockAccent from './PeacockAccent'
import FeatherBg from './FeatherBg'
import AboutPhotos from './AboutPhotos'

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
            Curious.<br /><em>Creative.</em><br />Wanderer.
          </h2>
          <p>
            I grew up between India and San Francisco - two cities that couldn&apos;t be more different,
            and I love them both for exactly that reason. New Delhi taught me noise, color, and how
            to find beauty in chaos. San Francisco taught me to slow down and look up.
          </p>
          <p>
            Music is probably the thing I care most about. I&apos;ve been obsessed with Nina Jirachi and
            Marion lately - there&apos;s a softness in their sound that feels honest in a way a lot of music
            doesn&apos;t. I listen on repeat until the songs lose meaning, and then somehow they come back.
          </p>
          <p>
            Cycling is how I think. The Golden Gate loop, the Marin Headlands, any road that gets
            long and quiet - that&apos;s where I work things out. I&apos;m not fast. I&apos;m just out there.
          </p>
          <p>
            I spent a summer at Oxford on the Georgia Tech program, studying art history -
            painting, sculpture, and architecture from the 17th century through the present - and
            music history from Bach and Handel all the way through Brahms and Debussy. Walking
            through buildings that were already old when Shakespeare was alive changed how I see
            cities. I started noticing the angle of a doorframe, the way stone absorbs light
            differently at noon and dusk, how a garden is always a statement about control.
            Oxford gave me a vocabulary for things I already felt.
          </p>
          <p>
            Photography is the other way I pay attention. I carry a camera everywhere. I&apos;m interested
            in the everyday - the light at the end of an alley, a stranger&apos;s expression, the way a
            city smells before it rains. The best photos I&apos;ve taken were accidents.
          </p>
          <p>
            I also play a lot of video games. Not competitively - just for the worlds. Some of my
            favorite storytelling I&apos;ve ever encountered has been in games. It&apos;s a medium that gets
            underestimated by people who haven&apos;t really spent time with it.
          </p>
          <p>
            Still figuring most of it out, honestly.
          </p>
        </div>
        <div className="about-facts">
          <AboutPhotos />
          <div className="fact-row">
            <span className="fact-label">Based in</span>
            <span className="fact-value">San Francisco, CA</span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Interests</span>
            <span className="fact-value">
              Cycling<br />
              Music<br />
              Art History<br />
              Architecture
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Hobbies</span>
            <span className="fact-value">
              Biking<br />
              Photography<br />
              Video Games<br />
              Music
            </span>
          </div>
          <div className="fact-row">
            <span className="fact-label">Favorite Artists</span>
            <span className="fact-value">
              Nina Jirachi<br />
              Marion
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
