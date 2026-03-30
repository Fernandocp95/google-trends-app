
## 2026-03-30 - Random Data in Renders Causes Unnecessary Layout Shifts
**Learning:** Components containing randomly generated data (like mock charts) will visibly recalculate and shift when parent state changes (like opening a modal or dialog) unless the derived data is specifically memoized or stored in state. In `TrendChart`, `Math.random()` caused the charts to twitch every time the article generation dialog toggled or streamed.
**Action:** Use `useMemo` for any non-deterministic inline data generation, or move completely static mock data (like the `trends` array) outside of the React component's scope entirely.
