import { defineModule, topic } from '../../core/learning/content.mjs';
const sum = topic(
  'plus',
  'Addieren',
  'M3/4 1.2',
  'Zehner|Zähle in Schritten von zehn.',
  `
a|1|10 + 20|30|20|40|Ein Zehner und zwei Zehner sind drei Zehner.|number
b|2|170 + 30|200|190|210|Ergänze zum nächsten Hunderter.|number
c|3|315 + 690|1005|995|1015|Addiere 700 und ziehe dann 10 ab.|number`,
);
export default {
  ...defineModule('klasse-4.mathematik.beispiel', [sum]),
  title: 'Beispiel',
  subject: 'Mathematik',
  intro: 'Wir rechnen mit Zehnern.',
};
