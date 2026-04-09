## 2026-04-09 - Avoid Re-generating Random Data in Recharts
**Learning:** `Recharts` graphs will recalculate entirely if their data prop is randomly generated during renders. When the parent component re-renders (like when dealing with state updates during an AI stream generation), this causes a distracting "wiggle" effect as `Math.random()` recomputes points.
**Action:** Always memoize random data generation using `useMemo`, and wrap presentation chart components in `React.memo()` to prevent unnecessary and unappealing re-renders triggered by unrelated parent state updates.
