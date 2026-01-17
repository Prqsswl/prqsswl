## 2025-05-22 - Static Site DOM Thrashing
**Learning:** In vanilla JS apps without a framework, simple game loops often default to `innerHTML = ''` for state updates. This destroys/recreates DOM nodes unnecessarily, causing layout thrashing and removing event listeners.
**Action:** Always check for `innerHTML` clearing in `render` loops. Refactor to `create` (once) and `update` (content only) phases, and use event delegation.
