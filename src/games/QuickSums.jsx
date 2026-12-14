import {useEffect, useRef, useState} from 'react';
import {numberOptions, sumQuestion} from './logic';

const SECONDS = 60;

/** Answer as many sums as you can in 60 seconds. 10 points each, harder as you go. */
export default function QuickSums({onFinish}) {
  const [left, setLeft] = useState(SECONDS);
  const [solved, setSolved] = useState(0);
  const [flash, setFlash] = useState('');
  const [q, setQ] = useState(() => withOptions(sumQuestion(0)));
  const done = useRef(false);

  useEffect(() => {
    const t = setInterval(() => setLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (left <= 0 && !done.current) {
      done.current = true;
      onFinish({score: Math.min(solved * 10, 300), durationSeconds: SECONDS});
    }
  }, [left, solved, onFinish]);

  function answer(o) {
    if (left <= 0) return;
    const right = o === q.answer;
    const total = solved + (right ? 1 : 0);
    if (right) setSolved(total);
    setFlash(right ? 'good' : 'bad');
    setTimeout(() => setFlash(''), 300);
    setQ(withOptions(sumQuestion(Math.floor(total / 3))));
  }

  return (
    <div className={`board ${flash}`}>
      <div className="progress">
        <span className="score-pill">⏱️ {Math.max(left, 0)}s</span>
        <span className="score-pill">⭐ {solved * 10}</span>
      </div>
      <p className="q">{q.text} = ?</p>
      <div className="opts">
        {q.options.map(o => <button key={o} onClick={() => answer(o)}>{o}</button>)}
      </div>
    </div>
  );
}

function withOptions(q) {
  return {...q, options: numberOptions(q.answer)};
}
