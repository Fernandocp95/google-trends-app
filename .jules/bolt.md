
## 2024-05-28 - Unintended Chart Data Wiggling Due to AI Streaming
**Learning:** The `ai/react` SDK's `useCompletion` hook streams text chunk by chunk, triggering rapid and frequent state updates (and therefore re-renders) in the component hosting it. If child components with generated data (especially random or mock data like in `TrendChart`) are not properly memoized (`React.memo` and `useMemo` for data), they will re-render and re-calculate their data on every single streaming chunk, causing jarring UI glitches (like charts constantly wiggling).
**Action:** Always wrap data generation in `useMemo` and consider `React.memo` for components rendered alongside or as children of components handling real-time streaming operations like `useCompletion`.
