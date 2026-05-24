
## 2024-05-28 - Unintended Chart Data Wiggling Due to AI Streaming
**Learning:** The `ai/react` SDK's `useCompletion` hook streams text chunk by chunk, triggering rapid and frequent state updates (and therefore re-renders) in the component hosting it. If child components with generated data (especially random or mock data like in `TrendChart`) are not properly memoized (`React.memo` and `useMemo` for data), they will re-render and re-calculate their data on every single streaming chunk, causing jarring UI glitches (like charts constantly wiggling).
**Action:** Always wrap data generation in `useMemo` and consider `React.memo` for components rendered alongside or as children of components handling real-time streaming operations like `useCompletion`.

## 2025-02-23 - Sub-component Isolation for Streaming State Updates
**Learning:** While `React.memo` and `useMemo` can prevent sibling/child re-renders during rapid state updates caused by hooks like `useCompletion` (from `ai/react`), a more robust optimization is to completely extract the streaming hook and its associated UI (like a generation modal) into an isolated sub-component. This physically prevents the parent component and its wider layout from ever experiencing the re-render cycles in the first place.
**Action:** When working with rapid, chunk-by-chunk state updates (like AI streaming), isolate the state and hook execution into the smallest possible discrete component rather than managing it at the layout/page level.
