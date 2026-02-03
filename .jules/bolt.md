## 2025-02-03 - [Vanilla JS DOM Optimization]
**Learning:** This codebase relies on raw DOM manipulation without a Virtual DOM. Direct `appendChild` inside loops causes immediate reflows.
**Action:** Use `DocumentFragment` for all list rendering to batch updates.
