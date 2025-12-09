# React 19 Upgrades – flowers-complete

## What Changed
- **Data fetching with `use()`**: `App.jsx` now uses React 19’s `use()` to read the product data promise directly. A module-level `itemsPromise` avoids recreating fetches.
- **Suspense boundary**: `main.jsx` wraps `<App />` in `<Suspense>` with a loading fallback so `use()` can suspend cleanly.
- **Form Actions + `useActionState`**: `CheckoutPage.jsx` now submits via a form `action` bound to an async action function. Validation and success/error messaging are returned from the action.
- **`useFormStatus`**: New reusable `SubmitButton` shows pending state and disables itself automatically during submission.
- **Checkout UX**: Added name/email/address collection with inline validation, success/error feedback, and a non-blocking simulated processing delay.

## Files Touched
- `src/App.jsx` — replaced `useEffect`/`useState` fetch with `use()` + shared promise.
- `src/main.jsx` — added `Suspense` fallback for loading state.
- `src/pages/CheckoutPage.jsx` — added form action with `useActionState`, inline validation, and success/error messaging; removed alert.
- `src/pages/CheckoutPage.module.css` — styles for the new checkout form and feedback.
- `src/components/SubmitButton.jsx` — new button using `useFormStatus` for pending state.

## How to Test
1. `npm run dev`
2. Add items to the cart from **Shop**.
3. Go to **Checkout**:
   - Confirm items render while data loads via Suspense fallback.
   - Submit without email/address → see validation error.
   - Submit with details → see success message and pending state on the button.

## React 19 Features Demonstrated
- `use()` for async data reading with Suspense.
- Form Actions with `useActionState` for async submits and returned state.
- `useFormStatus` for declarative pending/disabled button states.

## Notes
- The shared `itemsPromise` keeps data fetching stable across renders.
- The checkout action currently simulates processing with a short delay; replace with real API calls as needed.
