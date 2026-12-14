import { defineModule, topic } from '../../../../core/learning/content.mjs';
const topics = [
  topic(
    'arten',
    'Wortarten',
    'D3/4 4.3',
    `Was sind Nomen?|Sie bezeichnen etwa Menschen, Dinge und Gefühle. Du kannst einen Artikel davor setzen: die Freude.
Was sind Verben?|Sie beschreiben Tätigkeiten, Vorgänge oder Zustände. Du kannst die Person ändern: ich bin, du bist.
Was sind Adjektive?|Sie geben Eigenschaften an. Viele lassen sich steigern: leise, leiser, am leisesten.
Was sind Pronomen?|Sie können ein Nomen mit Artikel ersetzen: Der Hund schläft. Er schläft.`,
    `baum|1|Der Baum wächst. Was ist „Baum“?|Nomen|Verb|Artikel|Du kannst der große Baum sagen.
tanzt|1|Mira tanzt. Was ist „tanzt“?|Verb|Nomen|Adjektiv|Die Grundform ist tanzen.
gruen|1|Das Gras ist grün. Was ist „grün“?|Adjektiv|Verb|Artikel|Es beschreibt die Farbe.
die|2|Die Katze schläft. Was ist „Die“?|Artikel|Nomen|Verb|Die begleitet das Nomen Katze.
sie|2|Lara singt. … singt laut. Ersetze Lara durch ein Pronomen.|Sie|Er|Es|Lara ist eine einzelne weibliche Person.
wir|2|Ben und ich spielen. Welches Pronomen ersetzt „Ben und ich“?|wir|ihr|du|Ich gehöre zur Gruppe.
leise|2|Welches Wort ist ein Adjektiv? Der Fuchs schleicht leise.|leise|schleicht|Fuchs|Du kannst es steigern: leiser.
freude|3|Welches Wort ist ein Nomen? Ihre Freude ist groß.|Freude|groß|ist|Auch Gefühle haben Namen.
besser|3|Ergänze die Steigerung: gut, …, am besten.|besser|guter|mehr gut|Gut hat eine besondere Steigerung.|exact
lesen|3|Was ist „Lesen“ in „Das Lesen macht Freude“?|Nomen|Artikel|Pronomen|Hier wird ein Verb als Nomen gebraucht.`,
  ),
  topic(
    'bau',
    'Wortbausteine',
    'D3/4 4.3',
    `Was ist ein Wortstamm?|Der gemeinsame Teil verwandter Wörter, etwa spiel in spielen und Spielplatz.
Was kann eine Vorsilbe?|Sie verändert die Bedeutung. Kaufen und verkaufen beschreiben verschiedene Seiten eines Geschäfts.
Was kann eine Nachsilbe?|Sie kann die Wortart ändern: freundlich wird zu Freundlichkeit.
Welcher Artikel passt bei Zusammensetzungen?|Das letzte Nomen bestimmt den Artikel: die Sonne und der Hut werden der Sonnenhut.`,
    `haus|1|Was ist das letzte Nomen in Baumhaus?|Haus|Baum|Bau|Es ist ein Haus im Baum.
hut|1|Welcher Artikel passt zu Regenhut?|der|die|das|Der Hut entscheidet.
un|1|Welcher Baustein macht aus fair das Gegenteil?|un-|ver-|-lich|Unfair bedeutet nicht fair.
spiel|2|Gemeinsamer Stamm von spielen, Spieler und Spielzeug?|spiel|zeug|en|Der Anfang bleibt gleich.
los|2|Welche Nachsilbe bedeutet in „wasserlos“ so viel wie „ohne“?|-los|-er|-ser|Wasserlos bedeutet ohne Wasser.
platz|2|Welcher Artikel passt zu Kinderspielplatz?|der|das|die|Der Platz ist das Grundwort.
heit|2|Bilde aus schön mit -heit ein Nomen.|Schönheit|schönlich|Schönung|Nomen beginnen groß.|exact
ver|3|Welches Verb bedeutet, dass ich etwas Gelerntes nicht mehr kann?|verlernen|erlernen|kennenlernen|Verlernen bedeutet eine Fähigkeit verlieren.
buch|3|Wie lautet das Grundwort in Bilderbuchregal?|Regal|Buch|Bilder|Ein Bilderbuchregal ist eine Art Regal.|exact
keit|3|Bilde aus freundlich mit -keit ein Nomen.|Freundlichkeit|Freundlichheit|freundlichkeit|Behalte das ganze Adjektiv vor -keit.|exact`,
  ),
  topic(
    'zeiten',
    'Verben und Zeiten',
    'D3/4 4.3',
    `Wann brauchst du das Präsens?|Für Gegenwärtiges oder Regelmäßiges: Ich spiele jeden Tag.
Was ist das Präteritum?|Eine Vergangenheitsform für Erzählungen: Die Maus lief davon.
Wie bildest du das Perfekt?|Mit haben oder sein und einer weiteren Verbform: hat gelacht, ist gelaufen.
Was bedeutet Futur I?|Du kannst eine Zukunft mit werden und Grundform ausdrücken: Wir werden reisen.`,
    `jetzt|1|Ich male jetzt. Welche Zeitform hat der Satz?|Präsens|Perfekt|Präteritum|Male steht in der Gegenwart.
du|1|Du … ein Lied. (singen)|singst|singen|singt|Zu du gehört hier die Endung -st.
gehen|1|Wie lautet die Grundform von „geht“?|gehen|ging|gegangen|Die Grundform endet hier auf -en.
war|2|Setze ins Präteritum: Ich bin müde. Ich … müde.|war|bin|werde|Bin wird zu war.|exact
fahrt|2|Ergänze im Präsens: Ihr … nach Hause. (fahren)|fahrt|fährt|fahren|Bei ihr bleibt das a erhalten.|exact
sein|2|Wir … gestern zum See gelaufen. Ergänze im Perfekt.|sind|haben|werden|Beim Ortswechsel passt sein.
hat|2|Sie hat gebacken. Welche Zeitform ist das?|Perfekt|Präteritum|Präsens|Hat und gebacken bilden zusammen das Perfekt.
las|3|Er liest. Schreibe das Verb im Präteritum.|las|leste|liest|Lesen verändert seinen Stamm.|exact
futur|3|Welcher Satz steht im Futur I?|Ich werde singen.|Ich singe morgen.|Ich habe gesungen.|Das Futur I hat werden und eine Grundform.
nahm|3|Schreibe im Perfekt: Er hat den Ball … . (nehmen)|genommen|genehmt|nahm|Die Form lautet genommen.|exact`,
  ),
  topic(
    'fall',
    'Artikel und Fälle',
    'D3/4 4.3',
    `Wie fragst du nach dem Nominativ?|Wer oder was? Der Fuchs ruft. Wer ruft? Der Fuchs.
Wie fragst du nach dem Genitiv?|Wessen? Das Fell des Fuchses. Wessen Fell? Das des Fuchses.
Wie fragst du nach dem Dativ?|Wem? Ich helfe dem Fuchs. Wem helfe ich? Dem Fuchs.
Wie fragst du nach dem Akkusativ?|Wen oder was? Ich sehe den Fuchs. Wen sehe ich? Den Fuchs.`,
    `wer|1|… Hund schläft. Welcher bestimmte Artikel passt?|Der|Den|Dem|Wer schläft? Der Hund.
wen|1|Ich sehe … Hund.|den|dem|der|Wen sehe ich?
wem|1|Ich helfe … Kind.|dem|das|den|Frage: Wem helfe ich?
katze|2|Ich gebe … Katze Milch. Nutze den bestimmten Artikel.|der|die|das|Wem gebe ich Milch? Der Katze.
fell|2|Das Fell … Bären ist braun.|des|dem|den|Wessen Fell? Des Bären.
fall|2|Welcher Fall ist „dem Mann“ in „Wir danken dem Mann“?|Dativ|Nominativ|Akkusativ|Wem danken wir?
objekt|2|Ich nehme den Stift. In welchem Fall steht „den Stift“?|Akkusativ|Genitiv|Dativ|Wen oder was nehme ich?
klein|3|Ergänze: Mit dem … Boot. (klein)|kleinen|kleine|kleiner|Nach dem steht hier die Endung -en.|exact
kleiner|3|Ergänze: Ein … Vogel singt. (bunt)|bunter|bunten|bunte|Das Adjektiv trägt hier die Endung -er.|exact
frage|3|Wessen Buch ist das? Nach welchem Fall fragst du?|Genitiv|Dativ|Nominativ|Wessen ist die Genitivfrage.`,
  ),
  topic(
    'glieder',
    'Satzglieder',
    'D3/4 4.3',
    `Wie geht die Umstellprobe?|Verschiebe Wortgruppen im Satz. Was gemeinsam vor dem Verb stehen kann, ist oft ein Satzglied.
Was ist das Subjekt?|Es antwortet auf wer oder was. Auch am Satzende kann es stehen: Heute singt Lea.
Was ist das Prädikat?|Es sagt aus, was geschieht. Es kann geteilt sein: Mia hat ein Bild gemalt.
Was sind Orts- und Zeitangaben?|Frage zum Beispiel wo oder wann. Im Garten ist ein Ort, am Montag eine Zeit.`,
    `singt|1|Lea singt laut. Wer singt?|Lea|singt|laut|Lea ist das Subjekt.
springt|1|Paul springt hoch. Welches Wort ist das Prädikat?|springt|Paul|hoch|Das Verb sagt, was Paul tut.
wo|1|Im Garten spielt Ben. Wo spielt Ben?|im Garten|Ben|spielt|Die Ortsangabe steht vorn.
zeit|2|Wir fahren am Freitag los. Welche Wörter nennen die Zeit?|am Freitag|wir|fahren los|Wann fahren wir los?
ball|2|Mia wirft den Ball. Was ist das Akkusativobjekt?|den Ball|Mia|wirft|Was wirft Mia?
dativ|2|Opa schenkt Lea ein Buch. Was ist das Dativobjekt?|Lea|Opa|ein Buch|Wem schenkt Opa ein Buch?
satz|2|Heute liest der kleine Junge. Was ist das ganze Subjekt?|der kleine Junge|Junge|Heute|Die ganze Wortgruppe antwortet auf wer.
geteilt|3|Wir haben ein Lied gesungen. Was ist das ganze Prädikat?|haben gesungen|haben|gesungen|Beide Verbteile gehören zusammen.
um|3|Stelle „Lina spielt im Hof“ um. Beginne mit dem Ort.|Im Hof spielt Lina.|Lina im Hof spielt.|Spielt Lina im Hof?|Im Aussagesatz steht das gebeugte Verb an zweiter Stelle.
hinten|3|Den Apfel isst das Kind. Was ist das Subjekt?|das Kind|den Apfel|isst|Frage, wer den Apfel isst.`,
  ),
  topic(
    'rede',
    'Satzarten und wörtliche Rede',
    'D3/4 4.3',
    `Wie erkennst du eine Frage?|Eine direkte Frage endet mit einem Fragezeichen. Sie kann mit einem Fragewort oder Verb beginnen.
Was ist eine Aufforderung?|Jemand soll etwas tun. Eine nachdrückliche Aufforderung endet oft mit einem Ausrufezeichen.
Wie beginnst du wörtliche Rede?|Steht der Begleitsatz vorne, folgt ein Doppelpunkt: Pia sagt: „Ich komme.“
Was steht nach wörtlicher Rede?|Folgt ein Begleitsatz, setze ein Komma: „Kommst du?“, fragt Max.`,
    `punkt|1|Welches Zeichen beendet eine ruhige Aussage?|Punkt|Komma|Fragezeichen|Ein Aussagesatz endet meist mit einem Punkt.
frage|1|Welches Zeichen passt zu „Wie spät ist es“?|?|.|,|Das ist eine direkte Frage.
ruf|1|Welches Zeichen betont den Warnruf „Stopp“?|!|?|,|Das Ausrufezeichen betont den Ruf.
art|2|„Öffne bitte das Fenster.“ Was ist das?|Aufforderung|Frage|Erzählung|Jemand soll etwas tun.
ja|2|Welche Frage lässt sich mit ja oder nein beantworten?|Kommst du mit?|Wann kommst du?|Wer kommt mit?|Bei „Kommst du mit?“ steht das Verb am Anfang.
doppel|2|Mia sagt … „Ich bin da.“ Welches Zeichen fehlt?|Doppelpunkt|Komma|Fragezeichen|Der Begleitsatz steht vor der Rede.
wort|2|„Ich lese“, sagt Tim. Was sagt Tim wörtlich?|Ich lese|sagt Tim|Tim|Die gesprochenen Wörter stehen in Anführungszeichen.
nach|3|„Wohin?“ … fragt Eva. Was fehlt direkt nach dem Anführungszeichen?|Komma|Doppelpunkt|Punkt|Das Komma trennt die Rede vom nachfolgenden Begleitsatz.
klein|3|„Ich helfe“, … Jonas. Ergänze das Verb sagen im Präsens.|sagt|Sagt|sagen|Der Begleitsatz geht nach dem Komma klein weiter.|exact
fragen|3|Wie wird „Du kommst mit.“ durch Umstellen zur Entscheidungsfrage?|Kommst du mit?|Wann kommst du mit?|Du mit kommst?|Stelle das gebeugte Verb an den Anfang.`,
  ),
];
export default {
  ...defineModule('klasse-4.deutsch.grammatik-abenteuer', topics),
  title: 'Grammatik-Abenteuer',
  subject: 'Deutsch',
  intro: 'Erforsche Wörter, baue Sätze um und reise durch die Zeitformen.',
};
