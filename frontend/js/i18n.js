// Every piece of text the app shows lives here, in English and Telugu.
// Pages never hard-code words: they ask for a key with t() or bi().
//
// Text mode (changed in Settings):
//   'both' -> English with Telugu underneath (default)
//   'en'   -> English only

const STRINGS = {
  appName: { en: 'Maatalu', te: 'మాటలు' },

  // Navigation
  navHome: { en: 'Home', te: 'హోమ్' },
  navLessons: { en: 'Lessons', te: 'పాఠాలు' },
  navProgress: { en: 'Progress', te: 'ప్రగతి' },
  navSettings: { en: 'Settings', te: 'సెట్టింగ్స్' },
  logIn: { en: 'Log in', te: 'లాగిన్' },
  signUp: { en: 'Sign up', te: 'ఖాతా తెరవండి' },
  exit: { en: 'Exit', te: 'బయటకు' },

  // Page titles
  pageLanding: { en: 'Learn everyday English, explained in Telugu', te: 'రోజువారీ ఇంగ్లీష్, తెలుగులో నేర్చుకోండి' },
  pageSignup: { en: 'Create your account', te: 'మీ ఖాతా తెరవండి' },
  pageLogin: { en: 'Welcome back', te: 'మళ్ళీ స్వాగతం' },
  pageForgot: { en: 'Reset your password', te: 'పాస్‌వర్డ్ మార్చండి' },
  pageReset: { en: 'Set a new password', te: 'కొత్త పాస్‌వర్డ్ పెట్టండి' },
  pageLevel: { en: 'Level check', te: 'మీ స్థాయి తెలుసుకుందాం' },
  pagePlan: { en: 'Your plan is ready', te: 'మీ కోసం పాఠాలు సిద్ధం' },
  pageHome: { en: 'Home', te: 'హోమ్' },
  pageLessons: { en: 'Your lessons', te: 'మీ పాఠాలు' },
  pageLearnOral: { en: 'Learn orally', te: 'మాట్లాడుతూ నేర్చుకోండి' },
  pageLearnRead: { en: 'Learn normally', te: 'చదువుతూ నేర్చుకోండి' },
  pageLessonDone: { en: 'Lesson done!', te: 'పాఠం పూర్తయింది' },
  pageKite: { en: 'Kite game', te: 'గాలిపటం ఆట' },
  pageBridge: { en: 'Bridge game', te: 'వంతెన ఆట' },
  pageResult: { en: 'Quiz result', te: 'ఆట ఫలితం' },
  pageProgress: { en: 'Your progress', te: 'మీ ప్రగతి' },
  pageSettings: { en: 'Settings', te: 'సెట్టింగ్స్' },
  pageNotFound: { en: 'Page not found', te: 'ఈ పేజీ లేదు' },

  // Landing page
  navHowItWorks: { en: 'How it works', te: 'ఎలా పనిచేస్తుంది' },
  navAccents: { en: 'Accents', te: 'యాసలు' },
  heroSub: {
    en: 'Speak or tap, at your own pace. A Telugu voice guides every step.',
    te: 'మాట్లాడుతూ లేదా నొక్కుతూ, మీ వేగంలో నేర్చుకోండి. ప్రతి అడుగులో తెలుగు గొంతు దారి చూపిస్తుంది.',
  },
  getStarted: { en: 'Get started', te: 'మొదలుపెట్టండి' },
  heroNote: { en: 'Free · works on phone and laptop', te: 'ఉచితం · ఫోన్‌లో, ల్యాప్‌టాప్‌లో పనిచేస్తుంది' },
  demoVideo: { en: 'Demo video coming soon', te: 'డెమో వీడియో త్వరలో' },
  scrollHint: { en: 'Scroll to see what you can do', te: 'మీరు ఏమి చేయగలరో చూడటానికి కిందకు జరపండి' },
  whatYouCanDo: { en: 'What you can do', te: 'మీరు ఏమి చేయగలరు' },
  tryIt: { en: 'Try it', te: 'ప్రయత్నించండి' },
  modeSpeak: { en: 'Learn by speaking', te: 'మాట్లాడుతూ నేర్చుకోండి' },
  modeSpeakBody: {
    en: 'Hear a phrase in a US voice, say it back, and see a score for every word. A Telugu voice explains each step.',
    te: 'US గొంతులో ఒక మాట విని, మళ్ళీ చెప్పండి. ప్రతి పదానికి మార్కు కనిపిస్తుంది. ప్రతి అడుగును తెలుగు గొంతు వివరిస్తుంది.',
  },
  modeRead: { en: 'Learn by reading', te: 'చదువుతూ నేర్చుకోండి' },
  modeReadBody: {
    en: 'The same lessons with no mic. Put words in order, pick the meaning, fill in blanks. Good for quiet places.',
    te: 'అవే పాఠాలు, మైక్ అవసరం లేదు. పదాలను వరుసలో పెట్టండి, అర్థం ఎంచుకోండి, ఖాళీలు పూరించండి. నిశ్శబ్దంగా ఉండాల్సిన చోట్లకు బాగుంటుంది.',
  },
  modeKite: { en: 'Kite game (speak)', te: 'గాలిపటం ఆట (మాట్లాడి)' },
  modeKiteBody: {
    en: 'Say the word right and your kite flies higher. Three misses and the string snaps.',
    te: 'పదాన్ని సరిగ్గా పలికితే మీ గాలిపటం ఇంకా పైకి ఎగురుతుంది. మూడు సార్లు తప్పితే దారం తెగిపోతుంది.',
  },
  modeBridge: { en: 'Bridge game (tap)', te: 'వంతెన ఆట (నొక్కి)' },
  modeBridgeBody: {
    en: 'Each right answer is one step across the bridge. Three wrong answers or 60 seconds and you fall.',
    te: 'ప్రతి సరైన జవాబుకు వంతెనపై ఒక అడుగు ముందుకు. మూడు తప్పులు లేదా 60 సెకన్లు అయితే కింద పడిపోతారు.',
  },
  accentsTitle: { en: '{n} English accents', te: '{n} ఇంగ్లీష్ యాసలు' },
  accentsHint: {
    en: 'Tap one to hear it · switch any time in Settings',
    te: 'వినడానికి ఒకదాన్ని నొక్కండి · సెట్టింగ్స్‌లో ఎప్పుడైనా మార్చుకోవచ్చు',
  },
  playSample: { en: 'Play the {accent} accent', te: '{accent} యాస వినండి' },
  teluguVoice: { en: 'A Telugu voice guides you the whole way', te: 'మొదటి నుండి చివరి వరకు తెలుగు గొంతు మీకు తోడుగా ఉంటుంది' },
  teluguVoiceBody: { en: 'Instructions and tips are spoken in Telugu.', te: 'సూచనలు, చిట్కాలు తెలుగులో వినిపిస్తాయి.' },
  readyTitle: { en: 'Ready to start?', te: 'మొదలుపెడదామా?' },
  footerAbout: { en: 'About', te: 'మా గురించి' },
  footerPrivacy: { en: 'Privacy', te: 'గోప్యత' },
  footerContact: { en: 'Contact', te: 'సంప్రదించండి' },

  // Sign up
  back: { en: 'Back', te: 'వెనక్కి' },
  fieldEmail: { en: 'Email', te: 'ఈమెయిల్' },
  fieldUsername: { en: 'Username', te: 'పేరు' },
  fieldPassword: { en: 'Password', te: 'పాస్‌వర్డ్' },
  usernameHint: {
    en: '3–30 letters or numbers, no spaces. You can also use _ and .',
    te: 'ఖాళీలు లేకుండా 3–30 ఇంగ్లీష్ అక్షరాలు లేదా అంకెలు. _ మరియు . కూడా వాడవచ్చు.',
  },
  passwordHint: { en: 'At least 8 characters', te: 'కనీసం 8 అక్షరాలు' },
  showPassword: { en: 'Show password', te: 'పాస్‌వర్డ్ చూపించు' },
  hidePassword: { en: 'Hide password', te: 'పాస్‌వర్డ్ దాచు' },
  createAccount: { en: 'Create account', te: 'ఖాతా తెరవండి' },
  creatingAccount: { en: 'Creating your account…', te: 'మీ ఖాతా తెరుస్తున్నాం…' },
  or: { en: 'or', te: 'లేదా' },
  continueGoogle: { en: 'Continue with Google', te: 'Google తో కొనసాగండి' },
  haveAccount: { en: 'Already have an account?', te: 'ఇప్పటికే ఖాతా ఉందా?' },
  usernameChecking: { en: 'Checking…', te: 'చూస్తున్నాం…' },
  usernameFree: { en: 'This username is free', te: 'ఈ పేరు అందుబాటులో ఉంది' },
  errEmailEmpty: { en: 'Enter your email', te: 'మీ ఈమెయిల్ రాయండి' },
  errEmailInvalid: {
    en: "This doesn't look like an email. Check it, e.g. name@gmail.com",
    te: 'ఇది ఈమెయిల్ లాగా లేదు. ఒకసారి చూడండి, ఉదా: name@gmail.com',
  },
  errEmailTaken: {
    en: 'An account with this email already exists. Log in instead.',
    te: 'ఈ ఈమెయిల్‌తో ఇప్పటికే ఖాతా ఉంది. లాగిన్ అవ్వండి.',
  },
  errUsernameEmpty: { en: 'Choose a username', te: 'ఒక పేరు ఎంచుకోండి' },
  errUsernameFormat: {
    en: 'Use 3–30 letters or numbers, with no spaces. _ and . are allowed.',
    te: 'ఖాళీలు లేకుండా 3–30 ఇంగ్లీష్ అక్షరాలు లేదా అంకెలు వాడండి. _ మరియు . వాడవచ్చు.',
  },
  errUsernameTaken: {
    en: 'This username is taken. Try another one.',
    te: 'ఈ పేరు ఇప్పటికే ఎవరో తీసుకున్నారు. ఇంకొకటి ప్రయత్నించండి.',
  },
  errPasswordShort: { en: 'Use at least 8 characters', te: 'కనీసం 8 అక్షరాలు వాడండి' },
  errPasswordWeak: {
    en: 'This password is too easy to guess. Try a longer one.',
    te: 'ఈ పాస్‌వర్డ్ సులభంగా ఊహించవచ్చు. ఇంకా పొడవైనది ప్రయత్నించండి.',
  },
  errTooMany: {
    en: 'Too many tries. Wait a minute and try again.',
    te: 'చాలా సార్లు ప్రయత్నించారు. ఒక నిమిషం ఆగి మళ్ళీ ప్రయత్నించండి.',
  },
  errOffline: {
    en: 'No internet connection. Check it and try again.',
    te: 'ఇంటర్నెట్ లేదు. కనెక్షన్ చూసి మళ్ళీ ప్రయత్నించండి.',
  },
  errGeneric: { en: 'Something went wrong. Please try again.', te: 'ఏదో తప్పు జరిగింది. మళ్ళీ ప్రయత్నించండి.' },
  errGoogle: {
    en: "Google sign-in didn't work. Try again, or sign up with email.",
    te: 'Google తో లాగిన్ కాలేదు. మళ్ళీ ప్రయత్నించండి, లేదా ఈమెయిల్‌తో ఖాతా తెరవండి.',
  },
  fixErrors: { en: 'Please fix the fields marked in red.', te: 'ఎరుపు రంగులో ఉన్నవి సరిచేయండి.' },
  checkEmail: {
    en: 'Almost done! Open the email we sent you to confirm your account.',
    te: 'దాదాపు పూర్తయింది! మీ ఖాతాను నిర్ధారించడానికి మేము పంపిన ఈమెయిల్ తెరవండి.',
  },
  whyTitle: { en: 'Why Maatalu?', te: 'మాటలు ఎందుకు?' },
  why1: { en: 'A Telugu voice explains every step', te: 'ప్రతి అడుగును తెలుగు గొంతు వివరిస్తుంది' },
  why2: { en: 'Practice speaking, or just tap', te: 'మాట్లాడి సాధన చేయండి, లేదా నొక్కండి' },
  why3: { en: 'Games make practice fun', te: 'ఆటలతో సాధన సరదాగా ఉంటుంది' },
  why4: { en: 'Progress saved on every device', te: 'మీ ప్రగతి అన్ని పరికరాల్లో సేవ్ అవుతుంది' },

  // Log in
  loginPanelTitle: { en: 'Pick up where you left off', te: 'ఆపిన చోటు నుండి కొనసాగించండి' },
  loginPanel: {
    en: 'Your lessons and scores are saved, so you can continue on any device: phone, tablet or laptop.',
    te: 'మీ పాఠాలు, మార్కులు సేవ్ అవుతాయి. ఫోన్, ట్యాబ్లెట్ లేదా ల్యాప్‌టాప్ — ఏ పరికరంలోనైనా కొనసాగించవచ్చు.',
  },
  fieldIdentifier: { en: 'Email or username', te: 'ఈమెయిల్ లేదా పేరు' },
  forgotPassword: { en: 'Forgot password?', te: 'పాస్‌వర్డ్ మర్చిపోయారా?' },
  newHere: { en: 'New here?', te: 'కొత్తవారా?' },
  loggingIn: { en: 'Logging in…', te: 'లాగిన్ అవుతోంది…' },
  errIdentifierEmpty: { en: 'Enter your email or username', te: 'మీ ఈమెయిల్ లేదా పేరు రాయండి' },
  errPasswordEmpty: { en: 'Enter your password', te: 'మీ పాస్‌వర్డ్ రాయండి' },
  errWrongLogin: {
    en: 'The email/username or password is wrong. Check them and try again.',
    te: 'ఈమెయిల్/పేరు లేదా పాస్‌వర్డ్ తప్పు. ఒకసారి చూసి మళ్ళీ ప్రయత్నించండి.',
  },
  errUsernameLoginDown: {
    en: "Logging in with a username isn't working right now. Use your email instead.",
    te: 'ఇప్పుడు పేరుతో లాగిన్ పనిచేయడం లేదు. మీ ఈమెయిల్‌తో లాగిన్ అవ్వండి.',
  },
  errEmailNotConfirmed: {
    en: 'Confirm your email first: open the email we sent you.',
    te: 'ముందు మీ ఈమెయిల్ నిర్ధారించండి: మేము పంపిన ఈమెయిల్ తెరవండి.',
  },
  logOut: { en: 'Log out', te: 'లాగ్ అవుట్' },

  // Forgot / reset password
  backToLogin: { en: 'Back to log in', te: 'లాగిన్‌కి వెనక్కి' },
  forgotIntro: { en: "Enter your email and we'll send you a link.", te: 'మీ ఈమెయిల్‌కి లింక్ పంపుతాము.' },
  sendResetLink: { en: 'Send reset link', te: 'లింక్ పంపండి' },
  sending: { en: 'Sending…', te: 'పంపుతున్నాం…' },
  checkEmailTitle: { en: 'Check your email', te: 'మీ ఈమెయిల్ చూడండి' },
  checkEmailBody: {
    en: "If an account uses {email}, we've sent it a link. The link works for 1 hour.",
    te: '{email} తో ఖాతా ఉంటే, దానికి లింక్ పంపాము. ఆ లింక్ 1 గంట వరకు పనిచేస్తుంది.',
  },
  useOtherEmail: { en: 'Use a different email', te: 'వేరే ఈమెయిల్ వాడండి' },
  errResetLink: {
    en: 'That reset link has expired or was already used. Ask for a new one below.',
    te: 'ఆ లింక్ గడువు ముగిసింది లేదా ఇప్పటికే వాడారు. కింద కొత్త లింక్ అడగండి.',
  },
  resetIntro: { en: 'Choose a new password for your account.', te: 'మీ ఖాతాకు కొత్త పాస్‌వర్డ్ ఎంచుకోండి.' },
  fieldNewPassword: { en: 'New password', te: 'కొత్త పాస్‌వర్డ్' },
  savePassword: { en: 'Save new password', te: 'కొత్త పాస్‌వర్డ్ సేవ్ చేయండి' },
  saving: { en: 'Saving…', te: 'సేవ్ చేస్తున్నాం…' },
  errSamePassword: {
    en: "That's your current password. Choose a different one.",
    te: 'ఇది మీ ప్రస్తుత పాస్‌వర్డ్. వేరేది ఎంచుకోండి.',
  },
  resetNoSession: {
    en: 'This page opens from the link in your reset email. If the link expired, ask for a new one.',
    te: 'ఈ పేజీ మీ ఈమెయిల్‌లోని లింక్ నుండి తెరుచుకుంటుంది. లింక్ గడువు ముగిస్తే, కొత్తది అడగండి.',
  },
  askNewLink: { en: 'Get a new link', te: 'కొత్త లింక్ పొందండి' },

  // Placeholder pages (until each page's own issue is built)
  comingSoon: { en: 'This page is being built in issue', te: 'ఈ పేజీ తయారవుతోంది' },
  goTo: { en: 'Go to', te: 'వెళ్ళండి' },
  backHome: { en: 'Back to the start', te: 'మొదటికి వెళ్ళండి' },

  // Text mode switch (temporary home on the Settings placeholder)
  textMode: { en: 'App text', te: 'యాప్ అక్షరాలు' },
  textModeBoth: { en: 'English + Telugu', te: 'ఇంగ్లీష్ + తెలుగు' },
  textModeEn: { en: 'English only', te: 'ఇంగ్లీష్ మాత్రమే' },
};

