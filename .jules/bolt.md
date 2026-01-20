## 2025-05-22 - DOM Thrashing in Render Functions
**Learning:** The application performed direct DOM updates inside loops (e.g., `container.appendChild(div)`), causing unnecessary layout thrashing (N reflows).
**Action:** Implemented `DocumentFragment` to batch DOM insertions, reducing the operation to a single reflow per list render. This is especially critical for the Go board which rebuilds frequently.
