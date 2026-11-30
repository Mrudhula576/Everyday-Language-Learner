// Page 9 · Forgot password (issue #5).
// Sends the Supabase reset email, then shows "Check your email". The link in
// the email opens Set new password (see finishAuthRedirect in auth.js).

import { bi, biPara, esc, t } from '../i18n.js';
import { link } from '../router.js';
import { EMAIL_RE, field, formMessages, loadAuth, offlineOr, setBusy } from './forms.js';

export default {
  render() {
    return `
      <div class="auth-card-wrap">
        <section class="auth-card">
          <a class="back-link" href="${link('/login')}"><span aria-hidden="true">←</span> ${esc(t('backToLogin'))}</a>
          <h1>${bi('pageForgot')}</h1>

          <div class="stack-sm" data-step="ask">
            <div class="muted">${biPara('forgotIntro')}</div>
            <p class="form-alert" role="alert" hidden></p>
            <form class="auth-form" novalidate>
              ${field({ id: 'email', label: 'fieldEmail', type: 'email', autocomplete: 'email' })}
              <button class="btn btn-primary btn-block" type="submit">${bi('sendResetLink')}</button>
            </form>
          </div>

          <div class="sent" data-step="sent" hidden>
            <span class="sent-icon" aria-hidden="true">✅</span>
            <h2 tabindex="-1">${bi('checkEmailTitle')}</h2>
            <p class="sent-body"></p>
            <button class="btn btn-ghost" type="button" data-again>${bi('useOtherEmail')}</button>
          </div>
        </section>
      </div>`;
  },

  mount(root) {
    const form = root.querySelector('.auth-form');
    const submit = form.querySelector('[type="submit"]');
    const email = form.querySelector('#email');
    const ask = root.querySelector('[data-step="ask"]');
    const sent = root.querySelector('[data-step="sent"]');
    const msg = formMessages(root);
    let alive = true;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.showAlert(null);
      const value = email.value.trim();
      const key = !value ? 'errEmailEmpty' : !EMAIL_RE.test(value) ? 'errEmailInvalid' : null;
      msg.setError('email', key);
      if (key) {
        email.focus();
        return;
      }

      setBusy(submit, true, 'sendResetLink', 'sending');
      try {
        const { sendResetEmail } = await loadAuth();
        const { error } = await sendResetEmail(value);
        if (!alive) return;
        setBusy(submit, false, 'sendResetLink', 'sending');
        if (error) {
          const tooMany = error.code?.startsWith('over_') || error.status === 429;
          if (!tooMany) console.error('Reset email failed:', error);
          msg.showAlert(tooMany ? 'errTooMany' : offlineOr('errGeneric'));
          return;
        }
        // Same answer whether or not the email has an account, so the page
        // doesn't reveal who uses the app.
        sent.querySelector('.sent-body').innerHTML = bi('checkEmailBody', { email: value });
        ask.hidden = true;
        sent.hidden = false;
        sent.querySelector('h2').focus();
      } catch (err) {
        console.error('Reset email failed:', err);
        if (!alive) return;
        setBusy(submit, false, 'sendResetLink', 'sending');
        msg.showAlert(offlineOr('errGeneric'));
      }
    });

    root.querySelector('[data-again]').addEventListener('click', () => {
      sent.hidden = true;
      ask.hidden = false;
      email.select();
    });

    // Came here from an expired or used reset link.
    loadAuth().then(({ takeRedirectError }) => {
      if (alive && takeRedirectError() === 'reset_link') msg.showAlert('errResetLink');
    }).catch(() => {});

    return () => {
      alive = false;
    };
  },
};
