## 2024-05-11 - AI Streaming React Re-renders
**Learning:** Components subscribing to AI streaming (e.g., `useCompletion`) trigger rapid re-renders on every streamed chunk. If expensive child components like Recharts charts or components generating random mock data are not memoized, it leads to severe visual glitches (wiggling charts) and CPU overhead.
**Action:** Always wrap expensive child components of AI streaming interfaces in `React.memo` and memoize their props and internal calculations with `useMemo` or `useCallback`.
