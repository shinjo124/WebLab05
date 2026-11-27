# lab 5, sprint 1: evidence dashboard shell

uit s3t lab 5, frontend only. split context + derived pagination in a responsive dashboard, on local seed data. no database, pusher or firebase yet.

- Cao Phan Lâm - 24520926

## what is built

- **split context:** pure `appReducer`, separate `AppStateContext` and `AppDispatchContext`, hooks `useAppState()` / `useAppDispatch()`, one effect for `dataset.theme`
- **derived pagination:** filter + slice with `useMemo` during render, no `useEffect` slicing, stable `key={item._id}`, empty state handled
- **responsive shell:** `100dvh`, `@container` queries, 44x44px touch targets, `ThemeToggle` does not re-render on page change

stack: React 19, Vite, Tailwind CSS, lucide-react, Vitest, Testing Library. server scaffold: Express 5, Mongoose 8 (not used yet).

## structure

    src/context/AppProvider.jsx
    src/components/EvidenceGrid.jsx, ThemeToggle.jsx
    src/data/            sample evidence items
    server/              scaffold only (GET /api/health)

## run

    git clone https://github.com/shinjo124/WebLab05.git
    cd WebLab05
    npm ci
    npm run dev        # http://localhost:5173
    npm test
    npm run lint
    npm run build

no `.env` needed. optional: `npm run server` for the health endpoint on http://localhost:3001/api/health.

## verification

| check | result |
|---|---|
| `npm test` | 14 passed |
| no `useEffect` slicing | [x] |
| `ThemeToggle` idle on page change | [x] automated test (profiler check pending) |
| no console key warnings | [ ] |
| dispatch-only component idle on data change | [ ] |
| empty filter state | [ ] |
| mobile layout, targets >= 44px | [ ] |
| 2+ atomic commits | [x] |

## docs

[project-rules.md](./project-rules.md) | [TASK_DECOMPOSITION.md](./TASK_DECOMPOSITION.md) (T01-T05) | [AI_FAILURE_AUDIT.md](./AI_FAILURE_AUDIT.md)

coursework for uit - vnu-hcm.