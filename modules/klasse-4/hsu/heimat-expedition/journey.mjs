import { states, districts } from './geography.mjs';
import { neighbours, papers, regions } from './papers.mjs';
import { Q as original } from './content.mjs';
import { bank } from '../../../../core/learning/engine.mjs';

export const stations = {
  bayern: ['Bayern entdecken', 'Schlösser, Bräuche und sieben Bezirke', 'schloss'],
  europa: ['Europa-Entdecker', 'Finde unsere neun Nachbarn und ihre Hauptstädte', 'europa'],
  natur: ['Landschaftsreise', 'Navigiere von den Küsten bis in die Alpen', 'natur'],
  farben: ['Wappen-Werkstatt', 'Male Flaggen aus und baue Bayerns Wappen', 'farben'],
  musik: ['Hymnenstudio', 'Höre die Melodien und fülle die Lücken', 'musik'],
  safari: ['Sehenswürdigkeiten-Safari', 'Erkenne Bauwerke und finde ihren Ort', 'dom'],
  berlin: ['Berlin-Expedition', 'Reise zu fünf Stationen in der Hauptstadt', 'tor'],
  zeit: ['Zeitreise', 'Bringe Ereignisse in die richtige Reihenfolge', 'zeit'],
  detektiv: ['Fakten-Detektiv', 'Prüfe Aussagen und knacke das Lösungswort', 'detektiv'],
  suche: ['Buchstaben-Safari', 'Entdecke die Hauptstädte im Suchgitter', 'suche'],
};
export const units = {
  ...stations,
  probeBY: ['Bayern · Probe A', 'Vom Frankenland bis zu den Alpen', 'natur'],
  probeDE: ['Deutschland · Probe B', 'Von der Nordsee bis zur Zugspitze', 'tor'],
};
export const extra = [];
function add(c, id, level, q, a, others, ex, board, tag = 'Vertiefung') {
  const o = [a, ...others];
  extra.push({
    id: 'reise.' + c + '.' + id,
    c,
    skill: c,
    level,
    q,
    a,
    o,
    ex,
    board,
    kind: 'choice',
    prompt: q,
    answer: a,
    options: o,
    explanation: ex,
    tag,
    source: tag === 'Lehrplanbezug' ? 'HSU 3/4 · 5.1' : 'Heimat-Expedition',
  });
}
const other = (all, a, i) => {
  const rest = all.filter((x) => x !== a);
  return [rest[i % rest.length], rest[(i + 2) % rest.length]];
};
const rows = (c, block, tag) =>
  block
    .trim()
    .split('\n')
    .forEach((line) => {
      const [key, l, q, a, b, d, ex] = line.split('|');
      add(c, key, +l, q, a, [b, d], ex, null, tag);
    });
