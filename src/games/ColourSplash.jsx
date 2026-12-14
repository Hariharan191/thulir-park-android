import {useCallback} from 'react';
import {COLOURS, shuffle} from './logic';
import {useRound} from './useRound';
import Progress from './Progress';

export default function ColourSplash({onFinish}) {
  const makeQuestion = useCallback(() => {
    const options = shuffle(COLOURS).slice(0, 4);
    return {answer: options[0].name, options: shuffle(options)};
  }, []);
  const r = useRound({makeQuestion, onFinish});

  return (
    <div className="board">
      <Progress {...r} />
      <p className="prompt">Tap the <b>{r.question.answer}</b> paint pot!</p>
      <div className="opts colours">
        {r.question.options.map(c => (
          <button key={c.name} aria-label={c.name} className={r.optionClass(c.name)} style={{background: c.hex}} onClick={() => r.answer(c.name)}>
            🪣
          </button>
        ))}
      </div>
    </div>
  );
}
