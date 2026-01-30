## 2024-05-23 - [Raw DOM Optimization]
**Learning:** In this raw JS architecture (no framework), direct `appendChild` in loops causes significant layout thrashing.
**Action:** Always prefer `DocumentFragment` for batch insertions in `src/js/app.js` rendering functions.
