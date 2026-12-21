import PeacockCorner from './PeacockCorner'
import PeacockAccent from './PeacockAccent'
import FeatherBg from './FeatherBg'

const spots = [
  {
    name: 'NSP',
    full: 'Netaji Subhash Place',
    description:
      'The best Punjabi food I know. Dal makhani, butter naan, and lassi that knocks you sideways. NSP feels like the real Delhi — loud, crowded, and completely unapologetic about it.',
    tag: 'Food',
  },
  {
    name: 'Palika Bazaar',
    full: 'Underground Market, Connaught Place',
    description:
      'Everything you didn\'t know you needed. Electronics, clothes, random imports, and vendors who have heard every bargaining tactic and are still ready to go. It\'s a sport.',
    tag: 'Shopping',
  },
  {
    name: 'Connaught Place',
    full: 'The Heart of Old Delhi',
    description:
      'Coffee at a little café near the outer ring, watching the city spin around me. Connaught Place has that rare quality of feeling grand and intimate at the same time.',
    tag: 'Coffee',
  },
  {
    name: 'Deep Market',
    full: 'Lajpat Nagar',
    description:
      'Chole bhature and pao bhaji from stalls that have been there longer than I\'ve been alive. This is street food done right — not dressed up, not explained, just served.',
    tag: 'Street Food',
  },
  {
    name: 'South Delhi Malls',
    full: 'Select City Walk & DLF Promenade',
    description:
      'Air conditioning, good food courts, and the kind of wandering that doesn\'t ask anything of you. Sometimes a city needs a soft place to land, and South Delhi\'s malls are exactly that.',
    tag: 'Hangout',
  },
]

export default function Delhi() {
  return (
    <section id="delhi" className="delhi-section">
      <PeacockCorner />
      <PeacockAccent mirror className="pa-delhi-tr" />
      <PeacockAccent className="pa-delhi-bl" />
      <FeatherBg />
      <div className="section-label">
        New Delhi <span className="section-label-jp">नई दिल्ली</span>
      </div>
      <h2 className="section-title delhi-title">My city.<br /><em>Always home.</em></h2>
      <p className="delhi-intro">
        No matter how long I&apos;ve been away, New Delhi always pulls me back. Here are the places
        I return to every time I land.
      </p>
      <div className="delhi-grid">
        {spots.map((spot) => (
          <div className="delhi-card" key={spot.name}>
            <div className="delhi-card-tag">{spot.tag}</div>
            <div className="delhi-card-name">{spot.name}</div>
            <div className="delhi-card-full">{spot.full}</div>
            <p className="delhi-card-desc">{spot.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
