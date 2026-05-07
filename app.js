/* Student Toolkit + Community
   Sections: catalog, state/storage, backend sync, shared UI, tools, study, community, dashboard, helpers. */

const ROOT = new URL(".", document.currentScript.src).href;
const STORE_KEY = "studentToolkitCommunity.v2";

// ---------- Catalog ----------

const toolPages = [
  { id: "pomodoro", title: "Pomodoro timer", path: "tools/pomodoro-timer.html", text: "Focus in simple study sprints.", tags: "timer focus pomodoro" },
  { id: "custom-timer", title: "Custom study timer", path: "tools/custom-study-timer.html", text: "Build a timer that matches your session.", tags: "timer custom focus" },
  { id: "break", title: "Break timer", path: "tools/break-timer.html", text: "Protect your energy between sessions.", tags: "timer break recovery" },
  { id: "percentage", title: "Percentage calculator", path: "tools/percentage-calculator.html", text: "Find percentage, marks, and change quickly.", tags: "calculator maths math marks percentage percent percantage persentage per cent score result" },
  { id: "marks", title: "Marks calculator", path: "tools/marks-calculator.html", text: "Estimate exam marks and needed scores.", tags: "calculator marks exam score target required needed" },
  { id: "gpa", title: "GPA / CGPA calculator", path: "tools/gpa-calculator.html", text: "Calculate weighted grades and credits.", tags: "calculator gpa cgpa grades grade points credit credits sgpa gradepoint" },
  { id: "age", title: "Age calculator", path: "tools/age-calculator.html", text: "Calculate age from a date of birth.", tags: "calculator date age" },
  { id: "date-diff", title: "Date difference calculator", path: "tools/date-difference-calculator.html", text: "Count days between dates.", tags: "calculator date dates difference diff days exam countdown" },
  { id: "unit", title: "Unit converter", path: "tools/unit-converter.html", text: "Convert common study units.", tags: "converter conversion convert units science cm inch kg pound celsius fahrenheit" },
  { id: "word", title: "Word counter", path: "tools/word-counter.html", text: "Count words for essays and notes.", tags: "writing essay words count wordcount" },
  { id: "character", title: "Character counter", path: "tools/character-counter.html", text: "Check exact character length.", tags: "writing characters chars count length" },
  { id: "sentence", title: "Sentence counter", path: "tools/sentence-counter.html", text: "Measure writing structure.", tags: "writing sentences sentence count grammar" },
  { id: "markdown", title: "Markdown previewer", path: "tools/markdown-previewer.html", text: "Preview clean study notes safely.", tags: "notes markdown writing" },
  { id: "json", title: "JSON formatter", path: "tools/json-formatter.html", text: "Format and validate JSON.", tags: "developer json formatter" },
  { id: "base64", title: "Base64 encoder / decoder", path: "tools/base64.html", text: "Encode or decode Base64 text.", tags: "developer base64" },
  { id: "qr", title: "QR code generator", path: "tools/qr-code-generator.html", text: "Create a quick QR code or local share code.", tags: "qr share code generator link barcode" },
  { id: "regex", title: "Regex tester", path: "tools/regex-tester.html", text: "Test patterns against sample text.", tags: "developer regex" },
  { id: "uuid", title: "UUID generator", path: "tools/uuid-generator.html", text: "Generate unique IDs.", tags: "developer uuid" },
  { id: "password", title: "Password strength checker", path: "tools/password-strength-checker.html", text: "Check password quality locally.", tags: "security password" }
];

const studyPages = [
  { id: "revision", title: "Revision planner", path: "study/revision-planner.html", text: "Plan spaced revision and tiny review sessions.", tags: "revision planner" },
  { id: "brain", title: "Study brain dump", path: "study/brain-dump.html", text: "Empty your head, then organize later.", tags: "brain dump planning" },
  { id: "mistakes", title: "Mistake notebook", path: "study/mistake-notebook.html", text: "Log repeated mistakes and fixes.", tags: "mistake log" },
  { id: "confidence", title: "Confidence tracker", path: "study/confidence-tracker.html", text: "Rate topics and see weak areas.", tags: "confidence heatmap weak topics" },
  { id: "weekly", title: "Weekly reset", path: "study/weekly-reset.html", text: "Review what worked and adjust next week.", tags: "weekly review reset" },
  { id: "challenge", title: "Study challenge mode", path: "study/study-challenge.html", text: "Start a 7-day consistency challenge.", tags: "challenge streak" },
  { id: "daily-goals", title: "Daily goals", path: "study/daily-goals.html", text: "Set small goals for today.", tags: "goals daily" },
  { id: "weekly-goals", title: "Weekly goals", path: "study/weekly-goals.html", text: "Choose the outcomes that matter this week.", tags: "goals weekly" },
  { id: "sessions", title: "Session tracker", path: "study/session-tracker.html", text: "Track study minutes and subjects.", tags: "sessions hours tracker" },
  { id: "weak-topic", title: "Weak-topic tracker", path: "study/weak-topic-tracker.html", text: "Turn weak topics into a repair list.", tags: "weak topics" },
  { id: "exam", title: "Exam countdown", path: "study/exam-countdown.html", text: "Track upcoming exam dates.", tags: "exam countdown" },
  { id: "focus", title: "Focus mode", path: "study/focus-mode.html", text: "One task, one timer, one clean screen.", tags: "focus mode" },
  { id: "five", title: "Revise in 5 minutes", path: "study/revise-in-5-minutes.html", text: "Run a tiny revision session when energy is low.", tags: "revision five minutes" }
];

const contentLinks = [
  ["Study timer for students", "content/study-timer-for-students.html", "Learn how to use timers without turning study into pressure."],
  ["Percentage calculator guide", "content/percentage-calculator.html", "Understand marks to percentage with examples."],
  ["GPA calculator guide", "content/gpa-calculator.html", "Learn weighted GPA with grade points and credits."],
  ["Revision planner", "content/revision-planner.html", "Build a practical revision system."],
  ["Exam countdown", "content/exam-countdown.html", "Plan backwards from test day."],
  ["How to study effectively", "content/how-to-study-effectively.html", "A practical study loop for real students."],
  ["Active recall guide", "content/active-recall-guide.html", "Learn by retrieval, not just rereading."],
  ["Spaced repetition guide", "content/spaced-repetition-guide.html", "Review before forgetting."],
  ["Focus tips for students", "content/focus-tips-for-students.html", "Calm ways to start studying."],
  ["Mistake log template", "content/mistake-log-template.html", "Fix repeated errors before exams."],
  ["Weekly study plan template", "content/weekly-study-plan-template.html", "Plan a week that can survive real life."],
  ["Chapter tracker", "content/chapter-tracker.html", "Track strong, weak, and untouched chapters."],
  ["Mock test analysis guide", "content/mock-test-analysis-guide.html", "Turn mock tests into better revision."]
];

const catalog = [
  ...toolPages.map((item) => [item.title, item.path, item.text, item.tags]),
  ...studyPages.map((item) => [item.title, item.path, item.text, item.tags]),
  ["Community feed", "community/index.html", "Ask, help, react, and study together.", "community posts rooms"],
  ["Dashboard", "dashboard.html", "Your goals, XP, streak, and next steps.", "dashboard progress"],
  ["Account", "account.html", "Optional sync, export, import, and preferences.", "login signup account backup sync username"]
];

const toolFaqs = {
  pomodoro: [["How long is a Pomodoro session?", "The default is 25 minutes, but you can change it if your attention or task needs a different length."], ["Does the timer save progress?", "When you save a completed session, minutes are added to your local dashboard and synced if you are signed in."]],
  percentage: [["How do I calculate marks percentage?", "Divide scored marks by total marks, then multiply by 100."], ["Can I use decimals?", "Yes. Decimals work for both scored marks and total marks."]],
  gpa: [["How is GPA calculated?", "Each grade point is multiplied by credits. The total weighted points are divided by total credits."], ["Can this calculate CGPA?", "Yes, if you enter each semester or subject as a weighted row using the correct credits."]],
  markdown: [["Is HTML allowed in the preview?", "No. The preview escapes HTML first so pasted content cannot inject scripts or unsafe markup."]],
  qr: [["Does the QR generator require the internet?", "The external QR image is optional. If it cannot load, the page shows a local share code fallback and copyable text."]],
  password: [["Is my password sent anywhere?", "No. The strength check runs in your browser only."]]
};

const searchAliases = {
  percentage: ["percent", "percantage", "persentage", "percntage", "per cent", "marks percent", "score percent"],
  calculator: ["calc", "calcuator", "calculater", "calclator", "calulator"],
  pomodoro: ["pomo", "study sprint", "focus timer"],
  gpa: ["cgpa", "sgpa", "grade point", "gradepoint"],
  revision: ["revise", "review", "revison"],
  markdown: ["md", "mark down"],
  character: ["char", "chars"],
  sentence: ["sentance", "sentences"],
  password: ["pass", "pwd"],
  countdown: ["count down", "days left"],
  community: ["friends", "study together", "buddy", "room"]
};

