
## 2024-04-26 - AI Stream Causes Rechart Wiggles
**Learning:** Components subscribing to AI streaming output (`useCompletion`) trigger rapid re-renders. When child components like Recharts generate random mock data on render, it causes the chart to "wiggle" constantly and wastes CPU.
**Action:** Always wrap expensive child components of streaming parents in `React.memo` and memoize their data generation with `useMemo`.
