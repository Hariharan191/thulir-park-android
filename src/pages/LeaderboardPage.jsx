import {useState} from 'react';
import {api} from '../api/client';
import {useAuth} from '../auth/AuthContext';
import Pager from '../components/Pager';
import {usePaged} from '../components/usePaged';
import {useGames} from '../components/useGames';

export default function LeaderboardPage() {
  const {user} = useAuth();
  const {games} = useGames();
  const [gameId, setGameId] = useState('');
  const {result, error, setPage} = usePaged(api.leaderboard, {gameId});
  const medal = rank => ['🥇', '🥈', '🥉'][rank - 1] ?? rank;

  return (
    <>
      <h1>🏆 Leaderboard</h1>
      <label className="filter">Game{' '}
        <select value={gameId} onChange={e => setGameId(e.target.value)}>
          <option value="">All games (total)</option>
          {games.map(g => <option key={g.id} value={g.id}>{g.emoji} {g.title}</option>)}
        </select>
      </label>
      {error && <p className="error">{error}</p>}
      <table className="table">
        <thead><tr><th>#</th><th>Player</th><th>Best</th><th>Rounds</th></tr></thead>
        <tbody>
          {result?.items.map(r => (
            <tr key={r.userId} className={r.userId === user.id ? 'mine' : ''}>
              <td>{medal(r.rank)}</td><td>{r.playerName}</td><td>{r.bestScore}</td><td>{r.gamesPlayed}</td>
            </tr>
          ))}
          {result?.items.length === 0 && <tr><td colSpan={4}>No scores yet. Be the first!</td></tr>}
        </tbody>
      </table>
      <Pager result={result} onPage={setPage} />
    </>
  );
}
