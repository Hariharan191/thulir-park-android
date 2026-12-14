import {Suspense, useCallback, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {api} from '../api/client';
import {gameComponents} from '../games';
import {useGames} from '../components/useGames';

export default function PlayPage() {
  const {gameId} = useParams();
  const {byId} = useGames();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState(null);
  const [saveState, setSaveState] = useState('');
  const Game = gameComponents[gameId];
  const info = byId(gameId);

  const onFinish = useCallback(({score, durationSeconds}) => {
    setResult({score, durationSeconds});
    setSaveState('saving');
    api.submitScore(gameId, score, durationSeconds)
      .then(() => setSaveState('saved'))
      .catch(e => setSaveState(e.message));
  }, [gameId]);

  if (!Game) return <p>That game does not exist. <Link to="/">Back to games</Link></p>;

  const again = () => { setResult(null); setSaveState(''); setRound(r => r + 1); };

  return (
    <section className="play">
      <div className="play-head">
        <Link to="/" className="back">◀ Games</Link>
        <h2>{info?.emoji} {info?.title ?? gameId}</h2>
      </div>
      {result ? (
        <div className="board result">
          <p className="big">{stars(result.score, info?.maxScore ?? 100)}</p>
          <h2>You got {result.score} points!</h2>
          <p>{saveState === 'saving' ? 'Saving…' : saveState === 'saved' ? 'Saved to your stars ✅' : saveState}</p>
          <div className="row">
            <button onClick={again}>Play again 🔁</button>
            <Link className="button" to="/leaderboard">See leaders 🏆</Link>
          </div>
        </div>
      ) : (
        <Suspense fallback={<p>Loading…</p>}>
          <Game key={round} onFinish={onFinish} />
        </Suspense>
      )}
    </section>
  );
}

function stars(score, max) {
  const n = Math.max(1, Math.round((score / max) * 3));
  return '⭐'.repeat(n) + '☆'.repeat(3 - n);
}
