'use client'

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
function img(file: string, w = 400) {
  return `${BASE}${encodeURIComponent(file)}?width=${w}`
}

type Work = { title: string; artist: string; year: string; file: string }

function w(title: string, artist: string, year: string, file: string): Work {
  return { title, artist, year, file }
}

// Five columns, each scrolling vertically at a different speed
// col1 up, col2 down, col3 up, col4 down, col5 up

const col1: Work[] = [
  w('Lamentation of Christ', 'Giotto', 'c. 1305', 'Giotto_-_Scrovegni_-_-36-_-_Lamentation_(The_Mourning_of_Christ).jpg'),
  w('Kiss of Judas', 'Giotto', 'c. 1304', 'Giotto_-_Scrovegni_-_-29-_-_Kiss_of_Judas.jpg'),
  w('Entry into Jerusalem', 'Giotto', 'c. 1304', 'Giotto_-_Scrovegni_-_-26-_-_Entry_into_Jerusalem.jpg'),
  w('The Annunciation', 'Simone Martini', '1333', 'Simone_Martini_-_The_Annunciation_and_Two_Saints_-_WGA21481.jpg'),
  w('The Tribute Money', 'Masaccio', 'c. 1426', 'Masaccio,_tribute_money_01.jpg'),
  w('Expulsion from Paradise', 'Masaccio', 'c. 1425', 'Masaccio,_cacciata.jpg'),
  w('The Annunciation', 'Fra Angelico', 'c. 1438', 'Fra_Angelico_-_The_Annunciation,_1437-46.jpg'),
  w('Coronation of the Virgin', 'Fra Angelico', 'c. 1435', 'Fra_Angelico_-_Coronation_of_the_Virgin_-_WGA00630.jpg'),
  w('Deposition from the Cross', 'Fra Angelico', 'c. 1432', 'Fra_Angelico_-_Deposition_from_the_Cross_-_WGA00632.jpg'),
  w('Madonna and Child', 'Fra Filippo Lippi', 'c. 1465', 'Filippo_Lippi_-_Madonna_col_Bambino_e_due_angeli_-_Google_Art_Project.jpg'),
  w('Old Man with a Young Boy', 'Ghirlandaio', 'c. 1490', 'Domenico_Ghirlandaio_-_Old_Man_and_his_Grandson_-_WGA8831.jpg'),
  w('The Flagellation', 'Piero della Francesca', 'c. 1460', 'Piero_della_Francesca_-_Flagellation.jpg'),
  w('The Resurrection', 'Piero della Francesca', 'c. 1465', 'Piero_della_Francesca_-_The_Resurrection_-_WGA17521.jpg'),
  w('Delivery of the Keys', 'Perugino', 'c. 1482', 'Perugino_-_Delivery_of_the_Keys_-_WGA17228.jpg'),
  w('Effects of Good Government', 'A. Lorenzetti', 'c. 1338', 'Ambrogio_Lorenzetti_-_Effects_of_Good_Government_in_the_city_-_Google_Art_Project.jpg'),
]

