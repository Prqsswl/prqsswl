## 2024-05-22 - DOM Batching Optimization
**Learning:** Identified rendering functions (`renderTimeline`, `renderCharacters`, etc.) directly appending elements to the DOM inside loops. This triggers a reflow for every item.
**Action:** Implemented `DocumentFragment` to batch appends into a single DOM update per section, reducing layout thrashing.
