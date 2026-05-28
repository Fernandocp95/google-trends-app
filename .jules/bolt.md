## 2024-05-28 - Extracting AI Streaming Hooks

**Learning:** When using the Vercel AI SDK (`useCompletion` or similar streaming hooks) in a React/Next.js application, the hook causes rapid, continuous re-renders of the component as chunks stream in. If this hook is placed in a parent component that also contains heavy child components (like charts rendering pseudo-random data on every render), it causes severe UI thrashing/wiggling and performance degradation.

**Action:** Always extract AI streaming hooks and their immediate associated UI (like Dialogs showing the result) into completely isolated sub-components. This physically prevents the parent and other sibling components from re-rendering on every streamed chunk, which is a cleaner and more robust solution than attempting to wrap every child in `React.memo`.
