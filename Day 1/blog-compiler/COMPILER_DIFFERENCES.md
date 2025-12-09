# Blog Compiler vs. Non-Compiler App

This notes the differences between the SWC-powered `blog-compiler` app and the original `blog` app.

## Tooling differences
- **Compiler plugin**: `blog-compiler` uses `@vitejs/plugin-react-swc` (SWC) in `vite.config.js`; the original uses `@vitejs/plugin-react` (Babel-based) when scaffolding via Vite defaults.
- **Dependencies**: `blog-compiler/package.json` includes `@vitejs/plugin-react-swc`; the original does not. React and React DOM versions match (19.x).
- **Build/transforms**: SWC performs JSX/TS transforms and fast dev HMR; the original relies on Vite’s default React plugin stack.

## Application code parity
- React 19 features (`useActionState`, `useOptimistic`, `useFormStatus`) remain the same across both apps. Components (`Home`, `Blogs`, `Navbar`, `SubmitButton`) are functionally identical.
- Styling and layout (`App.css`) are carried over unchanged.

## Project layout
- Same structure under `src/` and `data/`; both use `json-server` with `data/db.json` and the same startup command file `data/commandToRunJsonServer`.

## How to run (compiler app)
1) Start API: `npx json-server --watch data\db.json --port 8000`
2) Dev server: `npm install`; `npm run dev`

## Why use the compiler build
- Faster dev refresh and build times via SWC.
- Keeps the compiler bundled with Vite, matching the requirement to “include the compiler as part of the Vite install.”
