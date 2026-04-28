## 2024-04-28 - Rapid Re-renders with AI Streaming
**Learning:** Components subscribing to AI streaming (e.g., `useCompletion`) trigger rapid state updates, causing heavy performance bottlenecks and visual "wiggling" if child components generating random mock data are unmemoized.
**Action:** Always wrap heavy or randomly-generated child components (like `TrendChart` using Recharts) with `React.memo` and internal data with `useMemo` when rendering near AI streaming components.
