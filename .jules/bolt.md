## 2025-05-23 - [Lazy Load Images]
**Learning:** In raw static sites without a bundler or image optimization pipeline, switching from `background-image` divs to native `<img>` tags with `loading="lazy"` is a high-impact, low-complexity win. It also improves accessibility by enabling `alt` text.
**Action:** Always prefer `<img>` with `object-fit: cover` over `background-image: url(...)` for content images to leverage native browser lazy loading.
