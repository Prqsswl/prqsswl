## 2026-02-04 - Vanilla JS DOM Batching
**Learning:** The codebase relied on direct `appendChild` calls inside loops for rendering lists (Timeline, Characters, Board), which can cause layout thrashing.
**Action:** Implemented `DocumentFragment` to batch DOM nodes in memory before a single append to the live DOM, ensuring minimal reflows.