const MODE_KEY = 'maatalu.textMode';

function readMode() {
  try {
    return localStorage.getItem(MODE_KEY) === 'en' ? 'en' : 'both';
  } catch {
    return 'both';
  }
}

let mode = readMode();
const listeners = new Set();

export function getTextMode() {
  return mode;
}

export function setTextMode(next) {
  mode = next === 'en' ? 'en' : 'both';
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {
    // Private browsing: the choice just won't be remembered.
  }
  listeners.forEach((fn) => fn(mode));
}

export function onTextModeChange(fn) {
  listeners.add(fn);
}

function entry(key) {
  const value = STRINGS[key];
  if (!value) {
    console.warn(`Missing string: ${key}`);
    return { en: key, te: '' };
  }
  return value;
}

/** Fill {name} slots: fill('{n} accents', {n: 7}) -> '7 accents' */
function fill(text, vars) {
  return vars ? text.replace(/\{(\w+)\}/g, (slot, name) => (name in vars ? vars[name] : slot)) : text;
}

/** Plain text in one language (for titles, aria-labels, placeholders). */
export function t(key, lang = 'en', vars = null) {
  return fill(entry(key)[lang] || entry(key).en, vars);
}

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** HTML for a bilingual label: English, plus Telugu underneath when the mode is 'both'. */
export function bi(key, vars = null) {
  const en = fill(entry(key).en, vars);
  const te = entry(key).te && fill(entry(key).te, vars);
  if (mode === 'en' || !te) return `<span class="bi"><span class="bi-en">${esc(en)}</span></span>`;
  return `<span class="bi"><span class="bi-en">${esc(en)}</span><span class="bi-te telugu" lang="te">${esc(te)}</span></span>`;
}

/** HTML for a bilingual paragraph: an English <p>, plus a Telugu <p> when the mode is 'both'. */
export function biPara(key, className = '') {
  const { en, te } = entry(key);
  const cls = className ? ` ${className}` : '';
  const english = `<p class="para-en${cls}">${esc(en)}</p>`;
  if (mode === 'en' || !te) return english;
  return `${english}<p class="para-te telugu${cls}" lang="te">${esc(te)}</p>`;
}
