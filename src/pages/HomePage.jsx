import {Link} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext';
import {useGames} from '../components/useGames';

const COLOURS = ['#ffc93c', '#ff7a6b', '#4fc978', '#8f7cf5', '#48b8e8', '#f472b6'];

export default function HomePage() {
  const {user} = useAuth();
  const {games, error} = useGames();
  return (
    <>
      <h1>Hi {user.name.split(' ')[0]}! 👋</h1>
      <p>Pick a game. Every round earns stars.</p>
      {error && <p className="error">{error}</p>}
      <div className="games">
        {games.map((g, i) => (
          <Link key={g.id} to={`/play/${g.id}`} className="game-card" style={{background: COLOURS[i % COLOURS.length]}}>
            <b>{g.emoji}</b>
            <strong>{g.title}</strong>
            <small>{g.description}</small>
            <em>Ages {g.minAge}–{g.maxAge}</em>
          </Link>
        ))}
      </div>
    </>
  );
}
