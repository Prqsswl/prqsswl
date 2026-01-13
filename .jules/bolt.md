## 2024-05-23 - Go Game DOM Thrashing
**Learning:** The Go game rebuilds the entire board DOM (49 cells + listeners) on every single move. This causes unnecessary layout thrashing and garbage collection pressure.
**Action:** Separation of concerns: Build the DOM structure once (static grid), and only update the visual state (stones) during gameplay. Use event delegation to reduce event listeners from N (49) to 1.
