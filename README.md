# Interview starter

A small TypeScript full-stack app we use as the starting point for the interview. You'll get the task at the start of the session.

## Before the interview

Please clone this repo, install it and check that it runs, so we don't spend interview time on setup.

You need Node 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173. You should see "API is up."

Also check that your AI coding setup works in this folder. Use whatever you work with day to day.

## What's inside

| Folder | What | Port |
|---|---|---|
| `server/` | Express API (TypeScript, run with tsx) | 3001 |
| `web/` | React app (Vite) that proxies `/api` to the server | 5173 |

```bash
npm test           # Vitest in both packages
npm run typecheck  # tsc in both packages
```

Feel free to change anything: structure, libraries, tooling.
