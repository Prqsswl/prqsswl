## 2026-01-07 - [DOM Recycling in Board Games]
**Learning:** Recreating the entire board DOM (49 cells + stones) on every move is a significant performance anti-pattern even for small grids (7x7). It causes layout thrashing and unnecessary garbage collection.
**Action:** Implement DOM recycling by initializing the grid once and only updating the classes/attributes of existing elements. Use event delegation on the container instead of N event listeners. This separates structural initialization from state updates.
