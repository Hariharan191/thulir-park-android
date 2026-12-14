import {useEffect, useState} from 'react';
import {api} from '../api/client';

let cache;
export function useGames() {
  const [games, setGames] = useState(cache || []);
  const [error, setError] = useState('');
  useEffect(() => {
    if (cache) return;
    api.games().then(g => setGames((cache = g))).catch(e => setError(e.message));
  }, []);
  return {games, error, byId: id => games.find(g => g.id === id)};
}
