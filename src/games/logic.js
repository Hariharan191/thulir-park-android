// Pure helpers for the games. They take a random function so tests can make them predictable.

export const randInt = (min, max, rand = Math.random) => min + Math.floor(rand() * (max - min + 1));

export function shuffle(items, rand = Math.random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Returns `count` options that include `answer`, with distinct wrong numbers near it. */
export function numberOptions(answer, count = 4, rand = Math.random, min = 0) {
  const set = new Set([answer]);
  let spread = 3;
  while (set.size < count) {
    const n = answer + randInt(-spread, spread, rand);
    if (n >= min) set.add(n);
    spread++;
  }
  return shuffle([...set], rand);
}

export function sumQuestion(level, rand = Math.random) {
  const max = level < 3 ? 10 : level < 6 ? 20 : 50;
  const subtract = level >= 2 && rand() < 0.5;
  let a = randInt(1, max, rand);
  let b = randInt(1, max, rand);
  if (subtract && b > a) [a, b] = [b, a];
  return {text: `${a} ${subtract ? '−' : '+'} ${b}`, answer: subtract ? a - b : a + b};
}

export const COLOURS = [
  {name: 'Red', hex: '#ef4444'},
  {name: 'Blue', hex: '#3b82f6'},
  {name: 'Green', hex: '#22c55e'},
  {name: 'Yellow', hex: '#facc15'},
  {name: 'Orange', hex: '#fb923c'},
  {name: 'Purple', hex: '#a855f7'},
  {name: 'Pink', hex: '#f472b6'},
  {name: 'Brown', hex: '#92400e'},
];

export const WORDS = ['CAT', 'SUN', 'TREE', 'FISH', 'BOOK', 'MOON', 'STAR', 'FROG', 'CAKE', 'RAIN', 'BIRD', 'SHIP', 'LION', 'KITE', 'BALL', 'MILK', 'GARDEN', 'ORANGE', 'PENCIL', 'RABBIT'];

/** Scrambles a word so it never comes back in the right order. */
export function scramble(word, rand = Math.random) {
  if (new Set(word).size < 2) return word.split('');
  let letters;
  do letters = shuffle(word.split(''), rand);
  while (letters.join('') === word);
  return letters;
}

const PATTERN_ITEMS = ['🍎', '🍌', '🍇', '🔵', '🔺', '⭐', '🐶', '🐱', '🌸'];
const PATTERN_SHAPES = [[0, 1], [0, 0, 1], [0, 1, 2], [0, 1, 1], [0, 1, 2, 1]];

/** A repeating pattern with the next item hidden. */
export function patternQuestion(rand = Math.random) {
  const shape = PATTERN_SHAPES[randInt(0, PATTERN_SHAPES.length - 1, rand)];
  const items = shuffle(PATTERN_ITEMS, rand).slice(0, Math.max(...shape) + 1);
  const length = shape.length * 2 + randInt(0, shape.length - 1, rand);
  const seq = Array.from({length: length + 1}, (_, i) => items[shape[i % shape.length]]);
  const answer = seq.pop();
  const extras = shuffle(PATTERN_ITEMS.filter(x => !items.includes(x)), rand).slice(0, 4 - items.length);
  return {shown: seq, answer, options: shuffle([...items, ...extras], rand)};
}

/** Memory score: 100 for a perfect game, minus 5 per extra pair of flips, never below 10. */
export const memoryScore = (pairs, moves) => Math.max(10, 100 - Math.max(0, moves - pairs) * 5);

export const MEMORY_FACES = ['🌷', '🌻', '🌼', '🍄', '🐝', '🐞', '🦋', '🐌'];

export function memoryDeck(pairs, rand = Math.random) {
  const faces = shuffle(MEMORY_FACES, rand).slice(0, pairs);
  return shuffle([...faces, ...faces], rand).map((face, id) => ({id, face}));
}