const dailyQuotes = [
  { text: "The first principle is that you must not fool yourself, and you are the easiest person to fool.", by: "Richard Feynman" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", by: "Thomas Edison" },
  { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", by: "Thomas Edison" },
  { text: "Learning never exhausts the mind.", by: "Leonardo da Vinci" },
  { text: "If you can't explain it simply, you don't understand it well enough.", by: "Often attributed to Albert Einstein" },
  { text: "The important thing is not to stop questioning.", by: "Albert Einstein" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", by: "Robert Collier" },
  { text: "The way to get started is to quit talking and begin doing.", by: "Walt Disney" },
  { text: "What we know is a drop, what we don't know is an ocean.", by: "Isaac Newton" },
  { text: "An investment in knowledge pays the best interest.", by: "Benjamin Franklin" },
  { text: "Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.", by: "Richard Feynman" },
  { text: "Do not worry about your difficulties in mathematics. I can assure you mine are still greater.", by: "Often attributed to Albert Einstein" }
];

// ---------- State and Storage ----------

const defaults = {
  nickname: "Study friend",
  username: "",
  xp: 120,
  level: 2,
  streak: 3,
  lastCheckIn: "",
  checkIns: [],
  goals: [
    { id: "g1", text: "Revise one weak topic", done: false, type: "daily", createdAt: todayISO() },
    { id: "g2", text: "Finish one focused timer", done: false, type: "daily", createdAt: todayISO() }
  ],
  weeklyGoals: [
    { id: "wg1", text: "Complete one mock test analysis", done: false },
    { id: "wg2", text: "Repair two weak topics", done: false }
  ],
  achievements: ["First plan", "Three-day streak"],
  recentTools: ["Pomodoro timer", "Percentage calculator"],
  favorites: ["Pomodoro timer", "Revision planner"],
  sessions: [{ id: "s1", minutes: 25, subject: "Maths", note: "Starter sprint", date: todayISO() }],
  weakTopics: [
    { id: "w1", topic: "Quadratic equations", subject: "Maths", confidence: 45, status: "Needs practice" },
    { id: "w2", topic: "Organic reactions", subject: "Chemistry", confidence: 38, status: "Review soon" }
  ],
  exams: [{ id: "e1", name: "Next mock test", subject: "Mixed", date: nextDate(14) }],
  revision: [
    { id: "r1", text: "Formula review", done: false },
    { id: "r2", text: "One practice set", done: false },
    { id: "r3", text: "Fix last mock mistakes", done: false }
  ],
  posts: [
    {
      id: "p1",
      name: "Anonymous learner",
      tag: "Doubt",
      text: "How do you revise formulas without rereading the whole chapter?",
      votes: 12,
      comments: [{ id: "c1", name: "Mira", text: "Use a tiny formula sheet, then test yourself from memory." }]
    },
    {
      id: "p2",
      name: "Aarav",
      tag: "Finished",
      text: "Completed 2 hours of physics revision today. Keeping it boring and consistent.",
      votes: 18,
      comments: []
    }
  ],
  hiddenPosts: [],
  reports: [],
  friends: [],
  studyTogetherRooms: [],
  preferences: { theme: "light", externalQr: false, reducedCelebrations: false },
  brainDump: [],
  mistakes: [],
  weeklyReset: []
};

let state = sanitizeState(loadState());
let currentUser = null;
let backendOnline = false;
let syncTimer = null;

function storageAvailable() {
  try {
    localStorage.setItem("__stc_test", "1");
    localStorage.removeItem("__stc_test");
    return true;
  } catch {
    return false;
  }
}

function loadState() {
  if (!storageAvailable()) return clone(defaults);
  try {
    return deepMerge(clone(defaults), JSON.parse(localStorage.getItem(STORE_KEY)) || {});
  } catch {
    return clone(defaults);
  }
}

function saveState(options = {}) {
  state = sanitizeState(state);
  if (storageAvailable()) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      toast("Local storage is full or blocked. Export your data as a backup.");
    }
  }
  applyTheme();
  renderShared();
  if (!options.skipSync) queueSync();
}

function sanitizeState(input) {
  const next = deepMerge(clone(defaults), input || {});
  next.nickname = clean(next.nickname, 40) || defaults.nickname;
  next.username = normalizeUsername(next.username || next.nickname);
  next.xp = Math.max(0, Number(next.xp) || 0);
  next.level = Math.max(1, Math.floor(next.xp / 120) + 1);
  next.streak = Math.max(0, Number(next.streak) || 0);
  next.goals = ensureArray(next.goals).map((g) => ({ id: g.id || uid(), text: clean(g.text, 120), done: Boolean(g.done), type: g.type || "daily", createdAt: g.createdAt || todayISO() })).filter((g) => g.text);
  next.weeklyGoals = ensureArray(next.weeklyGoals).map((g) => ({ id: g.id || uid(), text: clean(g.text, 140), done: Boolean(g.done) })).filter((g) => g.text);
  next.sessions = ensureArray(next.sessions).map((s) => ({ id: s.id || uid(), minutes: clamp(Number(s.minutes) || 0, 0, 1440), subject: clean(s.subject, 48) || "Study", note: clean(s.note, 140), date: toLocalISO(s.date) || todayISO() })).filter((s) => s.minutes > 0);
  next.weakTopics = ensureArray(next.weakTopics).map((t) => ({ id: t.id || uid(), topic: clean(t.topic, 80), subject: clean(t.subject, 48) || "General", confidence: clamp(Number(t.confidence) || 0, 0, 100), status: clean(t.status, 80) })).filter((t) => t.topic);
  next.exams = ensureArray(next.exams).map((e) => ({ id: e.id || uid(), name: clean(e.name, 80), subject: clean(e.subject, 48), date: toLocalISO(e.date) })).filter((e) => e.name && e.date);
  next.revision = ensureArray(next.revision).map((r) => typeof r === "string" ? { id: uid(), text: clean(r, 120), done: false } : { id: r.id || uid(), text: clean(r.text, 120), done: Boolean(r.done) }).filter((r) => r.text);
  next.posts = ensureArray(next.posts).map(sanitizePost).filter(Boolean);
  next.hiddenPosts = ensureArray(next.hiddenPosts).map(String);
  next.friends = ensureArray(next.friends).map(sanitizeFriend).filter(Boolean).slice(0, 80);
  next.studyTogetherRooms = ensureArray(next.studyTogetherRooms).map((room) => ({
    id: room.id || uid(),
    name: clean(room.name, 80) || "Study together",
    subject: clean(room.subject, 48) || "General",
    goal: clean(room.goal, 160) || "Complete one focused session",
    minutes: clamp(Number(room.minutes) || 25, 5, 180),
    members: ensureArray(room.members).map((m) => clean(m, 40)).filter(Boolean).slice(0, 12),
    createdAt: room.createdAt || new Date().toISOString()
  })).slice(0, 30);
  next.preferences = { ...defaults.preferences, ...(next.preferences || {}) };
  next.brainDump = ensureArray(next.brainDump).map((i) => ({ id: i.id || uid(), text: clean(i.text, 300), category: clean(i.category, 30) || "Task", createdAt: i.createdAt || todayISO() })).filter((i) => i.text);
  next.mistakes = ensureArray(next.mistakes).map((m) => ({ id: m.id || uid(), subject: clean(m.subject, 48) || "General", text: clean(m.text, 300), fix: clean(m.fix, 180), createdAt: m.createdAt || todayISO() })).filter((m) => m.text);
  next.weeklyReset = ensureArray(next.weeklyReset).map((r) => ({ id: r.id || uid(), worked: clean(r.worked, 400), failed: clean(r.failed, 400), change: clean(r.change, 400), date: toLocalISO(r.date) || todayISO() }));
  next.achievements = Array.from(new Set(ensureArray(next.achievements).map((a) => clean(a, 50)).filter(Boolean)));
  next.favorites = Array.from(new Set(ensureArray(next.favorites).map((a) => clean(a, 80)).filter(Boolean)));
  next.recentTools = Array.from(new Set(ensureArray(next.recentTools).map((a) => clean(a, 80)).filter(Boolean))).slice(0, 8);
  next.checkIns = Array.from(new Set(ensureArray(next.checkIns).map(toLocalISO).filter(Boolean)));
  return next;
}

function sanitizeFriend(friend) {
  if (!friend) return null;
  const username = normalizeUsername(friend.username || friend);
  if (!username) return null;
  return {
    username,
    nickname: clean(friend.nickname || username, 40),
    addedAt: friend.addedAt || todayISO()
  };
}

function sanitizePost(p) {
  if (!p || !p.text) return null;
  return {
    id: String(p.id || uid()),
    name: clean(p.name, 40) || "Study friend",
    tag: clean(p.tag, 30) || "Doubt",
    text: clean(p.text, 900),
    votes: Math.max(0, Number(p.votes) || 0),
    comments: ensureArray(p.comments).map((c) => ({ id: c.id || uid(), name: clean(c.name, 40) || "Study friend", text: clean(c.text, 360), createdAt: c.createdAt || todayISO() })).filter((c) => c.text),
    createdAt: p.createdAt || new Date().toISOString(),
    reports: ensureArray(p.reports),
    hidden: Boolean(p.hidden)
  };
}

// ---------- Backend Sync and Auth ----------

async function api(path, options = {}) {
  const res = await fetch(new URL(path, ROOT), {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  let body = {};
  try {
    body = await res.json();
  } catch {
    body = {};
  }
  if (!res.ok) throw new Error(body.error || "Request failed.");
  backendOnline = true;
  return body;
}

async function initBackend() {
  try {
    await api("/api/health");
    const me = await api("/api/auth/me");
    currentUser = me.user || null;
    if (currentUser) {
      const remote = await api("/api/state");
      if (remote.state) {
        state = sanitizeState(remote.state);
        saveState({ skipSync: true });
      } else {
        await syncNow();
      }
    }
  } catch {
    backendOnline = false;
    currentUser = null;
  }
  renderAll();
}

function queueSync() {
  if (!backendOnline || !currentUser) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, 700);
}

async function syncNow() {
  if (!backendOnline || !currentUser) return;
  try {
    await api("/api/state", { method: "PUT", body: JSON.stringify({ state }) });
  } catch {
    backendOnline = false;
    toast("You are offline. Changes are safe on this device.");
  }
}

async function signUp(data) {
  state.nickname = clean(data.nickname, 40) || state.nickname;
  state.username = normalizeUsername(data.username || state.nickname);
  saveState({ skipSync: true });
  const body = { ...data, state };
  const result = await api("/api/auth/signup", { method: "POST", body: JSON.stringify(body) });
  currentUser = result.user;
  await syncNow();
  toast("Account created and sync is on.");
  renderAll();
}

async function signIn(data) {
  const result = await api("/api/auth/login", { method: "POST", body: JSON.stringify(data) });
  currentUser = result.user;
  if (result.state) state = sanitizeState(result.state);
  saveState({ skipSync: true });
  toast("Signed in. Your study data is synced.");
  renderAll();
}

async function signOut() {
  try {
    await api("/api/auth/logout", { method: "POST", body: "{}" });
  } catch {
    // Local fallback still signs out from this browser UI.
  }
  currentUser = null;
  toast("Signed out on this device.");
  renderAll();
}

// ---------- Shared UI ----------

function renderShared() {
  document.querySelectorAll("[data-nav]").forEach((el) => {
    const key = pageKey();
    el.innerHTML = `
      <header class="site-header">
        <nav class="nav" aria-label="Primary navigation">
          <a class="brand" href="${link("index.html")}"><span class="brand-mark">S</span><span>Student Toolkit + Community</span></a>
          <div class="nav-links">
            ${navLink("Home", "index.html", key === "home")}
            ${navLink("Tools", "tools/index.html", key === "tools")}
            ${navLink("Study", "study/index.html", key === "study")}
            ${navLink("Community", "community/index.html", key === "community")}
            ${navLink("Dashboard", "dashboard.html", key === "dashboard")}
            ${navLink(currentUser ? "Account" : "Sync", "account.html", key === "account")}
          </div>
          <div class="nav-actions">
            <button class="icon-button secondary" type="button" data-theme-toggle aria-label="Toggle dark mode">${state.preferences.theme === "dark" ? "Light" : "Dark"}</button>
          </div>
        </nav>
      </header>
      <nav class="mobile-nav" aria-label="Mobile navigation">
        ${mobileLink("H", "Home", "index.html", key === "home")}
        ${mobileLink("T", "Tools", "tools/index.html", key === "tools")}
        ${mobileLink("S", "Study", "study/index.html", key === "study")}
        ${mobileLink("C", "Circle", "community/index.html", key === "community")}
        ${mobileLink("D", "You", "dashboard.html", key === "dashboard")}
      </nav>`;
  });
  bindThemeButtons();
}

function navLink(label, href, current) {
  return `<a href="${link(href)}" ${current ? 'aria-current="page"' : ""}>${escapeHTML(label)}</a>`;
}

function mobileLink(icon, label, href, current) {
  return `<a href="${link(href)}" ${current ? 'aria-current="page"' : ""}><strong aria-hidden="true">${escapeHTML(icon)}</strong>${escapeHTML(label)}</a>`;
}

function initSearch() {
  document.querySelectorAll("[data-search]").forEach((input) => {
    if (input.dataset.ready) return;
    input.dataset.ready = "true";
    const results = input.parentElement.querySelector(".search-results");
    input.addEventListener("input", () => {
      const q = input.value.trim();
      if (!q) {
        results.style.display = "none";
        return;
      }
      const matches = searchCatalog(q)
        .slice(0, 8);
      results.innerHTML = matches.map((item) => `<a href="${link(item[1])}"><strong>${escapeHTML(item[0])}</strong><br><span class="muted">${escapeHTML(item[2])}</span></a>`).join("");
      results.style.display = matches.length ? "block" : "none";
    });
  });
}

function searchCatalog(query) {
  const items = [...catalog, ...contentLinks.map(([a, b, c]) => [a, b, c, "content seo guide"])];
  const normalizedQuery = normalizeSearch(query);
  const queryTokens = expandSearchTokens(normalizedQuery.split(" ").filter(Boolean));
  if (!queryTokens.length) return [];

  return items
    .map((item) => {
      const haystack = normalizeSearch(`${item[0]} ${item[2]} ${item[3] || ""}`);
      const hayTokens = haystack.split(" ").filter(Boolean);
      const phraseScore = haystack.includes(normalizedQuery) ? 80 : 0;
      const tokenScore = queryTokens.reduce((sum, token) => sum + bestTokenScore(token, hayTokens, haystack), 0);
      const startsScore = haystack.startsWith(queryTokens[0]) ? 20 : 0;
      return { item, score: phraseScore + tokenScore + startsScore };
    })
    .filter((entry) => entry.score >= Math.max(22, queryTokens.length * 14))
    .sort((a, b) => b.score - a.score || a.item[0].localeCompare(b.item[0]))
    .map((entry) => entry.item);
}

function expandSearchTokens(tokens) {
  const expanded = [...tokens];
  for (const [key, aliases] of Object.entries(searchAliases)) {
    const normalizedAliases = aliases.map(normalizeSearch);
    tokens.forEach((token) => {
      if (token === key || normalizedAliases.some((alias) => alias.split(" ").includes(token) || editDistance(token, alias) <= 2)) {
        expanded.push(key, ...normalizeSearch(`${key} ${aliases.join(" ")}`).split(" "));
      }
    });
  }
  return Array.from(new Set(expanded.filter((token) => token.length > 1)));
}

function bestTokenScore(token, hayTokens, haystack) {
  if (haystack.includes(token)) return 30;
  let best = 0;
  for (const hay of hayTokens) {
    if (hay.startsWith(token) || token.startsWith(hay)) best = Math.max(best, 22);
    const distance = editDistance(token, hay);
    const limit = token.length <= 5 ? 1 : 2;
    if (distance <= limit) best = Math.max(best, 18 - distance * 3);
  }
  return best;
}

function normalizeSearch(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 4;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return dp[a.length][b.length];
}

function card(title, text, href, tag = "Open") {
  return `<article class="card tool-card"><span class="tag">${escapeHTML(tag)}</span><h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p><a class="button secondary" href="${link(href)}">Open</a></article>`;
}

function adSlot(label = "Ad space") {
  return `<aside class="ad-slot" aria-label="${escapeHTML(label)}"><span>${escapeHTML(label)}</span></aside>`;
}

function quoteCard(context = "Study thought") {
  const quote = dailyQuote();
  return `<aside class="quote-card" aria-label="${escapeHTML(context)}"><span class="eyebrow">${escapeHTML(context)}</span><p>"${escapeHTML(quote.text)}"</p><strong>${escapeHTML(quote.by)}</strong></aside>`;
}

function dailyQuote() {
  const day = Math.floor(parseLocalDate(todayISO()).getTime() / 86400000);
  return dailyQuotes[day % dailyQuotes.length];
}

function emptyState(title, text, action = "") {
  return `<div class="empty-state"><h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p>${action}</div>`;
}

function syncNudge() {
  if (currentUser) return "";
  return `<aside class="sync-nudge"><div><span class="eyebrow">Optional backup</span><h2>Keep your wins visible.</h2><p>Your progress is already saved on this device. Create a free account only when you want backup, sync, and friends by username.</p></div><a class="button secondary" href="${link("account.html")}">Set up sync</a></aside>`;
}

function bindThemeButtons() {
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    if (button.dataset.ready) return;
    button.dataset.ready = "true";
    button.addEventListener("click", () => {
      state.preferences.theme = state.preferences.theme === "dark" ? "light" : "dark";
      saveState();
      renderAll();
    });
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.preferences.theme === "dark" ? "dark" : "light";
}

function ensureMeta() {
  const title = document.title || "Student Toolkit + Community";
  const desc = document.querySelector('meta[name="description"]')?.content || "Student tools, study planning, progress tracking, and a lightweight student community.";
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:type", "website");
  setMeta("property", "og:url", location.href);
  setMeta("name", "twitter:card", "summary");
}

function setMeta(attr, key, value) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

// ---------- Home ----------

function renderHome() {
  const root = document.querySelector("[data-home]");
  if (!root) return;
  const progress = Math.min(100, Math.round((state.xp % 120) / 120 * 100));
  root.innerHTML = `
    <section class="hero">
      <div class="hero-grid">
        <div>
          <p class="eyebrow">Calm study tools with a social pulse</p>
          <h1>Plan, revise, focus, and keep your study streak alive.</h1>
          <p class="lead">A mobile-first student companion with fast tools, personal progress, useful guides, and a lightweight study circle.</p>
          <div class="search-wrap">
            <label class="muted" for="home-search">Search tools, guides, and community topics</label>
            <input id="home-search" class="search" data-search placeholder="Try GPA calculator, mistake log, active recall..." autocomplete="off">
            <div class="search-results" role="listbox"></div>
          </div>
        </div>
        <aside class="card">
          <p class="eyebrow">Today</p>
          <h2>${escapeHTML(state.nickname)}</h2>
          <div class="metric-row">
            <span class="tag success">${state.streak} day streak</span>
            <span class="tag">Level ${state.level}</span>
            <span class="tag warning">${state.xp} XP</span>
          </div>
          <div class="progress" aria-label="Level progress"><span style="--value:${progress}%"></span></div>
          <div class="action-row">
            <button type="button" data-checkin>Daily check-in</button>
            <a class="button secondary" href="${link("study/focus-mode.html")}">Resume session</a>
          </div>
        </aside>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><div><h2>Quick access</h2><p>One or two taps to start.</p></div><a href="${link("tools/index.html")}">All tools</a></div>
      <div class="grid four">
        ${card("Pomodoro timer", "Start a focused sprint and earn XP.", "tools/pomodoro-timer.html", "Timer")}
        ${card("Percentage calculator", "Solve marks and percentages fast.", "tools/percentage-calculator.html", "Calculator")}
        ${card("Revision planner", "Choose what needs another pass.", "study/revision-planner.html", "Revision")}
        ${card("Community feed", "Ask, answer, and encourage.", "community/index.html", "Study circle")}
      </div>
    </section>
    ${quoteCard("Daily study quote")}
    ${syncNudge()}
    ${adSlot("Ad space reserved after quick tools")}
    <section class="section grid two">
      <div class="card">
        <h2>Today's focus</h2>
        <div id="goal-list" class="check-list"></div>
        <form class="form-grid" data-goal-form>
          <label>Quick add goal <input name="goal" maxlength="120" placeholder="Example: Revise electrostatics"></label>
          <button>Add goal</button>
        </form>
      </div>
      <div class="card">
        <h2>Recommended for you</h2>
        <div class="grid">${recommendations().map((item) => card(item[0], item[2], item[1], "Recommended")).join("")}</div>
      </div>
    </section>
    <section class="section grid two">
      <div class="card">
        <h2>Continue where you left off</h2>
        <p class="muted">Recent tools are saved on this device${currentUser ? " and synced to your account" : ""}.</p>
        <div class="tag-row">${state.recentTools.length ? state.recentTools.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("") : `<span class="muted">No recent tools yet.</span>`}</div>
      </div>
      <div class="card">
        <h2>Featured community posts</h2>
        <div class="grid">${visiblePosts().slice(0, 2).map(postHTML).join("") || emptyState("No posts yet", "Create a study post to start the feed.")}</div>
      </div>
    </section>`;
  bindGoals();
  bindCheckin();
  initSearch();
}

function recommendations() {
  if (state.weakTopics.length) return [["Mistake notebook", "study/mistake-notebook.html", "Turn weak spots into a repair list."], ["Revise in 5 minutes", "study/revise-in-5-minutes.html", "A tiny session when energy is low."]];
  return toolPages.slice(0, 2).map((item) => [item.title, item.path, item.text]);
}

// ---------- Tools ----------

function renderToolsIndex() {
  const root = document.querySelector("[data-tools-index]");
  if (!root) return;
  root.innerHTML = `
    <section class="hero">
      <p class="eyebrow">Student tools</p>
      <h1>Fast calculators, timers, counters, and formatters.</h1>
      <p class="lead">Each tool has its own clean page, related links, and a focused mobile layout.</p>
      <div class="search-wrap"><input class="search" data-search placeholder="Search tools..."><div class="search-results"></div></div>
    </section>
    ${quoteCard("Tool mindset")}
    ${adSlot("Ad space reserved on tools index")}
    <section class="section grid three">${toolPages.map((i) => card(i.title, i.text, i.path, i.tags.split(" ")[0])).join("")}</section>`;
  initSearch();
}

function renderToolPage() {
  const root = document.querySelector("[data-tool]");
  if (!root) return;
  const type = root.dataset.tool;
  const tool = toolPages.find((item) => item.id === type) || { title: document.querySelector("h1")?.textContent || "Tool", text: "Student utility.", path: "" };
  recordTool(tool.title);
  const related = toolPages.filter((i) => i.id !== type).slice(0, 3);
  root.innerHTML = `
    ${toolUI(type)}
    ${quoteCard("Small reminder")}
    <section class="section">${toolFaq(type)}</section>
    ${adSlot("Ad space reserved below tool")}
    <section class="section">
      <div class="section-head"><h2>Related tools</h2></div>
      <div class="grid three">${related.map((i) => card(i.title, i.text, i.path, "Tool")).join("")}</div>
    </section>`;
  bindTool(type);
}

function recordTool(name) {
  state.recentTools = [name, ...state.recentTools.filter((t) => t !== name)].slice(0, 8);
  saveState();
}

function toolUI(type) {
  const timerMinutes = type === "break" ? 5 : 25;
  const timer = `<div class="grid two"><div class="card timer-card" data-timer-card><div class="timer-face"><div><strong data-time aria-live="polite">${String(timerMinutes).padStart(2, "0")}:00</strong><p class="muted" data-timer-status>Ready when you are</p></div></div><div class="action-row"><button data-start>Start</button><button class="secondary" data-pause>Pause</button><button class="ghost" data-reset>Reset</button><button class="secondary" data-fullscreen>Full screen</button></div></div><div class="card"><h2>Session settings</h2><div class="form-grid"><label>Minutes <input data-minutes type="number" min="1" max="180" value="${timerMinutes}"></label><label>Subject <input data-subject maxlength="48" placeholder="Maths, biology, history..."></label><button data-save-session>Save completed session</button></div></div></div>`;
  const textTool = `<div class="card form-grid"><label>Paste text <textarea data-text-input placeholder="Paste your essay, notes, or paragraph here."></textarea></label><div class="result-box" data-output role="status" aria-live="polite">Waiting for text...</div></div>`;
  const map = {
    "pomodoro": timer,
    "custom-timer": timer,
    "break": timer,
    "percentage": `<div class="card form-grid two"><label>Scored marks <input data-a type="number" step="any" placeholder="74"></label><label>Total marks <input data-b type="number" step="any" placeholder="100"></label><button data-calc>Calculate percentage</button><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "marks": `<div class="card form-grid two"><label>Total marks <input data-a type="number" step="any"></label><label>Target percentage <input data-b type="number" step="any"></label><button data-calc>Find needed marks</button><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "gpa": `<div class="card form-grid"><p class="muted">Add grade points and credits. Example: 9 points, 4 credits.</p><div id="gpa-rows" class="form-grid"></div><div class="action-row"><button type="button" data-add-row>Add subject</button><button type="button" data-calc>Calculate GPA</button></div><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "age": `<div class="card form-grid"><label>Date of birth <input data-date-a type="date"></label><button data-calc>Calculate age</button><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "date-diff": `<div class="card form-grid two"><label>Start date <input data-date-a type="date"></label><label>End date <input data-date-b type="date"></label><button data-calc>Count days</button><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "unit": `<div class="card form-grid two"><label>Value <input data-a type="number" step="any"></label><label>Conversion <select data-unit><option value="cm-in">Centimeters to inches</option><option value="in-cm">Inches to centimeters</option><option value="kg-lb">Kilograms to pounds</option><option value="lb-kg">Pounds to kilograms</option><option value="c-f">Celsius to Fahrenheit</option><option value="f-c">Fahrenheit to Celsius</option></select></label><button data-calc>Convert</button><div class="result-box" data-output role="status" aria-live="polite">Result will appear here.</div></div>`,
    "word": textTool,
    "character": textTool,
    "sentence": textTool,
    "markdown": `<div class="grid two"><label class="card">Markdown<textarea data-text-input># Notes\n\n- Active recall\n- Practice questions</textarea></label><div class="card"><h2>Safe preview</h2><div data-output class="markdown-preview" role="status" aria-live="polite"></div></div></div>`,
    "json": `<div class="card form-grid"><label>JSON <textarea data-text-input>{"subject":"Physics","tasks":["revise","test"]}</textarea></label><button data-calc>Format JSON</button><pre data-output role="status" aria-live="polite">Formatted JSON will appear here.</pre></div>`,
    "base64": `<div class="card form-grid"><label>Text <textarea data-text-input></textarea></label><div class="action-row"><button data-encode>Encode</button><button class="secondary" data-decode>Decode</button></div><pre data-output role="status" aria-live="polite">Output will appear here.</pre></div>`,
    "qr": `<div class="card form-grid"><label>Text or URL <input data-text-input maxlength="500" placeholder="https://example.com"></label><label class="check-item"><span><input type="checkbox" data-external-qr ${state.preferences.externalQr ? "checked" : ""}> Use external QR image service</span></label><button data-calc>Create code</button><div data-output class="result-box" role="status" aria-live="polite">Enter text to create a share code. External QR is optional.</div></div>`,
    "regex": `<div class="card form-grid"><label>Pattern <input data-pattern placeholder="\\b[a-z]+\\b"></label><label>Flags <input data-flags value="g" maxlength="8"></label><label>Test text <textarea data-text-input></textarea></label><button data-calc>Test pattern</button><pre data-output role="status" aria-live="polite">Matches will appear here.</pre></div>`,
    "uuid": `<div class="card form-grid"><button data-calc>Generate UUID</button><pre data-output role="status" aria-live="polite">${uid()}</pre></div>`,
    "password": `<div class="card form-grid"><label>Password <input data-text-input type="password" autocomplete="new-password"></label><div class="progress"><span data-pass-bar style="--value:0%"></span></div><div class="result-box" data-output role="status" aria-live="polite">Strength feedback appears here.</div></div>`
  };
  return map[type] || `<div class="card">Tool coming soon.</div>`;
}

function toolFaq(type) {
  const faqs = toolFaqs[type] || [["Is this tool free?", "Yes. The tool runs in the browser and saves useful activity locally."], ["Does it work on mobile?", "Yes. Inputs, buttons, and outputs are designed for small screens first."]];
  return `<div class="faq"><h2>FAQ</h2>${faqs.map(([q, a]) => `<details><summary>${escapeHTML(q)}</summary><p>${escapeHTML(a)}</p></details>`).join("")}</div>`;
}

function bindTool(type) {
  let seconds = Math.max(1, parseInt(document.querySelector("[data-minutes]")?.value || "25", 10)) * 60;
  let tick = null;
  const time = document.querySelector("[data-time]");
  const status = document.querySelector("[data-timer-status]");
  const out = document.querySelector("[data-output]");
  const updateTime = () => {
    if (time) time.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  };
  updateTime();

  document.querySelector("[data-minutes]")?.addEventListener("change", (e) => {
    seconds = clamp(parseInt(e.target.value || "1", 10), 1, 180) * 60;
    updateTime();
  });
  document.querySelector("[data-start]")?.addEventListener("click", () => {
    clearInterval(tick);
    if (status) status.textContent = "Focus session running";
    tick = setInterval(() => {
      seconds -= 1;
      updateTime();
      if (seconds <= 0) {
        clearInterval(tick);
        if (status) status.textContent = "Session complete";
        addXP(25, "Study timer finished");
        celebrate();
      }
    }, 1000);
  });
  document.querySelector("[data-pause]")?.addEventListener("click", () => {
    clearInterval(tick);
    if (status) status.textContent = "Paused";
  });
  document.querySelector("[data-reset]")?.addEventListener("click", () => {
    clearInterval(tick);
    seconds = clamp(parseInt(document.querySelector("[data-minutes]")?.value || "25", 10), 1, 180) * 60;
    if (status) status.textContent = "Ready when you are";
    updateTime();
  });
  document.querySelector("[data-fullscreen]")?.addEventListener("click", async () => {
    const cardEl = document.querySelector("[data-timer-card]");
    try {
      if (!document.fullscreenElement) await cardEl.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      toast("Full screen is not available in this browser.");
    }
  });
  document.querySelector("[data-save-session]")?.addEventListener("click", () => {
    const minutes = clamp(parseInt(document.querySelector("[data-minutes]")?.value || "25", 10), 1, 180);
    const subject = clean(document.querySelector("[data-subject]")?.value, 48) || "Study";
    state.sessions.unshift({ id: uid(), minutes, subject, note: "Saved from timer", date: todayISO() });
    addXP(15, "Session saved");
  });
  document.querySelector("[data-calc]")?.addEventListener("click", () => calculate(type));
  document.querySelector("[data-add-row]")?.addEventListener("click", addGpaRow);
  if (type === "gpa") {
    addGpaRow();
    addGpaRow();
  }
  document.querySelector("[data-text-input]")?.addEventListener("input", () => {
    if (["word", "character", "sentence", "markdown", "password"].includes(type)) calculate(type);
  });
  document.querySelector("[data-external-qr]")?.addEventListener("change", (e) => {
    state.preferences.externalQr = e.target.checked;
    saveState();
  });
  document.querySelector("[data-encode]")?.addEventListener("click", () => {
    out.textContent = btoa(unescape(encodeURIComponent(document.querySelector("[data-text-input]").value)));
  });
  document.querySelector("[data-decode]")?.addEventListener("click", () => {
    try {
      out.textContent = decodeURIComponent(escape(atob(document.querySelector("[data-text-input]").value)));
    } catch {
      out.textContent = "That does not look like valid Base64.";
    }
  });
  if (["markdown", "password"].includes(type)) calculate(type);
}

function calculate(type) {
  const out = document.querySelector("[data-output]");
  if (!out) return;
  const text = document.querySelector("[data-text-input]")?.value || "";
  const a = val("[data-a]");
  const b = val("[data-b]");
  if (type === "percentage") {
    if (b <= 0) out.textContent = "Enter a total greater than 0.";
    else out.textContent = `${a} out of ${b} = ${((a / b) * 100).toFixed(2)}%\nFormula: scored marks / total marks x 100`;
  }
  if (type === "marks") {
    if (a <= 0 || b < 0) out.textContent = "Enter total marks and a target percentage.";
    else out.textContent = `Needed marks: ${((a * b) / 100).toFixed(2)}\nFormula: total marks x target percentage / 100`;
  }
  if (type === "gpa") {
    let credits = 0;
    let points = 0;
    document.querySelectorAll("[data-gpa-row]").forEach((row) => {
      const gp = clamp(parseFloat(row.querySelector("[data-grade]").value || "0"), 0, 10);
      const cr = Math.max(0, parseFloat(row.querySelector("[data-credit]").value || "0"));
      credits += cr;
      points += gp * cr;
    });
    out.textContent = credits ? `GPA: ${(points / credits).toFixed(2)} from ${credits} credits` : "Add at least one subject with credits.";
  }
  if (type === "age") {
    const d = parseLocalDate(document.querySelector("[data-date-a]").value);
    if (!d) out.textContent = "Choose a valid date.";
    else {
      const now = new Date();
      if (d > now) {
        out.textContent = "Date of birth cannot be in the future.";
        return;
      }
      const years = now.getFullYear() - d.getFullYear() - (now < new Date(now.getFullYear(), d.getMonth(), d.getDate()) ? 1 : 0);
      out.textContent = `Age: ${years} years`;
    }
  }
  if (type === "date-diff") {
    const start = parseLocalDate(document.querySelector("[data-date-a]").value);
    const end = parseLocalDate(document.querySelector("[data-date-b]").value);
    out.textContent = start && end ? `${Math.abs(Math.round((end - start) / 86400000))} days` : "Choose two dates.";
  }
  if (type === "unit") {
    const mode = document.querySelector("[data-unit]").value;
    const formulas = { "cm-in": [a / 2.54, "in"], "in-cm": [a * 2.54, "cm"], "kg-lb": [a * 2.20462, "lb"], "lb-kg": [a / 2.20462, "kg"], "c-f": [(a * 9 / 5) + 32, "F"], "f-c": [(a - 32) * 5 / 9, "C"] };
    out.textContent = `${formulas[mode][0].toFixed(3)} ${formulas[mode][1]}`;
  }
  if (type === "word") out.textContent = `Words: ${text.trim() ? text.trim().split(/\s+/).length : 0}`;
  if (type === "character") out.textContent = `Characters: ${text.length}\nWithout spaces: ${text.replace(/\s/g, "").length}`;
  if (type === "sentence") out.textContent = `Sentences: ${(text.match(/[.!?]+(?=\s|$)/g) || []).length}`;
  if (type === "markdown") out.innerHTML = renderSafeMarkdown(text);
  if (type === "json") {
    try {
      out.textContent = JSON.stringify(JSON.parse(text), null, 2);
    } catch (err) {
      out.textContent = `Invalid JSON: ${err.message}`;
    }
  }
  if (type === "qr") {
    const encoded = encodeURIComponent(text);
    if (!text.trim()) {
      out.textContent = "Enter a URL or text.";
    } else if (state.preferences.externalQr) {
      out.innerHTML = `<img alt="Generated QR code" width="220" height="220" loading="lazy" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encoded}" onerror="this.remove();this.parentElement.append('External QR could not load. Use the local share code below.');"><p>${escapeHTML(text)}</p>${localShareCode(text)}`;
    } else {
      out.innerHTML = `<p>External QR is off. Local fallback share code:</p>${localShareCode(text)}<p>${escapeHTML(text)}</p>`;
    }
  }
  if (type === "regex") {
    try {
      const flags = clean(document.querySelector("[data-flags]").value, 8).replace(/[^dgimsuvy]/g, "") || "g";
      const re = new RegExp(document.querySelector("[data-pattern]").value, flags);
      out.textContent = JSON.stringify(text.match(re) || [], null, 2);
    } catch (err) {
      out.textContent = `Regex error: ${err.message}`;
    }
  }
  if (type === "uuid") out.textContent = uid();
  if (type === "password") {
    const score = [/.{10,}/, /[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9]/].reduce((s, re) => s + re.test(text), 0);
    document.querySelector("[data-pass-bar]").style.setProperty("--value", `${score * 20}%`);
    out.textContent = score < 3 ? "Weak: make it longer and mix character types." : score < 5 ? "Good: add one more layer if this protects an important account." : "Strong: long and varied.";
  }
}

function addGpaRow() {
  const rows = document.querySelector("#gpa-rows");
  if (!rows) return;
  rows.insertAdjacentHTML("beforeend", `<div data-gpa-row class="grid two"><label>Grade points <input data-grade type="number" min="0" max="10" step="0.1"></label><label>Credits <input data-credit type="number" min="0" step="0.5"></label></div>`);
}

function renderSafeMarkdown(input) {
  const escaped = escapeHTML(input || "");
  return escaped
    .replace(/^### (.*)$/gim, "<h3>$1</h3>")
    .replace(/^## (.*)$/gim, "<h2>$1</h2>")
    .replace(/^# (.*)$/gim, "<h1>$1</h1>")
    .replace(/^\- (.*)$/gim, "<li>$1</li>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}

function localShareCode(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) - hash + text.charCodeAt(i)) >>> 0;
  const cells = Array.from({ length: 81 }, (_, i) => ((hash >> (i % 24)) + i + text.length) % 3 === 0);
  return `<div class="local-code" aria-label="Local share code">${cells.map((on) => `<span class="${on ? "on" : ""}"></span>`).join("")}</div>`;
}

// ---------- Study Features ----------

function renderStudy() {
  const root = document.querySelector("[data-study]");
  if (!root) return;
  root.innerHTML = `
    <section class="hero"><p class="eyebrow">Study productivity</p><h1>Turn scattered effort into a simple loop.</h1><p class="lead">Set goals, track sessions, plan revision, collect mistakes, and reset each week.</p></section>
    ${quoteCard("Study thought")}
    ${adSlot("Ad space reserved on study index")}
    <section class="grid three">${studyPages.map((i) => card(i.title, i.text, i.path, i.tags.split(" ")[0])).join("")}</section>`;
}

function renderRevision() {
  const root = document.querySelector("[data-revision]");
  if (!root) return;
  root.innerHTML = `${quoteCard("Revision thought")}<section class="grid two"><div class="card"><h2>Revision checklist</h2><div id="revision-list" class="check-list"></div><form data-revision-form class="form-grid"><label>Add topic <input name="topic" maxlength="120" placeholder="Photosynthesis diagrams"></label><button>Add revision item</button></form></div><div class="card" id="five"><h2>Revise in 5 minutes</h2><p class="muted">A tiny session for low-energy moments.</p><div class="check-list"><div class="check-item">Recall the topic from memory for 60 seconds</div><div class="check-item">Check one example or formula</div><div class="check-item">Write one thing you still confuse</div></div><button data-five>Complete tiny revision</button></div></section>`;
  drawRevision();
  document.querySelector("[data-revision-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const topic = clean(new FormData(e.target).get("topic"), 120);
    if (!topic) return toast("Add a revision topic first.");
    state.revision.unshift({ id: uid(), text: topic, done: false });
    e.target.reset();
    saveState();
    drawRevision();
  });
  document.querySelector("[data-five]").addEventListener("click", () => addXP(18, "5-minute revision"));
}

function drawRevision() {
  const list = document.querySelector("#revision-list");
  if (!list) return;
  list.innerHTML = state.revision.length ? state.revision.map((r) => `<label class="check-item"><span><input type="checkbox" data-rev="${r.id}" ${r.done ? "checked" : ""}> ${escapeHTML(r.text)}</span><span class="tag">${r.done ? "Done" : "Revision"}</span></label>`).join("") : emptyState("No revision items", "Add one topic that deserves another pass.");
  list.querySelectorAll("[data-rev]").forEach((box) => box.addEventListener("change", () => {
    const item = state.revision.find((r) => r.id === box.dataset.rev);
    if (!item) return;
    item.done = box.checked;
    if (item.done) addXP(12, "Revision item");
    saveState();
    drawRevision();
  }));
}

function renderBrainDump() {
  const root = document.querySelector("[data-brain]");
  if (!root) return;
  root.innerHTML = `${quoteCard("Clear the desk")}<section class="grid two"><form class="card form-grid" data-brain-form><h2>Brain dump</h2><label>Dump box <textarea name="text" maxlength="300" placeholder="Tasks, worries, topics, tiny reminders..."></textarea></label><label>Category <select name="category"><option>Task</option><option>Worry</option><option>Topic</option><option>Question</option></select></label><button>Save dump</button></form><div class="card"><h2>Organize later</h2><div id="brain-list" class="grid"></div></div></section>`;
  drawBrainDump();
  document.querySelector("[data-brain-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.text = clean(data.text, 300);
    if (!data.text) return toast("Write something to save.");
    state.brainDump.unshift({ id: uid(), ...data, createdAt: todayISO() });
    e.target.reset();
    addXP(8, "Brain dump saved");
    drawBrainDump();
  });
}

function drawBrainDump() {
  const list = document.querySelector("#brain-list");
  if (!list) return;
  list.innerHTML = state.brainDump.length ? state.brainDump.map((i) => `<div class="check-item"><span>${escapeHTML(i.text)}</span><span class="tag">${escapeHTML(i.category)}</span></div>`).join("") : emptyState("Your dump list is empty", "Add tasks, worries, questions, or topics without sorting them yet.");
}

function renderMistakes() {
  const root = document.querySelector("[data-mistakes]");
  if (!root) return;
  root.innerHTML = `${quoteCard("Repair loop")}<section class="grid two"><form class="card form-grid" data-mistake-form><h2>Mistake notebook</h2><label>Subject <input name="subject" maxlength="48" placeholder="Physics"></label><label>Mistake <textarea name="text" maxlength="300" placeholder="I forgot to convert cm to m before substituting."></textarea></label><label>Fix <input name="fix" maxlength="180" placeholder="Check units before calculation"></label><button>Save mistake</button></form><div class="card"><h2>Common mistakes</h2><div id="mistake-list" class="grid"></div></div></section>`;
  drawMistakes();
  document.querySelector("[data-mistake-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.text = clean(data.text, 300);
    if (!data.text) return toast("Add the mistake before saving.");
    state.mistakes.unshift({ id: uid(), subject: clean(data.subject, 48) || "General", text: data.text, fix: clean(data.fix, 180), createdAt: todayISO() });
    e.target.reset();
    addXP(10, "Mistake logged");
    drawMistakes();
  });
}

function drawMistakes() {
  const list = document.querySelector("#mistake-list");
  if (!list) return;
  list.innerHTML = state.mistakes.length ? state.mistakes.map((m) => `<article class="card soft"><span class="tag">${escapeHTML(m.subject)}</span><h3>${escapeHTML(m.text)}</h3><p>${escapeHTML(m.fix || "Add a fix next time.")}</p></article>`).join("") : emptyState("No mistakes saved yet", "Log one repeated error and the fix you want to remember.");
}

function renderConfidence() {
  const root = document.querySelector("[data-confidence], [data-weak-topic]");
  if (!root) return;
  root.innerHTML = `<section class="grid two"><form class="card form-grid" data-confidence-form><h2>${root.hasAttribute("data-weak-topic") ? "Weak-topic tracker" : "Confidence tracker"}</h2><label>Subject <input name="subject" maxlength="48" placeholder="Maths"></label><label>Topic <input name="topic" maxlength="80" placeholder="Trigonometry"></label><label>Confidence <input name="confidence" type="range" min="0" max="100" value="50"></label><label>Status <input name="status" maxlength="80" placeholder="Needs practice"></label><button>Save topic</button></form><div class="card"><h2>Topic heatmap</h2><div id="heatmap" class="heatmap"></div></div></section>`;
  drawHeatmap();
  document.querySelector("[data-confidence-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.topic = clean(data.topic, 80);
    if (!data.topic) return toast("Add a topic first.");
    state.weakTopics.unshift({ id: uid(), subject: clean(data.subject, 48) || "General", topic: data.topic, confidence: Number(data.confidence), status: clean(data.status, 80) });
    e.target.reset();
    addXP(10, "Confidence updated");
    drawHeatmap();
  });
}

function drawHeatmap() {
  const map = document.querySelector("#heatmap");
  if (!map) return;
  map.innerHTML = state.weakTopics.length ? state.weakTopics.map((t) => `<div class="heat ${t.confidence >= 70 ? "strong" : t.confidence >= 35 ? "weak" : "untouched"}"><strong>${escapeHTML(t.topic)}</strong><p>${escapeHTML(t.subject)} - ${t.confidence}% confident</p><small>${escapeHTML(t.status || "Keep reviewing")}</small></div>`).join("") : emptyState("No topics rated", "Add a topic and confidence score to create your heatmap.");
}

function renderWeeklyReset() {
  const root = document.querySelector("[data-weekly]");
  if (!root) return;
  root.innerHTML = `<section class="grid two"><form class="card form-grid" data-weekly-form><h2>Weekly reset</h2><label>What worked? <textarea name="worked" maxlength="400"></textarea></label><label>What failed? <textarea name="failed" maxlength="400"></textarea></label><label>Change next week <textarea name="change" maxlength="400"></textarea></label><button>Save review</button></form><div class="card"><h2>Past reviews</h2><div id="weekly-list" class="grid"></div></div></section>`;
  drawWeeklyReset();
  document.querySelector("[data-weekly-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    state.weeklyReset.unshift({ id: uid(), ...Object.fromEntries(new FormData(e.target)), date: todayISO() });
    e.target.reset();
    addXP(20, "Weekly reset saved");
    drawWeeklyReset();
  });
}

