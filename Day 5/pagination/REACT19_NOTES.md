# React 19 Updates in Pagination App

- **Data fetching with `use()`:** Posts are fetched once at module scope and read with React 19's `use()` inside `App`, letting Suspense handle the loading lifecycle instead of manual effect/state wiring.
- **Suspense fallback:** `main.jsx` wraps `App` in `Suspense` with a lightweight loading UI to cover the `use()` suspension boundary.
- **Optimistic pagination:** Pagination highlight is driven by `useOptimistic`, so the active page updates instantly while the canonical page state stays in sync.
- **Controlled pagination UI:** `Pagination` is now a controlled component that receives `activePage` and uses buttons (not anchors), avoiding default navigation and keeping focus in-app.

## Files touched
- `src/App.jsx`: Adopted `use()` + `useOptimistic`; removed `useEffect`/manual loading; kept slice-based pagination.
- `src/main.jsx`: Added `Suspense` fallback for the `use()` boundary.
- `src/Pagination.jsx`: Stateless, controlled pagination with buttons and active styling driven by props.
- `src/Posts.jsx`: Simplified to render posts only (loading handled by Suspense).

## Behavioral notes
- Initial render now shows the Suspense fallback until posts load.
- Pagination remains client-side (no API calls per page); optimistic highlighting makes page changes feel instant.
- If the fetch fails, the boundary will surface an error (consider adding an error boundary if desired).
