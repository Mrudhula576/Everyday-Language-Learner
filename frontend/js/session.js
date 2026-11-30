// Quick "is someone logged in on this device?" check, without loading the
// Supabase library. Supabase keeps the session in localStorage under
// sb-<project>-auth-token; it's removed on log out.
//
// This only decides where to send people (e.g. skip Landing when logged in).
// Real access control is Row Level Security in the database.

import { SUPABASE_URL } from './config.js';

const PROJECT = new URL(SUPABASE_URL).hostname.split('.')[0];
const STORAGE_KEY = `sb-${PROJECT}-auth-token`;

export function hasSession() {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}
