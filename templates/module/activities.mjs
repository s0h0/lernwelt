import { station, tools } from '../../core/learning/workshop.mjs';
function counter(stage, start, show) {
  let n = start;
  tools(
    stage,
    [
      ['− 10', -10],
      ['+ 10', 10],
    ],
    (step) => {
      n = Math.max(0, n + step);
      show(String(n));
    },
  );
  show(String(n));
  return () => String(n);
}
export default [
  station('zehner', 'Zehnerschritte', 'plus', 'Springe in Zehnerschritten.', counter, [
    ['drei', 'Gehe von 10 drei Zehner weiter.', '40', '10 + 30 ergibt 40.', 10],
    ['zwei', 'Gehe von 90 zwei Zehner zurück.', '70', '90 − 20 ergibt 70.', 90],
  ]),
];