function locate(c, id, area, q, key, ex, level = 2) {
  const list = pinSets[area],
    letter = list.find((p) => p[3] === key)[0];
  add(
    c,
    id,
    level,
    q,
    letter,
    list.map((p) => p[0]).filter((v) => v !== letter),
    ex,
    { type: 'map', area },
    'Lehrplanbezug',
  );
}
// Coordinates use the same local projections as the existing atlas, plus a small sea margin.
export const pinSets = {
  by: regions[0],
  de: regions[1],
  eu: [
    ['A', 210, 73, 'Dänemark'],
    ['B', 449, 227, 'Polen'],
    ['C', 350, 309, 'Tschechien'],
    ['D', 376, 390, 'Österreich'],
    ['E', 181, 407, 'Schweiz'],
    ['F', 53, 372, 'Frankreich'],
    ['G', 134, 309, 'Luxemburg'],
    ['H', 74, 279, 'Belgien'],
    ['I', 114, 223, 'Niederlande'],
  ],
  sea: [
    ['A', 112, 44, 'Nordsee'],
    ['B', 309, 40, 'Ostsee'],
    ['C', 201, 177, 'Norddeutsches Tiefland'],
    ['D', 180, 350, 'Mittelgebirge'],
    ['E', 304, 528, 'Alpenvorland'],
    ['F', 260, 580, 'Alpen'],
    ['G', 420, 108, 'Rügen'],
  ],
  lake: [
    ['A', 48, 390, 'Bodensee'],
    ['B', 413, 402, 'Chiemsee'],
    ['C', 256, 462, 'Alpen'],
    ['D', 265, 371, 'München'],
    ['E', 218, 188, 'Nürnberg'],
    ['F', 313, 248, 'Regensburg'],
    ['G', 112, 140, 'Würzburg'],
  ],
  water: [
    ['A', 200, 114, 'Main'],
    ['B', 327, 259, 'Donau'],
    ['C', 281, 335, 'Isar'],
    ['D', 400, 355, 'Inn'],
    ['E', 200, 385, 'Lech'],
  ],
  stream: [
    ['A', 81, 347, 'Rhein'],
    ['B', 305, 209, 'Elbe'],
    ['C', 215, 417, 'Main'],
    ['D', 316, 474, 'Donau'],
  ],
};
for (const [i, entries] of papers.entries()) {
  const c = i ? 'probeDE' : 'probeBY';
  for (const [id, q, a, ex, distractors] of entries) {
    if (!distractors) locate(c, id, i ? 'de' : 'by', q, regions[i].find((p) => p[0] === a)[3], ex);
    else add(c, id, 1, q, a, distractors, ex);
  }
}
export const groups = {};
function pairRound(c, group, data, ask, detail) {
  groups[group] = [];
  data.forEach(([k, a], i) => {
    // The geographic names are stable, unlike the order of the rows.
    const slug = k
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .normalize('NFD')
      .replace(/[^a-z]/g, '');
    add(
      c,
      group + '-' + slug,
      1,
      ask(k),
      a,
      other(
        data.map((x) => x[1]),
        a,
        i,
      ),
      detail(k, a),
    );
    groups[group].push(extra.at(-1));
  });
}
pairRound(
  'bayern',
  'bezirke',
  districts,
  (k) => 'Welche Stadt ist der Regierungssitz im Regierungsbezirk ' + k + '?',
  (k, a) => k + ' hat seinen Regierungssitz in ' + a + '.',
);
const stateOf = (name) => (name === 'Saarland' ? 'des Saarlandes' : 'von ' + name);
pairRound(
  'suche',
  'laender',
  states,
  (k) => 'Wie heißt die Landeshauptstadt ' + stateOf(k) + '?',
  (k, a) => a + ' ist die Hauptstadt ' + stateOf(k) + '.',
);
pairRound(
  'europa',
  'nachbarn',
  neighbours,
  (k) =>
    k === 'Schweiz'
      ? 'Wie heißt die Bundesstadt der Schweiz?'
      : k === 'Niederlande'
        ? 'Wie heißt die Hauptstadt der Niederlande?'
        : 'Wie heißt die Hauptstadt von ' + k + '?',
  (k, a) =>
    k +
    ' – ' +
    a +
    '. ' +
    (k === 'Schweiz'
      ? 'Bern ist die Bundesstadt der Schweiz.'
      : k === 'Niederlande'
        ? 'Die Regierung sitzt in Den Haag.'
        : 'Das Land grenzt an Deutschland.'),
);
for (const [country, capital] of neighbours) {
  const pin = pinSets.eu.find((x) => x[3] === country)[0];
  locate(
    'europa',
    pin,
    'eu',
    'In welchem Nachbarland Deutschlands liegt die Stadt ' + capital + '?',
    country,
    country + ' – ' + capital + '.',
    3,
  );
}
const factsBY = [
  ['oberbayern', 'Oberbayern', 'Chiemsee und Alpen', 'Deutsches Museum in München'],
  ['niederbayern', 'Niederbayern', 'Donautal und Bayerischer Wald', 'Passau mit drei Flüssen'],
  ['schwaben', 'Schwaben', 'Allgäu und Lech', 'Schloss Neuschwanstein bei Füssen'],
  ['oberpfalz', 'Oberpfalz', 'Oberpfälzer Wald und Naab', 'Steinerne Brücke in Regensburg'],
  ['oberfranken', 'Oberfranken', 'Frankenwald und Fichtelgebirge', 'Altes Rathaus in Bamberg'],
  ['mittelfranken', 'Mittelfranken', 'Fränkisches Seenland und Frankenhöhe', 'Kaiserburg in Nürnberg'],
  ['unterfranken', 'Unterfranken', 'Rhön und Spessart', 'Residenz in Würzburg'],
];
for (const [i, [id, name, land, sight]] of factsBY.entries()) {
  locate(
    'bayern',
    id,
    'by',
    sight + ' – in welchem Regierungsbezirk bist du?',
    name,
    name + ' · ' + land + '. Ausflugsziel: ' + sight + '.',
    3,
  );
}
rows(
  'bayern',
  `
nachbarn|2|Welcher Bezirk grenzt NICHT an Mittelfranken?|Niederbayern|Schwaben|Oberpfalz|Nachbarn sind Unterfranken, Oberfranken, Oberpfalz, Oberbayern und Schwaben. Im Westen liegt Baden-Württemberg.
freiheit|1|Welche beiden Nachbarn Bayerns heißen ebenfalls Freistaat?|Sachsen und Thüringen|Hessen und Sachsen|Hessen und Baden-Württemberg|Alle drei Freistaaten sind Republiken und Teil Deutschlands.
ende|2|Bis zu welchem Jahr war Bayern ein Königreich?|1918|1949|1990|1918 endete die Herrschaft der Könige in Bayern.
zahlen|2|Welche Fläche hat Bayern ungefähr?|70 550 km²|7 000 km²|357 600 km²|Bayern ist das flächengrößte Bundesland. Deutschland ist etwa fünfmal so groß.
menschen|1|Wie viele Menschen leben ungefähr in Bayern (Stand 2026)?|13 Millionen|83 Millionen|1 Million|In Bayern leben über 13 Millionen Menschen. In Nordrhein-Westfalen leben mehr.
chef|1|Wer leitet die bayerische Staatsregierung (Stand Dezember 2026)?|Markus Söder|Friedrich Merz|Frank-Walter Steinmeier|Der Ministerpräsident leitet die Staatsregierung. Ihr Sitz ist München.
dialekt|2|Welche Sprachgruppe ist besonders in Nürnberg verbreitet?|Fränkisch|Plattdeutsch|Sorbisch|Auch Bairisch und Schwäbisch werden in Bayern gesprochen. Nicht überall klingt der Dialekt gleich.
tradition|1|In welcher Stadt findet das Oktoberfest auf der Theresienwiese statt?|München|Regensburg|Würzburg|Trachten, Blasmusik und Brezen begegnen dir dort. Jede Region hat auch eigene Feste.
natur|1|Welches Tier lebt in den Alpen und hält Winterschlaf in seinem Bau?|Murmeltier|Seehund|Storch|Im Hochgebirge findest du auch das geschützte Edelweiß.
betrieb|2|Welche Lebensmittel stellt eine Allgäuer Sennerei aus Milch her?|Käse und Butter|Lebkuchen und Brezen|Äpfel und Birnen|Im Allgäu weiden viele Kühe. Eine Sennerei verarbeitet ihre Milch.`,
  'Zusatzwissen',
);
rows(
  'europa',
  `
bund|2|Wie heißt der Zusammenschluss von Belgien, den Niederlanden und Luxemburg?|Benelux|Skandinavien|Baltikum|Be, Ne und Lux sind die Anfänge der Ländernamen.
grenze|2|Wie viele Staaten grenzen auf dem Landweg an Deutschland?|Neun|Sieben|Sechzehn|Beginne im Norden bei Dänemark und wandere auf der Karte im Uhrzeigersinn.`,
);
rows(
  'natur',
  `
rhein|2|Welcher Fluss hat den längsten Abschnitt in Deutschland?|Rhein|Main|Donau|Der Rhein fließt durch den Westen. Über alle Länder hinweg ist die Donau länger.
see|3|Welcher ist der größte See, der ganz in Deutschland liegt?|Müritz|Chiemsee|Brombachsee|Die Müritz liegt in Mecklenburg-Vorpommern. Der größere Bodensee gehört nicht allein zu Deutschland.
insel|1|Welche Insel gehört zur Nordsee?|Sylt|Rügen|Usedom|Sylt, Föhr und Amrum liegen in der Nordsee.
spree|2|Auf welchen beiden Flüssen kannst du in Berlin Boot fahren?|Spree und Havel|Rhein und Main|Lech und Isar|Die Spree mündet in Berlin in die Havel.
franken|2|Welcher Fluss fließt durch Nürnberg?|Pegnitz|Isar|Weser|In Fürth bilden Pegnitz und Rednitz die Regnitz.
muenchen|2|Durch welche Stadt fließt die Isar?|München|Würzburg|Passau|Die Isar kommt aus den Alpen und fließt zur Donau.
ruhr|2|Wo liegen die vielen Industriestädte des Ruhrgebiets?|Nordrhein-Westfalen|Sachsen|Bayern|Essen und Dortmund gehören zum Ruhrgebiet. Die Ruhr mündet in den Rhein.`,
);
const landscapeNotes = {
  Nordsee: 'Die Nordsee liegt westlich von Dänemark. An ihrer Küste findest du das Wattenmeer.',
  Ostsee: 'Die Ostsee liegt östlich von Dänemark. Auch die Insel Rügen liegt hier.',
  'Norddeutsches Tiefland':
    'Norddeutsches Tiefland heißt die flache Landschaft im Norden. Weiter südlich beginnen die Mittelgebirge.',
  Mittelgebirge: 'Harz und Rhön sind Mittelgebirge. Ihre Berge sind niedriger als die Alpengipfel.',
  Alpenvorland:
    'Im Alpenvorland zwischen Donau und Alpen liegen Hügel und viele Seen. Einer davon ist der Chiemsee.',
  Alpen: 'Die Alpen liegen ganz im Süden. Hier ragt die Zugspitze 2 962 Meter hoch auf.',
  Rügen: 'Rügen gehört zu Mecklenburg-Vorpommern. Die Insel ist bekannt für ihre weißen Kreidefelsen.',
  Bodensee:
    'Am Bodensee treffen Deutschland, Österreich und die Schweiz zusammen. Lindau liegt am bayerischen Ufer.',
  Chiemsee: 'Der Chiemsee liegt südöstlich von München. Er ist der größte See, der ganz in Bayern liegt.',
  München: 'München liegt an der Isar in Oberbayern. Hier sitzt die bayerische Staatsregierung.',
  Nürnberg: 'Die Kaiserburg liegt über der Altstadt von Nürnberg in Mittelfranken.',
  Regensburg: 'Regensburg liegt an der Donau. Dort überspannt die Steinerne Brücke den Fluss.',
  Würzburg: 'Würzburg liegt in Unterfranken. Der Main fließt mitten durch die Stadt.',
  Main: 'Der Main fließt durch Würzburg und Frankfurt. Bei Mainz mündet er in den Rhein.',
  Donau:
    'Die Donau fließt von Regensburg nach Passau weiter nach Österreich und schließlich ins Schwarze Meer.',
  Isar: 'Die Isar fließt aus den Alpen durch München und mündet bei Deggendorf in die Donau.',
  Inn: 'Der Inn fließt durch Tirol. In Passau treffen Inn, Donau und Ilz zusammen.',
  Lech: 'Der Lech kommt aus den Alpen. Nördlich von Augsburg mündet er in die Donau.',
  Rhein: 'Der Rhein fließt im Westen durch Köln und weiter in die Niederlande.',
  Elbe: 'Die Elbe fließt durch Dresden und Hamburg. Sie mündet in die Nordsee.',
};
for (const [area, hints] of Object.entries({
  sea: [
    'das Meer westlich von Dänemark (DK)',
    'das Meer an der Küste von Mecklenburg-Vorpommern',
    'das flache Land hinter der Küste',
    'die Landschaft, zu der Harz und Rhön gehören',
    'das hügelige Land nördlich der Alpen',
    'das Hochgebirge im Süden Deutschlands',
    'die größte deutsche Insel in der Ostsee',
  ],
  lake: [
    'den See zwischen Deutschland, Österreich und der Schweiz',
    'den See mit dem Spitznamen „Bayerisches Meer“',
    'das Hochgebirge im Süden Bayerns',
    'die bayerische Landeshauptstadt',
    'die Stadt mit der Kaiserburg',
    'den Regierungssitz der Oberpfalz',
    'die Stadt mit der berühmten Residenz am Main',
  ],
  water: [
    'den Fluss durch Würzburg',
    'den Fluss, der Regensburg mit Passau verbindet',
    'den Fluss durch München',
    'den Fluss aus Tirol, der bei Passau in die Donau mündet',
    'den Fluss, der durch Augsburg fließt und in die Donau mündet',
  ],
  stream: [
    'den Fluss durch Köln',
    'den Fluss durch Hamburg',
    'den Fluss durch Frankfurt in Hessen',
    'den Fluss, in den bei Passau der Inn mündet',
  ],
})) {
  pinSets[area].forEach(([letter, , , name], i) =>
    locate('natur', area + letter, area, 'Finde ' + hints[i] + '.', name, landscapeNotes[name]),
  );
}

