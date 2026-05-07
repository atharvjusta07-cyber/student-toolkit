import http from "node:http";
import fs from "node:fs/promises";
import fssync from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const dataDir = path.join(root, "data");
const dbPath = path.join(dataDir, "db.json");
const sessionDays = 14;
const maxBodyBytes = 256 * 1024;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml"
};

const defaultDb = {
  users: {},
  sessions: {},
  communityPosts: [
    {
      id: "seed-1",
      userId: null,
      name: "Anonymous learner",
      tag: "Doubt",
      text: "How do you revise formulas without rereading the whole chapter?",
      votes: 12,
      voters: [],
      comments: [{ id: "seed-c1", name: "Mira", text: "Use a tiny formula sheet, then test yourself from memory.", createdAt: new Date().toISOString() }],
      reports: [],
      hidden: false,
      createdAt: new Date().toISOString()
    },
    {
      id: "seed-2",
      userId: null,
      name: "Aarav",
      tag: "Finished",
      text: "Completed 2 hours of physics revision today. Keeping it boring and consistent.",
      votes: 18,
      voters: [],
      comments: [],
      reports: [],
      hidden: false,
      createdAt: new Date().toISOString()
    }
  ],
  rateLimits: {}
};

async function ensureDb() {
  await fs.mkdir(dataDir, { recursive: true });
  if (!fssync.existsSync(dbPath)) {
    await writeDb(defaultDb);
  }
}

async function readDb() {
  await ensureDb();
  try {
    return { ...structuredClone(defaultDb), ...JSON.parse(await fs.readFile(dbPath, "utf8")) };
  } catch {
    return structuredClone(defaultDb);
  }
}

async function writeDb(db) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2));
}

function json(res, status, payload, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers
  });
  res.end(JSON.stringify(payload));
}

function text(res, status, payload, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    ...headers
  });
  res.end(payload);
}

function parseCookies(req) {
  const raw = req.headers.cookie || "";
  return Object.fromEntries(raw.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
    const idx = part.indexOf("=");
    return [decodeURIComponent(part.slice(0, idx)), decodeURIComponent(part.slice(idx + 1))];
  }));
}

async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBodyBytes) throw Object.assign(new Error("Request body too large"), { status: 413 });
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function normalizeUsername(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 24);
}

function publicUser(user) {
  return user ? { id: user.id, email: user.email, nickname: user.nickname, username: user.username, friends: user.friends || [], createdAt: user.createdAt } : null;
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.pbkdf2Sync(String(password), salt, 210000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, expected] = String(stored || "").split(":");
  if (!salt || !expected) return false;
  const actual = hashPassword(password, salt).split(":")[1];
  return crypto.timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
}

function sessionCookie(token, expiresAt) {
  const maxAge = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `stc_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}${secure}`;
}

function clearSessionCookie() {
  return "stc_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0";
}

async function getAuth(req, db) {
  const token = parseCookies(req).stc_session;
  if (!token) return { token: null, session: null, user: null };
  const session = db.sessions[token];
  if (!session || new Date(session.expiresAt).getTime() < Date.now()) {
    if (session) delete db.sessions[token];
    return { token, session: null, user: null };
  }
  return { token, session, user: db.users[session.userId] || null };
}

function validPassword(password) {
  return typeof password === "string" && password.length >= 8 && password.length <= 128;
}

function cleanText(value, max = 600) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}

