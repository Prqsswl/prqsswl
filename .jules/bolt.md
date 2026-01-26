## 2025-05-23 - Batch DOM Rendering
**Learning:** The application was appending elements to the DOM in loops, causing multiple reflows.
**Action:** Implemented `DocumentFragment` to batch insertions, reducing layout thrashing.
