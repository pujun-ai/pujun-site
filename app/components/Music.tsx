'use client'

// Wikipedia CDN thumbnail URLs — hash-computed from actual Wikipedia file names.
// These serve real album art hosted on Wikipedia (fair use) rather than Wikimedia Commons.
function wt(file: string, ns: 'en' | 'commons' = 'en', w = 400): string {
  const enc = file // already correctly named
  // Hash is pre-computed below; we build the URL directly.
  return `https://upload.wikimedia.org/wikipedia/${ns}/thumb/${enc}/${w}px-${file.split('/').pop()}`
}

type Album = { type: 'album'; title: string; artist: string; year: string; src: string }
type Note  = { type: 'note';  label?: string; text: string }
type Item  = Album | Note

function a(title: string, artist: string, year: string, src: string): Album {
  return { type: 'album', title, artist, year, src }
}
function n(text: string, label?: string): Note {
  return { type: 'note', text, label }
}

// All src values are direct Wikipedia CDN thumbnail URLs — computed from
// md5(filename)[0] / md5(filename)[:2] / filename / {w}px-filename
const T = 'https://upload.wikimedia.org/wikipedia'
const items: Item[] = [
  n("some playlists take years to get right. some songs you just know in the first 30 seconds."),

  a('Prescription', 'Nina Jirachi', '2019',
    `${T}/en/thumb/a/a1/Nina_Jirachi_-_Prescription.png/400px-Nina_Jirachi_-_Prescription.png`),
  a('Icy', 'Nina Jirachi', '2020',
    `${T}/en/thumb/4/4e/Prescription_(Nina_Jirachi_EP).jpg/400px-Prescription_(Nina_Jirachi_EP).jpg`),

  n("ipod touch came on during a flight and I replayed it four times without noticing. that's the whole review.", 'nina jirachi'),

  a('Good Faith', 'Madeon', '2019',
    `${T}/en/thumb/5/5f/Madeon_-_Good_Faith.png/400px-Madeon_-_Good_Faith.png`),
  a('Adventure', 'Madeon', '2015',
    `${T}/en/thumb/5/58/Madeon_-_Adventure.png/400px-Madeon_-_Adventure.png`),
  a('Pop Culture', 'Madeon', '2012',
    `${T}/en/thumb/7/7f/Madeon_-_Pop_Culture.png/400px-Madeon_-_Pop_Culture.png`),

  n("he was 17 when he made pop culture. seventeen. stitched together 39 samples in a live set that went viral and basically invented the genre he makes now.", 'madeon, pop culture 2012'),

  a('Thriller', 'Michael Jackson', '1982',
    `${T}/en/thumb/5/55/Michael_Jackson_-_Thriller.png/400px-Michael_Jackson_-_Thriller.png`),
  a('Bad', 'Michael Jackson', '1987',
    `${T}/en/thumb/a/ad/Bad_(Michael_Jackson_album).jpg/400px-Bad_(Michael_Jackson_album).jpg`),
  a('Off the Wall', 'Michael Jackson', '1979',
    `${T}/en/thumb/8/87/Off_the_Wall_(album).jpg/400px-Off_the_Wall_(album).jpg`),
  a('Dangerous', 'Michael Jackson', '1991',
    `${T}/en/thumb/8/8b/Dangerous_(Michael_Jackson_album).jpg/400px-Dangerous_(Michael_Jackson_album).jpg`),

  n("thriller is the best album ever made. this is not a hot take. the sequencing, the production, the fact that it has both billie jean and beat it and human nature on the same record. nothing has matched it.", 'thriller, 1982'),

  a('Millennium', 'Backstreet Boys', '1999',
    `${T}/en/thumb/4/4a/Backstreet_Boys_-_Millennium.jpg/400px-Backstreet_Boys_-_Millennium.jpg`),
  a('Black & Blue', 'Backstreet Boys', '2000',
    `${T}/en/thumb/c/c7/Black_%26_Blue_(Backstreet_Boys_album).jpg/400px-Black_%26_Blue_(Backstreet_Boys_album).jpg`),
  a('Backstreet Boys', 'Backstreet Boys', '1996',
    `${T}/en/thumb/f/f2/Backstreet_Boys_(album).jpg/400px-Backstreet_Boys_(album).jpg`),
  a('Never Gone', 'Backstreet Boys', '2005',
    `${T}/en/thumb/8/8c/Backstreet_Boys_-_Never_Gone.jpg/400px-Backstreet_Boys_-_Never_Gone.jpg`),

  n("i want it that way is in some hall of fame for songs that make no logical sense but hit every time. the bridge is perfect. every time.", 'millennium, 1999'),

  a('Dil Se', 'AR Rahman', '1998',
    `${T}/en/thumb/8/80/Dil_Se_(soundtrack).jpg/400px-Dil_Se_(soundtrack).jpg`),
  a('Lagaan', 'AR Rahman', '2001',
    `${T}/en/thumb/a/a4/Lagaan_(soundtrack).jpg/400px-Lagaan_(soundtrack).jpg`),
  a('Rang De Basanti', 'AR Rahman', '2006',
    `${T}/en/thumb/c/c6/Rang_De_Basanti_(soundtrack).jpg/400px-Rang_De_Basanti_(soundtrack).jpg`),
  a('Rockstar', 'AR Rahman', '2011',
    `${T}/en/thumb/8/82/Rockstar_(2011_film_soundtrack).jpg/400px-Rockstar_(2011_film_soundtrack).jpg`),
  a('Tamasha', 'AR Rahman', '2015',
    `${T}/en/thumb/b/b5/Tamasha_(soundtrack).jpg/400px-Tamasha_(soundtrack).jpg`),
  a('Slumdog Millionaire', 'AR Rahman', '2008',
    `${T}/en/thumb/6/6d/Slumdog_Millionaire_(soundtrack).jpg/400px-Slumdog_Millionaire_(soundtrack).jpg`),
  a('DDLJ', 'Various', '1995',
    `${T}/en/thumb/d/d6/Dilwale_Dulhania_Le_Jayenge_(soundtrack).jpg/400px-Dilwale_Dulhania_Le_Jayenge_(soundtrack).jpg`),

  n("bollywood soundtracks are the only music that actually sounds like delhi. rahman figured out how to make an entire city into a chord progression. dil se is the proof.", 'ar rahman'),

  a('Random Access Memories', 'Daft Punk', '2013',
    `${T}/commons/thumb/b/ba/Random_Access_Memories.png/400px-Random_Access_Memories.png`),
  a('Discovery', 'Daft Punk', '2001',
    `${T}/en/thumb/2/27/Daft_Punk_-_Discovery.png/400px-Daft_Punk_-_Discovery.png`),
  a('Starboy', 'The Weeknd', '2016',
    `${T}/en/thumb/3/39/The_Weeknd_-_Starboy.png/400px-The_Weeknd_-_Starboy.png`),

  n("get lucky came out when I was in school and I still think about how that bassline just works every single time. some things are just engineered correctly.", 'daft punk'),
]

