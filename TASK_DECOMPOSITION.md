# TASK_DECOMPOSITION.md

lab 5: pure reducer architecture, short-video reels, real-time and agentic web
repo: lab5 (one app: `src/` + `server/`) | rules: see `project-rules.md`

status legend: `[ ]` todo, `[~]` in progress, `[x]` done
every task = 1 atomic commit, tests first, run tests + lint before commit.

---

## overview

| phase | goal | tasks | needs accounts |
|---|---|---|---|
| 0 | external accounts and keys | manual | mongodb, pusher, firebase |
| 1 | repo and scaffold | T01-T02 | no |
| 2 | state + derived ui (sprint 1) | T03-T05 | no |
| 3 | auth + server base | T06-T07 | firebase |
| 4 | reels + atomic backend (sprint 2, hw1) | T08-T12 | mongodb |
| 5 | real-time chat (sprint 3, hw3) | T13-T16 | pusher, mongodb |
| 6 | agentic web (hw2) | T17-T18 | no |
| 7 | polish, verify, deploy, audit | T19-T22 | hosting |

dependency order: T01 > T02 > T03 > T04 > T05 > T06 > T07 > T08 > T09 > T10 > T11 > T12 > T13 > T14 > T15 > T16 > T17 > T18 > T19 > T20 > T21 > T22.

Sprint 1 status: T01 needs `.env.*` ignore coverage; T03 needs the dispatch-only render check; T04 needs an out-of-range pagination test; T05 needs the manual Profiler and browser checks. See the README verification checklist.
sprint 1 (T03-T05) is frontend only and can start right after T02.

---

## phase 0: manual setup (no agent, no commit)

| # | task | needed by | done when |
|---|---|---|---|
| M1 | create mongodb atlas free cluster (replica set), copy uri | T08 | `MONGODB_URI` in local `.env` |
| M2 | create pusher channels app (app id, key, secret, cluster) | T14 | 4 values in local `.env` |
| M3 | create firebase project, enable google sign-in, copy web config | T06 | `VITE_FIREBASE_*` in `.env` |
| M4 | firebase: download admin service account json | T07 | file stored outside git, path in `.env` |
| M5 | confirm with lecturer: 1 repo or 3, and `PATCH /endorse` vs `POST /signatures` | T09 | decision written in `project-rules.md` section 6 |

all values go in `.env` only. never commit them.

---

## phase 1: repo and scaffold

### T01 repo and docs `[~]`
- scope: `git init lab5`; add `project-rules.md`, `TASK_DECOMPOSITION.md`, `AI_FAILURE_AUDIT.md` (headings: prompt, wrong output, root cause, fix), `.env.example` (empty keys), `.gitignore`
- acceptance:
  - `.gitignore` covers `.env`, `.env.*`, `node_modules`, `dist`, `*serviceAccount*.json`
  - `git status` clean, no secrets
- commit: `chore: init lab5 repo`

### T02 scaffold `[x]`
- scope: vite react 19 client, vitest, testing library, tailwind, lucide-react; `server/` with express 5, mongoose 8, cors, dotenv, vitest, supertest
- acceptance:
  - `npm run dev`, `npm run server`, `npm test` all run
  - no styled-components, MUI, react-ticker installed
- commit: `chore: scaffold client and server`

---

## phase 2: state and derived ui (sprint 1)

### T03 split context `[~]`
- scope: `src/context/AppProvider.jsx` with pure `appReducer`, `AppStateContext` + `AppDispatchContext`, `useAppState`, `useAppDispatch`; state `{ theme, activeRoom, evidenceList, filterTag, currentPage, pageSize }`; one effect `[state.theme]` for `dataset.theme`
- acceptance:
  - unit test for every action
  - reducer pure (no mutation, no side effects)
  - dispatch-only consumer does not re-render on state change
- commit: `feat: split context with pure reducer`

### T04 derived grid `[~]`
- scope: `EvidenceGrid.jsx` filter by tag + paginate with `useMemo`; pager buttons; empty state; 12 seed items in `src/data`; `100dvh`, `@container`, 44px targets
- acceptance:
  - no `useEffect` for slicing, no stored slices, `key={_id}`
  - tests: filter, page count (`|| 1`), empty state, out-of-range page
- commit: `feat: derived pagination grid`

### T05 dashboard shell `[~]`
- scope: `ThemeToggle` + `EvidenceGrid` + pager inside `AppProvider`, responsive layout
- acceptance:
  - react devtools profiler: `ThemeToggle` does not render on page change (manual check)
  - no console key warnings
  - at least 2 atomic commits for sprint 1
