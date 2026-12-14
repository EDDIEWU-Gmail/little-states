# Little States

[Live gallery](https://eddiewu-gmail.github.io/little-states/) · [简体中文](README.md) · [Download the full library](dist/assets/little-states-complete.zip?raw=true) · [Artwork license and credit](dist/assets/ATTRIBUTION.md#attribution-and-reuse)

Little States is a hand-drawn illustration library for product interfaces. It covers empty content, loading, errors, permissions, and feedback, alongside situations specific to documents, screen capture, to-do lists, and clocks.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="dist/social.png">
  <img src="docs/cover.gif" alt="Little States · Documents, search and a paused timer" width="1200">
</picture>


## Illustrations and formats

The library covers **120 distinct scenarios**. Two themes and five formats per scene give you 1,200 files in total. Every illustration comes in both light and dark themes on a transparent 16:9 canvas.

| Format | Dimensions | Use |
| --- | --- | --- |
| Still SVG | 192 × 108 | Editable, scalable artwork |
| PNG | 768 × 432 | Still images and design mockups |
| Animated SVG | 192 × 108 | Scalable animation with reduced-motion support |
| Animated WebP and GIF | 384 × 216 | Raster animation at 6 FPS with a 3-second loop |

| Product | Scenarios |
| --- | ---: |
| Shared | 59 |
| To-do | 18 |
| Capture | 17 |
| Documents | 13 |
| Clocks | 13 |

## Browse and use

- **Web gallery.** Search and filter by product, switch between English and Chinese, preview light and dark themes, and toggle animation. Visit the [live gallery](https://eddiewu-gmail.github.io/little-states/).
- **Offline gallery.** Extract the full library and open its `index.html`. The ZIP also includes a CSV index, a JSON catalog, and contact sheets for both themes.
- **Individual files.** Browse the [artwork folders](dist/assets) by theme and format. Filenames match the `id` field in the [catalog](dist/catalog.json). When embedding animated WebP or GIF, use the matching still asset for users who request reduced motion.

To run the gallery locally, use this command from the repository root and open `http://127.0.0.1:8773/`.

```sh
python3 -m http.server 8773 --bind 127.0.0.1 --directory dist
```

## Try a scene

Open [No search results](https://eddiewu-gmail.github.io/little-states/#scene/no-search-results) in the live gallery. Use **In context** to compare three sample interfaces. On the web, **Copy link** opens this illustration directly. Local server links only work on your device. **Copy SVG** follows the selected format, using the animated SVG for WebP or GIF and the still SVG for PNG. **Copy credit** assumes the original is unchanged. Describe your edits if you adapt the artwork.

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