function drawWeeklyReset() {
  const list = document.querySelector("#weekly-list");
  if (!list) return;
  list.innerHTML = state.weeklyReset.length ? state.weeklyReset.map((r) => `<article class="card soft"><h3>${escapeHTML(r.date)}</h3><p><strong>Worked:</strong> ${escapeHTML(r.worked || "Noted")}</p><p><strong>Change:</strong> ${escapeHTML(r.change || "Keep steady")}</p></article>`).join("") : emptyState("No weekly reviews yet", "Save a short review at the end of the week.");
}

function renderChallenge() {
  const root = document.querySelector("[data-challenge]");
  if (!root) return;
  const days = Array.from({ length: 7 }, (_, i) => i + 1);
  root.innerHTML = `<section class="card"><h2>7-day study challenge</h2><p class="muted">Complete one focused session each day. Quiet consistency, visible progress.</p><div class="grid">${days.map((d) => `<label class="check-item"><span><input type="checkbox" data-challenge-day="${d}"> Day ${d}</span><span class="tag">+15 XP</span></label>`).join("")}</div></section>`;
  root.querySelectorAll("[data-challenge-day]").forEach((box) => box.addEventListener("change", () => { if (box.checked) addXP(15, "Challenge day"); }));
}

function renderDailyGoals() {
  const root = document.querySelector("[data-daily-goals]");
  if (!root) return;
  root.innerHTML = `<section class="card"><h2>Daily goals</h2><p class="muted">Keep today small enough to actually finish.</p><div id="goal-list" class="check-list"></div><form class="form-grid" data-goal-form><label>New daily goal <input name="goal" maxlength="120" placeholder="Solve 12 calculus questions"></label><button>Add goal</button></form></section>`;
  bindGoals();
}

