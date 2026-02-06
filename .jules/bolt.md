## 2025-05-23 - DOM Manipulation in Raw Static Site
**Learning:** This codebase is a raw static site without a framework or build system. Heavy DOM manipulations in rendering loops (`app.js`) directly impact layout performance (thrashing) as there is no Virtual DOM or batching mechanism provided by a library.
**Action:** When optimizing rendering in this architecture, always manually use `DocumentFragment` to batch DOM appends.
