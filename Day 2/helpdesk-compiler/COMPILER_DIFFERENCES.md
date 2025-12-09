# Helpdesk Compiler vs. Original Helpdesk

This documents how the SWC-powered `helpdesk-compiler` app differs from the original `helpdesk` app.

## Tooling differences
- **Compiler plugin**: `helpdesk-compiler` uses `@vitejs/plugin-react-swc` in `vite.config.js`; the original uses `@vitejs/plugin-react` (Babel-based).
- **Dependencies**: `helpdesk-compiler/package.json` includes `@vitejs/plugin-react-swc`; React, React DOM, and `react-router-dom` versions match the original (19.x, router 7.x).
- **Build/transforms**: SWC handles JSX/TS transforms and fast HMR; the original relies on the default Vite React plugin stack.

## Application code parity
- React 19 features are retained as-is:
  - `use()` for data loaders in `src/pages/tickets/Tickets.jsx` and `TicketDetails.jsx`.
  - `useActionState` + `useFormStatus` for the contact form and submit button (`src/pages/help/Contact.jsx`, `src/components/SubmitButton.jsx`).
- Routing/layout structure, styling, and data loading logic are identical to the original app.

## Project layout
- Same `src/`, `public/`, and `data/` structure; `data/db.json` is identical.

## How to run (compiler build)
1) Start the API: `npx json-server --watch data\db.json --port 4000`
2) Install deps and start dev server: `npm install`; `npm run dev`

## Why the compiler build
- Faster dev/build via SWC while keeping the React 19 patterns unchanged.
- Meets the requirement to bundle the compiler as part of the Vite install.