function renderWeeklyGoals() {
  const root = document.querySelector("[data-weekly-goals]");
  if (!root) return;
  root.innerHTML = `<section class="card"><h2>Weekly goals</h2><p class="muted">Choose outcomes, not a giant wish list.</p><div id="weekly-goal-list" class="check-list"></div><form class="form-grid" data-weekly-goal-form><label>New weekly goal <input name="goal" maxlength="140" placeholder="Finish mock test analysis"></label><button>Add weekly goal</button></form></section>`;
  drawWeeklyGoals();
  document.querySelector("[data-weekly-goal-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = clean(new FormData(e.target).get("goal"), 140);
    if (!text) return;
    state.weeklyGoals.unshift({ id: uid(), text, done: false });
    e.target.reset();
    saveState();
    drawWeeklyGoals();
  });
}

function drawWeeklyGoals() {
  const list = document.querySelector("#weekly-goal-list");
  if (!list) return;
  list.innerHTML = state.weeklyGoals.length ? state.weeklyGoals.map((g) => `<label class="check-item"><span><input type="checkbox" data-weekly-goal="${g.id}" ${g.done ? "checked" : ""}> ${escapeHTML(g.text)}</span><span class="tag">${g.done ? "Done" : "Week"}</span></label>`).join("") : emptyState("No weekly goals yet", "Add one outcome for this week.");
  list.querySelectorAll("[data-weekly-goal]").forEach((box) => box.addEventListener("change", () => {
    const goal = state.weeklyGoals.find((g) => g.id === box.dataset.weeklyGoal);
    if (!goal) return;
    goal.done = box.checked;
    if (goal.done) addXP(30, "Weekly goal completed");
    saveState();
    drawWeeklyGoals();
  }));
}