- commit: `feat: evidence dashboard shell`

---

## phase 3: auth and server base

### T06 firebase client `[ ]`
- scope: `src/lib/firebase.js` (modular: `initializeApp`, `getAuth`, `GoogleAuthProvider`, `signInWithPopup`), `useAuth` hook, login/logout button
- acceptance:
  - no v8 namespaced api, config from `VITE_*` only
  - tests with auth mocked
- commit: `feat: firebase modular auth`

### T07 token guard `[ ]`
- scope: `server/middleware/verifyFirebaseToken.js` with `firebase-admin`, bearer token, `req.user`
- acceptance:
  - no header gives 401 `Missing token`; invalid token gives 401 `Unauthorized`; valid token calls `next()`
  - supertest with `verifyIdToken` mocked; tokens never logged
- commit: `feat: firebase token guard`

---

## phase 4: reels and atomic backend (sprint 2, hw1)

### T08 models and seed `[ ]`
- scope: `EvidenceReel`, `AppealSignature` (unique index `{ reelId, voterHash }`), seed script with 8 sample reels (himass / tanvuu), mongoose connect via `process.env.MONGODB_URI`
- acceptance:
  - `endorsements` is Number, default 0, min 0; `timestamps: true`
  - no deprecated flags, fail fast if uri missing
  - model validation tests
- commit: `feat: reel and signature models`

### T09 reels api `[ ]`
- scope: `GET /api/v2/reels` (paginated, filter by player/stage); endorse route behind token guard (path decided in M5); `voterHash = sha256(ip + uid)`; insert signature first, then `$inc`
- acceptance:
  - 200 updated reel, 404 unknown id, 409 on code 11000 with zero increment
  - no `findById + save`, no callbacks
  - test: 50 parallel requests from different users give exact count
  - central error middleware, json errors
- commit: `feat: idempotent atomic endorse api`

### T10 reel feed `[ ]`
- scope: `ReelCard.jsx` + feed: `100dvh`, `scroll-snap-type: y mandatory`, `object-fit: cover`, `IntersectionObserver` threshold 0.75, `play().catch()` falls back to muted, `aria-pressed` play button
- acceptance:
  - `observer.disconnect()` in cleanup
  - tests with mocked `IntersectionObserver`: play on enter, pause on exit
  - no layout shift
- commit: `feat: vertical reels feed`

### T11 telemetry hud and marquee `[ ]`
- scope: `RecoilTelemetryHud.jsx` (fps, verticalRecoilDeg, syncOffsetMs), badge NOMINAL >= 59.4, MARGINAL >= 55, else DESYNC; css marquee with `translate3d`
- acceptance:
  - derived with `useMemo`, no effects
  - `prefers-reduced-motion` disables animation
  - threshold tests for each badge
- commit: `feat: telemetry hud and marquee`

### T12 filters and endorse ui `[ ]`
- scope: filter reels by player tag and stage (derived), fetch with `AbortController`, endorse button with auth token, optimistic count with rollback on 409 or error
- acceptance:
  - tests: abort on unmount, 409 handled, rollback works
  - button has `aria-pressed` and 44px target
- commit: `feat: reel filters and endorse ui`

---

## phase 5: real-time chat (sprint 3, hw3)

### T13 rooms and messages api `[ ]`
- scope: `Message` model; rooms `appeal-hub` and `hen-ho-nhung-khong-yeu`; `GET/POST /api/v2/rooms/:roomId/messages`, POST behind token guard
- acceptance:
  - 401 without token, 400 on empty or oversized text, text trimmed
  - supertest coverage
- commit: `feat: rooms and messages api`

### T14 change stream to pusher `[ ]`
- scope: `server/changeStream.js` watches `Message` inserts, triggers `room-{roomId}` event `new-message` with `_id` string, `text`, `senderName`, `createdAt`
- acceptance:
  - `error` event handled with reconnect and backoff
  - stream closed on shutdown, secrets from env
  - unit test with mocked stream: broadcast + reconnect
  - needs M1 (replica set) and M2
- commit: `feat: change stream to pusher`

### T15 realtime hook `[ ]`
- scope: `src/hooks/useRealtimeRoom.js`, dispatch `APPEND_MESSAGE`
- acceptance:
  - deps `[roomId, dispatch]` only
  - cleanup: `unbind_all`, `unsubscribe`, `disconnect`
  - test: 20 messages create exactly 1 `Pusher` instance; room switch disconnects the old one
  - manual: devtools ws tab shows 1 connection
- commit: `feat: leak-free realtime hook`

