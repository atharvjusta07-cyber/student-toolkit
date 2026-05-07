# Student Toolkit + Community

A lightweight student utility, productivity, and community platform.

## Run locally

```bash
npm start
```

The app runs on `http://127.0.0.1:4173/` by default.

## Backend

`server.mjs` is a no-dependency Node backend. It serves static pages and provides:

- signup and login
- PBKDF2 password hashing
- HttpOnly session cookies
- local JSON persistence in `data/db.json`
- user state sync
- lightweight community posts, comments, upvotes, and reports

Set `HOST=0.0.0.0` and `PORT=4173` for deployment. In production, run behind HTTPS so cookies can use the secure flag.

## Frontend

The frontend works offline-first with `localStorage`, then syncs when a user logs in. It includes safe storage wrappers, dark mode, export/import, accessible forms, safe Markdown previewing, local QR fallback, and full-screen timers.
