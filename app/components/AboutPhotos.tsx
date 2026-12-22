'use client'

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
function img(file: string, w = 600) {
  return `${BASE}${encodeURIComponent(file)}?width=${w}`
}

const photos = [
  { file: 'Shibuya_crossing_at_night.jpg',                   label: 'Shibuya · Tokyo' },
  { file: 'Fushimi-Inari_taisha_shrine_torii_gates.jpg',     label: 'Fushimi Inari · Kyoto' },
  { file: 'Arashiyama_Bamboo_Grove.jpg',                     label: 'Arashiyama · Kyoto' },
  { file: 'Kabukicho_at_night.jpg',                          label: 'Kabukicho · Tokyo' },
  { file: 'Senso-ji_in_Asakusa,_Tokyo.jpg',                  label: 'Senso-ji · Asakusa' },
  { file: 'Neon_signs_in_Shinjuku,_Tokyo.jpg',               label: 'Shinjuku · Tokyo' },
  { file: 'Vending_machines_in_Japan.jpg',                   label: 'somewhere in Japan' },
  { file: 'Osaka_dotonbori_canal.jpg',                       label: 'Dotonbori · Osaka' },
]

export default function AboutPhotos() {
  return (
    <div className="about-photos">
      <div className="about-photos-label">shot on fujifilm · japan</div>
      <div className="about-photo-grid">
        {photos.map((p, i) => (
          <div key={i} className="about-photo-cell">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img(p.file)}
              alt={p.label}
              loading="eager"
              onLoad={(e) => {
                (e.currentTarget as HTMLImageElement).style.opacity = '1'
              }}
              onError={(e) => {
                const el = e.currentTarget.parentElement as HTMLElement
                if (el) el.style.display = 'none'
              }}
            />
            <span className="about-photo-loc">{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
