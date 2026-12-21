Build a single hero section for a fictional tea house called Larkspur with React 19, Tailwind CSS v4 and an EN / 中文 switch in the top-right corner.

## Scene and scale

Reference viewport 1440×900. Container max-width 1120px, padding 32px.

## Global styles

Background #f6f1e7, text #1f1a14, body copy #4a4036 at 18px / 1.6. Headings use Georgia 400.

## Hero

- Layout: h1 at 88px, line-height 1, letter-spacing -0.02em; paragraph 24px below, max-width 560px.
- Image: 16:9 block, 16px radius, 40px below the paragraph.
- Motion: h1 and paragraph rise 24px and fade in over 600ms.

## Language (EN / 中文)

Two buttons with data-lang="en" and data-lang="zh", 999px radius, default en, stored in localStorage.lang.

## Reduced motion / fallback

With prefers-reduced-motion: reduce, animation is none and all 3 elements show at full opacity.

## Design constraints

- No shadows.
- No gradients.
- One serif family only.

## Acceptance check

- At 1440×900 the h1 sits on one line.
- At 390×844 nothing scrolls sideways.
