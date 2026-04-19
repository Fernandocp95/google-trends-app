## 2024-05-18 - Prevent rapid re-renders during AI streaming
**Learning:** The `ai/react` SDK 'useCompletion' hook causes rapid, continuous re-renders of the host component during text streaming. Any expensive or randomized child components (like Recharts visualizations) will re-render frequently, causing severe performance degradation and visual glitches.
**Action:** Always extract static data outside components and aggressively use `React.memo` and `useMemo` on child components (especially charts/visualizations) when they are siblings to AI streaming hooks.
