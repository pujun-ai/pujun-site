'use client'

// Album art served via /api/album-art — Vercel edge function calls iTunes
// Search API server-side, so images always load regardless of client restrictions.
function art(artist: string, album: string): string {
  return `/api/album-art?artist=${encodeURIComponent(artist)}&album=${encodeURIComponent(album)}`
}

type Album = { type: 'album'; title: string; artist: string; year: string; src: string }
type Note  = { type: 'note';  label?: string; text: string }
type Item  = Album | Note

function a(title: string, artist: string, year: string): Album {
  return { type: 'album', title, artist, year, src: art(artist, title) }
}
function n(text: string, label?: string): Note {
  return { type: 'note', text, label }
}

const items: Item[] = [
  n("some playlists take years to get right. some songs you just know in the first 30 seconds."),

  a('Prescription', 'ninajirachi', '2019'),
  a('Icy', 'ninajirachi', '2020'),

  n("ipod touch came on during a flight and I replayed it four times without noticing. that's the whole review.", 'ninajirachi'),

  a('Good Faith', 'Madeon', '2019'),
  a('Adventure', 'Madeon', '2015'),
  a('Pop Culture', 'Madeon', '2012'),

  n("he was 17 when he made pop culture. seventeen. stitched together 39 samples in a live set that went viral and basically invented the genre he makes now.", 'madeon, pop culture 2012'),

  a('Thriller', 'Michael Jackson', '1982'),
  a('Bad', 'Michael Jackson', '1987'),
  a('Off the Wall', 'Michael Jackson', '1979'),
  a('Dangerous', 'Michael Jackson', '1991'),

  n("thriller is the best album ever made. this is not a hot take. the sequencing, the production, the fact that it has both billie jean and beat it and human nature on the same record. nothing has matched it.", 'thriller, 1982'),

  a('Millennium', 'Backstreet Boys', '1999'),
  a('Black & Blue', 'Backstreet Boys', '2000'),
  a('Backstreet Boys', 'Backstreet Boys', '1996'),
  a('Never Gone', 'Backstreet Boys', '2005'),

  n("i want it that way is in some hall of fame for songs that make no logical sense but hit every time. the bridge is perfect. every time.", 'millennium, 1999'),

  a('Dil Se', 'AR Rahman', '1998'),
  a('Lagaan', 'AR Rahman', '2001'),
  a('Rang De Basanti', 'AR Rahman', '2006'),
  a('Rockstar', 'AR Rahman', '2011'),
  a('Tamasha', 'AR Rahman', '2015'),
  a('Slumdog Millionaire', 'AR Rahman', '2008'),
  a('Dilwale Dulhania Le Jayenge', 'Various', '1995'),

  n("bollywood soundtracks are the only music that actually sounds like delhi. rahman figured out how to make an entire city into a chord progression. dil se is the proof.", 'ar rahman'),

  a('Random Access Memories', 'Daft Punk', '2013'),
  a('Discovery', 'Daft Punk', '2001'),
  a('Starboy', 'The Weeknd', '2016'),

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
        ninajirachi to AR Rahman. The playlist is long and the shuffle is always on.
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
