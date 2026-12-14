import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {AuthProvider, useAuth} from './auth/AuthContext';
import Layout from './components/Layout';
import AdminPage from './pages/AdminPage';
import HomePage from './pages/HomePage';
import LeaderboardPage from './pages/LeaderboardPage';
import LoginPage from './pages/LoginPage';
import MyScoresPage from './pages/MyScoresPage';
import PlayPage from './pages/PlayPage';

function AppRoutes() {
  const {user, loading} = useAuth();
  if (loading) return <p className="center">Loading…</p>;
  if (!user) return <LoginPage />;
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="play/:gameId" element={<PlayPage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="my-scores" element={<MyScoresPage />} />
        {user.role === 'Admin' && <Route path="admin" element={<AdminPage />} />}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