const col2: Work[] = [
  w('The Birth of Venus', 'Botticelli', 'c. 1484', 'Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg'),
  w('Primavera', 'Botticelli', 'c. 1477', 'Botticelli-primavera.jpg'),
  w('Mars and Venus', 'Botticelli', 'c. 1483', 'Botticelli_-_Vénus_et_Mars.jpg'),
  w('Pallas and the Centaur', 'Botticelli', 'c. 1482', 'Botticelli_Pallas_and_the_Centaur.jpg'),
  w('Mystic Nativity', 'Botticelli', '1500', 'Botticelli_-_Mystic_Nativity.jpg'),
  w('The Calumny of Apelles', 'Botticelli', 'c. 1495', 'Calunnia_botticelli.jpg'),
  w('Dead Christ', 'Mantegna', 'c. 1483', 'Andrea_Mantegna_-_The_Dead_Christ_and_Three_Mourners_-_WGA13981.jpg'),
  w('Saint Sebastian', 'Mantegna', 'c. 1480', 'Mantegna_-_Saint_Sebastian_KHM.jpg'),
  w('Camera degli Sposi (ceiling)', 'Mantegna', 'c. 1474', 'Mantegna_Camera_degli_Sposi_ceiling.jpg'),
  w('Saint George and the Dragon', 'Uccello', 'c. 1456', 'Paolo_Uccello_-_Saint_George_and_the_Dragon_-_National_Gallery.jpg'),
  w('The Battle of San Romano', 'Uccello', 'c. 1438', 'Paolo_Uccello_033.jpg'),
  w('Two Venetian Ladies', 'Carpaccio', 'c. 1495', 'Vittore_Carpaccio_-_Two_Venetian_Ladies_-_Google_Art_Project.jpg'),
  w('The Adoration of the Magi', 'Gentile da Fabriano', '1423', 'Gentile_da_Fabriano_-_Adoration_of_the_Magi_-_WGA08536.jpg'),
  w('Madonna of the Harpies', 'Andrea del Sarto', '1517', 'Andrea_del_Sarto_-_Madonna_delle_Arpie_-_Google_Art_Project.jpg'),
  w('Baptism of Christ', 'Verrocchio & Leonardo', 'c. 1475', 'Battesimo_di_Cristo_-_Verrocchio_e_Leonardo.jpg'),
]

const col3: Work[] = [
  w('Mona Lisa', 'Leonardo da Vinci', 'c. 1503', 'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg'),
  w('Lady with an Ermine', 'Leonardo da Vinci', 'c. 1489', 'Lady_with_an_Ermine_-_Leonardo_da_Vinci_-_Google_Art_Project.jpg'),
  w('Virgin of the Rocks', 'Leonardo da Vinci', 'c. 1483', 'Leonardo_da_Vinci_-_Virgin_of_the_Rocks_(Louvre).jpg'),
  w('St. John the Baptist', 'Leonardo da Vinci', 'c. 1513', 'Saint_John_the_Baptist-Leonardo_da_Vinci.jpg'),
  w('The Annunciation', 'Leonardo da Vinci', 'c. 1472', 'Leonardo_da_Vinci_-_Annunciazione_-_Google_Art_Project.jpg'),
  w('Salvator Mundi', 'Leonardo da Vinci', 'c. 1500', 'Leonardo_da_Vinci,_Salvator_Mundi,_c.1500,_oil_on_walnut.jpg'),
  w('The Creation of Adam', 'Michelangelo', 'c. 1512', 'Michelangelo_-_Creation_of_Adam_(cropped).jpg'),
  w('The Last Judgment', 'Michelangelo', '1536-41', 'Last_Judgement_(Michelangelo).jpg'),
  w('The Delphic Sibyl', 'Michelangelo', 'c. 1509', 'Michelangelo_-_Sistine_Chapel_-_Delphic_Sibyl.jpg'),
  w('The Libyan Sibyl', 'Michelangelo', 'c. 1511', 'Michelangelo_-_Sistine_Chapel_-_Libyan_Sibyl.jpg'),
  w('Doni Tondo', 'Michelangelo', 'c. 1507', 'Michelangelo_-_Doni_Tondo.jpg'),
  w('Self-Portrait in a Convex Mirror', 'Parmigianino', 'c. 1524', 'Parmigianino_Selfportrait.jpg'),
  w('Madonna with the Long Neck', 'Parmigianino', 'c. 1535', 'Parmigianino_-_Madonna_with_the_Long_Neck.jpg'),
  w('Jupiter and Io', 'Correggio', 'c. 1532', 'Antonio_da_Correggio_-_Jupiter_and_Io_-_Google_Art_Project.jpg'),
  w('Deposition from the Cross', 'Pontormo', 'c. 1528', 'Pontormo,_deposizione.jpg'),
]

