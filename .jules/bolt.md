## 2024-05-23 - DOM Recycling vs Rebuilding
**Learning:** Rebuilding the entire DOM for a 7x7 grid on every state change is noticeably inefficient, even if "fast enough" for modern browsers. It causes layout thrashing and garbage collection spikes.
**Action:** For grid-based games, always separate grid creation (structure) from view updates (state). Use event delegation on the container instead of listeners on individual cells to reduce memory usage.

## 2024-05-23 - Event Delegation in Vanilla JS
**Learning:** Attaching click listeners to 49 cells creates 49 function instances.
**Action:** One listener on the parent using `e.target.closest('.cell')` is cleaner and more performant.
