# Protected Auth Compiler vs. Original

This notes how the SWC-powered `protected-complete-compiler/auth` app differs from the original `protected-complete/auth` app.

## Tooling differences
- **Compiler plugin**: Uses `@vitejs/plugin-react-swc` in `vite.config.js`; original uses `@vitejs/plugin-react` (Babel-based).
- **Dependencies**: `package.json` adds `@vitejs/plugin-react-swc`; React 19 and `react-router-dom` versions stay the same.
- **Build/transforms**: SWC handles JSX/TS transforms and HMR; the original relies on Vite’s default React plugin stack.

## Application code parity
- React 19 features are unchanged:
  - `useActionState` drives login form submission and error state (`src/pages/Login.jsx`).
  - `useFormStatus` provides pending/disabled state for submit (`src/components/SubmitButton.jsx`).
- Routing, auth context, protected routes, and UI structure mirror the original (`AuthWrapper`, `RenderRoutes`, `RenderMenu`).

## Project layout
- Same structure under `auth/src` with pages, auth context, structure components, and shared styles. Assets like `react.png` copied over.

## How to run (compiler build)
1) From `Day 2/protected-complete-compiler/auth`: `npm install`
2) Start dev server: `npm run dev`

## Why the compiler build
- Keeps React 19 feature usage intact while bundling the SWC compiler into the Vite toolchain for faster dev/build cycles.
