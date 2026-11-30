// Shared pieces for the account pages (Sign up, Log in, Forgot / Set new password):
// labelled fields with hint + error lines, the show/hide password button, and
// helpers to show messages in English + Telugu.

import { bi, esc, t } from '../i18n.js';

// Same rule as the profiles.username check in backend/supabase/schema.sql.
export const USERNAME_RE = /^[A-Za-z0-9_.]{3,30}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD = 8;

export const loadAuth = () => import('../auth.js');

function eyeButton() {
  const label = esc(t('showPassword'));
  return `<button type="button" class="field-eye" data-toggle-password aria-pressed="false"
            aria-label="${label}" title="${label}">👁</button>`;
}

/** A labelled input with optional hint, and an error line under it. Password fields get a show/hide button. */
export function field({ id, label, type, autocomplete, hint }) {
  const describedBy = [hint ? `${id}Hint` : '', `${id}Error`].filter(Boolean).join(' ');
  return `
    <div class="field" data-field="${id}">
      <label class="field-label" for="${id}">${bi(label)}</label>
      <div class="field-control">
        <input class="input" id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete}"
               autocapitalize="off" spellcheck="false" aria-describedby="${describedBy}">
        ${type === 'password' ? eyeButton() : ''}
      </div>
      ${hint ? `<p class="field-hint muted" id="${id}Hint">${bi(hint)}</p>` : ''}
      <p class="field-error" id="${id}Error" aria-live="polite"></p>
    </div>`;
}

/** Show/hide buttons on every password field inside root. */
export function wirePasswordToggles(root) {
  root.querySelectorAll('[data-toggle-password]').forEach((button) => {
    const input = button.parentElement.querySelector('input');
    button.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      const label = t(show ? 'hidePassword' : 'showPassword');
      button.setAttribute('aria-label', label);
      button.title = label;
    });
  });
}

/** Message helpers for a form and its alert box (.form-alert). Keys are i18n keys. */
export function formMessages(root) {
  const alertBox = root.querySelector('.form-alert');
  const box = (name) => root.querySelector(`[data-field="${name}"]`);

  return {
    setError(name, key) {
      const el = box(name);
      el.classList.toggle('has-error', Boolean(key));
      el.classList.remove('is-ok');
      el.querySelector('input').setAttribute('aria-invalid', key ? 'true' : 'false');
      el.querySelector('.field-error').innerHTML = key ? bi(key) : '';
    },
    setOk(name, key) {
      const el = box(name);
      el.classList.remove('has-error');
      el.classList.add('is-ok');
      el.querySelector('input').setAttribute('aria-invalid', 'false');
      el.querySelector('.field-error').innerHTML = `<span aria-hidden="true">✓</span> ${bi(key)}`;
    },
    setNote(name, key) {
      const el = box(name);
      el.classList.remove('has-error', 'is-ok');
      el.querySelector('.field-error').innerHTML = key ? bi(key) : '';
    },
    showAlert(key, vars) {
      alertBox.hidden = !key;
      alertBox.innerHTML = key ? bi(key, vars) : '';
    },
    focusFirstError() {
      root.querySelector('[aria-invalid="true"]')?.focus();
    },
  };
}

/** Put a submit button into its busy state (disabled, "Saving…") or back. */
export function setBusy(button, busy, idleKey, busyKey) {
  button.disabled = busy;
  button.innerHTML = bi(busy ? busyKey : idleKey);
}

/** Network trouble vs. other errors, for the general alert. */
export function offlineOr(key) {
  return navigator.onLine ? key : 'errOffline';
}

/** "or" divider + Continue with Google button (Sign up and Log in). */
export function googleBlock() {
  return `
    <div class="auth-or" aria-hidden="true"><span>${esc(t('or'))}</span></div>
    <button class="btn btn-google btn-block" type="button" data-google>
      <span class="google-g" aria-hidden="true">G</span>${bi('continueGoogle')}
    </button>`;
}

/** Start Google sign-in from the button; the page is left on success. */
export function wireGoogle(root, msg, isAlive) {
  root.querySelector('[data-google]').addEventListener('click', async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    try {
      const { signInWithGoogle } = await loadAuth();
      const { error } = await signInWithGoogle();
      if (error) throw error;
    } catch (err) {
      console.error('Google sign-in failed to start:', err);
      if (isAlive()) {
        button.disabled = false;
        msg.showAlert(offlineOr('errGoogle'));
      }
    }
  });
}
