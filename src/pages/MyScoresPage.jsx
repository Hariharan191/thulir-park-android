import {useState} from 'react';
import {api} from '../api/client';
import Pager from '../components/Pager';
import {usePaged} from '../components/usePaged';
import {useGames} from '../components/useGames';

export default function MyScoresPage() {
  const {games, byId} = useGames();
  const [gameId, setGameId] = useState('');
  const {result, error, setPage} = usePaged(api.myScores, {gameId});

  return (
    <>
      <h1>⭐ My stars</h1>
      <label className="filter">Game{' '}
        <select value={gameId} onChange={e => setGameId(e.target.value)}>
          <option value="">All games</option>
          {games.map(g => <option key={g.id} value={g.id}>{g.emoji} {g.title}</option>)}
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>When</th><th>Game</th><th>Score</th><th>Time</th></tr></thead>
        <tbody>
          {result?.items.map(s => (
            <tr key={s.id}>
              <td>{new Date(s.playedAt).toLocaleString()}</td>
              <td>{byId(s.gameId)?.emoji} {byId(s.gameId)?.title ?? s.gameId}</td>
              <td>{s.score} / {s.maxScore}</td>
              <td>{s.durationSeconds}s</td>
            </tr>
          ))}
          {result?.items.length === 0 && <tr><td colSpan={4}>No rounds yet. Go play!</td></tr>}
        </tbody>
      </table>
      {result && <p className="muted">{result.totalCount} rounds played</p>}
      <Pager result={result} onPage={setPage} />
    </>
  );
}
