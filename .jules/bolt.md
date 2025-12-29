## 2024-05-23 - DOM Optimization in Vanilla JS Game
**Learning:** In a vanilla JS interactive grid (Go game), clearing `innerHTML` and rebuilding the DOM (49 cells + listeners) on every move is a noticeable inefficiency even for small grids.
**Action:** Implemented the "Create Once, Update Many" pattern. `initBoard` creates the grid structure using `DocumentFragment` once. `renderBoard` only updates class names of existing cells. Event listeners are handled via delegation on the parent container. This reduces DOM thrashing and memory churn from listener recreation.
