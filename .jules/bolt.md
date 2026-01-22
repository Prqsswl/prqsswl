## 2024-05-22 - [Vanilla JS DOM Thrashing]
**Learning:** The codebase relies on raw DOM manipulation in `src/js/app.js` without a framework. Using `appendChild` directly inside loops triggers a layout/reflow for every item, creating a significant bottleneck for list rendering (Timeline, Characters, Chapters).
**Action:** Always use `DocumentFragment` when rendering lists or collections in this project to batch DOM insertions into a single reflow.
