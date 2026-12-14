import {describe, expect, it} from 'vitest';
import {memoryDeck, memoryScore, numberOptions, patternQuestion, scramble, shuffle, sumQuestion} from './logic';

// Small seeded random so tests are repeatable.
const seeded = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

describe('game logic', () => {
  it('numberOptions includes the answer and is unique', () => {
    for (let a = 1; a < 30; a++) {
      const opts = numberOptions(a, 4, seeded(a), 1);
      expect(opts).toContain(a);
      expect(new Set(opts).size).toBe(4);
      expect(Math.min(...opts)).toBeGreaterThanOrEqual(1);
    }
  });

  it('sums never go negative', () => {
    const r = seeded(7);
    for (let i = 0; i < 200; i++) expect(sumQuestion(5, r).answer).toBeGreaterThanOrEqual(0);
  });

  it('scramble changes order but keeps letters', () => {
    const r = seeded(3);
    for (const w of ['CAT', 'MOON', 'GARDEN']) {
      const s = scramble(w, r);
      expect(s.join('')).not.toBe(w);
      expect([...s].sort().join('')).toBe([...w].sort().join(''));
    }
  });

  it('pattern answer is one of the options', () => {
    const r = seeded(11);
    for (let i = 0; i < 50; i++) {
      const q = patternQuestion(r);
      expect(q.options).toContain(q.answer);
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });

  it('memory deck has each face twice', () => {
    const deck = memoryDeck(6, seeded(5));
    expect(deck).toHaveLength(12);
    const counts = deck.reduce((m, c) => ({...m, [c.face]: (m[c.face] || 0) + 1}), {});
    expect(Object.values(counts).every(n => n === 2)).toBe(true);
  });

  it('memory score is 100 for perfect play and never below 10', () => {
    expect(memoryScore(6, 6)).toBe(100);
    expect(memoryScore(6, 10)).toBe(80);
    expect(memoryScore(6, 100)).toBe(10);
  });

  it('shuffle keeps all items', () => {
    expect(shuffle([1, 2, 3, 4], seeded(1)).sort()).toEqual([1, 2, 3, 4]);
  });
});
