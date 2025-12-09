# Flowers Compiler vs. Original

How the SWC-powered `flowers-complete-compiler` differs from `flowers-complete`.

## Tooling differences
- **Compiler plugin**: Uses `@vitejs/plugin-react-swc` in `vite.config.js`; original uses `@vitejs/plugin-react` (Babel-based).
- **Dependencies**: `package.json` adds `@vitejs/plugin-react-swc`; React, React DOM, React Router, and lodash.sum versions are unchanged.
- **Build/transforms**: SWC handles JSX/TS transforms and HMR; original relies on Vite’s default React plugin stack.

## Application code parity
- React 19 features are kept intact:
  - `use()` + Suspense for initial data fetch (`src/App.jsx`, `src/main.jsx`).
  - `useActionState` drives checkout form submission and messaging (`src/pages/CheckoutPage.jsx`).
  - `useFormStatus` powers submit pending state (`src/components/SubmitButton.jsx`).
- Cart context, routing, and UI components match the original (Navbar, ItemCard, CheckoutItem, pages).

## Project layout
- Same `src/`, `public/` structure, CSS modules, and assets (copied `vite.svg`).

## How to run (compiler build)
1) From `Day 4/flowers-complete-compiler`: `npm install`
2) `npm run dev`

## Why the compiler build
- Keeps the React 19 feature set unchanged while bundling the SWC compiler into the Vite toolchain for faster dev/build cycles.
