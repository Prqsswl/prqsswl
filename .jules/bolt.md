## 2026-01-23 - DOM Thrashing in Render Loops
**Learning:** The application heavily relies on raw DOM manipulation in `src/js/app.js`. Rendering functions (`renderTimeline`, `renderBoard`, etc.) were appending elements directly to the DOM inside loops, triggering multiple reflows/repaints.
**Action:** Always look for `container.appendChild()` inside loops. Use `DocumentFragment` to batch these insertions into a single reflow. This is a high-impact, low-risk optimization for this specific architecture.
