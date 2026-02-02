# BOLT'S JOURNAL ⚡

## 2025-05-18 - Initial Setup
**Learning:** Performance optimization requires a baseline.
**Action:** Always verify functionality before and after optimization.

## 2025-05-18 - Batch DOM Insertion
**Learning:** `DocumentFragment` is a safe and standard way to batch DOM insertions, preventing layout thrashing during list rendering.
**Action:** Apply `DocumentFragment` when creating multiple DOM elements in a loop before appending to the document.