function renderSessionTracker() {
  const root = document.querySelector("[data-session-tracker]");
  if (!root) return;
  const weekly = weeklyMinutes();
  root.innerHTML = `<section class="grid two"><form class="card form-grid" data-session-form><h2>Session tracker</h2><label>Subject <input name="subject" maxlength="48" placeholder="Biology"></label><label>Minutes <input name="minutes" type="number" min="1" max="360" value="25"></label><label>Note <input name="note" maxlength="140" placeholder="Practice questions"></label><button>Save session</button></form><div class="card"><h2>This week</h2><div class="stat"><strong>${Math.round(weekly / 60 * 10) / 10}h</strong><span class="muted">${weekly} minutes saved</span></div><div id="session-list" class="grid"></div></div></section>`;
  drawSessions();
  document.querySelector("[data-session-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const minutes = clamp(Number(data.minutes), 1, 360);
    state.sessions.unshift({ id: uid(), subject: clean(data.subject, 48) || "Study", minutes, note: clean(data.note, 140), date: todayISO() });
    e.target.reset();
    addXP(15, "Session tracked");
    renderSessionTracker();
  });
}

function drawSessions() {
  const list = document.querySelector("#session-list");
  if (!list) return;
  list.innerHTML = state.sessions.length ? state.sessions.slice(0, 8).map((s) => `<div class="check-item"><span>${escapeHTML(s.subject)} - ${s.minutes} min</span><span class="tag">${escapeHTML(s.date)}</span></div>`).join("") : emptyState("No sessions yet", "Save your first focused study session.");
}

