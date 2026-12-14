export const config = {
  apiUrl: (import.meta.env.VITE_API_URL || 'http://localhost:5080').replace(/\/$/, ''),
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  devLogin: import.meta.env.VITE_DEV_LOGIN === 'true',
};

export const googleConfigured = () =>
  Boolean(config.googleClientId) && !config.googleClientId.startsWith('YOUR_');
