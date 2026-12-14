import {useRef, useState} from 'react';
import {WORDS, scramble, shuffle} from './logic';
import Progress from './Progress';

const TOTAL = 10;

/** Tap the scrambled letters in order to build the word. 10 points per word, minus 2 per wrong tap. */
export default function WordBuilder({onFinish}) {
  const started = useRef(Date.now());
  const [words] = useState(() => shuffle(WORDS).slice(0, TOTAL));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [tiles, setTiles] = useState(() => scramble(words[0]).map((l, i) => ({l, i, used: false})));
  const [built, setBuilt] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState(null);

  const word = words[index];

  function tap(tile) {
    if (tile.used) return;
    if (tile.l !== word[built.length]) {
      setMistakes(m => m + 1);
      setShake(tile.i);
      setTimeout(() => setShake(null), 400);
      return;
    }
    const next = built + tile.l;
    setBuilt(next);
    setTiles(ts => ts.map(t => (t.i === tile.i ? {...t, used: true} : t)));
    if (next === word) {
      const gained = Math.max(2, 10 - mistakes * 2);
      const total = score + gained;
      setScore(total);
      setTimeout(() => {
        if (index + 1 >= TOTAL) {
          onFinish({score: total, durationSeconds: Math.round((Date.now() - started.current) / 1000)});
          return;
        }
        setIndex(index + 1);
        setBuilt('');
        setMistakes(0);
        setTiles(scramble(words[index + 1]).map((l, i) => ({l, i, used: false})));
      }, 700);
    }
  }

  return (
    <div className="board">
      <Progress index={index} total={TOTAL} score={score} />
      <p className="prompt">Build the word</p>
      <div className="slots">
        {word.split('').map((_, i) => <span key={i} className={i < built.length ? 'filled' : ''}>{built[i] ?? ''}</span>)}
      </div>
      <div className="opts letters">
        {tiles.map(t => (
          <button key={t.i} disabled={t.used} className={shake === t.i ? 'bad' : ''} onClick={() => tap(t)}>{t.l}</button>
        ))}
      </div>
      <p className="hint">Starts with <b>{word[0]}</b> and has {word.length} letters</p>
    </div>
  );
}
