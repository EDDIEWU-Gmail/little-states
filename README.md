# Little States

**120 hand-drawn illustrations for UI states.**

Empty states, loading screens, errors, permission requests, and feedback. Every illustration comes in light and dark themes, with still and animated versions.

[Browse the gallery](https://eddiewu-gmail.github.io/little-states/) · [Download ZIP](dist/assets/little-states-complete.zip?raw=true) · [Attribution](dist/assets/ATTRIBUTION.md) · [Simplified Chinese](README.zh-CN.md)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="dist/social.png">
  <img src="docs/cover.gif" alt="Little States · Documents, search and a paused timer" width="1200">
</picture>

## Illustrations and formats

The library includes **1,200 files** across 120 scenes, two themes, and five formats. All illustrations use a transparent 16:9 canvas.

| Format | Dimensions | Use |
| --- | --- | --- |
| Still SVG | 192 × 108 | Editable, scalable artwork |
| PNG | 768 × 432 | Still images and design mockups |
| Animated SVG | 192 × 108 | Scalable animation with reduced-motion support |
| Animated WebP | 384 × 216 | Web animations |
| Animated GIF | 384 × 216 | Documentation and presentations |

WebP and GIF files loop every three seconds at 6 fps. Offer the matching still image to people who prefer reduced motion.

| Product | Scenarios |
| --- | ---: |
| Shared | 59 |
| To-do | 18 |
| Capture | 17 |
| Documents | 13 |
| Clocks | 13 |

## Browse and use

- **Web gallery.** Search in English or Chinese, filter by product, and preview both themes with or without motion. The gallery opens in English. Use the language button in the header to switch to Chinese. Your browser remembers your choice.
- **Offline gallery.** Extract the full library and open its `index.html`. The ZIP also includes a CSV index, a JSON catalog, and contact sheets for both themes.
- **Individual files.** Browse the [artwork folders](dist/assets) by theme and format. Filenames match the `id` field in the [catalog](dist/catalog.json).

To run the gallery locally, use this command from the repository root and open `http://127.0.0.1:8773/`.

```sh
python3 -m http.server 8773 --bind 127.0.0.1 --directory dist
```

## Try a scene

Open [No search results](https://eddiewu-gmail.github.io/little-states/#scene/no-search-results) in the live gallery. Choose **In context** in the gallery to see examples in a document list, search results, and a to-do app.

- **Copy SVG** copies the still SVG for PNG and the animated SVG for WebP or GIF.
- **Copy credit** assumes the original is unchanged. Describe your edits if you adapt the artwork.
- **Copy link** copies a direct link to the scene. Local links work only on your device. The offline viewer hides this option.

![Still artwork in light and dark themes](docs/little-states-preview.png)

## Contribute

[Contribution guide](CONTRIBUTING.md) · [Artwork guide](DESIGN_GUIDELINES.md) · [Changelog](CHANGELOG.md) · [Roadmap](ROADMAP.md)

The viewer needs no npm packages. To regenerate previews, the offline ZIP and a clean source archive from the catalog and ten assets per scene, use Node.js 22 or 24 and Python 3.9+.

```sh
npm ci
npm run build
npm test
```

The build uses Sharp for cover layouts and contact sheets. It does not redraw illustrations. See the [publishing guide](PUBLISHING.md) for the release checklist.

## License

© 2026 [Eddie Wu](https://eddiewu.art)

- **Website code and tools** are available under the [MIT License](LICENSE).
- **Illustrations, illustration previews, and catalog content** are available under [CC BY 4.0](dist/assets/LICENSE.txt). Commercial use and adaptations are permitted with appropriate credit, a license link, and a note about modifications. [Attribution example](dist/assets/ATTRIBUTION.md#attribution-and-reuse)
