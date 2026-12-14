import {useEffect, useState} from 'react';

/** Loads one page from `load({page, pageSize, ...filters})` and reloads when the page or filters change. */
export function usePaged(load, filters, pageSize = 10) {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const key = JSON.stringify(filters);

  useEffect(() => setPage(1), [key]);
  useEffect(() => {
    let live = true;
    setError('');
    load({...JSON.parse(key), page, pageSize})
      .then(r => live && setResult(r))
      .catch(e => live && setError(e.message));
    return () => { live = false; };
  }, [load, key, page, pageSize]);

  return {result, error, setPage};
}