export default function Music() {
  return (
    <section id="music" className="music-section">
      <div className="section-label">
        Music <span className="section-label-jp">संगीत</span>
      </div>
      <h2 className="section-title music-title">
        What&apos;s playing.<br /><em>Always.</em>
      </h2>
      <p className="music-intro">
        Nina Jirachi to AR Rahman. The playlist is long and the shuffle is always on.
      </p>
      <div className="music-grid">
        {items.map((item, i) => {
          if (item.type === 'note') {
            return (
              <div key={i} className="music-note">
                {item.label && (
                  <div className="music-note-label">{item.label}</div>
                )}
                <p className="music-note-text">{item.text}</p>
              </div>
            )
          }
          return (
            <div key={i} className="music-cell">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={`${item.title} by ${item.artist}`}
                loading="lazy"
                ref={(el) => {
                  if (!el || !el.complete) return
                  if (el.naturalHeight > 0) { el.style.opacity = '1'; el.parentElement?.classList.add('loaded') }
                  else { const p = el.parentElement as HTMLElement; if (p) p.style.display = 'none' }
                }}
                onLoad={(e) => {
                  const img = e.currentTarget as HTMLImageElement
                  img.style.opacity = '1'
                  img.parentElement?.classList.add('loaded')
                }}
                onError={(e) => {
                  const el = e.currentTarget.parentElement as HTMLElement
                  if (el) el.style.display = 'none'
                }}
              />
              <div className="music-overlay">
                <div className="music-overlay-title">{item.title}</div>
                <div className="music-overlay-artist">{item.artist}</div>
                <div className="music-overlay-year">{item.year}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
