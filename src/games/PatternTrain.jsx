import {useCallback} from 'react';
import {patternQuestion} from './logic';
import {useRound} from './useRound';
import Progress from './Progress';

export default function PatternTrain({onFinish}) {
  const makeQuestion = useCallback(() => patternQuestion(), []);
  const r = useRound({makeQuestion, onFinish});

  return (
    <div className="board">
      <Progress {...r} />
      <p className="prompt">What comes next on the train? 🚂</p>
      <div className="train">
        {r.question.shown.map((x, i) => <span key={i} className="car">{x}</span>)}
        <span className="car mystery">{r.picked !== null ? r.question.answer : '?'}</span>
      </div>
      <div className="opts">
        {r.question.options.map(o => <button key={o} className={r.optionClass(o)} onClick={() => r.answer(o)}>{o}</button>)}
      </div>
    </div>
  );
}
