// Real page modules, keyed by route path. Each issue that builds a page adds
// its module here; any route not listed uses the placeholder.
//
// A page module looks like:
//   export default {
//     render(route, params) { return '<section>…</section>'; },  // HTML string
//     mount(root, params) { … return cleanupFn; },             // optional: events, timers
//   };

import landing from './landing.js';
import forgot from './forgot.js';
import login from './login.js';
import reset from './reset.js';
import signup from './signup.js';

export const PAGES = {
  '/': landing, // issue #3
  '/signup': signup, // issue #4
  '/login': login, // issue #5
  '/forgot-password': forgot, // issue #5
  '/reset-password': reset, // issue #5
};