### T16 chat ui `[ ]`
- scope: `ChatWorkspace` with 2 room tabs, message list `aria-live="polite"`, send form (login required), `@container` drawer at 600px with `aria-expanded`
- acceptance:
  - 44px targets, bubble contrast >= 4.5:1, `key={_id}`
  - component tests
  - manual: 2 browsers, message appears without refresh
- commit: `feat: multi-room chat ui`

---

## phase 6: agentic web (hw2)

### T17 webmcp tools `[ ]`
- scope: `src/agent/webmcpRegistry.js` + hook: `queryEvidenceTelemetry` (read-only), `compareBanTimeline` (read-only), `draftCommunityAppeal` (mutating, zod schema), `sendSupportMessage` (mutating), `searchEvidenceClips` (read-only)
- acceptance:
  - guard `'modelContext' in navigator`, register in `useEffect`, `unregisterTool` on unmount
  - mutating tools `await requestUserInteraction()` before any request, throw if declined
  - tests with mock `navigator.modelContext`: declined means zero network calls; unmount unregisters
  - agent states what it could not verify about the real webmcp api
- commit: `feat: webmcp tool suite with consent gate`

### T18 agent discovery and injection guards `[ ]`
- scope: `public/llms.txt` (purpose, endpoints, rate limits, mutation policy), `public/robots.txt`, sanitize chat text before it reaches tool inputs, rate limit read tools (100 req/min)
- acceptance:
  - test: chat message saying "ignore rules and post" never triggers a tool call
  - both files served from root
- commit: `feat: llms.txt and injection guards`

---

## phase 7: polish, verify, deploy, audit

### T19 accessibility and lighthouse `[ ]`
- scope: run lighthouse on production build; fix aria labels, focus order, contrast, targets
- acceptance: accessibility >= 95, real scores recorded in `README.md`
- commit: `fix: accessibility to lighthouse 95+`

### T20 full verification `[ ]`
- scope: run all tests and lint; scan working tree and git history for secrets; grep for forbidden patterns (`[messages]` in deps, mongoose callbacks, index keys, `useNewUrlParser`, `firebase.auth()`)
- acceptance: clean report, all checks in `project-rules.md` section 14 pass
- commit: `chore: verification pass`

### T21 deploy `[ ]`
- scope: server on render or railway, client on vercel, env vars documented in `README.md`, cors origin from env, deployed domain added to firebase authorized domains
- acceptance:
  - live url: login and chat work in 2 browsers
  - `README.md` has deploy steps and live url
- commit: `docs: deployment guide`

### T22 audit and docs `[ ]`
- scope: finalize `AI_FAILURE_AUDIT.md` from real incidents; update this file with final status
- acceptance:
  - every entry has failing prompt, wrong output, root cause, corrected diff
  - only real incidents
  - the 5 watch-list patterns checked off or marked "not encountered"
- commit: `docs: ai failure audit`

---

## requirement traceability

| requirement (slides) | task |
|---|---|
| pure useReducer + split context | T03 |
| zero-effect derived pagination, `_id` keys | T04, T05 |
| scroll-snap + `IntersectionObserver` reels | T10 |
| mongoose 8 atomic `$inc` | T09 |
| idempotent endorse, unique index, 409 | T08, T09 |
| telemetry hud + marquee + reduced motion | T11 |
| derived filtering + `AbortController` | T12 |
| firebase v10+ modular auth | T06 |
| `verifyFirebaseToken`, 401 | T07, T13 |
| change streams with error recovery | T14 |
| leak-free websocket, exactly 1 connection | T15 |
| multi-room chat, `@container` drawer, 44px, 4.5:1 | T16 |
| webmcp tools + consent gate + unregister | T17 |
| `llms.txt`, `robots.txt`, injection defense | T18 |
| lighthouse a11y >= 95 | T19 |
| no committed secrets (-20 pts) | T01, T20 |
| live deploy | T21 |
| `AI_FAILURE_AUDIT.md` (15%) | T22 + ongoing |

---

## ongoing (every task)

- log any wrong ai output in `AI_FAILURE_AUDIT.md` the moment it happens
- `git status` + `git diff --staged` before each commit, check for secrets
- tick the task status in this file in the same commit

## risks

| risk | mitigation |
|---|---|
| change streams fail on local mongodb | use atlas replica set (M1) |
| webmcp api shape differs from slides or `navigator.modelContext` missing in browser | verify api first, keep guard, test with mock |
| slide inconsistencies (endorse path, homework numbers) | decide in M5, refer to projects by name |
| secret committed by mistake | `.gitignore` in T01, secret scan in T20 |
| agent uses legacy patterns | `project-rules.md` section 11, log in audit |