function renderExamCountdown() {
  const root = document.querySelector("[data-exam]");
  if (!root) return;
  root.innerHTML = `<section class="grid two"><form class="card form-grid" data-exam-form><h2>Exam countdown</h2><label>Exam name <input name="name" maxlength="80" placeholder="Physics mock"></label><label>Subject <input name="subject" maxlength="48" placeholder="Physics"></label><label>Date <input name="date" type="date"></label><button>Add exam</button></form><div class="card"><h2>Upcoming exams</h2><div id="exam-list" class="grid"></div></div></section>`;
  drawExams();
  document.querySelector("[data-exam-form]").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.name = clean(data.name, 80);
    data.date = toLocalISO(data.date);
    if (!data.name || !data.date) return toast("Add an exam name and date.");
    state.exams.unshift({ id: uid(), name: data.name, subject: clean(data.subject, 48), date: data.date });
    e.target.reset();
    saveState();
    drawExams();
  });
}

function drawExams() {
  const list = document.querySelector("#exam-list");
  if (!list) return;
  list.innerHTML = state.exams.length ? state.exams.map((e) => `<div class="check-item"><span>${escapeHTML(e.name)}<br><small class="muted">${escapeHTML(e.subject || "General")}</small></span><span class="tag warning">${daysUntil(e.date)} days</span></div>`).join("") : emptyState("No exams added", "Add one exam date to plan backwards.");
}

function renderFocusMode() {
  const root = document.querySelector("[data-focus]");
  if (!root) return;
  const next = state.goals.find((g) => !g.done)?.text || state.weakTopics[0]?.topic || "One focused study task";
  root.innerHTML = `<section class="focus-shell"><p class="eyebrow">Focus mode</p><h1>${escapeHTML(next)}</h1><p class="lead">One task, one timer, no feed.</p><div data-tool="pomodoro"></div></section>`;
  renderToolPage();
}

function renderFiveMinute() {
  const root = document.querySelector("[data-five-minute]");
  if (!root) return;
  const topic = state.weakTopics[0]?.topic || "the topic you keep postponing";
  root.innerHTML = `<section class="card"><p class="eyebrow">Tiny revision</p><h1>Revise in 5 minutes</h1><p class="lead">A short session for low-energy moments.</p><div class="check-list"><label class="check-item"><span><input type="checkbox"> Recall ${escapeHTML(topic)} from memory for 60 seconds</span></label><label class="check-item"><span><input type="checkbox"> Check one example, formula, or definition</span></label><label class="check-item"><span><input type="checkbox"> Write one mistake or confusion to fix later</span></label></div><button data-five>Complete tiny revision</button></section>`;
  root.querySelector("[data-five]").addEventListener("click", () => addXP(18, "5-minute revision"));
}

function bindGoals() {
  const list = document.querySelector("#goal-list");
  if (list) {
    list.innerHTML = state.goals.length ? state.goals.map((g) => `<label class="check-item"><span><input type="checkbox" data-goal="${g.id}" ${g.done ? "checked" : ""}> ${escapeHTML(g.text)}</span><span class="tag">${g.done ? "Done" : "Open"}</span></label>`).join("") : emptyState("No goals for today", "Add one small next action.");
    list.querySelectorAll("[data-goal]").forEach((box) => {
      box.addEventListener("change", () => {
        const goal = state.goals.find((g) => g.id === box.dataset.goal);
        if (!goal) return;
        goal.done = box.checked;
        if (goal.done) addXP(20, "Goal completed");
        saveState();
        bindGoals();
      });
    });
  }
  const form = document.querySelector("[data-goal-form]");
  if (form && !form.dataset.ready) {
    form.dataset.ready = "true";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = clean(new FormData(form).get("goal"), 120);
      if (!text) return;
      state.goals.unshift({ id: uid(), text, done: false, type: "daily", createdAt: todayISO() });
      form.reset();
      saveState();
      bindGoals();
    });
  }
}

function bindCheckin() {
  document.querySelectorAll("[data-checkin]").forEach((btn) => {
    if (btn.dataset.ready) return;
    btn.dataset.ready = "true";
    btn.addEventListener("click", () => {
      const today = todayISO();
      if (!state.checkIns.includes(today)) {
        const yesterday = dateShift(today, -1);
        state.streak = state.checkIns.includes(yesterday) || state.lastCheckIn === yesterday ? state.streak + 1 : 1;
        state.lastCheckIn = today;
        state.checkIns.push(today);
        addAchievement("Daily check-in");
        addXP(30, "Daily check-in");
      } else {
        toast("Already checked in today.");
      }
    });
  });
}

// ---------- Community ----------

