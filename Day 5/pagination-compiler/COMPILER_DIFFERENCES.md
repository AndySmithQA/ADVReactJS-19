# Pagination Compiler vs. Original

How the SWC-powered `pagination-compiler` differs from `pagination`.

## Tooling differences
- **Compiler plugin**: Uses `@vitejs/plugin-react-swc` in `vite.config.js`; original uses `@vitejs/plugin-react` (Babel-based).
- **Dependencies**: `package.json` adds `@vitejs/plugin-react-swc`; React and React DOM versions remain 19.x.
- **Build/transforms**: SWC handles JSX transforms and HMR; the original relies on Vite’s default React plugin stack.

## Application code parity
- React 19 features unchanged:
  - `use()` + Suspense for initial fetch of posts (`src/App.jsx`, `src/main.jsx`).
  - `useOptimistic` for snappy page highlight and `useState` for committed page (`src/App.jsx`).
- Pagination UI stays controlled via props; posts render logic identical.
- Styling (`src/index.css`) copied as-is.

## Project layout
- Same `src/` and `public/` structure; components and CSS mirror the original app.

## How to run (compiler build)
1) From `Day 5/pagination-compiler`: `npm install`
2) `npm run dev`

## Why the compiler build
- Bundles the SWC compiler with Vite for faster dev/build while keeping the React 19 feature set intact.
