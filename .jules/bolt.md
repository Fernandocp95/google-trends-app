## 2025-05-01 - Prevent wiggling TrendChart
**Learning:** Recharts visualizations when combined with AI streaming components (`useCompletion` from `ai/react`) can cause significant performance and UI glitches (wiggling) due to parent re-rendering rapidly.
**Action:** Always memoize expensive child components like Recharts charts with `React.memo` and `useMemo` for derived data if they do not need to update every frame during an AI text stream.
