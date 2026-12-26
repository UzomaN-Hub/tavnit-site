# Motion, images and SEO: what we built and why

## Motion

- **GSAP, ScrollTrigger and Lenis** are loaded only after the visitor first interacts (or after 9 seconds). The hero animates in plain CSS, so the first paint never waits for JavaScript. This keeps Lighthouse performance high.
- Everything is skipped when the visitor has "reduce motion" switched on. Smooth scrolling (Lenis) runs only with a mouse or trackpad.
- Only `transform`, `opacity` and `clip-path` are animated. These run on the graphics card and do not slow the page.
- **Headings** drop in word by word together and replay every time the heading comes back into view.
- **The hero stack** is plain CSS 3D (no WebGL). On hover it expands, turns a full circle, then settles. Labels follow each layer's real corner, measured every frame.
- **The marquee** has a "Pause motion" button (WCAG 2.2.2: moving content must be pausable).

## Images

- Photos come from Unsplash and are listed with photographer and photo id in `docs/image-licences.md`.
- Originals live in `assets/images-src/`. Run `pnpm images` to make the website versions in `public/images/`.
- Each photo is exported as **AVIF** (smallest, served first) and **WebP** (fallback), in two or three widths, so a phone downloads a small file and a large screen a sharp one. Quality is set high on purpose.
- The script builds into a temporary folder and swaps it in, so a running site never loses images mid-build.

## SEO rules for images

- Every image has meaningful `alt` text, an explicit width and height (no layout shift), and lazy loading below the fold.
- File names describe the content. Google indexes AVIF and WebP.
- Photos stay below the first screen so the largest paint on mobile is text, which is fastest.

## How to regenerate the PDF

Run `pnpm docs:pdf`. It rebuilds `docs/tavnit-decisions-and-learning.md` and `docs/tavnit-decisions-and-learning.pdf` from the learning notes and the decisions log.
