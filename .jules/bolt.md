## 2026-04-05 - Prevent unexpected UI wiggles caused by unmemoized random data generation
**Learning:** Generating mock or randomized data directly within the render flow of a child component (without memoization) causes the component's output to visibly wiggle or jump every time the parent component re-renders (e.g. from state updates like modal opening/closing).
**Action:** Always wrap data generation functions that produce random output in `useMemo` and wrap child components that rely on such data in `React.memo` to decouple their rendering from irrelevant parent state changes.

## 2024-04-05 - Avoid UI Wiggles during AI Stream
**Learning:** Components that stream data into their state rapidly (e.g., using `useCompletion`) cause unmemoized child components and unmemoized heavy lists to repeatedly re-render. This causes visual stutters (or "wiggles", if randomized generation is tied to the render loop) and wastes CPU cycles for unchanged static data.
**Action:** Extract static lists outside the component body. Wrap rendering functions that generate large element lists into `useMemo`, ensuring callbacks are stable via `useCallback` to prevent continuous UI jank during async text streaming.
