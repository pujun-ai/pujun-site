'use client'

const BASE = 'https://commons.wikimedia.org/wiki/Special:FilePath/'
function img(file: string, w = 400) {
  return `${BASE}${encodeURIComponent(file)}?width=${w}`
}

type Work = { type: 'work'; title: string; artist: string; year: string; file: string }
type Note = { type: 'note'; label?: string; text: string }
type Item = Work | Note

function w(title: string, artist: string, year: string, file: string): Work {
  return { type: 'work', title, artist, year, file }
}
function n(text: string, label?: string): Note {
  return { type: 'note', text, label }
}

const items: Item[] = [
  n("walked into the uffizi at 22 and lost three hours. that's about where this started."),

  w('Lamentation of Christ', 'Giotto', 'c. 1305', 'Giotto_-_Scrovegni_-_-36-_-_Lamentation_(The_Mourning_of_Christ).jpg'),
  w('Kiss of Judas', 'Giotto', 'c. 1304', 'Giotto_-_Scrovegni_-_-29-_-_Kiss_of_Judas.jpg'),
  w('Flight into Egypt', 'Giotto', 'c. 1304', 'Giotto_di_Bondone_-_No._20_Scenes_from_the_Life_of_the_Virgin_-_4._Flight_into_Egypt_(detail).jpg'),
  w('Entry into Jerusalem', 'Giotto', 'c. 1304', 'Giotto_-_Scrovegni_-_-26-_-_Entry_into_Jerusalem.jpg'),
  w('The Annunciation', 'Simone Martini', '1333', 'Simone_Martini_-_The_Annunciation_and_Two_Saints_-_WGA21481.jpg'),
  w('Effects of Good Government', 'A. Lorenzetti', 'c. 1338', 'Ambrogio_Lorenzetti_-_Effects_of_Good_Government_in_the_city_-_Google_Art_Project.jpg'),

  n("giotto invented depth. before him everyone was painting people like paper dolls. then this guy shows up in padua in 1305 and suddenly figures have weight, grief, actual faces. one of the strangest inflection points in all of art history.", 'giotto, 1267-1337'),

  w('The Tribute Money', 'Masaccio', 'c. 1426', 'Masaccio,_tribute_money_01.jpg'),
  w('Expulsion from Paradise', 'Masaccio', 'c. 1425', 'Masaccio,_cacciata.jpg'),
  w('The Holy Trinity', 'Masaccio', 'c. 1427', 'Masaccio,_trinità.jpg'),
  w('The Annunciation', 'Fra Angelico', 'c. 1438', 'Fra_Angelico_-_The_Annunciation,_1437-46.jpg'),
  w('Coronation of the Virgin', 'Fra Angelico', 'c. 1435', 'Fra_Angelico_-_Coronation_of_the_Virgin_-_WGA00630.jpg'),
  w('Deposition from the Cross', 'Fra Angelico', 'c. 1432', 'Fra_Angelico_-_Deposition_from_the_Cross_-_WGA00632.jpg'),
  w('Madonna and Child', 'Fra Filippo Lippi', 'c. 1465', 'Filippo_Lippi_-_Madonna_col_Bambino_e_due_angeli_-_Google_Art_Project.jpg'),
  w('The Annunciation', 'Fra Filippo Lippi', 'c. 1450', 'Fra_Filippo_Lippi_-_Annunciation_-_WGA13224.jpg'),
  w('Old Man with a Young Boy', 'Ghirlandaio', 'c. 1490', 'Domenico_Ghirlandaio_-_Old_Man_and_his_Grandson_-_WGA8831.jpg'),
  w('Birth of John the Baptist', 'Ghirlandaio', 'c. 1486', 'Ghirlandaio,_Nascita_del_Battista_02.jpg'),

  n("fra angelico was a monk who prayed before painting every single day. the dominican order required it. you can tell - everything he made looks lit from the inside. there is a kind of confidence in pure gold that secular painters never quite found.", 'fra angelico, c. 1395-1455'),

  w('The Flagellation', 'Piero della Francesca', 'c. 1460', 'Piero_della_Francesca_-_Flagellation.jpg'),
  w('The Resurrection', 'Piero della Francesca', 'c. 1465', 'Piero_della_Francesca_-_The_Resurrection_-_WGA17521.jpg'),
  w('Dead Christ', 'Mantegna', 'c. 1483', 'Andrea_Mantegna_-_The_Dead_Christ_and_Three_Mourners_-_WGA13981.jpg'),
  w('Saint Sebastian', 'Mantegna', 'c. 1480', 'Mantegna_-_Saint_Sebastian_KHM.jpg'),
  w('Camera degli Sposi (ceiling)', 'Mantegna', 'c. 1474', 'Mantegna_Camera_degli_Sposi_ceiling.jpg'),
  w('Saint George and the Dragon', 'Uccello', 'c. 1456', 'Paolo_Uccello_-_Saint_George_and_the_Dragon_-_National_Gallery.jpg'),
  w('The Battle of San Romano', 'Uccello', 'c. 1438', 'Paolo_Uccello_033.jpg'),
  w('Delivery of the Keys', 'Perugino', 'c. 1482', 'Perugino_-_Delivery_of_the_Keys_-_WGA17228.jpg'),
  w('Baptism of Christ', 'Verrocchio & Leonardo', 'c. 1475', 'Battesimo_di_Cristo_-_Verrocchio_e_Leonardo.jpg'),

  n("the foreshortening in mantegna's dead christ is so aggressive it probably shouldn't work. the feet are enormous. he did it on purpose and it still unsettles everyone who sees it in person five hundred years later.", "mantegna's dead christ"),

  w('The Birth of Venus', 'Botticelli', 'c. 1484', 'Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg'),
  w('Primavera', 'Botticelli', 'c. 1477', 'Botticelli-primavera.jpg'),
  w('Mars and Venus', 'Botticelli', 'c. 1483', 'Botticelli_-_Vénus_et_Mars.jpg'),
  w('The Calumny of Apelles', 'Botticelli', 'c. 1495', 'Calunnia_botticelli.jpg'),
  w('Pallas and the Centaur', 'Botticelli', 'c. 1482', 'Botticelli_Pallas_and_the_Centaur.jpg'),
  w('The Annunciation', 'Botticelli', '1489', 'Botticelli,_annunciazione_di_cestello,_1489-90,_01.jpg'),
  w('Mystic Nativity', 'Botticelli', '1500', 'Botticelli_-_Mystic_Nativity.jpg'),
  w('Portrait of a Young Man', 'Botticelli', 'c. 1483', 'Sandro_Botticelli_-_Portrait_of_a_Young_Man_-_WGA2893.jpg'),

  n("primavera has 500 individually identified plants in it. botanists have catalogued almost all of them by species. botticelli probably worked from real samples. the painting is also seven and a half feet wide and nobody knows exactly what it means.", "botticelli's primavera"),

  n("botticelli's blues are chemically impossible. that shade of ultramarine came from lapis lazuli ground so fine it took weeks and cost more than gold. every blue in a fifteenth-century italian painting was a financial decision as much as an aesthetic one.", 'on pigment'),

  w('Mona Lisa', 'Leonardo da Vinci', 'c. 1503', 'Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg'),
  w('Lady with an Ermine', 'Leonardo da Vinci', 'c. 1489', 'Lady_with_an_Ermine_-_Leonardo_da_Vinci_-_Google_Art_Project.jpg'),
  w('Virgin of the Rocks (Louvre)', 'Leonardo da Vinci', 'c. 1483', 'Leonardo_da_Vinci_-_Virgin_of_the_Rocks_(Louvre).jpg'),
  w('St. John the Baptist', 'Leonardo da Vinci', 'c. 1513', 'Saint_John_the_Baptist-Leonardo_da_Vinci.jpg'),
  w('The Annunciation', 'Leonardo da Vinci', 'c. 1472', 'Leonardo_da_Vinci_-_Annunciazione_-_Google_Art_Project.jpg'),
  w('Salvator Mundi', 'Leonardo da Vinci', 'c. 1500', 'Leonardo_da_Vinci,_Salvator_Mundi,_c.1500,_oil_on_walnut.jpg'),
  w('Portrait of a Musician', 'Leonardo da Vinci', 'c. 1486', 'Leonardo_da_Vinci_-_Portrait_of_a_Musician.jpg'),

  n("sfumato - that soft haze at the edges of everything leonardo painted - wasn't a trick. it took him twenty years to develop and nobody fully replicated it. he was also left-handed, wrote in mirror script, and left most things unfinished.", 'on leonardo'),

  w('The Creation of Adam', 'Michelangelo', 'c. 1512', 'Michelangelo_-_Creation_of_Adam_(cropped).jpg'),
  w('The Last Judgment', 'Michelangelo', '1536-41', 'Last_Judgement_(Michelangelo).jpg'),
  w('Doni Tondo', 'Michelangelo', 'c. 1507', 'Michelangelo_-_Doni_Tondo.jpg'),
  w('The Delphic Sibyl', 'Michelangelo', 'c. 1509', 'Michelangelo_-_Sistine_Chapel_-_Delphic_Sibyl.jpg'),
  w('The Libyan Sibyl', 'Michelangelo', 'c. 1511', 'Michelangelo_-_Sistine_Chapel_-_Libyan_Sibyl.jpg'),
  w('Prophet Jeremiah', 'Michelangelo', 'c. 1511', 'Michelangelo,_Jeremia.jpg'),
  w('Creation of the Sun and Moon', 'Michelangelo', 'c. 1511', 'The_Creation_of_the_Sun_Moon_and_Vegetation.jpg'),

  n("he didn't want to paint the sistine chapel. he was a sculptor. pope julius ii basically forced him, and he complained the entire time in letters to his father. the ceiling took four years on scaffolding. it destroyed his back and his eyesight. then he painted the last judgment twenty years later anyway.", 'michelangelo, 1475-1564'),

  w('School of Athens', 'Raphael', 'c. 1509', 'The_School_of_Athens_by_Raffaello_Sanzio_da_Urbino.jpg'),
  w('Sistine Madonna', 'Raphael', 'c. 1512', 'Raphael_-_Madonna_Sixtina.jpg'),
  w('The Transfiguration', 'Raphael', '1516-20', 'Transfiguration_Raphael.jpg'),
  w('Portrait of Castiglione', 'Raphael', 'c. 1515', 'Raffaello_Sanzio_-_Portrait_of_Baldassare_Castiglione_-_Google_Art_Project.jpg'),
  w('La Fornarina', 'Raphael', 'c. 1520', 'Raphael_-_La_Fornarina.jpg'),
  w('Madonna of the Meadow', 'Raphael', 'c. 1506', 'Raphael_-_Madonna_del_Prato_-_Kunsthistorisches_Museum.jpg'),
  w('La Belle Jardiniere', 'Raphael', '1507', 'Raffael_-_Maria_mit_dem_Kinde_und_dem_Johannesknaben.jpg'),
  w('Portrait of Julius II', 'Raphael', 'c. 1512', 'Raphael_-_Portrait_of_Julius_II_-_National_Gallery.jpg'),
  w('La Velata', 'Raphael', 'c. 1515', 'Raphael_La_velata.jpg'),
  w('Madonna of the Goldfinch', 'Raphael', '1505', 'Raphael_-_The_Madonna_of_the_Goldfinch.jpg'),
  w('Saint George and the Dragon', 'Raphael', '1505', 'Raffaello_Sanzio_-_Saint_George_and_the_Dragon.jpg'),

  n("died at 37. thirty-seven. he had been working on the transfiguration from his deathbed, and when he died they placed the unfinished painting at his head during the funeral. the pope reportedly cried. the entire city of rome went into mourning. for a painter.", 'raphael, 1483-1520'),

  w('Venus of Urbino', 'Titian', '1538', 'Tiziano_-_Venere_di_Urbino_-_Google_Art_Project.jpg'),
  w('Bacchus and Ariadne', 'Titian', 'c. 1522', 'Titian_-_Bacchus_and_Ariadne_-_National_Gallery.jpg'),
  w('Assumption of the Virgin', 'Titian', '1516-18', 'Tizian_041.jpg'),
  w('Man with a Glove', 'Titian', 'c. 1520', 'Man_with_a_Glove,_Titian,_Louvre.jpg'),
  w('The Penitent Magdalene', 'Titian', 'c. 1531', 'Tiziano_-_La_Maddalena_Penitente_(Palazzo_Pitti).jpg'),
  w('The Tempest', 'Giorgione', 'c. 1508', 'Giorgione_-_The_Tempest_-_Google_Art_Project.jpg'),
  w('Sleeping Venus', 'Giorgione', 'c. 1510', 'Giorgione_-_Sleeping_Venus_-_Google_Art_Project.jpg'),
  w('Agony in the Garden', 'Giovanni Bellini', 'c. 1465', 'Giovanni_Bellini_-_Agony_in_the_Garden_-_National_Gallery.jpg'),
  w('Pieta', 'Giovanni Bellini', 'c. 1460', 'Giovanni_Bellini_-_Pietà_(Brera)_-_Google_Art_Project.jpg'),
  w('The Last Supper', 'Tintoretto', 'c. 1594', 'Jacopo_Tintoretto_-_The_Last_Supper_-_WGA22649.jpg'),
  w('The Origin of the Milky Way', 'Tintoretto', 'c. 1575', 'Tintoretto_-_The_Origin_of_the_Milky_Way_-_National_Gallery.jpg'),
  w('The Wedding at Cana', 'Veronese', '1563', 'Paolo_Veronese_-_The_Wedding_at_Cana_-_Louvre.jpg'),
  w('Two Venetian Ladies', 'Carpaccio', 'c. 1495', 'Vittore_Carpaccio_-_Two_Venetian_Ladies_-_Google_Art_Project.jpg'),

  n("venice operated on a completely different logic than florence. florence was about neoplatonism and the medici and ideas. venice was about trade, empire, and color. the lagoon light really does look different. titian figured out how to put it on canvas.", 'the venetian school'),

  w('Arnolfini Portrait', 'Jan van Eyck', '1434', 'Van_Eyck_-_Arnolfini_Portrait.jpg'),
  w('The Ghent Altarpiece', 'Jan van Eyck', '1432', 'Mystic_Lamb.jpg'),
  w('Man in a Red Turban', 'Jan van Eyck', '1433', 'Man_in_a_Turban_(van_Eyck).jpg'),
  w('Portrait of a Man', 'Jan van Eyck', '1432', 'Jan_van_Eyck_-_Portrait_of_a_Man_(Self_Portrait)_-_National_Gallery.jpg'),
  w('Descent from the Cross', 'van der Weyden', 'c. 1435', 'Rogier_van_der_Weyden_-_Descent_from_the_Cross_-_Prado.jpg'),
  w('Portrait of a Lady', 'van der Weyden', 'c. 1460', 'Rogier_van_der_Weyden_Portrait_of_a_Lady.jpg'),
  w('The Portinari Altarpiece', 'Hugo van der Goes', 'c. 1476', 'Portinari_Triptych,_Hugo_van_der_Goes_(detail).jpg'),
  w('Portrait of a Young Girl', 'Petrus Christus', 'c. 1470', 'Petrus_Christus_-_Portrait_of_a_Young_Girl_-_Gemäldegalerie.jpg'),

  n("the ghent altarpiece has been stolen more times than any other painting in history. napoleon took it. the nazis took it. the allies found it in a salt mine in austria. some panels are still disputed.", 'the ghent altarpiece'),

  n("van eyck used oil paint in ways nobody had before - layering glazes so thin they were nearly transparent, building up depth that looks almost photographic. the detail in the arnolfini portrait's mirror shows two figures who may be witnesses.", 'on flemish technique'),

  w('Self-Portrait', 'Durer', '1500', 'Albrecht_Dürer_-_1500_self-portrait_(High_resolution_and_detail).jpg'),
  w('Young Hare', 'Durer', '1502', 'Durer_Young_Hare.jpg'),
  w('Melencolia I', 'Durer', '1514', 'Durer_Melancholia_I.jpg'),
  w('Adam and Eve', 'Durer', '1504', 'Albrecht_Dürer_-_Adam_and_Eve_(Prado)_2.jpg'),
  w('The Four Apostles', 'Durer', '1526', 'Albrecht_Dürer_-_The_Four_Apostles_-_WGA07009.jpg'),
  w('Battle of Issus', 'Altdorfer', '1529', 'Albrecht_Altdorfer_-_Battle_of_Issus_-_Alte_Pinakothek.jpg'),
  w('Isenheim Altarpiece', 'Grunewald', 'c. 1515', 'Matthias_Grünewald_-_The_Isenheim_Altarpiece_-_WGA10850.jpg'),

  n("durer was obsessed with mathematical proportion the way some people are obsessed with a band. he wrote four books on it. the praying hands study was a quick sketch for a larger piece. it became the most reproduced drawing in western art. he would have hated that.", 'albrecht durer, 1471-1528'),

  w('Garden of Earthly Delights', 'Bosch', 'c. 1500', 'The_Garden_of_Earthly_Delights_by_Bosch_High_Resolution.jpg'),
  w('The Ship of Fools', 'Bosch', 'c. 1494', 'Jheronimus_Bosch_-_The_Ship_of_Fools.jpg'),
  w('The Haywain Triptych', 'Bosch', 'c. 1516', 'Jheronimus_Bosch_-_The_Haywain_Triptych.jpg'),
  w('The Last Judgment', 'Bosch', 'c. 1482', 'Hieronymus_Bosch_-_The_Last_Judgement_-_Gemäldegalerie.jpg'),
  w('Garden (left panel)', 'Bosch', 'c. 1500', 'Jheronimus_Bosch_-_The_Garden_of_Earthly_Delights,_left_panel.jpg'),

  n("nobody knows what any of it means. we genuinely do not know what bosch was going for. some people think it's moral allegory. some think he belonged to a secret sect. some think he was just having a great time. all three could be true simultaneously.", 'on bosch'),

  w('The Ambassadors', 'Holbein', '1533', 'Holbein-ambassadors.jpg'),
  w('Portrait of Erasmus', 'Holbein', '1523', 'Hans_Holbein_d._J._-_Erasmus_von_Rotterdam_-_Kunstmuseum_Basel.jpg'),
  w('Portrait of Henry VIII', 'Holbein', 'c. 1537', 'After_Hans_Holbein_the_Younger_-_Portrait_of_Henry_VIII_-_Google_Art_Project.jpg'),
  w('Sir Thomas More', 'Holbein', '1527', 'Hans_Holbein_the_Younger_-_Sir_Thomas_More_-_Frick.jpg'),
  w('Anne of Cleves', 'Holbein', '1539', 'Hans_Holbein_the_Younger_-_Anne_of_Cleves_-_Louvre.jpg'),

  n("the ambassadors has a smear across the bottom that looks like a mistake until you crouch at a specific angle and it resolves into a perfect skull. holbein hid it in a 1533 painting because he could.", 'the ambassadors, 1533'),

  w('Hunters in the Snow', 'Bruegel', '1565', 'Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg'),
  w('The Tower of Babel', 'Bruegel', '1563', 'Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project.jpg'),
  w('Peasant Wedding', 'Bruegel', 'c. 1567', 'Pieter_Bruegel_the_Elder_-_Peasant_Wedding_-_Kunsthistorisches_Museum.jpg'),
  w('The Blind Leading the Blind', 'Bruegel', '1568', 'Pieter_Bruegel_the_Elder_-_The_Blind_Leading_the_Blind.jpg'),

  w('Deposition from the Cross', 'Pontormo', 'c. 1528', 'Pontormo,_deposizione.jpg'),
  w('The Visitation', 'Pontormo', 'c. 1528', 'Pontormo_visitation.jpg'),
  w('Portrait of Eleonora di Toledo', 'Bronzino', 'c. 1545', "Agnolo_Bronzino_-_Eleonora_di_Toledo_col_figlio_Giovanni_de'_Medici_-_Google_Art_Project.jpg"),
  w('Self-Portrait in a Convex Mirror', 'Parmigianino', 'c. 1524', 'Parmigianino_Selfportrait.jpg'),
  w('Madonna with the Long Neck', 'Parmigianino', 'c. 1535', 'Parmigianino_-_Madonna_with_the_Long_Neck.jpg'),
  w('Jupiter and Io', 'Correggio', 'c. 1532', 'Antonio_da_Correggio_-_Jupiter_and_Io_-_Google_Art_Project.jpg'),
  w('Assumption of the Virgin', 'Correggio', '1526-30', 'Correggio,_assunzione,_01.jpg'),
  w('Madonna of the Harpies', 'Andrea del Sarto', '1517', 'Andrea_del_Sarto_-_Madonna_delle_Arpie_-_Google_Art_Project.jpg'),

  n("mannerism is what happens when a tradition gets so good at itself it starts to get bored. elongated figures, impossible poses, colors that shouldn't coexist. pontormo's deposition looks like gravity has changed direction.", 'on mannerism'),

  w('The Burial of Count Orgaz', 'El Greco', 'c. 1586', 'El_Greco_-_The_Burial_of_the_Count_of_Orgaz.jpg'),
  w('View of Toledo', 'El Greco', 'c. 1596', 'El_Greco_-_View_of_Toledo_-_WGA10554.jpg'),
  w('Opening of the Fifth Seal', 'El Greco', 'c. 1608', 'El_Greco_Opening_of_the_Fifth_Seal.jpg'),
  w('Saint Francis in Meditation', 'El Greco', 'c. 1580', 'El_Greco_-_Saint_Francis_in_Meditation_-_WGA10602.jpg'),
  w('The Adoration of the Shepherds', 'El Greco', '1612', 'El_Greco_-_The_Adoration_of_the_Shepherds_-_WGA10571.jpg'),

  n("elongated figures, that acid green, colors that look like a storm painted itself. el greco was considered unhinged for about 300 years. then in the 1890s people looked again and went oh. the view of toledo is still the most unsettling landscape in western art.", 'el greco, 1541-1614'),

  w('Judith Beheading Holofernes', 'Caravaggio', 'c. 1599', 'Caravaggio_-_Giuditta_e_Oloferne.jpg'),
  w('The Calling of Saint Matthew', 'Caravaggio', 'c. 1600', 'Caravaggio_-_The_Calling_of_Saint_Matthew.jpg'),
  w('The Supper at Emmaus', 'Caravaggio', 'c. 1601', 'Michelangelo_Merisi_da_Caravaggio_-_The_Supper_at_Emmaus_-_National_Gallery.jpg'),
  w('The Conversion of Saint Paul', 'Caravaggio', 'c. 1601', 'Caravaggio_-_The_Conversion_on_the_Way_to_Damascus.jpg'),
  w('Boy with a Basket of Fruit', 'Caravaggio', 'c. 1593', 'Caravaggio_-_Boy_with_a_Basket_of_Fruit.jpg'),
  w('Narcissus', 'Caravaggio', 'c. 1599', 'Caravaggio_-_Narcissus_at_the_Source.jpg'),
  w('Judith Beheading Holofernes', 'Artemisia Gentileschi', 'c. 1620', 'Artemisia_Gentileschi_-_Judith_Slaying_Holofernes_-_WGA8614.jpg'),

  n("caravaggio killed a man. in a brawl over a tennis match in 1606. spent years as a fugitive while also producing some of the greatest paintings in history. the contrast between light and dark wasn't just technique. it came from somewhere.", 'caravaggio, 1571-1610'),

  n("five hundred years of people looking at the same paintings and finding something new every time. that's not nostalgia. that's just what happens when someone did the work correctly."),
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
        From Giotto&apos;s Padua to Caravaggio&apos;s Rome. Each painting a world.
      </p>
      <div className="renaissance-grid">
        {items.map((item, i) => {
          if (item.type === 'note') {
            return (
              <div key={i} className="renaissance-note">
                {item.label && (
                  <div className="renaissance-note-label">{item.label}</div>
                )}
                <p className="renaissance-note-text">{item.text}</p>
              </div>
            )
          }
          return (
            <div key={i} className="renaissance-cell">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img(item.file)}
                alt={`${item.title} by ${item.artist}`}
                loading="eager"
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
              <div className="renaissance-overlay">
                <div className="renaissance-overlay-title">{item.title}</div>
                <div className="renaissance-overlay-artist">{item.artist}</div>
                <div className="renaissance-overlay-year">{item.year}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
