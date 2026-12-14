import {config} from '../config';

const TOKEN_KEY = 'tp-token';
let onUnauthorized = () => {};

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: token => (token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY)),
};

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(method, path, body) {
  const headers = {Accept: 'application/json'};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(config.apiUrl + path, {method, headers, body: body === undefined ? undefined : JSON.stringify(body)});
  } catch {
    throw new ApiError('Cannot reach the game server. Is it running?', 0);
  }
  if (res.status === 401 && token) onUnauthorized();
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const firstError = data?.errors && Object.values(data.errors)[0]?.[0];
    throw new ApiError(firstError || data?.title || `Request failed (${res.status})`, res.status);
  }
  return data;
}

const qs = params => {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  return q.toString() ? `?${q}` : '';
};

export const api = {
  googleLogin: idToken => request('POST', '/api/auth/google', {idToken}),
  devLogin: (name, email) => request('POST', '/api/auth/dev', {name, email}),
  me: () => request('GET', '/api/auth/me'),
  games: () => request('GET', '/api/games'),
  submitScore: (gameId, score, durationSeconds) => request('POST', '/api/scores', {gameId, score, durationSeconds}),
  myScores: ({gameId, page, pageSize}) => request('GET', `/api/scores/me${qs({gameId, page, pageSize})}`),
  leaderboard: ({gameId, page, pageSize}) => request('GET', `/api/leaderboard${qs({gameId, page, pageSize})}`),
  adminUsers: ({search, page, pageSize}) => request('GET', `/api/admin/users${qs({search, page, pageSize})}`),
  adminLogins: ({userId, page, pageSize}) => request('GET', `/api/admin/logins${qs({userId, page, pageSize})}`),
};