const col4: Work[] = [
  w('School of Athens', 'Raphael', 'c. 1509', 'The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg'),
  w('Sistine Madonna', 'Raphael', 'c. 1512', 'Raphael_-_Madonna_Sixtina.jpg'),
  w('The Transfiguration', 'Raphael', '1516-20', 'Transfiguration_Raphael.jpg'),
  w('La Fornarina', 'Raphael', 'c. 1520', 'Raphael_-_La_Fornarina.jpg'),
  w('Madonna of the Meadow', 'Raphael', 'c. 1506', 'Raphael_-_Madonna_del_Prato_-_Kunsthistorisches_Museum.jpg'),
  w('La Belle Jardiniere', 'Raphael', '1507', 'Raffael_-_Maria_mit_dem_Kinde_und_dem_Johannesknaben.jpg'),
  w('Portrait of Castiglione', 'Raphael', 'c. 1515', 'Raffaello_Sanzio_-_Portrait_of_Baldassare_Castiglione_-_Google_Art_Project.jpg'),
  w('Venus of Urbino', 'Titian', '1538', 'Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg'),
  w('Bacchus and Ariadne', 'Titian', 'c. 1522', 'Titian_-_Bacchus_and_Ariadne_-_National_Gallery.jpg'),
  w('Assumption of the Virgin', 'Titian', '1516-18', 'Tizian_041.jpg'),
  w('The Tempest', 'Giorgione', 'c. 1508', 'Giorgione_-_The_Tempest_-_Google_Art_Project.jpg'),
  w('Sleeping Venus', 'Giorgione', 'c. 1510', 'Giorgione_-_Sleeping_Venus_-_Google_Art_Project.jpg'),
  w('Agony in the Garden', 'Giovanni Bellini', 'c. 1465', 'Giovanni_Bellini_-_Agony_in_the_Garden_-_National_Gallery.jpg'),
  w('The Last Supper', 'Tintoretto', 'c. 1594', 'Jacopo_Tintoretto_-_The_Last_Supper_-_WGA22649.jpg'),
  w('The Wedding at Cana', 'Veronese', '1563', 'Paolo_Veronese_-_The_Wedding_at_Cana_-_Louvre.jpg'),
]

const col5: Work[] = [
  w('Arnolfini Portrait', 'Jan van Eyck', '1434', 'Van_Eyck_-_Arnolfini_Portrait.jpg'),
  w('The Ghent Altarpiece', 'Jan van Eyck', '1432', 'Mystic_Lamb.jpg'),
  w('Man in a Red Turban', 'Jan van Eyck', '1433', 'Man_in_a_Turban_(van_Eyck).jpg'),
  w('Self-Portrait', 'Durer', '1500', 'Albrecht_Dürer_-_1500_self-portrait_(High_resolution_and_detail).jpg'),
  w('Melencolia I', 'Durer', '1514', 'Durer_Melancholia_I.jpg'),
  w('Garden of Earthly Delights', 'Bosch', 'c. 1500', 'The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution.jpg'),
  w('The Ship of Fools', 'Bosch', 'c. 1494', 'Jheronimus_Bosch_-_The_Ship_of_Fools.jpg'),
  w('The Haywain Triptych', 'Bosch', 'c. 1516', 'Jheronimus_Bosch_-_The_Haywain_Triptych.jpg'),
  w('The Ambassadors', 'Holbein', '1533', 'Holbein-ambassadors.jpg'),
  w('Portrait of Henry VIII', 'Holbein', 'c. 1537', 'After_Hans_Holbein_the_Younger_-_Portrait_of_Henry_VIII_-_Google_Art_Project.jpg'),
  w('Hunters in the Snow', 'Bruegel', '1565', 'Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg'),
  w('The Burial of Count Orgaz', 'El Greco', 'c. 1586', 'El_Greco_-_The_Burial_of_the_Count_of_Orgaz.jpg'),
  w('View of Toledo', 'El Greco', 'c. 1596', 'El_Greco_-_View_of_Toledo_-_WGA10554.jpg'),
  w('Judith Beheading Holofernes', 'Caravaggio', 'c. 1599', 'Caravaggio_-_Giuditta_e_Oloferne.jpg'),
  w('The Calling of Saint Matthew', 'Caravaggio', 'c. 1600', 'Caravaggio_-_The_Calling_of_Saint_Matthew.jpg'),
]

