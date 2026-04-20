## 2024-05-18 - Prevent rapid re-renders during AI streaming
**Learning:** The `ai/react` SDK 'useCompletion' hook causes rapid, continuous re-renders of the host component during text streaming. Any expensive or randomized child components (like Recharts visualizations) will re-render frequently, causing severe performance degradation and visual glitches.
**Action:** Always extract static data outside components and aggressively use `React.memo` and `useMemo` on child components (especially charts/visualizations) when they are siblings to AI streaming hooks.

## 2026-04-20 - Prevent unnecessary re-renders in list items
**Learning:** When passing functions to list items rendered in a map, always wrap the callback function in `useCallback` and the component rendering the item in `React.memo`. Without this, list items re-render every time the parent component state changes.
**Action:** Use `useCallback` to preserve callback identities and `React.memo` to prevent unnecessary component re-renders.
