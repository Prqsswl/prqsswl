## 2026-01-14 - DOM Thrashing in Game Loops
**Learning:** Recreating the entire board (49 cells) on every move caused unnecessary layout recalculations. Separating grid creation from state updates reduced DOM operations from O(N) to O(changes).
**Action:** Always check for 'wipe and rebuild' patterns in render loops, even for small grids.