const columns: { works: Work[]; dir: 'up' | 'down'; speed: number }[] = [
  { works: col1, dir: 'up',   speed: 60 },
  { works: col2, dir: 'down', speed: 48 },
  { works: col3, dir: 'up',   speed: 72 },
  { works: col4, dir: 'down', speed: 55 },
  { works: col5, dir: 'up',   speed: 44 },
]

const notes = [
  { label: 'giotto, 1267-1337',    text: "giotto invented depth. before him everyone was painting people like paper dolls. then this guy shows up in padua in 1305 and suddenly figures have weight, grief, actual faces." },
  { label: 'on leonardo',           text: "sfumato - that soft haze at the edges of everything leonardo painted - wasn't a trick. it took him twenty years to develop and nobody fully replicated it." },
  { label: 'michelangelo, 1475-1564', text: "he didn't want to paint the sistine chapel. he was a sculptor. pope julius ii basically forced him. the ceiling took four years on scaffolding. it destroyed his back and his eyesight." },
  { label: 'raphael, 1483-1520',    text: "died at 37. thirty-seven. he had been working on the transfiguration from his deathbed, and when he died they placed the unfinished painting at his head during the funeral." },
  { label: 'on bosch',              text: "nobody knows what any of it means. we genuinely do not know what bosch was going for. all three theories - moral allegory, secret sect, just having a great time - could be true simultaneously." },
  { label: 'caravaggio, 1571-1610', text: "caravaggio killed a man. in a brawl over a tennis match in 1606. spent years as a fugitive while producing some of the greatest paintings in history. the contrast wasn't just technique." },
]

function ColImg({ work }: { work: Work }) {
  return (
    <div className="rcol-item">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img(work.file)}
        alt={`${work.title} by ${work.artist}`}
        onError={(e) => {
          const el = e.currentTarget.parentElement as HTMLElement
          if (el) el.style.display = 'none'
        }}
      />
      <div className="rcol-overlay">
        <span className="rcol-title">{work.title}</span>
        <span className="rcol-artist">{work.artist} &middot; {work.year}</span>
      </div>
    </div>
  )
}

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
        From Giotto&apos;s Padua to Caravaggio&apos;s Rome.
      </p>

      {/* Scrolling columns */}
      <div className="rcol-grid">
        {columns.map((col, ci) => (
          <div key={ci} className="rcol-column">
            <div
              className={`rcol-track ${col.dir === 'up' ? 'rcol-up' : 'rcol-down'}`}
              style={{ animationDuration: `${col.speed}s` }}
            >
              {col.works.map((work, wi) => <ColImg key={wi} work={work} />)}
              {col.works.map((work, wi) => <ColImg key={`d${wi}`} work={work} />)}
            </div>
          </div>
        ))}
      </div>

      {/* Notes below the grid */}
      <div className="rcol-notes">
        {notes.map((note, i) => (
          <div key={i} className="renaissance-note">
            <div className="renaissance-note-label">{note.label}</div>
            <p className="renaissance-note-text">{note.text}</p>
          </div>
        ))}
        <div className="renaissance-note">
          <p className="renaissance-note-text">
            five hundred years of people looking at the same paintings and finding something new every time. that&apos;s not nostalgia. that&apos;s just what happens when someone did the work correctly.
          </p>
        </div>
      </div>
    </section>
  )
}
