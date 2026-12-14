import { defineModule, topic } from '../../../../core/learning/content.mjs';

function cases(id, title, cards, examples) {
  const rows = examples
    .trim()
    .split('\n')
    .map((line) => {
      const [key, level, sentence, answer, wrong, other, why] = line.split('|');
      const prompt =
        (level === '1' ? 'Wähle die richtige Schreibweise. ' : 'Schreibe das ganze Lückenwort. ') + sentence;
      return [key, level, prompt, answer, wrong, other, why, level === '1' ? 'choice' : 'exact'].join('|');
    });
  return topic(id, title, 'D3/4 4.4', cards, rows.join('\n'));
}
const topics = [
  cases(
    'kurz',
    'Kurze Selbstlaute',
    `
Was ist ein Selbstlaut?|a, e, i, o und u sind Selbstlaute. Sprich Ofen und offen. Hörst du den Unterschied?
Wann hilft die Silbenprobe?|Sprich Son-ne langsam in Silben. Das doppelte n gehört zur Schreibweise nach dem kurzen o.
Braucht jedes kurze Wort doppelte Buchstaben?|Nein. In Kind stehen nach dem kurzen i schon zwei verschiedene Mitlaute.
Wie prüfst du ein kurzes Wort?|Verlängere Ball zu Bälle. Teile Bäl-le in Silben und achte auf das doppelte l.`,
    `
sonne|1|Die So…e scheint.|Sonne|Sone|Sohne|Sprich Son-ne. Das o klingt kurz.
ball|1|Der Ba… rollt.|Ball|Bal|Bahl|Die Mehrzahl Bäl-le zeigt das doppelte l.
kamm|1|Ich kämme mich mit dem Ka… .|Kamm|Kam|Kahm|Vergleiche Käm-me.
teller|2|Der Te…er steht auf dem Tisch.|Teller|Teler|Tehler|Teile Tel-ler in Silben.
wasser|2|Wir trinken Wa…er.|Wasser|Waser|Waßer|Das kurze a steht vor dem scharfen s-Laut. Schreibe ss.
rennen|2|Wir re…en um die Wette.|rennen|renen|rehnen|Sprich ren-nen mit kurzem e.
kissen|2|Mein Kopf liegt auf dem Ki…en.|Kissen|Kisen|Kießen|Das i klingt kurz. Schreibe ss.
schwimmen|3|Im See können wir schwi…en.|schwimmen|schwimen|schwiemmen|Schwim-men hat ein kurzes i und zwei m.
offen|3|Das Fenster steht o…en.|offen|ofen|Offen|Das kurze o unterscheidet offen vom Ofen.
blitz|3|Auf den Bli… folgt Donner.|Blitz|Bliz|Blitts|Nach dem kurzen i wird der z-Laut hier mit tz geschrieben.`,
  ),
  cases(
    'lang',
    'Lange Selbstlaute',
    `
Wann steht oft ie?|Ein lang gesprochenes i schreiben wir häufig mit ie, etwa in Wiese.
Welche Ausnahmen gibt es?|Merke dir Tiger, Igel und Maschine. Das lange i steht hier ohne e.
Was ist ein Dehnungs-h?|In fahren hörst du das h kaum. Es gehört zum Wortstamm und bleibt in Fahrt erhalten.
Wie merkst du dir Doppelvokale?|Sammle Lernwörter wie Boot, Meer und Haar. Sprich sie und markiere den doppelten Buchstaben.`,
    `
wiese|1|Die W…se ist grün.|Wiese|Wise|Wisse|Das lange i schreibt man hier ie.
boot|1|Das B…t fährt über den See.|Boot|Bot|Bott|Merkwort mit doppeltem o.
igel|1|Ein …gel hat Stacheln.|Igel|Iegel|Iggel|Merke dir das lange I ohne e.
brief|2|Ich schreibe einen Br…f.|Brief|Brif|Brieff|Das lange i wird mit ie geschrieben.
uhr|2|Die U… zeigt zwölf.|Uhr|Ur|Uhrh|Merke dir das h vor dem r.
zahn|2|Der Za… tut weh.|Zahn|Zan|Zann|Vergleiche Zähne und Zahnarzt.
bootsee|2|Im M…r leben Wale.|Meer|Mehr|Mer|Meer ist ein Nomen mit zwei e. Mehr bezeichnet eine größere Menge.
fahrt|3|Die Fa…t mit der Bahn dauert lange.|Fahrt|Fart|Fahhrt|Im Wortstamm von fahren steht ein h.
maschine|3|Die Masch…ne läuft.|Maschine|Maschiene|Maschinne|Das lange i in Maschine ist ein Merkwort.
ziehen|3|Wir z…en am Seil.|ziehen|zien|zihen|Zie-hen enthält ie und ein h am Silbenanfang.`,
  ),
  cases(
    'ende',
    'Wörter verlängern',
    `
Warum verlängern?|Am Ende klingen d und t oft gleich. In der längeren Form wird der Unterschied hörbar.
Wie verlängerst du Nomen?|Bilde die Mehrzahl: Hund – Hunde. Du hörst ein d.
Wie verlängerst du Adjektive?|Setze sie vor ein Nomen: bunt – eine bunte Jacke. So hörst du das t.
Wie hilft die Grundform?|Aus er schreibt wird schreiben. Im Wortstamm erkennst du das b.`,
    `
hund|1|Der Hun… bellt.|Hund|Hunt|Hunnt|In Hunde hörst du d.
korb|1|Ein Kor… voll Obst.|Korb|Korp|Korbb|Verlängere zu Körbe.
berg|1|Der Ber… ist hoch.|Berg|Berk|Berck|In Berge hörst du g.
rad|2|Das Ra… dreht sich.|Rad|Rat|Radd|Vergleiche Räder.
gelb|2|Die Zitrone ist gel… .|gelb|gelp|Gelb|Eine gelbe Zitrone lässt das b hören.
kind|2|Das Kin… spielt.|Kind|Kint|Kinnd|In Kinder hörst du d.
bunt|2|Der Schal ist bun… .|bunt|bund|Bunt|Sprich ein bunter Schal.
schreibt|3|Mia schrei…t ein Gedicht.|schreibt|schreipt|schreitt|Die Grundform schreiben hat ein b.
klug|3|Die Idee ist klu… .|klug|kluk|Klug|Eine kluge Idee zeigt das g.
legt|3|Er le…t das Buch hin.|legt|lekt|leggt|Verlängere zu legen.`,
  ),
  cases(
    'ableiten',
    'Umlaute ableiten',
    `
Wie prüfst du ä oder e?|Suche ein verwandtes Wort mit a. Zu Hände passt Hand.
Wie prüfst du äu oder eu?|Suche ein verwandtes Wort mit au. Aus Baum wird Bäume.
Was gehört zur Wortfamilie?|Wörter mit gemeinsamem Stamm und verwandter Bedeutung, etwa fahren, Fahrer und fährt.
Was tun bei Unsicherheit?|Schlage die Grundform im Wörterbuch nach. Nicht zu jedem Wort mit ä findest du leicht ein Wort mit a.`,
    `
hand|1|Wir waschen die H…nde.|Hände|Hende|Hähnde|Hand schreibt man mit a.
baum|1|Im Wald stehen B…me.|Bäume|Beume|Bäme|Die Einzahl ist Baum.
maus|1|Die Katze sieht zwei M…se.|Mäuse|Meuse|Mäuße|Die Einzahl ist Maus.
haus|2|In der Straße stehen H…ser.|Häuser|Heuser|Häußer|Haus hat au, deshalb Häuser mit äu.
kaelte|2|Im Winter spüren wir die K…lte.|Kälte|Kelte|Kählte|Kälte gehört zu kalt.
waelder|2|Hier wachsen dichte W…lder.|Wälder|Welder|Wäldder|Denke an Wald.
freund|2|Ali ist mein Fr…nd.|Freund|Fräund|Freunt|Merke dir Freund mit eu. Freunde zeigt das d.
laeuft|3|Der Hund l…ft schnell.|läuft|leuft|läufft|Die Grundform laufen hat au.
traeumt|3|Das Kind tr…mt im Schlaf.|träumt|treumt|träummt|Denke an Traum und träumen.
kraeftig|3|Der Wind weht kr…ftig.|kräftig|kreftig|kräfftig|Suche das verwandte Nomen Kraft.`,
  ),
  cases(
    'gross',
    'Groß oder klein?',
    `
Wie erkennst du Nomen?|Setze einen Artikel und ein passendes Adjektiv davor: der schnelle Zug.
Wo steht ein Großbuchstabe?|Am Satzanfang, bei Nomen und bei Namen wie Regensburg.
Welche Endungen helfen?|Wörter auf -ung, -heit und -keit sind oft Nomen. Beispiele sind Zeitung, Freiheit und Heiterkeit.
Werden Verben immer klein geschrieben?|In wir lesen ist lesen ein Verb. In das Lesen steht es wie ein Nomen und wird großgeschrieben.`,
    `
katze|1|Die kleine … schläft. (KATZE)|Katze|katze|KATZE|Setze die vor das Nomen.
schnell|1|Das Pferd läuft … . (SCHNELL)|schnell|Schnell|SCHNELL|Das Wort beschreibt hier das Laufen.
name|1|Mein Freund heißt … . (EMIL)|Emil|emil|EMIL|Namen schreibt man groß.
anfang|2|… fahren wir los. (HEUTE)|Heute|heute|HEUTE|Am Satzanfang steht ein Großbuchstabe.
geht|2|Mia … nach Hause. (GEHT)|geht|Geht|GEHT|Geht ist hier ein Verb im Satz.
zeitung|2|Papa liest die … . (ZEITUNG)|Zeitung|zeitung|ZEITUNG|Die Endung -ung ist ein Hinweis auf ein Nomen.
blau|2|Die … Jacke passt. (BLAUE)|blaue|Blaue|BLAUE|Das Adjektiv beschreibt die Jacke.
lesen|3|Das … macht Spaß. (LESEN)|Lesen|lesen|LESEN|Der Artikel macht das Verb hier zum Nomen.
freiheit|3|Wir genießen die … . (FREIHEIT)|Freiheit|freiheit|FREIHEIT|Das Nomen endet auf -heit.
mittag|3|Wir treffen uns heute … . (MITTAG)|Mittag|mittag|MITTAG|Die Tageszeit Mittag ist hier ein Nomen.`,
  ),
  cases(
    'spuren',
    'Fehler aufspüren',
    `
Wie unterscheiden sich ss und ß?|Nach kurzem Selbstlaut steht beim scharfen s-Laut oft ss wie in Kuss. Nach langem Laut oder Doppellaut steht oft ß wie in Fuß und heiß.
Wann schreibst du ck?|Nach einem kurzen betonten Selbstlaut steht für den einfachen k-Laut oft ck, etwa in backen.
Wie prüfst du zusammengesetzte Wörter?|Trenne die Teile. In Fahrrad treffen das r von fahr und das r von Rad aufeinander.
Wie korrigierst du einen Text?|Lies zuerst auf Großschreibung, dann auf schwierige Wortstellen. Prüfe zuletzt die Satzzeichen.`,
    `
fuss|1|Mein linker F… tut weh.|Fuß|Fuss|Fus|Auf das lange u folgt ß.
kuss|1|Ein Ku… auf die Wange.|Kuss|Kuß|Kus|Nach kurzem u steht ss.
backen|1|Wir ba…en Brot.|backen|baken|bakken|Nach dem kurzen a steht ck.
strasse|2|Die Stra…e ist leer.|Straße|Strasse|Strase|Nach dem langen a steht ß.
heiss|2|Die Suppe ist hei… .|heiß|heiss|heis|Nach dem Doppellaut ei steht hier ß.
bruecke|2|Die Brü…e führt über den Bach.|Brücke|Brüke|Brükke|Nach dem kurzen ü steht ck.
katze|2|Die Ka…e schnurrt.|Katze|Kaze|Katse|Der z-Laut nach dem kurzen a wird tz geschrieben.
rad|3|Mein Fah…ad hat zwei Räder.|Fahrrad|Fahrad|Farrad|Fahr und Rad treffen mit zwei r aufeinander.
schiff|3|Wir beobachten die Schi…ahrt. (Schiff + Fahrt)|Schifffahrt|Schiffahrt|Schifahrt|Zwei f und ein weiteres f bleiben erhalten.
nuss|3|Im Kuchen ist eine Ha…elnuss.|Haselnuss|Hasselnuss|Haselnuß|Hasel hat ein einfaches s. Nuss endet nach kurzem u auf ss.`,
  ),
];
export default {
  ...defineModule('klasse-4.deutsch.rechtschreibdetektive', topics),
  title: 'Rechtschreibdetektive',
  subject: 'Deutsch',
  intro: 'Welche Spur hilft dir? Verlängere Wörter, höre auf Silben und entdecke Wortfamilien.',
};
