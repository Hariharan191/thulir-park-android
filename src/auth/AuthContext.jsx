import {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {api, setUnauthorizedHandler, tokenStore} from '../api/client';
import {nativeGoogleSignOut} from './nativeGoogle';

const AuthContext = createContext(null);

export function AuthProvider({children}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(tokenStore.get()));

  const logout = useCallback(() => {
    tokenStore.set(null);
    setUser(null);
    nativeGoogleSignOut();
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    if (!tokenStore.get()) return;
    api.me().then(setUser).catch(logout).finally(() => setLoading(false));
  }, [logout]);

  const acceptLogin = useCallback(response => {
    tokenStore.set(response.accessToken);
    setUser(response.user);
  }, []);

  const value = useMemo(() => ({user, loading, acceptLogin, logout}), [user, loading, acceptLogin, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