export const stops = [
  [
    'tor',
    'Brandenburger Tor',
    'Berlin',
    'Ein Tor mit Säulen und einem Wagen mit vier Pferden. Es steht am Pariser Platz und erinnert an die deutsche Einheit.',
  ],
  [
    'reich',
    'Reichstagsgebäude',
    'Berlin',
    'Über dem Sitz des Deutschen Bundestages erhebt sich eine große Glaskuppel. Hier beraten die Abgeordneten über Gesetze.',
  ],
  ['turm', 'Fernsehturm', 'Berlin', 'Am Alexanderplatz ragt seine Kugel hoch über die Dächer der Stadt.'],
  [
    'platz',
    'Alexanderplatz',
    'Berlin',
    'Die Weltzeituhr zeigt die Uhrzeit in vielen Städten der Welt. Hier treffen sich zahlreiche Straßenbahnen.',
  ],
  [
    'insel',
    'Museumsinsel',
    'Berlin',
    'Auf einer Insel in der Spree stehen mehrere Museen. Hier siehst du die Kuppel des Bode-Museums.',
  ],
  [
    'burg',
    'Kaiserburg',
    'Nürnberg',
    'Ein runder Turm und rote Dächer über der Altstadt. Die Burg wurde nach dem Zweiten Weltkrieg wieder aufgebaut.',
  ],
  [
    'schloss',
    'Schloss Neuschwanstein',
    'Schwangau bei Füssen',
    'König Ludwig II. ließ das Schloss mit den spitzen Türmen am Alpenrand errichten.',
  ],
  [
    'holsten',
    'Holstentor',
    'Lübeck',
    'Zwei runde Backsteintürme bewachen das alte Tor der Hansestadt in Schleswig-Holstein.',
  ],
  [
    'dom',
    'Kölner Dom',
    'Köln',
    'Die gotische Kirche am Rhein hat zwei hohe Türme. Gebaut wurde von 1248 bis 1880 mit langen Pausen.',
  ],
  [
    'sans',
    'Schloss Sanssouci',
    'Potsdam',
    'Über den Weinbergterrassen liegt das Sommerschloss Friedrichs II. Sein Name bedeutet „ohne Sorge“.',
  ],
  [
    'watt',
    'Wattenmeer',
    'Nordseeküste',
    'Bei Ebbe siehst du Wattboden und Spuren der Wattwürmer. Bei Flut kehrt das Wasser zurück.',
  ],
];
const itinerary = [...stops.slice(5), stops[0], stops[1]];
for (const [i, [pic, name, place, detail]] of stops.entries()) {
  const berlin = i < 5;
  const list = berlin ? stops.slice(0, 5) : itinerary;
  add(
    berlin ? 'berlin' : 'safari',
    pic,
    1,
    'Wie heißt ' + (pic === 'watt' ? 'diese Landschaft' : 'dieses Wahrzeichen') + '?',
    name,
    other(
      list.map((s) => s[1]),
      name,
      i,
    ),
    detail,
    {
      type: 'picture',
      pic,
      alt: pic === 'schloss' ? 'Ein helles Schloss mit spitzen Türmen am Alpenrand' : detail.split('. ')[0],
    },
  );
}
groups.orte = [];
for (const [i, [pic, name, place, detail]] of stops.entries()) {
  if (pic === 'platz') continue;
  add(
    'safari',
    pic + '-ort',
    2,
    'Wo findest du das Wahrzeichen „' + name + '“?',
    place,
    other([...new Set(stops.map((s) => s[2]))], place, i),
    detail,
    { type: 'picture', pic, alt: name },
  );
  groups.orte.push(extra.at(-1));
}
rows(
  'berlin',
  `
sitz|1|In welcher Stadt arbeiten die Bundesregierung und der Bundestag hauptsächlich?|Berlin|Bonn|Potsdam|Berlin ist seit 1990 wieder Hauptstadt des vereinten Deutschlands. Das Parlament zog 1999 um.
staat|2|Welches Bundesland umgibt Berlin?|Brandenburg|Mecklenburg-Vorpommern|Sachsen|Berlin ist ein eigener Stadtstaat innerhalb Brandenburgs.
gruen|2|Was passt zu Berlin als grüner Stadt?|Parks, Wälder und Seen|Nur Büros und Straßen|Nur Äcker und Weiden|Im Tiergarten und am Wannsee findest du mitten in der Großstadt Natur.
praesident|2|Wer vertritt Deutschland als Staatsoberhaupt nach außen?|Bundespräsident|Bundeskanzler|Bürgermeister|Der Bundespräsident empfängt Staatsgäste und unterzeichnet Gesetze.
regierung|2|Wer leitet die Bundesregierung (Stand Dezember 2026)?|Friedrich Merz|Markus Söder|Frank-Walter Steinmeier|Friedrich Merz ist Bundeskanzler. Markus Söder leitet die bayerische Staatsregierung.
amt|2|Wer ist im Dezember 2026 Bundespräsident?|Frank-Walter Steinmeier|Friedrich Merz|Markus Söder|Der Bundespräsident hat seinen Amtssitz im Schloss Bellevue in Berlin.
daten|3|Wie groß ist die Fläche von Berlin ungefähr?|890 km²|89 000 km²|9 km²|Berlin hat rund 890 km² Fläche und mehrere Millionen Einwohnerinnen und Einwohner.`,
  'Zusatzwissen',
);
function sequence(c, id, level, q, steps, ex, type, model = {}) {
  const answer = steps.join(' → ');
  add(
    c,
    id,
    level,
    q,
    answer,
    [[...steps].reverse().join(' → ')],
    ex,
    { type, steps, ...model },
    'Zusatzwissen',
  );
}
sequence(
  'farben',
  'de',
  1,
  'Male die deutsche Flagge von oben nach unten aus.',
  ['Schwarz', 'Rot', 'Gold'],
  'Drei gleich breite Streifen. Gold wird oft gelb dargestellt.',
  'paint',
);
sequence(
  'farben',
  'by',
  1,
  'Male Bayerns Streifenflagge von oben nach unten aus.',
  ['Weiß', 'Blau'],
  'Die zweite Landesflagge hat weiß-blaue Rauten.',
  'paint',
);
sequence(
  'farben',
  'adler',
  2,
  'Wähle die Farben für Schild, Adler und Schnabel in dieser Reihenfolge.',
  ['Gold', 'Schwarz', 'Rot'],
  'Auf Gold siehst du einen schwarzen Adler mit rotem Schnabel und roten Fängen.',
  'eagle',
);
sequence(
  'farben',
  'schild',
  3,
  'Baue die vier Felder des bayerischen Wappens von links oben nach rechts unten.',
  ['Goldener Löwe', 'Fränkischer Rechen', 'Blauer Panther', 'Drei schwarze Löwen'],
  'Oben stehen Oberpfalz und Franken, unten Altbayern (Ober- und Niederbayern) und Schwaben.',
  'crest',
);
for (const [i, [symbol, area]] of [
  ['Goldener Löwe', 'Oberpfalz'],
  ['Fränkischer Rechen', 'Franken'],
  ['Blauer Panther', 'Ober- und Niederbayern'],
  ['Drei schwarze Löwen', 'Schwaben'],
  ['Weiß-blaue Rauten', 'Ganz Bayern'],
].entries()) {
  add(
    'farben',
    'feld' + i,
    2,
    'Wofür steht dieses Zeichen im großen bayerischen Wappen?',
    area,
    other(['Oberpfalz', 'Franken', 'Ober- und Niederbayern', 'Schwaben', 'Ganz Bayern'], area, i),
    symbol + ' – das Zeichen steht für ' + area + '.',
    { type: 'symbol', i, alt: symbol },
  );
}
rows(
  'farben',
  `
krone|3|Was bedeutet die Volkskrone auf dem Wappen?|Die Staatsgewalt geht vom Volk aus.|Bayern hat einen König.|Bayern hat eine Königin.|Die Volkskrone löste das Zeichen der königlichen Herrschaft ab.
klein|2|Welche Teile bilden das kleine Staatswappen Bayerns?|Rautenschild und Volkskrone|Rechen und Adler|Panther und Löwe|Die weiß-blauen Rauten erinnern an die Grafen von Bogen und die Wittelsbacher.`,
);
const gaps = [
  ['by', 'Gott mit dir, du Land der …', 'Bayern', 'Berge', 'Seen'],
  ['by', '… Erde, Vaterland!', 'Deutsche', 'Weite', 'Bunte'],
  ['by', 'Über deinen weiten …', 'Gauen', 'Wegen', 'Wiesen'],
  ['by', 'Er behüte deine …', 'Fluren', 'Uhren', 'Blumen'],
  ['by', 'Und erhalte dir die Farben seines Himmels, weiß und …', 'blau', 'grün', 'rot'],
  ['de', 'Einigkeit und Recht und …', 'Freiheit', 'Freizeit', 'Frieden'],
  ['de', 'Für das deutsche …', 'Vaterland', 'Himmelszelt', 'Bundesland'],
  ['de', 'Danach lasst uns alle …', 'streben', 'suchen', 'singen'],
  ['de', 'Brüderlich mit Herz und …', 'Hand', 'Mut', 'Geist'],
  ['de', 'Einigkeit und Recht und Freiheit sind des Glückes …', 'Unterpfand', 'Weg', 'Mitte'],
  ['de', 'Blüh im … dieses Glückes', 'Glanze', 'Lichte', 'Zauber'],
];
for (const [i, [song, line, a, b, d]] of gaps.entries()) {
  add(
    'musik',
    song + i,
    1,
    'Welches Wort fehlt? „' + line + '“',
    a,
    [b, d],
    line.slice(0, line.lastIndexOf('…')) + a + line.slice(line.lastIndexOf('…') + 1),
    { type: 'song', song },
    'Zusatzwissen',
  );
}
rows(
  'musik',
  `
text|2|Wer schrieb den ursprünglichen Text der Bayernhymne?|Michael Öchsner|Konrad Max Kunz|Joseph Haydn|Das Lied „Für Bayern“ entstand 1860. Konrad Max Kunz komponierte die Melodie.
gau|2|Was ist ein Gau in der Bayernhymne?|Eine Gegend|Ein Fluss|Ein Berggipfel|Gemeint ist ein Landstrich. Mit Fluren sind Wiesen und Felder gemeint.
lied|2|Welche Strophe des Liedes der Deutschen ist unsere Nationalhymne?|Die dritte|Die erste|Die zweite|Bei feierlichen Anlässen erklingt die dritte Strophe.
haydn|2|Wer komponierte die Melodie der deutschen Nationalhymne?|Joseph Haydn|Michael Öchsner|Konrad Max Kunz|Haydn schrieb die Melodie 1797. Hoffmann von Fallersleben schrieb den Text 1841 auf Helgoland.
textde|3|Wer schrieb den Text des Liedes der Deutschen?|Hoffmann von Fallersleben|Joseph Haydn|Michael Öchsner|Seine dritte Strophe beginnt mit Einigkeit und Recht und Freiheit.
anlass|1|Wann wird eine Hymne oft gespielt?|Beim Staatsbesuch|Beim Zähneputzen|In der Pause vor jeder Stunde|Eine Hymne ist ein feierliches Lied. Sie erklingt auch vor manchen Sportveranstaltungen.`,
  'Zusatzwissen',
);
const histories = [
  [
    'de',
    'Ordne die Ereignisse in Deutschland. Beginne mit dem frühesten.',
    ['Gründung der Bundesrepublik', 'Bau der Berliner Mauer', 'Öffnung der Mauer', 'Wiedervereinigung'],
    '1949, 1961, 1989 und 1990 gehören zu diesen Ereignissen.',
  ],
  [
    'by',
    'Ordne die Ereignisse in Bayern. Was geschah zuerst?',
    ['Lied „Für Bayern“ entsteht', 'Ende des Königreichs', 'Heutiges großes Wappen wird eingeführt'],
    '1860 entstand das Lied, 1918 endete die Monarchie, 1950 kam das Wappen.',
  ],
  [
    'berlin',
    'Ordne die Ereignisse in Berlin. Beginne mit dem frühesten.',
    [
      'Berlin wird in vier Sektoren geteilt',
      'Bau der Berliner Mauer',
      'Mauerfall',
      'Bundestag zieht ins Reichstagsgebäude',
    ],
    'Nach 1945 gab es vier Sektoren. Die Mauer stand von 1961 bis 1989. Der Bundestag zog 1999 um.',
  ],
  [
    'lied',
    'Was kam zuerst? Ordne die Schritte vom ältesten zum jüngsten.',
    ['Haydn schreibt die Melodie', 'Hoffmann schreibt den Text', 'Öchsner und Kunz schaffen das Bayernlied'],
    '1797 – 1841 – 1860. Text und Melodie der deutschen Hymne entstanden zu unterschiedlichen Zeiten.',
  ],
  [
    'stadt',
    'Ordne vom ältesten zum jüngsten Ereignis.',
    ['Baubeginn des Kölner Doms', 'Bau von Schloss Sanssouci', 'Fertigstellung des Kölner Doms'],
    '1248 begann der Dombau. Sanssouci entstand ab 1745. 1880 wurde der Dom vollendet.',
  ],
];
for (const [id, q, steps, ex] of histories) sequence('zeit', id, 3, q, steps, ex, 'order');
rows(
  'zeit',
  `
mauer|1|Wann begann der Bau der Berliner Mauer?|1961|1989|1949|Ab dem 13. August 1961 versperrte die DDR die Grenze in Berlin.
einheit|2|Wann feiern wir den Tag der Deutschen Einheit?|3. Oktober|9. November|1. Mai|Am 3. Oktober 1990 wurde Deutschland wiedervereinigt. Am 9. November 1989 öffnete sich die Mauer.
brd|2|Wofür steht BRD?|Bundesrepublik Deutschland|Bundesrat Deutschland|Bayerische Republik Deutschland|Deutschland ist ein Bundesstaat. Seine 16 Länder regeln viele Dinge selbst.`,
  'Zusatzwissen',
);
// Both judgements need a supporting fact. The second choice never depends on the first.
const evidence = [
  ['Welches Bundesland hat die größte Fläche?', 'Bayern', 'Bremen'],
  ['In welchem Teil Europas liegt Deutschland?', 'In der Mitte', 'Ganz im Süden'],
  ['Welches dieser Gewässer ist ein See?', 'Bodensee', 'Ostsee'],
  ['Welcher Fluss hat den längsten Abschnitt in Deutschland?', 'Rhein', 'Weser'],
  ['Wer entwickelte die ersten Fruchtgummibären?', 'Hans Riegel', 'Joseph Haydn'],
  ['Woraus kann man Brot backen?', 'Aus Roggen und Weizen', 'Nur aus Mais'],
  ['Was hörst du bei einer Kuckucksuhr zur vollen Stunde?', 'Einen Vogelruf', 'Ein Hundegebell'],
  ['Woraus bestehen wetterfeste Gartenzwerge noch?', 'Kunststoff', 'Papier'],
  ['Was liegt zwischen Deutschland und Schweden?', 'Ostsee', 'Alpen'],
  ['Wie oft passt Bayern ungefähr in diese Fläche?', 'Fünfmal', 'Zweimal'],
  ['Welche Einwohnerzahl passt zu Bayern?', 'Etwa 13 Millionen', 'Etwa 90 Millionen'],
  ['Wer wählt den Ministerpräsidenten?', 'Bayerischer Landtag', 'Bundesrat'],
];
const claims = [
  [
    false,
    'Alle Bundesländer sind gleich groß.',
    'Bayern ist das größte Bundesland nach Fläche, Bremen das kleinste.',
  ],
  [true, 'Deutschland liegt in Europa.', 'Es liegt in der Mitte Europas und hat neun Nachbarstaaten.'],
  [
    false,
    'Die Nordsee ist Deutschlands größter See.',
    'Die Nordsee ist ein Meer. Der Bodensee ist ein See und liegt an drei Ländern.',
  ],
  [
    false,
    'Der Main hat den längsten Flussabschnitt in Deutschland.',
    'Das ist der Rhein. Der Main mündet in ihn.',
  ],
  [
    true,
    'In Bonn wurden Gummibärchen erfunden.',
    'Hans Riegel erfand 1922 in Bonn einen Vorläufer der heutigen Goldbären.',
  ],
  [
    false,
    'In Deutschland backt man nur eine einzige Brotsorte.',
    'Aus Roggen und Weizen entstehen zum Beispiel Roggenbrot, Weizenbrot und Mischbrot.',
  ],
  [
    true,
    'Kuckucksuhren haben im Schwarzwald eine lange Tradition.',
    'Zur vollen Stunde ruft der kleine Vogel in der Uhr.',
  ],
  [true, 'Gartenzwerge können aus Ton bestehen.', 'Auch Kunststoff und Keramik sind typische Materialien.'],
  [
    false,
    'Schweden und Deutschland haben eine gemeinsame Landgrenze.',
    'Dänemark ist der nördliche Landnachbar. Zwischen Schweden und Deutschland liegt die Ostsee.',
  ],
  [
    true,
    'Deutschland hat rund 358 000 Quadratkilometer Fläche.',
    'Deutschland hat etwa 357 600 km² Fläche. Bayern hat rund 70 550 km². Fünfmal so viel ist fast die Fläche Deutschlands.',
  ],
  [
    true,
    'Mitte 2026 lebten rund 83 Millionen Menschen in Deutschland.',
    'In Deutschland lebten rund 83 Millionen Menschen, davon etwa 13 Millionen in Bayern.',
  ],
  [
    false,
    'Der Bundestag wählt den bayerischen Ministerpräsidenten.',
    'Ihn wählt der Bayerische Landtag. Der Bundestag wählt den Bundeskanzler.',
  ],
];
export const secret = 'KARTENPROFIS';
for (const [i, [yes, q, ex]] of claims.entries()) {
  const [follow, correct, wrong] = evidence[i];
  const a = (yes ? 'Stimmt' : 'Stimmt nicht') + ' · ' + correct;
  const combinations = ['Stimmt', 'Stimmt nicht'].flatMap((v) => [correct, wrong].map((x) => v + ' · ' + x));
  add(
    'detektiv',
    'spur' + i,
    yes ? 1 : 2,
    q,
    a,
    combinations.filter((x) => x !== a),
    ex,
    { type: 'fact', letter: secret[i], follow, reasons: [correct, wrong] },
    'Zusatzwissen',
  );
}
for (const [i, [state, name]] of states.entries()) {
  add(
    'suche',
    'gitter-' + groups.laender[i].id.split('-').at(-1),
    i < 6 ? 1 : 2,
    'Finde die Hauptstadt ' + stateOf(state) + ' im Gitter.',
    name,
    other(
      states.map((s) => s[1]),
      name,
      i,
    ),
    name + ' ist die Hauptstadt ' + stateOf(state) + '.',
    { type: 'grid', seed: i + 1 },
  );
}
export const index = bank([...original, ...extra]);
export const rounds = {
  probeBY: extra.filter((q) => q.c === 'probeBY'),
  probeDE: extra.filter((q) => q.c === 'probeDE'),
};
export const mixedIds = [
  'bayern.mittelfranken',
  'farben.schild',
  'natur.lakeB',
  'europa.A',
  'musik.de5',
  'safari.burg',
  'suche.gitter-bayern',
  'zeit.de',
  'berlin.reich',
  'detektiv.spur0',
  'europa.nachbarn-polen',
  'natur.streamC',
  'farben.de',
  'probeBY.ansbach',
  'musik.by2',
  'safari.holsten-ort',
  'natur.seaC',
  'berlin.amt',
  'zeit.einheit',
  'detektiv.spur4',
];
rounds.mix = mixedIds.map((id) => index.get('reise.' + id));
