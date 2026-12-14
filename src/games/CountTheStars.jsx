import {useCallback} from 'react';
import {numberOptions, randInt, shuffle} from './logic';
import {useRound} from './useRound';
import Progress from './Progress';

const THINGS = ['⭐', '🌟', '🎈', '🐟', '🍓', '🐥'];

export default function CountTheStars({onFinish}) {
  const makeQuestion = useCallback(i => {
    const answer = randInt(1, i < 4 ? 6 : 12);
    const thing = THINGS[randInt(0, THINGS.length - 1)];
    // Scatter the items on a grid so they are easy to count.
    const cells = shuffle(Array.from({length: 16}, (_, n) => n)).slice(0, answer);
    return {answer, thing, cells, options: numberOptions(answer, 4, Math.random, 1)};
  }, []);
  const r = useRound({makeQuestion, onFinish});

  return (
    <div className="board">
      <Progress {...r} />
      <p className="prompt">How many {r.question.thing} can you count?</p>
      <div className="count-grid" aria-label={`${r.question.answer} items`}>
        {Array.from({length: 16}, (_, n) => <span key={n}>{r.question.cells.includes(n) ? r.question.thing : ''}</span>)}
      </div>
      <div className="opts">
        {r.question.options.map(o => <button key={o} className={r.optionClass(o)} onClick={() => r.answer(o)}>{o}</button>)}
      </div>
    </div>
  );
}
