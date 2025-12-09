# React 19 + SWC Compiler Setup (blog-compiler)

This project mirrors the original blog app but ships with the Vite SWC React plugin so the compiler is bundled as part of the toolchain. The core React 19 patterns remain in place.

## React 19 features retained
- `useActionState` to bind an async form action directly to the `<form>` without manual `preventDefault` wiring.
- `useOptimistic` to immediately reflect a newly added blog in the list while the POST request is in-flight.
- `useFormStatus` (from `react-dom`) to disable the submit button and show pending UI automatically during submission.

## Where they live
- `src/components/Home.jsx`: `useOptimistic` and `useActionState` wire up optimistic blog creation and result messaging.
- `src/components/SubmitButton.jsx`: `useFormStatus` drives pending state for the submit control.

## Vite + compiler changes
- `vite.config.js` uses `@vitejs/plugin-react-swc` so SWC handles the JSX/TS transform instead of Babel.
- `package.json` includes `@vitejs/plugin-react-swc` with Vite 7 to keep the compiler inside the Vite toolchain.

## Running the app
1. In one terminal, start the local API: `npx json-server --watch data\db.json --port 8000` (from the project root).
2. In another terminal, install deps and run dev:
   - `npm install`
   - `npm run dev`
3. Add a blog: the list updates optimistically; the button shows pending state while the POST completes.
