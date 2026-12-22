'use client'

const C = 'https://upload.wikimedia.org/wikipedia/commons/thumb'

// URLs are deterministic md5-based Wikipedia CDN paths
const photos = [
  { src: `${C}/a/a3/Shibuya_crossing,_looking_from_above,_Japan_2009.jpg/600px-Shibuya_crossing,_looking_from_above,_Japan_2009.jpg`, label: 'Shibuya · Tokyo' },
  { src: `${C}/1/1b/Torii_gates_at_the_Fushimi_Inari_shrine.jpg/600px-Torii_gates_at_the_Fushimi_Inari_shrine.jpg`,                  label: 'Fushimi Inari · Kyoto' },
  { src: `${C}/c/c5/Arashiyama_Bamboo_Grove.jpg/600px-Arashiyama_Bamboo_Grove.jpg`,                                                   label: 'Arashiyama · Kyoto' },
  { src: `${C}/7/77/Golden_Gai,_Shinjuku.jpg/600px-Golden_Gai,_Shinjuku.jpg`,                                                         label: 'Golden Gai · Shinjuku' },
  { src: `${C}/c/c2/Senso-ji,_Asakusa,_Tokyo.jpg/600px-Senso-ji,_Asakusa,_Tokyo.jpg`,                                                label: 'Senso-ji · Asakusa' },
  { src: `${C}/c/c6/Vending_machines_in_Japan.jpg/600px-Vending_machines_in_Japan.jpg`,                                               label: 'somewhere in Japan' },
  { src: `${C}/3/36/Dotonbori_at_night.jpg/600px-Dotonbori_at_night.jpg`,                                                             label: 'Dotonbori · Osaka' },
  { src: `${C}/4/48/Akihabara_dusk_2007.jpg/600px-Akihabara_dusk_2007.jpg`,                                                           label: 'Akihabara · Tokyo' },
]

function handleImg(el: HTMLImageElement | null) {
  if (!el) return
  const show = () => { el.style.opacity = '1' }
  const hide = () => { const p = el.parentElement as HTMLElement; if (p) p.style.display = 'none' }
  if (el.complete) {
    el.naturalHeight > 0 ? show() : hide()
  }
}

export default function AboutPhotos() {
  return (
    <div className="about-photos">
      <div className="about-photos-label">shot on fujifilm · japan</div>
      <div className="about-photo-grid">
        {photos.map((p, i) => (
          <div key={i} className="about-photo-cell">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.label}
              loading="eager"
              ref={handleImg}
              onLoad={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '1' }}
              onError={(e) => { const el = e.currentTarget.parentElement as HTMLElement; if (el) el.style.display = 'none' }}
            />
            <span className="about-photo-loc">{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
