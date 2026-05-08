
## 2024-05-08 - AI Streaming Re-render Traps in Next.js
**Learning:** Components subscribing to AI streaming (like `useCompletion` from `ai/react`) trigger rapid, sequential re-renders as text chunks arrive. If these components have heavy children or children that generate random data on render (like unmemoized Recharts components generating mock data), it causes severe performance bottlenecks and visual "wiggling" across the entire AI generation phase.
**Action:** Always wrap child components of AI streaming interfaces in `React.memo` and strictly memoize their data processing/generation using `useMemo` to isolate the rapid re-renders to only the component directly displaying the stream.
