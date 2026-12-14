import legacy from './questions.mjs';
import { bank } from '../../../../core/learning/engine.mjs';
export const categories = {
  by: 'Bayern',
  de: 'Deutschland',
  water: 'Flüsse & Landschaften',
  dir: 'Himmelsrichtungen',
  map: 'Kartenkunde',
  home: 'Heimat & Europa',
};
export const notes = {
  by: 'Bayern besteht aus sieben Regierungsbezirken. Ein Regierungssitz ist der Standort der Bezirksregierung. München ist zugleich Regierungssitz von Oberbayern und Landeshauptstadt Bayerns.',
  de: 'Deutschland besteht aus 16 Bundesländern. Berlin ist zugleich Hauptstadt und Bundesland. Bremen, Hamburg und Berlin sind Stadtstaaten. Die Nachbarstaaten sind Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien und Niederlande.',
  water:
    'Ein Fluss fließt von der Quelle zur Mündung. Nebenflüsse münden in andere Flüsse. Die Donau fließt zum Schwarzen Meer, Rhein und Elbe zur Nordsee. Die Zugspitze (2 962 m) liegt in den Alpen.',
  dir: 'Die Windrose zeigt vier Haupt- und vier Nebenhimmelsrichtungen. Im Uhrzeigersinn: N, NO, O, SO, S, SW, W, NW. Nie Ohne Seife Waschen. Auf eingenordeten Karten liegt Norden oben.',
  map: 'Karten sind vereinfachte Darstellungen von oben. Die Legende erklärt die Zeichen; der Maßstab beschreibt die Verkleinerung. Eng stehende Höhenlinien zeigen einen steilen Hang. Planquadrate helfen, Orte zu finden.',
  home: 'Trautskirchen → Landkreis Neustadt a. d. Aisch-Bad Windsheim → Mittelfranken → Bayern → Deutschland → Europa → Erde. Gemeinde und Landkreis sind nicht dasselbe.',
};
export const Q = legacy.map((q) => ({
  ...q,
  skill: q.c,
  prompt: q.q,
  answer: q.a,
  options: q.o,
  explanation: q.ex,
  kind: 'choice',
  source: 'HSU3/4 5.1',
  tag: q.c === 'map' || q.c === 'dir' ? 'Lehrplanbezug' : q.c === 'home' ? 'Zusatzwissen' : 'Vertiefung',
}));
export const index = bank(Q);
