# lab 5, sprint 1: #JusticeForHimassTanVuu evidence dashboard shell

uit s3t lab 5, sprint 1 (in-class). frontend only: split context + derived pagination in a responsive dashboard shell.
runs on local seed data. no database, pusher or firebase needed yet.

- author: `<your name> - <student id>`
- course: `<course code>`, uit - vnu-hcm

---

## scope

| exercise | deliverable |
|---|---|
| 0.1 pure useReducer + split context | `src/context/AppProvider.jsx` |
| 0.2 zero-effect pagination + responsive layout | `src/components/EvidenceGrid.jsx` |
| sprint 1 | dashboard shell combining both, with `ThemeToggle` |

context: technical evidence archive ui for vietnamese pubg players himass and tanvuu after the krafton ban. evidence items are sample data (`src/data`).

---

## what is built

**split context**
- pure `appReducer(state, action)`: no side effects
- `AppStateContext` (read-only state) and `AppDispatchContext` (dispatch only)
- state: `theme`, `activeRoom`, `evidenceList`, `filterTag`, `currentPage`, `pageSize`
- hooks: `useAppState()`, `useAppDispatch()`
- one effect only: `dataset.theme` sync on `[state.theme]`

**derived pagination (zero extra useEffect)**
- filter by tag and slice by page during render with `useMemo`
- `totalPages = Math.ceil(items.length / pageSize) || 1`
- stable `key={item._id}`
- empty state and out-of-range page handled

**responsive shell**
- `100dvh` layout, `@container` queries, no rigid fixed-width containers
- 44x44px touch targets
- `ThemeToggle` does not re-render on page change

---

## tech stack

React 19, Vite, Tailwind CSS, lucide-react, Vitest, and Testing Library. The server scaffold uses Express 5, Mongoose 8, CORS, dotenv, and Supertest.

---

## project structure

```
lab5/
├── project-rules.md
├── TASK_DECOMPOSITION.md
├── AI_FAILURE_AUDIT.md
├── .env.example
├── src/
│   ├── context/AppProvider.jsx
│   ├── components/
│   │   ├── EvidenceGrid.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/               sample evidence items
│   └── App.jsx
└── server/                 scaffold only, not used in sprint 1
```

---

## getting started

```bash
git clone https://github.com/shinjo124/WebLab05.git
cd WebLab05
npm ci
npm run dev        # http://localhost:5173

# In a second terminal, start the optional server scaffold:
npm run server     # http://localhost:3001/api/health

# Checks:
npm test
npm run lint
npm run build
```

No `.env` is needed for the current local seed-data dashboard or the health endpoint. The server does not yet connect to MongoDB. `.env.example` lists placeholders for later integrations; do not commit credentials.

---

## verification checklist

| check | how | result |
|---|---|---|
| reducer actions and dashboard tests | `npm test` | 14 tests passed on the latest check |
| no `useEffect` slicing or stored slices | code review of `EvidenceGrid.jsx` | `[x]` |
| stable `_id` keys, no console key warnings | browser console | `[ ]` |
| `ThemeToggle` idle on page change | automated render test | `[x]` (DevTools Profiler check pending) |
| dispatch-only component idle on data change | react devtools profiler | `[ ]` |
| empty filter shows empty state | manual | `[ ]` |
| layout works at mobile width, targets >= 44px | devtools responsive mode | `[ ]` |
| at least 2 atomic commits | `git log --oneline` | `[x]` |

tick each box only after checking it for real.

---

## commits (sprint 1)

```
chore: init lab5 repo
chore: scaffold client and server
feat: add split application contexts
feat: add paginated evidence grid
feat: connect responsive dashboard shell
```

---

## documentation

- [`project-rules.md`](./project-rules.md): engineering rules
- [`TASK_DECOMPOSITION.md`](./TASK_DECOMPOSITION.md): tasks T01-T05 cover this sprint
- [`AI_FAILURE_AUDIT.md`](./AI_FAILURE_AUDIT.md): ai mistakes found while building, with root cause and fix

---

## not in sprint 1

The server currently exposes only `GET /api/health`. Reels, database-backed APIs, Firebase authentication, Pusher chat, and WebMCP tools are planned for later tasks.

## license

coursework for uit - vnu-hcm.
