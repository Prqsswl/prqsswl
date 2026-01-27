## 2025-05-23 - Memory vs Code Discrepancy
**Learning:** The memory stated that rendering functions utilize `DocumentFragment`, but the actual code was using direct DOM appending in loops. This suggests memory might be aspirational or outdated.
**Action:** Trust the code over memory for current implementation state. Always verify "known" facts from memory against the codebase before assuming optimization level.