function spamScore(textValue) {
  const text = String(textValue || "").toLowerCase();
  const links = (text.match(/https?:\/\//g) || []).length;
  const repeated = /(.)\1{12,}/.test(text) ? 1 : 0;
  return links * 2 + repeated;
}

function rateKey(req, user, action) {
  return `${action}:${user?.id || req.socket.remoteAddress || "anon"}`;
}

function canPost(db, key, windowMs = 20000) {
  const now = Date.now();
  const last = db.rateLimits[key] || 0;
  if (now - last < windowMs) return false;
  db.rateLimits[key] = now;
  return true;
}

async function handleApi(req, res, url) {
  const db = await readDb();
  const auth = await getAuth(req, db);

  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      return json(res, 200, { ok: true, mode: "json-backend" });
    }

    if (req.method === "POST" && url.pathname === "/api/auth/signup") {
      const body = await readBody(req);
      const email = normalizeEmail(body.email);
      const password = String(body.password || "");
      const nickname = cleanText(body.nickname, 40) || "Study friend";
      const username = normalizeUsername(body.username || body.state?.username || nickname);
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json(res, 400, { error: "Enter a valid email address." });
      if (!validPassword(password)) return json(res, 400, { error: "Use a password with at least 8 characters." });
      if (!username || username.length < 3) return json(res, 400, { error: "Choose a username with at least 3 letters or numbers." });
      if (Object.values(db.users).some((user) => user.email === email)) return json(res, 409, { error: "An account with this email already exists." });
      if (Object.values(db.users).some((user) => user.username === username)) return json(res, 409, { error: "That username is already taken." });

      const id = crypto.randomUUID();
      const state = body.state || null;
      if (state) state.username = username;
      db.users[id] = {
        id,
        email,
        nickname,
        username,
        passwordHash: hashPassword(password),
        state,
        friends: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + sessionDays * 86400000).toISOString();
      db.sessions[token] = { userId: id, createdAt: new Date().toISOString(), expiresAt };
      await writeDb(db);
      return json(res, 201, { user: publicUser(db.users[id]) }, { "Set-Cookie": sessionCookie(token, expiresAt) });
    }

    if (req.method === "POST" && url.pathname === "/api/auth/login") {
      const body = await readBody(req);
      const email = normalizeEmail(body.email);
      const user = Object.values(db.users).find((item) => item.email === email);
      if (!user || !verifyPassword(body.password, user.passwordHash)) return json(res, 401, { error: "Email or password is incorrect." });
      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + sessionDays * 86400000).toISOString();
      db.sessions[token] = { userId: user.id, createdAt: new Date().toISOString(), expiresAt };
      await writeDb(db);
      return json(res, 200, { user: publicUser(user), state: user.state || null }, { "Set-Cookie": sessionCookie(token, expiresAt) });
    }

    if (req.method === "POST" && url.pathname === "/api/auth/logout") {
      if (auth.token) delete db.sessions[auth.token];
      await writeDb(db);
      return json(res, 200, { ok: true }, { "Set-Cookie": clearSessionCookie() });
    }

    if (req.method === "GET" && url.pathname === "/api/auth/me") {
      return json(res, 200, { user: publicUser(auth.user) });
    }

    if (!auth.user && ["/api/state"].includes(url.pathname)) {
      return json(res, 401, { error: "Sign in to sync your study data." });
    }

    if (req.method === "GET" && url.pathname === "/api/state") {
      return json(res, 200, { state: auth.user.state || null, user: publicUser(auth.user) });
    }

    if (req.method === "PUT" && url.pathname === "/api/state") {
      const body = await readBody(req);
      auth.user.state = body.state || {};
      auth.user.nickname = cleanText(body.state?.nickname || auth.user.nickname, 40);
      auth.user.friends = Array.isArray(body.state?.friends) ? body.state.friends.slice(0, 80) : (auth.user.friends || []);
      const nextUsername = normalizeUsername(body.state?.username || auth.user.username || auth.user.nickname);
      if (nextUsername && nextUsername !== auth.user.username) {
        if (Object.values(db.users).some((user) => user.id !== auth.user.id && user.username === nextUsername)) return json(res, 409, { error: "That username is already taken." });
        auth.user.username = nextUsername;
        auth.user.state.username = nextUsername;
      }
      auth.user.updatedAt = new Date().toISOString();
      await writeDb(db);
      return json(res, 200, { ok: true, user: publicUser(auth.user) });
    }

    if (req.method === "GET" && url.pathname === "/api/users/lookup") {
      const username = normalizeUsername(url.searchParams.get("username"));
      const user = Object.values(db.users).find((item) => item.username === username);
      if (!user) return json(res, 404, { error: "No student found with that username." });
      return json(res, 200, { user: { username: user.username, nickname: user.nickname } });
    }

    if (req.method === "POST" && url.pathname === "/api/friends") {
      if (!auth.user) return json(res, 401, { error: "Create an account to sync friends across devices." });
      const body = await readBody(req);
      const username = normalizeUsername(body.username);
      const friend = Object.values(db.users).find((item) => item.username === username);
      if (!friend) return json(res, 404, { error: "No student found with that username." });
      if (friend.id === auth.user.id) return json(res, 400, { error: "That is your own username." });
      auth.user.friends = auth.user.friends || [];
      if (!auth.user.friends.some((item) => item.username === friend.username)) {
        auth.user.friends.push({ username: friend.username, nickname: friend.nickname, addedAt: new Date().toISOString().slice(0, 10) });
      }
      auth.user.state = auth.user.state || {};
      auth.user.state.friends = auth.user.friends;
      auth.user.updatedAt = new Date().toISOString();
      await writeDb(db);
      return json(res, 200, { friends: auth.user.friends });
    }

    if (req.method === "GET" && url.pathname === "/api/community/posts") {
      const posts = db.communityPosts.filter((post) => !post.hidden).slice(0, 80);
      return json(res, 200, { posts });
    }

    if (req.method === "POST" && url.pathname === "/api/community/posts") {
      const body = await readBody(req);
      const textValue = cleanText(body.text, 900);
      const tag = cleanText(body.tag, 28) || "Doubt";
      if (!textValue || textValue.length < 8) return json(res, 400, { error: "Write a little more so the post is useful." });
      if (spamScore(textValue) > 3) return json(res, 400, { error: "This looks too link-heavy or repetitive." });
      if (!canPost(db, rateKey(req, auth.user, "post"))) return json(res, 429, { error: "Slow down for a few seconds before posting again." });
      const post = {
        id: crypto.randomUUID(),
        userId: auth.user?.id || null,
        name: body.anonymous ? "Anonymous learner" : cleanText(body.name || auth.user?.nickname || "Study friend", 40),
        tag,
        text: textValue,
        votes: 0,
        voters: [],
        comments: [],
        reports: [],
        hidden: false,
        createdAt: new Date().toISOString()
      };
      db.communityPosts.unshift(post);
      await writeDb(db);
      return json(res, 201, { post });
    }

    const postMatch = url.pathname.match(/^\/api\/community\/posts\/([^/]+)\/(upvote|comments|report)$/);
    if (postMatch) {
      const [, id, action] = postMatch;
      const post = db.communityPosts.find((item) => item.id === id);
      if (!post || post.hidden) return json(res, 404, { error: "Post not found." });

      if (req.method === "POST" && action === "upvote") {
        const voter = auth.user?.id || req.socket.remoteAddress || "anon";
        if (!post.voters.includes(voter)) {
          post.voters.push(voter);
          post.votes += 1;
        }
        await writeDb(db);
        return json(res, 200, { post });
      }

      if (req.method === "POST" && action === "comments") {
        const body = await readBody(req);
        const commentText = cleanText(body.text, 360);
        if (!commentText || commentText.length < 3) return json(res, 400, { error: "Add a useful comment." });
        if (spamScore(commentText) > 3) return json(res, 400, { error: "This comment looks too link-heavy or repetitive." });
        if (!canPost(db, rateKey(req, auth.user, "comment"), 10000)) return json(res, 429, { error: "Slow down for a few seconds before commenting again." });
        post.comments.push({
          id: crypto.randomUUID(),
          name: cleanText(body.name || auth.user?.nickname || "Study friend", 40),
          text: commentText,
          createdAt: new Date().toISOString()
        });
        await writeDb(db);
        return json(res, 201, { post });
      }

      if (req.method === "POST" && action === "report") {
        const body = await readBody(req);
        post.reports.push({
          id: crypto.randomUUID(),
          userId: auth.user?.id || null,
          reason: cleanText(body.reason, 160) || "Reported for review",
          createdAt: new Date().toISOString()
        });
        if (post.reports.length >= 5) post.hidden = true;
        await writeDb(db);
        return json(res, 200, { ok: true });
      }
    }

    return json(res, 404, { error: "API route not found." });
  } catch (error) {
    const status = error.status || 500;
    return json(res, status, { error: status === 500 ? "Something went wrong." : error.message });
  }
}

