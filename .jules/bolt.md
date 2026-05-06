## 2024-05-06 - [AI Streaming UI Updates]
**Learning:** Components subscribing to AI streaming output (like `useCompletion`) trigger rapid re-renders. Expensive child components or those that perform random calculations in their render (like Recharts visualizations with un-memoized data) will experience performance bottlenecks and visual glitches (e.g., "wiggling").
**Action:** Use `React.memo` for the component and `useMemo` for derived data or configurations to prevent rapid re-calculation and re-renders during the stream.
