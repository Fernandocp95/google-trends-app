## 2026-04-05 - Prevent unexpected UI wiggles caused by unmemoized random data generation
**Learning:** Generating mock or randomized data directly within the render flow of a child component (without memoization) causes the component's output to visibly wiggle or jump every time the parent component re-renders (e.g. from state updates like modal opening/closing).
**Action:** Always wrap data generation functions that produce random output in `useMemo` and wrap child components that rely on such data in `React.memo` to decouple their rendering from irrelevant parent state changes.
