## 2026-04-09 - Avoid Re-generating Random Data in Recharts
**Learning:** `Recharts` graphs will recalculate entirely if their data prop is randomly generated during renders. When the parent component re-renders (like when dealing with state updates during an AI stream generation), this causes a distracting "wiggle" effect as `Math.random()` recomputes points.
**Action:** Always memoize random data generation using `useMemo`, and wrap presentation chart components in `React.memo()` to prevent unnecessary and unappealing re-renders triggered by unrelated parent state updates.
## 2026-04-09 - useCompletion streaming causes rapid re-renders
**Learning:** `useCompletion` from `ai/react` streams the API response via its `completion` state. If this hook is used within a heavy component, the entire component (and its children) will re-render extremely rapidly (multiple times a second) as the text streams in.
**Action:** Extract static constants and pure helper functions outside the component to avoid recreating them. Use `useMemo` to cache large chunks of UI (e.g. lists/cards) that do not depend on the `completion` state, and wrap callback functions passed to them in `useCallback`.
