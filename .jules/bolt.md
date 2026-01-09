## 2024-05-22 - Persistent DOM for Go Game
**Learning:** Even in small interactive elements (7x7 grid), full DOM re-rendering is a noticeable pattern that should be avoided. Replacing `innerHTML = ''` with persistent elements and class toggling simplifies state management and improves potential performance, especially on low-end devices.
**Action:** When working with grid-based games or visualizations, always prefer updating existing DOM nodes over rebuilding them.
