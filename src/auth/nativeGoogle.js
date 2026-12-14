import {Capacitor} from '@capacitor/core';
import {config} from '../config';

// Google blocks its web sign-in page inside app WebViews, so the app uses Android's
// native Credential Manager through @capgo/capacitor-social-login. It returns a Google
// ID token, which the API verifies exactly like the website's token.

export const isNative = () => Capacitor.isNativePlatform();

let initialized;
async function plugin() {
  const {SocialLogin} = await import('@capgo/capacitor-social-login');
  initialized ??= SocialLogin.initialize({google: {webClientId: config.googleClientId, mode: 'online'}});
  await initialized;
  return SocialLogin;
}

/** Returns a Google ID token for the API to verify. */
export async function nativeGoogleSignIn() {
  const SocialLogin = await plugin();
  const res = await SocialLogin.login({provider: 'google', options: {scopes: ['email', 'profile']}});
  const idToken = res?.result?.idToken;
  if (!idToken) throw new Error('Google did not return an ID token.');
  return idToken;
}

export async function nativeGoogleSignOut() {
  if (!isNative()) return;
  try {
    (await plugin()).logout({provider: 'google'});
  } catch {
    // Already signed out.
  }
}
