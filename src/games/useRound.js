import {useCallback, useRef, useState} from 'react';

/**
 * Shared flow for question-and-answer games: N questions, 10 points each,
 * a short pause to show right/wrong, then onFinish({score, durationSeconds}).
 */
export function useRound({total = 10, makeQuestion, onFinish, pointsPerAnswer = 10}) {
  const started = useRef(Date.now());
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState(() => makeQuestion(0));
  const [picked, setPicked] = useState(null);

  const answer = useCallback(option => {
    if (picked !== null) return;
    const correct = option === question.answer;
    const newScore = score + (correct ? pointsPerAnswer : 0);
    setPicked(option);
    setScore(newScore);
    setTimeout(() => {
      if (index + 1 >= total) {
        onFinish({score: newScore, durationSeconds: Math.round((Date.now() - started.current) / 1000)});
      } else {
        setIndex(index + 1);
        setQuestion(makeQuestion(index + 1));
        setPicked(null);
      }
    }, correct ? 600 : 1100);
  }, [picked, question, score, index, total, makeQuestion, onFinish, pointsPerAnswer]);

  const optionClass = option => {
    if (picked === null) return '';
    if (option === question.answer) return 'good';
    return option === picked ? 'bad' : 'dim';
  };

  return {index, total, score, question, picked, answer, optionClass};
}
