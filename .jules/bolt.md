## 2024-05-23 - DOM Recycling in Game Loop
**Learning:** In vanilla JS game loops (like the Go board), clearing `innerHTML` and rebuilding the DOM on every frame/move is a major performance anti-pattern.
**Action:** Use DOM recycling: create elements once, then update their classes/attributes in the render loop. Also, use event delegation on the container instead of listeners on every cell.