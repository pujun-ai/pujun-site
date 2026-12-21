'use client'

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/'

function url(file: string, width = 400) {
  return `${BASE}${encodeURIComponent(file)}?width=${width}`
}

const artworks = [
  // Leonardo da Vinci
  { title: 'Mona Lisa', artist: 'Leonardo da Vinci', year: 'c. 1503', file: 'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg' },
  { title: 'The Last Supper', artist: 'Leonardo da Vinci', year: 'c. 1495', file: 'The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg' },
  { title: 'Lady with an Ermine', artist: 'Leonardo da Vinci', year: 'c. 1489', file: 'Lady_with_an_Ermine_-_Leonardo_da_Vinci_-_Google_Art_Project.jpg' },
  { title: 'Vitruvian Man', artist: 'Leonardo da Vinci', year: 'c. 1490', file: 'Da_Vinci_Vitruvian_Man.jpg' },
  { title: 'The Annunciation', artist: 'Leonardo da Vinci', year: 'c. 1472', file: 'Leonardo_da_Vinci_-_Annunciazione_-_Google_Art_Project.jpg' },
  { title: 'Virgin of the Rocks', artist: 'Leonardo da Vinci', year: 'c. 1483', file: 'Leonardo_da_Vinci_-_Virgin_of_the_Rocks_(Louvre).jpg' },
  { title: 'St. John the Baptist', artist: 'Leonardo da Vinci', year: 'c. 1513', file: 'Saint_John_the_Baptist-Leonardo_da_Vinci.jpg' },

  // Michelangelo
  { title: 'The Creation of Adam', artist: 'Michelangelo', year: 'c. 1512', file: 'Michelangelo_-_Creation_of_Adam_(cropped).jpg' },
  { title: 'The Last Judgment', artist: 'Michelangelo', year: '1536–41', file: 'Last_Judgement_(Michelangelo).jpg' },
  { title: 'Doni Tondo', artist: 'Michelangelo', year: 'c. 1507', file: 'Michelangelo_-_Doni_Tondo.jpg' },

  // Raphael
  { title: 'School of Athens', artist: 'Raphael', year: 'c. 1509', file: 'The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg' },
  { title: 'Sistine Madonna', artist: 'Raphael', year: 'c. 1512', file: 'Raphael_-_Madonna_Sixtina.jpg' },
  { title: 'The Transfiguration', artist: 'Raphael', year: '1516–20', file: 'Transfiguration_Raphael.jpg' },
  { title: 'Portrait of Baldassare Castiglione', artist: 'Raphael', year: 'c. 1515', file: 'Raffaello_Sanzio_-_Portrait_of_Baldassare_Castiglione_-_Google_Art_Project.jpg' },
  { title: 'The Three Graces', artist: 'Raphael', year: 'c. 1504', file: 'Raffaello_-_Le_tre_grazie_-_Chantilly.jpg' },
  { title: 'Madonna of the Meadow', artist: 'Raphael', year: 'c. 1506', file: 'Raphael_-_Madonna_del_Prato_-_Kunsthistorisches_Museum.jpg' },

  // Botticelli
  { title: 'The Birth of Venus', artist: 'Sandro Botticelli', year: 'c. 1484', file: 'Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg' },
  { title: 'Primavera', artist: 'Sandro Botticelli', year: 'c. 1477', file: 'Botticelli-primavera.jpg' },
  { title: 'Mars and Venus', artist: 'Sandro Botticelli', year: 'c. 1483', file: 'Botticelli_-_Vénus_et_Mars.jpg' },
  { title: 'The Calumny of Apelles', artist: 'Sandro Botticelli', year: 'c. 1495', file: 'Calunnia_botticelli.jpg' },

  // Titian
  { title: 'Venus of Urbino', artist: 'Titian', year: '1538', file: 'Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg' },
  { title: 'Bacchus and Ariadne', artist: 'Titian', year: 'c. 1520', file: 'Titian_-_Bacchus_and_Ariadne_-_National_Gallery.jpg' },
  { title: 'Assumption of the Virgin', artist: 'Titian', year: '1516–18', file: 'Tizian_041.jpg' },

  // Northern Renaissance
  { title: 'Arnolfini Portrait', artist: 'Jan van Eyck', year: '1434', file: 'Van_Eyck_-_Arnolfini_Portrait.jpg' },
  { title: 'Adoration of the Mystic Lamb', artist: 'Jan van Eyck', year: '1432', file: 'Mystic_Lamb.jpg' },
  { title: 'Self-Portrait', artist: 'Albrecht Dürer', year: '1500', file: 'Albrecht_Dürer_-_1500_self-portrait_(High_resolution_and_detail).jpg' },
  { title: 'Young Hare', artist: 'Albrecht Dürer', year: '1502', file: 'Durer_Young_Hare.jpg' },
  { title: 'The Ambassadors', artist: 'Hans Holbein the Younger', year: '1533', file: 'Holbein-ambassadors.jpg' },
  { title: 'Descent from the Cross', artist: 'Rogier van der Weyden', year: 'c. 1435', file: 'Rogier_van_der_Weyden_-_Descent_from_the_Cross_-_Prado.jpg' },
  { title: 'Portrait of a Lady', artist: 'Rogier van der Weyden', year: 'c. 1460', file: 'Rogier_van_der_Weyden_Portrait_of_a_Lady.jpg' },

  // Bosch
  { title: 'Garden of Earthly Delights', artist: 'Hieronymus Bosch', year: 'c. 1500', file: 'The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution.jpg' },

  // Early Italian Renaissance
  { title: 'Lamentation of Christ', artist: 'Giotto di Bondone', year: 'c. 1305', file: 'Giotto_-_Scrovegni_-_-36-_-_Lamentation_(The_Mourning_of_Christ).jpg' },
  { title: 'The Annunciation', artist: 'Fra Angelico', year: 'c. 1438', file: 'Fra_Angelico_-_The_Annunciation,_1437-46.jpg' },
  { title: 'The Flagellation', artist: 'Piero della Francesca', year: 'c. 1460', file: 'Piero_della_Francesca_-_Flagellation.jpg' },
  { title: 'The Tribute Money', artist: 'Masaccio', year: 'c. 1426', file: 'Masaccio,_tribute_money_01.jpg' },
  { title: 'Dead Christ', artist: 'Andrea Mantegna', year: 'c. 1483', file: 'Andrea_Mantegna_-_The_Dead_Christ_and_Three_Mourners_-_WGA13981.jpg' },
  { title: 'Baptism of Christ', artist: 'Verrocchio & Leonardo', year: 'c. 1475', file: 'Battesimo_di_Cristo_-_Verrocchio_e_Leonardo.jpg' },
  { title: 'Delivery of the Keys', artist: 'Pietro Perugino', year: 'c. 1482', file: 'Perugino_-_Delivery_of_the_Keys_-_WGA17228.jpg' },
  { title: 'Old Man with a Young Boy', artist: 'Domenico Ghirlandaio', year: 'c. 1490', file: 'Domenico_Ghirlandaio_-_Old_Man_and_his_Grandson_-_WGA8831.jpg' },
  { title: 'The Portinari Altarpiece', artist: 'Hugo van der Goes', year: 'c. 1476', file: 'Portinari_Triptych,_Hugo_van_der_Goes_(detail).jpg' },

  // Venetian and Mannerist
  { title: 'The Tempest', artist: 'Giorgione', year: 'c. 1508', file: 'Giorgione_-_The_Tempest_-_Google_Art_Project.jpg' },
  { title: 'Deposition', artist: 'Pontormo', year: 'c. 1528', file: 'Pontormo,_deposizione.jpg' },
  { title: 'The Visitation', artist: 'Pontormo', year: 'c. 1528', file: 'Pontormo_visitation.jpg' },
  { title: 'Portrait of Eleonora di Toledo', artist: 'Bronzino', year: 'c. 1545', file: 'Agnolo_Bronzino_-_Eleonora_di_Toledo_col_figlio_Giovanni_de\'_Medici_-_Google_Art_Project.jpg' },
  { title: 'The Last Supper', artist: 'Tintoretto', year: 'c. 1594', file: 'Jacopo_Tintoretto_-_The_Last_Supper_-_WGA22649.jpg' },
  { title: 'The Wedding at Cana', artist: 'Paolo Veronese', year: '1563', file: 'Paolo_Veronese_-_The_Wedding_at_Cana_-_Louvre.jpg' },
  { title: 'Self-Portrait in a Convex Mirror', artist: 'Parmigianino', year: 'c. 1524', file: 'Parmigianino_Selfportrait.jpg' },

  // El Greco
  { title: 'View of Toledo', artist: 'El Greco', year: 'c. 1596', file: 'El_Greco_-_View_of_Toledo_-_WGA10554.jpg' },
  { title: 'The Burial of Count Orgaz', artist: 'El Greco', year: 'c. 1586', file: 'El_Greco_-_The_Burial_of_the_Count_of_Orgaz.jpg' },

  // Caravaggio (transitional)
  { title: 'Judith Beheading Holofernes', artist: 'Caravaggio', year: 'c. 1599', file: 'Caravaggio_-_Giuditta_e_Oloferne.jpg' },
  { title: 'The Calling of Saint Matthew', artist: 'Caravaggio', year: 'c. 1600', file: 'Caravaggio_-_The_Calling_of_Saint_Matthew.jpg' },

  // Additional famous works
  { title: 'The Annunciation', artist: 'Fra Filippo Lippi', year: 'c. 1450', file: 'Fra_Filippo_Lippi_-_Annunciation_-_WGA13224.jpg' },
  { title: 'Portrait of a Young Man', artist: 'Filippino Lippi', year: 'c. 1485', file: 'Filippino_Lippi_-_Portrait_of_a_Youth_-_WGA13219.jpg' },
]

export default function RenaissanceCollage() {
  return (
    <section id="renaissance" className="renaissance-section">
      <div className="section-label">
        Renaissance Art <span className="section-label-jp">पुनर्जागरण</span>
      </div>
      <h2 className="section-title renaissance-title">
        Five centuries.<br /><em>One tradition.</em>
      </h2>
      <p className="renaissance-intro">
        Painting, fresco, tempera, oil - 50 works from the artists who changed how we see the world.
        From Giotto&apos;s Padua to Caravaggio&apos;s Rome.
      </p>
      <div className="renaissance-grid">
        {artworks.map((work, i) => (
          <div key={i} className="renaissance-cell">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url(work.file)}
              alt={`${work.title} - ${work.artist}`}
              loading="lazy"
              onError={(e) => {
                const cell = e.currentTarget.parentElement as HTMLElement
                if (cell) cell.style.display = 'none'
              }}
            />
            <div className="renaissance-overlay">
              <div className="renaissance-overlay-title">{work.title}</div>
              <div className="renaissance-overlay-artist">{work.artist}</div>
              <div className="renaissance-overlay-year">{work.year}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