function renderCommunity() {
  const root = document.querySelector("[data-community]");
  if (!root) return;
  root.innerHTML = `
    <section class="hero"><p class="eyebrow">Study circle</p><h1>A lightweight community for useful student momentum.</h1><p class="lead">No live chat in the MVP. Just posts, comments, reactions, study rooms, prompts, and challenge energy.</p></section>
    ${quoteCard("Community tone")}
    <section class="grid two">
      <form class="card form-grid" data-post-form>
        <h2>Create a post</h2>
        <label>Display name <input name="name" maxlength="40" value="${escapeAttr(state.nickname)}"></label>
        <label>Topic tag <select name="tag"><option>Doubt</option><option>Looking for help</option><option>Finished</option><option>Study partner</option><option>Poll</option><option>Challenge</option></select></label>
        <label>Post <textarea name="text" maxlength="900" placeholder="Ask a doubt, share a goal, or post what you finished."></textarea></label>
        <label class="check-item"><span><input name="anonymous" type="checkbox"> Post anonymously</span></label>
        <button>Post to feed</button>
        <p class="muted">Posts are rate-limited on the backend and can be reported for review.</p>
      </form>
      <div class="card">
        <h2>Study rooms</h2>
        <div class="grid">
          ${["Maths sprint room", "Science doubt box", "Exam countdown group", "Notes swap room"].map((r) => `<article class="room-card card soft"><span class="tag">Room</span><h3>${escapeHTML(r)}</h3><p>Share goals, ask for help, and keep the room focused.</p><button class="secondary" data-room="${escapeAttr(r)}">Join room</button></article>`).join("")}
        </div>
      </div>
    </section>
    <section class="section grid two">
      <form class="card form-grid" data-friend-form>
        <h2>Add study friends</h2>
        <p class="muted">Use usernames for a lightweight friend layer. No live chat yet; this is for study rooms and accountability.</p>
        <label>Your username <input name="ownUsername" maxlength="24" value="${escapeAttr(state.username)}" placeholder="study_arya"></label>
        <label>Friend username <input name="username" maxlength="24" placeholder="friend_username"></label>
        <button>Add friend</button>
      </form>
      <form class="card form-grid" data-room-form>
        <h2>Study together</h2>
        <label>Room name <input name="name" maxlength="80" placeholder="Physics sprint"></label>
        <label>Subject <input name="subject" maxlength="48" placeholder="Physics"></label>
        <label>Goal <input name="goal" maxlength="160" placeholder="Finish one focused session"></label>
        <label>Minutes <input name="minutes" type="number" min="5" max="180" value="25"></label>
        <button>Start room</button>
      </form>
    </section>
    <section class="section grid two">
      <div class="card"><h2>Friends</h2><div id="friend-list" class="grid"></div></div>
      <div class="card"><h2>Study together rooms</h2><div id="study-room-list" class="grid"></div></div>
    </section>
    ${adSlot("Ad space reserved in community")}
    <section class="section">
      <div class="section-head"><div><h2>Discussion feed</h2><p>Helpful, semi-anonymous, and study-first.</p></div><span class="tag warning">Daily prompt: What is one topic you will repair today?</span></div>
      <div class="card soft"><h3>Weekly challenge board</h3><p>Challenge: complete four focused sessions and comment one helpful answer this week.</p><div class="progress"><span style="--value:${Math.min(100, state.sessions.length * 12)}%"></span></div></div>
      <div id="feed" class="grid"></div>
    </section>`;
  drawFeed();
  drawFriends();
  drawStudyTogetherRooms();
  refreshCommunityFromBackend();
  bindCommunity();
}

function bindCommunity() {
  document.querySelector("[data-post-form]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    data.text = clean(data.text, 900);
    if (data.text.length < 8) return toast("Write a little more so the post is useful.");
    const post = { id: uid(), name: data.anonymous ? "Anonymous learner" : (clean(data.name, 40) || state.nickname), tag: clean(data.tag, 30), text: data.text, votes: 0, comments: [], createdAt: new Date().toISOString() };
    try {
      if (backendOnline) {
        const result = await api("/api/community/posts", { method: "POST", body: JSON.stringify(data) });
        state.posts.unshift(sanitizePost(result.post));
      } else {
        state.posts.unshift(post);
      }
      e.target.reset();
      addXP(10, "Community post");
      drawFeed();
    } catch (err) {
      toast(err.message);
    }
  });
  document.querySelectorAll("[data-room]").forEach((btn) => btn.addEventListener("click", () => toast(`Joined ${btn.dataset.room}. Room pages can be expanded later.`)));
  document.querySelector("[data-friend-form]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const ownUsername = normalizeUsername(data.ownUsername);
    const username = normalizeUsername(data.username);
    if (!ownUsername) return toast("Choose your username first.");
    if (!username) return toast("Enter a friend's username.");
    state.username = ownUsername;
    if (username === ownUsername) return toast("That is your own username.");
    try {
      if (backendOnline && currentUser) {
        const result = await api("/api/friends", { method: "POST", body: JSON.stringify({ username }) });
        state.friends = ensureArray(result.friends).map(sanitizeFriend).filter(Boolean);
        addXP(5, "Study friend added");
      } else if (!state.friends.some((friend) => friend.username === username)) {
        state.friends.unshift({ username, nickname: username, addedAt: todayISO() });
        addXP(5, "Study friend added");
      } else {
        toast("Friend already added.");
      }
    } catch (err) {
      toast(err.message);
    }
    e.target.reset();
    saveState();
    drawFriends();
  });
  document.querySelector("[data-room-form]")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const room = {
      id: uid(),
      name: clean(data.name, 80) || `${state.nickname}'s study room`,
      subject: clean(data.subject, 48) || "General",
      goal: clean(data.goal, 160) || "Complete one focused session",
      minutes: clamp(Number(data.minutes), 5, 180),
      members: [state.username || state.nickname, ...state.friends.slice(0, 5).map((friend) => friend.username)],
      createdAt: new Date().toISOString()
    };
    state.studyTogetherRooms.unshift(room);
    e.target.reset();
    addXP(8, "Study room started");
    drawStudyTogetherRooms();
  });
}

function drawFriends() {
  const list = document.querySelector("#friend-list");
  if (!list) return;
  list.innerHTML = state.friends.length ? state.friends.map((friend) => `<div class="check-item"><span>@${escapeHTML(friend.username)}<br><small>Added ${escapeHTML(friend.addedAt)}</small></span><button class="ghost" data-start-with="${escapeAttr(friend.username)}">Study</button></div>`).join("") : emptyState("No friends yet", "Add a username to create a lightweight study circle.");
  list.querySelectorAll("[data-start-with]").forEach((btn) => btn.addEventListener("click", () => {
    state.studyTogetherRooms.unshift({
      id: uid(),
      name: `Study with @${btn.dataset.startWith}`,
      subject: "General",
      goal: "Complete one focused session",
      minutes: 25,
      members: [state.username || state.nickname, btn.dataset.startWith],
      createdAt: new Date().toISOString()
    });
    addXP(8, "Study room started");
    drawStudyTogetherRooms();
  }));
}

function drawStudyTogetherRooms() {
  const list = document.querySelector("#study-room-list");
  if (!list) return;
  list.innerHTML = state.studyTogetherRooms.length ? state.studyTogetherRooms.map((room) => `<article class="card soft"><span class="tag">${escapeHTML(room.subject)}</span><h3>${escapeHTML(room.name)}</h3><p>${escapeHTML(room.goal)}</p><p class="muted">${room.minutes} min - ${room.members.map((m) => `@${escapeHTML(m)}`).join(", ")}</p><a class="button secondary" href="${link("study/focus-mode.html")}">Start focus</a></article>`).join("") : emptyState("No study rooms yet", "Start a room for a focused session with friends.");
}

async function refreshCommunityFromBackend() {
  if (!backendOnline) return;
  try {
    const result = await api("/api/community/posts");
    state.posts = ensureArray(result.posts).map(sanitizePost).filter(Boolean);
    saveState({ skipSync: true });
    drawFeed();
  } catch {
    // Keep local prototype posts.
  }
}

function visiblePosts() {
  return state.posts.filter((p) => !p.hidden && !state.hiddenPosts.includes(p.id));
}

function postHTML(p) {
  return `<article class="post-card card"><div class="tag-row"><span class="tag">${escapeHTML(p.tag)}</span><span class="muted">${escapeHTML(p.name)}</span></div><p>${escapeHTML(p.text)}</p><div class="action-row"><button class="secondary" data-upvote="${escapeAttr(p.id)}">Helpful - ${p.votes}</button><button class="ghost" data-report="${escapeAttr(p.id)}">Report</button><button class="ghost" data-hide="${escapeAttr(p.id)}">Hide</button><span class="tag">${p.comments.length} comments</span></div></article>`;
}

function drawFeed() {
  const feed = document.querySelector("#feed");
  if (!feed) return;
  const posts = visiblePosts();
  feed.innerHTML = posts.length ? posts.map((p) => `${postHTML(p)}<form class="card form-grid" data-comment-form="${escapeAttr(p.id)}"><label>Comment <input name="text" maxlength="360" placeholder="Add something helpful"></label><button class="secondary">Comment</button>${p.comments.map((c) => `<p class="muted"><strong>${escapeHTML(c.name)}:</strong> ${escapeHTML(c.text)}</p>`).join("")}</form>`).join("") : emptyState("No posts yet", "Create the first focused study post.");
  feed.querySelectorAll("[data-upvote]").forEach((btn) => btn.addEventListener("click", async () => {
    const post = state.posts.find((p) => p.id === btn.dataset.upvote);
    if (!post) return;
    try {
      if (backendOnline) {
        const result = await api(`/api/community/posts/${encodeURIComponent(post.id)}/upvote`, { method: "POST", body: "{}" });
        Object.assign(post, sanitizePost(result.post));
      } else {
        post.votes += 1;
      }
      addXP(3, "Encouragement reaction");
      drawFeed();
    } catch (err) {
      toast(err.message);
    }
  }));
  feed.querySelectorAll("[data-report]").forEach((btn) => btn.addEventListener("click", async () => {
    const reason = "Reported from community feed";
    try {
      if (backendOnline) await api(`/api/community/posts/${encodeURIComponent(btn.dataset.report)}/report`, { method: "POST", body: JSON.stringify({ reason }) });
      state.reports.push({ id: btn.dataset.report, reason, date: todayISO() });
      saveState();
      toast("Reported for review.");
    } catch (err) {
      toast(err.message);
    }
  }));
  feed.querySelectorAll("[data-hide]").forEach((btn) => btn.addEventListener("click", () => {
    state.hiddenPosts.push(btn.dataset.hide);
    saveState();
    drawFeed();
  }));
  feed.querySelectorAll("[data-comment-form]").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = clean(new FormData(form).get("text"), 360);
    if (!text) return;
    const post = state.posts.find((p) => p.id === form.dataset.commentForm);
    if (!post) return;
    try {
      if (backendOnline) {
        const result = await api(`/api/community/posts/${encodeURIComponent(post.id)}/comments`, { method: "POST", body: JSON.stringify({ text, name: state.nickname }) });
        Object.assign(post, sanitizePost(result.post));
      } else {
        post.comments.push({ id: uid(), name: state.nickname, text, createdAt: new Date().toISOString() });
      }
      addXP(5, "Helpful comment");
      drawFeed();
    } catch (err) {
      toast(err.message);
    }
  }));
}