async function serveStatic(req, res, url) {
  let urlPath = decodeURIComponent(url.pathname);
  if (urlPath === "/") urlPath = "/index.html";
  const target = path.resolve(root, `.${urlPath}`);
  if (!target.startsWith(root)) return text(res, 403, "Forbidden");

  try {
    const stats = await fs.stat(target);
    const file = stats.isDirectory() ? path.join(target, "index.html") : target;
    return sendFile(res, file);
  } catch {
    if (!path.extname(target)) {
      const htmlTarget = `${target}.html`;
      const indexTarget = path.join(target, "index.html");
      if (htmlTarget.startsWith(root) && fssync.existsSync(htmlTarget)) return sendFile(res, htmlTarget);
      if (indexTarget.startsWith(root) && fssync.existsSync(indexTarget)) return sendFile(res, indexTarget);
    }
    return text(res, 404, "Not found");
  }
}

async function sendFile(res, file) {
  const data = await fs.readFile(file);
  const ext = path.extname(file);
  const cache = [".css", ".js", ".svg"].includes(ext) ? "public, max-age=3600" : "no-cache";
  res.writeHead(200, {
    "Content-Type": types[ext] || "application/octet-stream",
    "Cache-Control": cache,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  });
  res.end(data);
}

await ensureDb();

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || `${host}:${port}`}`);
  if (url.pathname.startsWith("/api/")) return handleApi(req, res, url);
  if (url.pathname === "/sitemap.xml") return serveSitemap(req, res);
  return serveStatic(req, res, url);
}).listen(port, host, () => {
  console.log(`Student Toolkit + Community running at http://${host}:${port}/`);
});

async function serveSitemap(req, res) {
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const origin = `${protocol}://${req.headers.host || `${host}:${port}`}`;
  const urls = [];
  async function walk(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "data" && entry.name !== "node_modules") await walk(file);
      } else if (entry.name.endsWith(".html")) {
        const rel = path.relative(root, file).replaceAll("\\", "/");
        urls.push(rel === "index.html" ? "/" : `/${rel}`);
      }
    }
  }
  await walk(root);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((item) => `  <url><loc>${origin}${item}</loc></url>`).join("\n")}\n</urlset>\n`;
  res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-cache" });
  res.end(xml);
}
