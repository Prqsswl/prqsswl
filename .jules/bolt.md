## 2024-05-23 - [Go Game Optimization]
**Learning:** The Go game was rebuilding the entire DOM tree (49 nodes) and re-attaching 49 event listeners on every single move.
**Action:** Refactored to use event delegation (1 listener) and DOM recycling (only updating CSS classes). This eliminates layout thrashing and memory churn.
