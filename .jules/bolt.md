## 2024-05-23 - DOM Recycling Pattern
**Learning:** In vanilla JS applications like this, recreating DOM elements (even small numbers like 49) on every state update can be a missed optimization opportunity.
**Action:** Always prefer initializing static DOM structures once (e.g., grids, lists) and updating their attributes (classes, visibility) during the render loop. This decouples structure creation from state updates.

## 2024-05-23 - Event Delegation Consistency
**Learning:** Attaching event listeners to individual elements in a grid is fragile and memory-intensive.
**Action:** Use event delegation on the container. Ensure `e.target.closest(selector)` is used to handle clicks on children elements accurately.
