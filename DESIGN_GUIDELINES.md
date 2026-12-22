# Artwork guide

## Start with the UI state

Describe what happened and what the user can do next. Then choose one object or group of objects to convey that state. Count each scene once across colors, file formats, and variations in wording.

| Scene | Main subject | Example copy and action |
| --- | --- | --- |
| [No documents](dist/assets/light/svg/no-documents.svg) | Paper and pencil | No documents yet · New document |
| [No search results](dist/assets/light/svg/no-search-results.svg) | A dash inside a magnifying glass | Try another keyword · Clear search |
| [Timer paused](dist/assets/light/svg/timer-paused.svg) | Stopwatch with a pause symbol | Timer paused · Resume |

## Drawing and motion

- Use a transparent canvas with `viewBox="0 0 192 108"`. Center the subject visually and leave room for shadows and motion. Check legibility and clipping at 160 × 90 and 192 × 108.
- Use a 1.55-unit stroke with round caps and joins. Slight variations in the outline are welcome. Reserve small symbols for essential details. Keep headings, descriptions, and actions in the surrounding UI.
- Match geometry across themes. Use `#292927` for strokes, `#EBEBE8` for fills, and `#FAFAF8` for paper in light mode. In dark mode, use `#E8E6E1`, `#363633`, and `#242423` respectively.
- Give each SVG a short title and a meaningful description. Use local paths and shapes. Exclude scripts, external images, fonts, and remote references. Use empty alt text for decorative images when adjacent copy conveys the full meaning.
- Loop 18 frames over three seconds at 6 fps. Animate a single detail, such as a pencil tap or a second hand stopping. Check the transition back to the first frame. Animated SVGs should show a still frame under `prefers-reduced-motion: reduce`. Provide a matching still image for raster animations.

## Files and catalog

Supply these five files in each of `dist/assets/light/` and `dist/assets/dark/`. Use lowercase English IDs with hyphens, such as `no-documents`.

| Folder | Extension | Dimensions |
| --- | --- | --- |
| svg | .svg | 192 × 108 |
| png | .png | 768 × 432 |
| animated-svg | .svg | 192 × 108 |
| animated-webp | .webp | 384 × 216 |
| animated-gif | .gif | 384 × 216 |

Copy a similar entry in [catalog.json](dist/catalog.json). Assign a stable `id` and the next consecutive `number`. Provide the English title and description in `en` and `descriptionEn`, Chinese text in `name`, `category`, `product`, `scenario`, and `action`, and animation details in `motion`. Leave `action` empty when no action applies. Compare scale and stroke weight with neighboring scenes on both contact sheets.
