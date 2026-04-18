## 2025-04-18 - Vercel AI SDK Re-rendering Pitfall
**Learning:** Components using `useCompletion` from `ai/react` will trigger extremely frequent re-renders of their parent and all child components due to state updates on every text chunk stream.
**Action:** When working with the Vercel AI SDK, actively look for static or heavily computed child components within the streaming scope and defensively wrap them with `React.memo()`. Likewise, memoize any random/volatile data generation to avoid UI jitter.
