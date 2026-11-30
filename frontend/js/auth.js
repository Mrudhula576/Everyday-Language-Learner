// Supabase client and sign-in helpers.
//
// Pages import this lazily (await import('./auth.js')) so the public pages
// still work if the Supabase library can't be downloaded.
//
// PKCE flow: after Google sign-in, Supabase sends people back with
// ?code=... in the query string. The default flow puts tokens in the #hash,
// which our hash router would read as a page name.
//
// Password reset links use ?token_hash=...&type=recovery instead (set in the
// Supabase "Reset password" email template, see README), so the link also
// works when it's opened on a different device from the one that asked for it.

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { API_BASE, SUPABASE_KEY, SUPABASE_URL } from './config.js';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true },
});

// With Supabase's default reset email, the link comes back as ?code=...
// just like Google does. Supabase marks that sign-in as PASSWORD_RECOVERY.
// Listen straight away: the ?code= swap starts as soon as the client exists,
// and the event comes just after getSession() resolves.
let resolveUrlSignIn;
const urlSignIn = new Promise((resolve) => { resolveUrlSignIn = resolve; });
supabase.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') resolveUrlSignIn(event);
});

/** This app's own address, with no ?query or #page. */
function appUrl() {
  return `${location.origin}${location.pathname}`;
}

export function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: appUrl() } });
}

/** New learners (no level yet) go to the Level check; everyone else goes Home. */
export async function pageAfterSignIn(userId) {
  const { data: profile } = await supabase.from('profiles').select('level').eq('id', userId).maybeSingle();
  return profile?.level ? '/home' : '/level-check';
}

let redirectError = null;

/** The sign-in error from the last redirect, to show once on the page (then cleared). */
export function takeRedirectError() {
  const error = redirectError;
  redirectError = null;
  return error;
}

/**
 * Called on start-up when the address has ?code= (back from Google) or
 * ?token_hash= (a password reset link). Finishes signing in and returns the
 * page to open next.
 */
export async function finishAuthRedirect() {
  const params = new URLSearchParams(location.search);
  if (location.hash.startsWith('#error=')) {
    new URLSearchParams(location.hash.slice(1)).forEach((value, key) => params.set(key, value));
  }
  history.replaceState(null, '', appUrl());

  // Password reset link: sign in with the one-time token, then set a new password.
  if (params.get('token_hash')) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: params.get('token_hash'), type: 'recovery' });
    if (error) {
      console.warn('Reset link failed:', error.message);
      redirectError = 'reset_link';
      return '/forgot-password';
    }
    return '/reset-password';
  }

  // Back from Google, or a default-template reset link opened in the same
  // browser. getSession() waits for the client to swap ?code= for a session.
  const failed = params.get('error_description') || params.get('error');
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    const event = await Promise.race([urlSignIn, new Promise((r) => setTimeout(r, 1000))]);
    if (event === 'PASSWORD_RECOVERY') return '/reset-password';
  }
  if (failed && params.get('error_code') === 'otp_expired') {
    redirectError = 'reset_link';
    return '/forgot-password';
  }
  if (failed || !data.session) {
    console.warn('Google sign-in failed:', failed || 'no session');
    redirectError = 'google';
    return '/signup';
  }
  return pageAfterSignIn(data.session.user.id);
}

/** True if the username isn't used yet (ignores capitals, like the database). */
export async function usernameAvailable(name) {
  const { data, error } = await supabase.rpc('username_available', { name });
  if (error) throw error;
  return data === true;
}

/**
 * Log in with an email or a username. Returns { session } or { error: code }.
 * Usernames go through the backend (it looks up the email without revealing it).
 */
export async function logIn(identifier, password) {
  if (identifier.includes('@')) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: identifier, password });
    if (error) return { error: error.code || (error.status === 0 ? 'offline' : 'unknown'), status: error.status };
    return { session: data.session };
  }

  let res;
  try {
    res = await fetch(`${API_BASE}/api/login-username`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: identifier, password }),
    });
  } catch {
    return { error: navigator.onLine ? 'server_unreachable' : 'offline' };
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) return { error: body.detail?.code || 'unknown', status: res.status };

  const { data, error } = await supabase.auth.setSession(body);
  if (error) return { error: error.code || 'unknown' };
  return { session: data.session };
}

/** Send the reset email. The link comes back as ?token_hash=...&type=recovery. */
export function sendResetEmail(email) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo: appUrl() });
}

export async function hasLiveSession() {
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
}

export function setNewPassword(password) {
  return supabase.auth.updateUser({ password });
}

export function logOut() {
  return supabase.auth.signOut();
}
