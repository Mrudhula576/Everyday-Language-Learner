// Page 2 · Sign up (issue #4).
// Email + username + password with Supabase Auth, or Continue with Google.
// The username travels as user metadata; the handle_new_user() trigger
// (backend/supabase/schema.sql) copies it into profiles.
// After sign-up the learner goes to the Level check, not the dashboard.

import { bi, esc, t } from '../i18n.js';
import { link, navigate } from '../router.js';
import {
  EMAIL_RE, MIN_PASSWORD, USERNAME_RE, field, formMessages, googleBlock, loadAuth, setBusy,
  wireGoogle, wirePasswordToggles,
} from './forms.js';

function whyPanel() {
  const items = [['🔊', 'why1'], ['🎙️', 'why2'], ['🎮', 'why3'], ['📈', 'why4']];
  return `
    <aside class="auth-why" aria-labelledby="whyTitle">
      <h2 id="whyTitle">${bi('whyTitle')}</h2>
      <ul>
        ${items.map(([icon, key]) => `<li><span class="auth-why-icon" aria-hidden="true">${icon}</span>${bi(key)}</li>`).join('')}
      </ul>
    </aside>`;
}

export default {
  render() {
    return `
      <div class="auth">
        ${whyPanel()}
        <section class="auth-main">
          <a class="back-link" href="${link('/')}"><span aria-hidden="true">←</span> ${esc(t('back'))}</a>
          <h1>${bi('pageSignup')}</h1>

          <p class="form-alert" role="alert" hidden></p>

          <form class="auth-form" novalidate>
            ${field({ id: 'email', label: 'fieldEmail', type: 'email', autocomplete: 'email' })}
            ${field({ id: 'username', label: 'fieldUsername', type: 'text', autocomplete: 'username', hint: 'usernameHint' })}
            ${field({ id: 'password', label: 'fieldPassword', type: 'password', autocomplete: 'new-password', hint: 'passwordHint' })}
            <button class="btn btn-primary btn-block" type="submit">${bi('createAccount')}</button>
          </form>

          ${googleBlock()}

          <p class="auth-switch">${esc(t('haveAccount'))} <a href="${link('/login')}">${esc(t('logIn'))}</a></p>
        </section>
      </div>`;
  },

  mount(root) {
    const form = root.querySelector('.auth-form');
    const submit = form.querySelector('[type="submit"]');
    const inputs = {
      email: form.querySelector('#email'),
      username: form.querySelector('#username'),
      password: form.querySelector('#password'),
    };
    const msg = formMessages(root);
    let alive = true;
    let checkTimer = null;
    let checkSeq = 0;      // ignore answers to older username checks
    let busy = false;

    // ---- checks (run on leaving a field, and all together on submit) ----
    function checkEmail() {
      const value = inputs.email.value.trim();
      const key = !value ? 'errEmailEmpty' : !EMAIL_RE.test(value) ? 'errEmailInvalid' : null;
      msg.setError('email', key);
      return !key;
    }
    function checkPassword() {
      const key = inputs.password.value.length < MIN_PASSWORD ? 'errPasswordShort' : null;
      msg.setError('password', key);
      return !key;
    }
    function usernameFormatError() {
      const value = inputs.username.value.trim();
      return !value ? 'errUsernameEmpty' : !USERNAME_RE.test(value) ? 'errUsernameFormat' : null;
    }
    // Asks the database. Returns true (free), false (taken) or null (couldn't check).
    async function checkUsernameTaken() {
      const formatError = usernameFormatError();
      if (formatError) {
        msg.setError('username', formatError);
        return false;
      }
      const seq = ++checkSeq;
      msg.setNote('username', 'usernameChecking');
      try {
        const { usernameAvailable } = await loadAuth();
        const free = await usernameAvailable(inputs.username.value.trim());
        if (!alive || seq !== checkSeq) return null;
        if (free) msg.setOk('username', 'usernameFree');
        else msg.setError('username', 'errUsernameTaken');
        return free;
      } catch (err) {
        console.warn('Username check failed:', err);
        if (alive && seq === checkSeq) msg.setError('username', null);
        return null; // let sign-up try; the database still blocks duplicates
      }
    }

    // ---- events ----
    inputs.email.addEventListener('blur', () => inputs.email.value && checkEmail());
    inputs.password.addEventListener('blur', () => inputs.password.value && checkPassword());
    inputs.username.addEventListener('input', () => {
      clearTimeout(checkTimer);
      msg.setError('username', null);
      if (!usernameFormatError()) checkTimer = setTimeout(checkUsernameTaken, 500);
    });
    inputs.username.addEventListener('blur', () => {
      if (!inputs.username.value) return;
      clearTimeout(checkTimer);
      if (usernameFormatError()) msg.setError('username', usernameFormatError());
    });

    wirePasswordToggles(root);
    wireGoogle(root, msg, () => alive);

    const busyState = (on) => {
      busy = on;
      setBusy(submit, on, 'createAccount', 'creatingAccount');
    };

    // Turn a Supabase error into a message on the right field.
    function showSignUpError(error) {
      const code = error?.code || '';
      const message = error?.message || '';
      if (code === 'user_already_exists' || code === 'email_exists') return msg.setError('email', 'errEmailTaken');
      if (code === 'email_address_invalid' || code === 'validation_failed') return msg.setError('email', 'errEmailInvalid');
      if (code === 'weak_password') return msg.setError('password', 'errPasswordWeak');
      // Someone took the username between the check and the click: the
      // profiles unique index makes the trigger fail.
      if (code === 'unexpected_failure' || /database error saving new user/i.test(message)) {
        return msg.setError('username', 'errUsernameTaken');
      }
      if (code.startsWith('over_') || error?.status === 429) return msg.showAlert('errTooMany');
      if (!navigator.onLine || error?.name === 'AuthRetryableFetchError' || error instanceof TypeError) {
        return msg.showAlert('errOffline');
      }
      console.error('Sign-up failed:', error);
      return msg.showAlert('errGeneric');
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      msg.showAlert(null);
      clearTimeout(checkTimer);

      const okEmail = checkEmail();
      const okPassword = checkPassword();
      busyState(true);
      const free = await checkUsernameTaken();
      if (!alive) return;
      if (!okEmail || !okPassword || free === false) {
        busyState(false);
        msg.showAlert('fixErrors');
        msg.focusFirstError();
        return;
      }

      try {
        const { supabase } = await loadAuth();
        const { data, error } = await supabase.auth.signUp({
          email: inputs.email.value.trim(),
          password: inputs.password.value,
          options: { data: { username: inputs.username.value.trim() } },
        });
        if (!alive) return;
        if (error) {
          busyState(false);
          showSignUpError(error);
          msg.focusFirstError();
          return;
        }
        if (data.session) {
          navigate('/level-check');
        } else {
          // Email confirmation is still on in Supabase.
          busyState(false);
          msg.showAlert('checkEmail');
        }
      } catch (err) {
        if (!alive) return;
        busyState(false);
        showSignUpError(err);
      }
    });

    // Back from a failed Google sign-in: say so. (Also starts loading the
    // Supabase library early, so Create account responds quickly.)
    loadAuth().then(({ takeRedirectError }) => {
      if (alive && takeRedirectError() === 'google') msg.showAlert('errGoogle');
    }).catch(() => {});

    return () => {
      alive = false;
      clearTimeout(checkTimer);
    };
  },
};
