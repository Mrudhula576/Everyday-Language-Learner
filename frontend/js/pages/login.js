// Page 8 · Log in (issue #5).
// Email or username + password, or Continue with Google. Supabase keeps the
// session in this browser, so learners stay logged in on their device.

import { bi, biPara, esc, t } from '../i18n.js';
import { link, navigate } from '../router.js';
import {
  field, formMessages, googleBlock, loadAuth, setBusy, wireGoogle, wirePasswordToggles,
} from './forms.js';

// Error code (from Supabase or our backend) -> message.
const LOGIN_ERRORS = {
  invalid_credentials: 'errWrongLogin',
  email_not_confirmed: 'errEmailNotConfirmed',
  too_many_requests: 'errTooMany',
  over_request_rate_limit: 'errTooMany',
  username_login_unavailable: 'errUsernameLoginDown',
  server_unreachable: 'errUsernameLoginDown',
  lookup_failed: 'errUsernameLoginDown',
  auth_failed: 'errUsernameLoginDown',
  offline: 'errOffline',
};

export default {
  render() {
    return `
      <div class="auth">
        <aside class="auth-why" aria-labelledby="loginPanelTitle">
          <span class="auth-why-wave" aria-hidden="true">👋</span>
          <h2 id="loginPanelTitle">${bi('loginPanelTitle')}</h2>
          <div class="auth-why-text">${biPara('loginPanel')}</div>
        </aside>
        <section class="auth-main">
          <a class="back-link" href="${link('/')}"><span aria-hidden="true">←</span> ${esc(t('back'))}</a>
          <h1>${bi('pageLogin')}</h1>

          <p class="form-alert" role="alert" hidden></p>

          <form class="auth-form" novalidate>
            ${field({ id: 'identifier', label: 'fieldIdentifier', type: 'text', autocomplete: 'username' })}
            ${field({ id: 'password', label: 'fieldPassword', type: 'password', autocomplete: 'current-password' })}
            <a class="forgot-link" href="${link('/forgot-password')}">${bi('forgotPassword')}</a>
            <button class="btn btn-primary btn-block" type="submit">${bi('logIn')}</button>
          </form>

          ${googleBlock()}

          <p class="auth-switch">${esc(t('newHere'))} <a href="${link('/signup')}">${esc(t('signUp'))}</a></p>
        </section>
      </div>`;
  },

  mount(root) {
    const form = root.querySelector('.auth-form');
    const submit = form.querySelector('[type="submit"]');
    const identifier = form.querySelector('#identifier');
    const password = form.querySelector('#password');
    const msg = formMessages(root);
    let alive = true;
    let busy = false;

    wirePasswordToggles(root);
    wireGoogle(root, msg, () => alive);

    const busyState = (on) => {
      busy = on;
      setBusy(submit, on, 'logIn', 'loggingIn');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      msg.showAlert(null);

      const id = identifier.value.trim();
      msg.setError('identifier', id ? null : 'errIdentifierEmpty');
      msg.setError('password', password.value ? null : 'errPasswordEmpty');
      if (!id || !password.value) {
        msg.focusFirstError();
        return;
      }

      busyState(true);
      try {
        const { logIn, pageAfterSignIn } = await loadAuth();
        const result = await logIn(id, password.value);
        if (!alive) return;
        if (result.error) {
          busyState(false);
          const key = LOGIN_ERRORS[result.error] || (result.status === 429 ? 'errTooMany' : 'errGeneric');
          if (key === 'errGeneric') console.error('Log in failed:', result);
          msg.showAlert(key);
          if (key === 'errWrongLogin') password.select();
          return;
        }
        navigate(await pageAfterSignIn(result.session.user.id));
      } catch (err) {
        console.error('Log in failed:', err);
        if (!alive) return;
        busyState(false);
        msg.showAlert(navigator.onLine ? 'errGeneric' : 'errOffline');
      }
    });

    // Start loading the Supabase library now, so Log in responds quickly.
    loadAuth().catch(() => {});

    return () => {
      alive = false;
    };
  },
};
