import {useEffect, useRef, useState} from 'react';
import {memoryDeck, memoryScore} from './logic';

const PAIRS = 6;

export default function MemoryGarden({onFinish}) {
  const started = useRef(Date.now());
  const [deck] = useState(() => memoryDeck(PAIRS));
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState(new Set());
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (found.size === PAIRS) {
      const t = setTimeout(() => onFinish({
        score: memoryScore(PAIRS, moves),
        durationSeconds: Math.round((Date.now() - started.current) / 1000),
      }), 600);
      return () => clearTimeout(t);
    }
  }, [found, moves, onFinish]);

  function flip(card) {
    if (open.length === 2 || open.includes(card.id) || found.has(card.face)) return;
    const next = [...open, card.id];
    setOpen(next);
    if (next.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = next.map(id => deck[id]);
      setTimeout(() => {
        if (a.face === b.face) setFound(f => new Set(f).add(a.face));
        setOpen([]);
      }, a.face === b.face ? 300 : 900);
    }
  }

  return (
    <div className="board">
      <div className="progress">
        <span className="score-pill">🌷 {found.size} / {PAIRS}</span>
        <span className="score-pill">👣 {moves} moves</span>
      </div>
      <div className="memory">
        {deck.map(card => {
          const up = open.includes(card.id) || found.has(card.face);
          return (
            <button key={card.id} className={`card ${up ? 'up' : ''} ${found.has(card.face) ? 'good' : ''}`}
              aria-label={up ? card.face : 'Hidden card'} onClick={() => flip(card)}>
              {up ? card.face : '🌱'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
