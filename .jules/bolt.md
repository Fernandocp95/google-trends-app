## 2026-05-23 - AI Streaming Render Bottleneck
**Learning:** Components subscribing to AI streaming (e.g., `useCompletion`) trigger rapid, continuous re-renders. If these components contain child components with randomized or computed data (like charts generating mock data), it causes erratic UI behavior (wiggling charts) and excessive CPU overhead during the entire streaming process.
**Action:** Always memoize (`React.memo`) expensive or data-generating child components inside views that handle AI streaming to isolate the rapid re-render cycles.