// ---------- Dashboard and Account ----------

function renderDashboard() {
  const root = document.querySelector("[data-dashboard]");
  if (!root) return;
  const weekly = weeklyMinutes();
  const progress = Math.min(100, Math.round((state.xp % 120) / 120 * 100));
  root.innerHTML = `
    <section class="hero"><p class="eyebrow">Personal dashboard</p><h1>Your calm command center.</h1><p class="lead">Goals, streaks, XP, weak topics, upcoming exams, recent tools, and participation in one place.</p></section>
    ${quoteCard("Dashboard thought")}
    <section class="grid four">
      <div class="card stat"><span class="muted">Streak</span><strong>${state.streak} days</strong></div>
      <div class="card stat"><span class="muted">XP</span><strong>${state.xp}</strong></div>
      <div class="card stat"><span class="muted">Level</span><strong>${state.level}</strong><div class="progress"><span style="--value:${progress}%"></span></div></div>
      <div class="card stat"><span class="muted">This week</span><strong>${Math.round(weekly / 60 * 10) / 10}h</strong></div>
    </section>
    <section class="section grid two">
      <div class="card"><h2>Today's goals</h2><div id="goal-list" class="check-list"></div><form class="form-grid" data-goal-form><label>Quick add goal <input name="goal" maxlength="120"></label><button>Add goal</button></form></div>
      <div class="card"><h2>Weak topics</h2><div class="heatmap">${state.weakTopics.map((t) => `<div class="heat ${t.confidence >= 70 ? "strong" : "weak"}"><strong>${escapeHTML(t.topic)}</strong><p>${escapeHTML(t.subject)} - ${t.confidence}%</p></div>`).join("") || emptyState("No weak topics", "Rate a topic to see it here.")}</div></div>
      <div class="card"><h2>Upcoming exams</h2><div class="grid">${state.exams.map((e) => `<div class="check-item"><span>${escapeHTML(e.name)}</span><span class="tag warning">${daysUntil(e.date)} days</span></div>`).join("") || emptyState("No exams", "Add an exam countdown from Study.")}</div></div>
      <div class="card"><h2>Recent activity</h2><div class="tag-row">${state.recentTools.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}${state.achievements.map((a) => `<span class="tag success">${escapeHTML(a)}</span>`).join("")}</div><div class="action-row"><button data-next>What should I do next?</button><a class="button secondary" href="${link("study/focus-mode.html")}">Resume session</a></div><div class="result-box" data-next-out role="status" aria-live="polite">Tap for a next action.</div></div>
    </section>
    ${syncNudge()}
    ${adSlot("Ad space reserved on dashboard")}
    <section class="section card">
      <h2>Backup and sync</h2>
      <p class="muted">${currentUser ? `Signed in as ${escapeHTML(currentUser.email)}. Sync is available.` : "Local mode. Open Account only if you want sync across devices."}</p>
      <div class="action-row"><button data-export>Export data</button><label class="button secondary">Import data<input type="file" data-import accept="application/json" hidden></label><a class="button ghost" href="${link("account.html")}">Account</a></div>
    </section>`;
  bindGoals();
  bindDashboardActions();
}

function bindDashboardActions() {
  document.querySelector("[data-next]")?.addEventListener("click", () => {
    const next = state.weakTopics.length ? `Do a 25-minute sprint on ${state.weakTopics[0].topic}, then log one mistake or confidence update.` : "Start a Pomodoro, then mark one goal complete.";
    document.querySelector("[data-next-out]").textContent = next;
  });
  document.querySelector("[data-export]")?.addEventListener("click", exportData);
  document.querySelector("[data-import]")?.addEventListener("change", importData);
}

function renderAccount() {
  const root = document.querySelector("[data-account]");
  if (!root) return;
  root.innerHTML = `
    <section class="hero"><p class="eyebrow">Account and preferences</p><h1>Keep your study data portable.</h1><p class="lead">The app works locally first. Create an account only when you want sync, backup, and username-based study friends.</p></section>
    ${quoteCard("Progress reminder")}
    <section class="grid two">
      <form class="card form-grid" data-login-form><h2>Log in</h2><label>Email <input name="email" type="email" autocomplete="email" required></label><label>Password <input name="password" type="password" autocomplete="current-password" required></label><button>Log in</button></form>
      <form class="card form-grid" data-signup-form><h2>Create account</h2><label>Nickname <input name="nickname" maxlength="40" autocomplete="nickname" value="${escapeAttr(state.nickname)}"></label><label>Username <input name="username" maxlength="24" autocomplete="username" value="${escapeAttr(state.username)}" placeholder="study_arya"></label><label>Email <input name="email" type="email" autocomplete="email" required></label><label>Password <input name="password" type="password" autocomplete="new-password" minlength="8" required></label><button>Create account</button></form>
      <div class="card"><h2>Current status</h2><p>${currentUser ? `Signed in as <strong>${escapeHTML(currentUser.email)}</strong>.` : "Not signed in. Your data is still saved on this device."}</p><div class="action-row"><button data-sync-now ${currentUser ? "" : "disabled"}>Sync now</button><button class="secondary" data-logout ${currentUser ? "" : "disabled"}>Log out</button></div></div>
      <form class="card form-grid" data-preferences-form><h2>Preferences</h2><label>Nickname <input name="nickname" maxlength="40" value="${escapeAttr(state.nickname)}"></label><label>Username <input name="username" maxlength="24" value="${escapeAttr(state.username)}" placeholder="study_arya"></label><label>Theme <select name="theme"><option value="light" ${state.preferences.theme === "light" ? "selected" : ""}>Light</option><option value="dark" ${state.preferences.theme === "dark" ? "selected" : ""}>Dark</option></select></label><label class="check-item"><span><input name="externalQr" type="checkbox" ${state.preferences.externalQr ? "checked" : ""}> Allow external QR image service</span></label><label class="check-item"><span><input name="reducedCelebrations" type="checkbox" ${state.preferences.reducedCelebrations ? "checked" : ""}> Reduce celebrations</span></label><button>Save preferences</button></form>
    </section>`;
  bindAccount();
}

function bindAccount() {
  document.querySelector("[data-login-form]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await signIn(Object.fromEntries(new FormData(e.target)));
    } catch (err) {
      toast(err.message);
    }
  });
  document.querySelector("[data-signup-form]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await signUp(Object.fromEntries(new FormData(e.target)));
    } catch (err) {
      toast(err.message);
    }
  });
  document.querySelector("[data-logout]")?.addEventListener("click", signOut);
  document.querySelector("[data-sync-now]")?.addEventListener("click", async () => {
    await syncNow();
    toast("Sync complete.");
  });
  document.querySelector("[data-preferences-form]")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    state.nickname = clean(data.nickname, 40) || state.nickname;
    state.username = normalizeUsername(data.username || state.nickname);
    state.preferences.theme = data.theme === "dark" ? "dark" : "light";
    state.preferences.externalQr = Boolean(data.externalQr);
    state.preferences.reducedCelebrations = Boolean(data.reducedCelebrations);
    saveState();
    toast("Preferences saved.");
    renderAll();
  });
}

function exportData() {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `student-toolkit-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

async function importData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    state = sanitizeState(data.state || data);
    saveState();
    toast("Imported backup.");
    renderAll();
  } catch {
    toast("That backup file could not be imported.");
  }
}

// ---------- Gamification ----------

function addXP(amount, reason = "Progress saved") {
  const oldLevel = state.level;
  state.xp += amount;
  saveState();
  toast(`+${amount} XP - ${reason}`);
  if (state.level > oldLevel) {
    addAchievement(`Level ${state.level}`);
    celebrate();
  }
}

function addAchievement(name) {
  if (!state.achievements.includes(name)) state.achievements.push(name);
}

function celebrate() {
  if (state.preferences.reducedCelebrations) return;
  const wrap = document.createElement("div");
  wrap.className = "confetti";
  for (let i = 0; i < 18; i++) {
    const bit = document.createElement("i");
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.background = ["#246bfe", "#14b8a6", "#248a5a", "#b76e00"][i % 4];
    bit.style.animationDelay = `${Math.random() * 180}ms`;
    wrap.appendChild(bit);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1200);
}

// ---------- Helpers ----------

function renderAll() {
  applyTheme();
  ensureMeta();
  renderShared();
  renderHome();
  renderToolsIndex();
  renderToolPage();
  renderStudy();
  renderRevision();
  renderBrainDump();
  renderMistakes();
  renderConfidence();
  renderWeeklyReset();
  renderChallenge();
  renderDailyGoals();
  renderWeeklyGoals();
  renderSessionTracker();
  renderExamCountdown();
  renderFocusMode();
  renderFiveMinute();
  renderCommunity();
  renderDashboard();
  renderAccount();
  bindCheckin();
  initSearch();
}

function pageKey() {
  const path = location.pathname.replaceAll("\\", "/");
  if (path.includes("/tools/")) return "tools";
  if (path.includes("/study/")) return "study";
  if (path.includes("/community/")) return "community";
  if (path.includes("dashboard")) return "dashboard";
  if (path.includes("account")) return "account";
  return "home";
}

function link(path) {
  return ROOT + path;
}

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function nextDate(days) {
  const d = parseLocalDate(todayISO());
  d.setDate(d.getDate() + days);
  return toLocalISO(d);
}

function parseLocalDate(value) {
  const iso = toLocalISO(value);
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toLocalISO(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function dateShift(iso, delta) {
  const d = parseLocalDate(iso);
  d.setDate(d.getDate() + delta);
  return toLocalISO(d);
}

function daysUntil(iso) {
  const date = parseLocalDate(iso);
  if (!date) return 0;
  return Math.ceil((date - parseLocalDate(todayISO())) / 86400000);
}

function weeklyMinutes() {
  const now = parseLocalDate(todayISO());
  return state.sessions.filter((s) => {
    const d = parseLocalDate(s.date);
    return d && (now - d) / 86400000 <= 7;
  }).reduce((sum, s) => sum + Number(s.minutes), 0);
}

function val(sel) {
  return parseFloat(document.querySelector(sel)?.value || "0");
}

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, Number(num) || 0));
}

function clean(value, max = 200) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}

function normalizeUsername(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 24);
}

function ensureArray(value) {
  return Array.isArray(value) ? value : [];
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function deepMerge(base, extra) {
  if (!extra || typeof extra !== "object") return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  Object.keys(extra).forEach((key) => {
    if (Array.isArray(extra[key])) out[key] = extra[key];
    else if (extra[key] && typeof extra[key] === "object" && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) out[key] = deepMerge(base[key], extra[key]);
    else out[key] = extra[key];
  });
  return out;
}

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function escapeAttr(str) {
  return escapeHTML(str).replace(/`/g, "&#96;");
}

function toast(message) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.setAttribute("aria-live", "polite");
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.style.display = "block";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.style.display = "none", 2600);
}

renderAll();
initBackend();
