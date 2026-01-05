## 2024-01-05 - Go Game Rendering Optimization
**Learning:** Even in small static sites, repeatedly clearing and rebuilding DOM (e.g., `innerHTML = ''`) for game grids causes unnecessary layout thrashing and event listener proliferation.
**Action:** Use DOM recycling (object pooling) for grids: create cells once, toggle classes/visibility for state updates, and use event delegation for interactions.
