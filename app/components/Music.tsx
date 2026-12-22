'use client'

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
function img(file: string, w = 400) {
  return `${BASE}${encodeURIComponent(file)}?width=${w}`
}

type Album = { type: 'album'; title: string; artist: string; year: string; file: string }
type Note = { type: 'note'; label?: string; text: string }
type Item = Album | Note

function a(title: string, artist: string, year: string, file: string): Album {
  return { type: 'album', title, artist, year, file }
}
function n(text: string, label?: string): Note {
  return { type: 'note', text, label }
}

const items: Item[] = [
  n("some playlists take years to get right. some songs you just know in the first 30 seconds."),

  n("ipod touch came on during a flight and I replayed it four times without noticing. that's the whole review.", 'nina jirachi'),

  a('Good Faith', 'Madeon', '2019', 'Madeon_Good_Faith.jpg'),
  a('Adventure', 'Madeon', '2015', 'Madeon_Adventure_album_cover.jpg'),
  a('Pop Culture', 'Madeon', '2012', 'Pop_Culture_Madeon.jpg'),

  n("he was 17 when he made pop culture. seventeen. stitched together 39 samples in a live set that went viral and basically invented the genre he makes now.", 'madeon, pop culture 2012'),

  a('Thriller', 'Michael Jackson', '1982', 'Michael_Jackson_-_Thriller.png'),
  a('Bad', 'Michael Jackson', '1987', 'Michael_Jackson_-_Bad.png'),
  a('Off the Wall', 'Michael Jackson', '1979', 'Off_the_Wall_(album).jpg'),
  a('Dangerous', 'Michael Jackson', '1991', 'Dangerous_(album).jpg'),
  a('HIStory', 'Michael Jackson', '1995', 'HIStory_album.jpg'),

  n("thriller is the best album ever made. this is not a hot take. the sequencing, the production, the fact that it has both billie jean and beat it and human nature on the same record. nothing has matched it.", 'thriller, 1982'),

  a('Millennium', 'Backstreet Boys', '1999', 'Backstreet_Boys_-_Millennium.jpg'),
  a('Black & Blue', 'Backstreet Boys', '2000', 'Black_%26_Blue_Backstreet_Boys.jpg'),
  a('Backstreet Boys', 'Backstreet Boys', '1996', 'Backstreet_Boys_album.jpg'),
  a('Never Gone', 'Backstreet Boys', '2005', 'Backstreet_Boys_-_Never_Gone.jpg'),

  n("i want it that way is in some hall of fame for songs that make no logical sense but hit every time. the bridge is perfect. every time.", 'millennium, 1999'),

  a('Dil Se', 'AR Rahman', '1998', 'Dil_Se_(soundtrack).jpg'),
  a('Lagaan', 'AR Rahman', '2001', 'Lagaan_soundtrack.jpg'),
  a('Rang De Basanti', 'AR Rahman', '2006', 'Rang_De_Basanti_soundtrack.jpg'),
  a('Kabhi Khushi Kabhie Gham', 'Various', '2001', 'Kabhi_Khushi_Kabhie_Gham_(soundtrack).jpg'),
  a('Tamasha', 'AR Rahman', '2015', 'Tamasha_2015_film_soundtrack.jpg'),
  a('Rockstar', 'AR Rahman', '2011', 'Rockstar_2011_soundtrack.jpg'),
  a('Slumdog Millionaire', 'AR Rahman', '2008', 'Slumdog_Millionaire_(soundtrack).jpg'),
  a('Dilwale Dulhania Le Jayenge', 'Various', '1995', 'DDLJ_album_cover.jpg'),

  n("bollywood soundtracks are the only music that actually sounds like delhi. rahman figured out how to make an entire city into a chord progression. dil se is the proof.", 'ar rahman'),

  a('Random Access Memories', 'Daft Punk', '2013', 'Random_Access_Memories.png'),
  a('Discovery', 'Daft Punk', '2001', 'Daft_Punk_-_Discovery.png'),
  a('Homework', 'Daft Punk', '1997', 'Daft_Punk_-_Homework.png'),
  a('Starboy', 'The Weeknd', '2016', 'The_Weeknd_-_Starboy.png'),
  a('After Hours', 'The Weeknd', '2020', 'The_Weeknd_-_After_Hours.png'),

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
                src={img(item.file)}
                alt={`${item.title} by ${item.artist}`}
                loading="lazy"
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
