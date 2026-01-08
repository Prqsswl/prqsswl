## 2024-05-23 - Go Game DOM Optimization
**Learning:** The `setupGoGame` function was rebuilding the entire DOM board (49 cells + listeners) on every move, despite Memory suggesting it used "DOM recycling". The code is the source of truth; sometimes memories describe an ideal state or a past version.
**Action:** Always verify "architectural facts" in Memory against the actual code. When optimizing, separating DOM creation (init) from DOM updates (render) is a high-value pattern for interactive elements.
