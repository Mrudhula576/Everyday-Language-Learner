// Page 9b · Set new password (issue #5).
// Opened by the link in the reset email: by the time this page shows, the
// link has already signed the learner in (finishAuthRedirect in auth.js).

import { bi, biPara } from '../i18n.js';
import { link, navigate } from '../router.js';
import { MIN_PASSWORD, field, formMessages, loadAuth, offlineOr, setBusy, wirePasswordToggles } from './forms.js';

export default {
  render() {
    return `
      <div class="auth-card-wrap">
        <section class="auth-card">
          <h1>${bi('pageReset')}</h1>

          <div class="stack-sm" data-step="form">
            <div class="muted">${biPara('resetIntro')}</div>
            <p class="form-alert" role="alert" hidden></p>
            <form class="auth-form" novalidate>
              ${field({ id: 'password', label: 'fieldNewPassword', type: 'password', autocomplete: 'new-password', hint: 'passwordHint' })}
              <button class="btn btn-primary btn-block" type="submit">${bi('savePassword')}</button>
            </form>
          </div>

          <div class="stack-sm" data-step="no-session" hidden>
            <div class="muted">${biPara('resetNoSession')}</div>
            <a class="btn btn-primary" href="${link('/forgot-password')}">${bi('askNewLink')}</a>
          </div>
        </section>
      </div>`;
  },

  mount(root) {
    const form = root.querySelector('.auth-form');
    const submit = form.querySelector('[type="submit"]');
    const password = form.querySelector('#password');
    const msg = formMessages(root);
    let alive = true;

    wirePasswordToggles(root);

    // Opened without a reset link (or it was already used): explain instead.
    loadAuth()
      .then(({ hasLiveSession }) => hasLiveSession())
      .then((ok) => {
        if (!alive || ok) return;
        root.querySelector('[data-step="form"]').hidden = true;
        root.querySelector('[data-step="no-session"]').hidden = false;
      })
      .catch(() => {});

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.showAlert(null);
      const short = password.value.length < MIN_PASSWORD;
      msg.setError('password', short ? 'errPasswordShort' : null);
      if (short) {
        password.focus();
        return;
      }

      setBusy(submit, true, 'savePassword', 'saving');
      try {
        const { setNewPassword, pageAfterSignIn } = await loadAuth();
        const { data, error } = await setNewPassword(password.value);
        if (!alive) return;
        if (error) {
          setBusy(submit, false, 'savePassword', 'saving');
          if (error.code === 'same_password') msg.setError('password', 'errSamePassword');
          else if (error.code === 'weak_password') msg.setError('password', 'errPasswordWeak');
          else {
            console.error('Saving the new password failed:', error);
            msg.showAlert(offlineOr('errGeneric'));
          }
          return;
        }
        navigate(await pageAfterSignIn(data.user.id));
      } catch (err) {
        console.error('Saving the new password failed:', err);
        if (!alive) return;
        setBusy(submit, false, 'savePassword', 'saving');
        msg.showAlert(offlineOr('errGeneric'));
      }
    });

    return () => {
      alive = false;
    };
  },
};
