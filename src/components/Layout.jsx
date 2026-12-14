import {NavLink, Outlet} from 'react-router-dom';
import {useAuth} from '../auth/AuthContext';

export default function Layout() {
  const {user, logout} = useAuth();
  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand">🌱 Thulir Park</NavLink>
        <nav>
          <NavLink to="/" end>🎮 Games</NavLink>
          <NavLink to="/leaderboard">🏆 Leaders</NavLink>
          <NavLink to="/my-scores">⭐ My stars</NavLink>
          {user.role === 'Admin' && <NavLink to="/admin">🛠️ Admin</NavLink>}
        </nav>
        <div className="me">
          {user.pictureUrl && <img src={user.pictureUrl} alt="" referrerPolicy="no-referrer" />}
          <span>{user.name}</span>
          <button className="small" onClick={logout}>Log out</button>
        </div>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
