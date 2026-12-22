# Publishing Little States

## Release details

| Field | First release |
| --- | --- |
| Repository | `little-states` |
| Description | 120 hand-drawn illustrations for empty states and product feedback. Light and dark themes, still and animated versions, and a bilingual gallery. |
| Topics | `empty-states`, `illustrations`, `design-resources`, `svg`, `ui-design` |
| Tag | `v2.3.0` |
| Title | Little States v2.3.0 · 120 hand-drawn UI illustrations |
| Notes | [v2.3.0 release notes](docs/release-notes/v2.3.0.md) |
| Attachment | [little-states-complete.zip](dist/assets/little-states-complete.zip) |

## Build and verify

Confirm the rights to redistribute the source artwork and verify the credits. The public credit is **Eddie Wu**. Code uses MIT. Artwork, previews, and catalog content use CC BY 4.0. Keep license notices, the attribution guide, copied credits in `dist/app.js`, both README languages, and release notes in sync.

Run these commands from the repository root with Node.js 22 or 24 and Python 3.9+.

```sh
npm ci
npm run build
npm test
```

The build reads the 1,200 source assets and creates both archives from scratch. To check the catalog, scene numbers, ten files per scene, offline viewer, and license notices independently, run `python3 scripts/check_release.py`.

| File | Purpose |
| --- | --- |
| `.release/little-states-github-source.zip` | Source tree with workflows, excluding local settings and Git history |
| `dist/assets/little-states-complete.zip` | Offline gallery for the website and release attachment |
| [social.png](dist/social.png) | 1200 × 630 social preview for the website or repository |
| [cover.gif](docs/cover.gif) | Animated README cover and release artwork |

## Publish

1. For a new public repository, start from the extracted source archive, including the hidden `.github` directory. Use `main` as the default branch. The original development history included local hosting settings. Ignore rules alone cannot remove them from history.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. A push to `main` verifies and publishes `dist/`. If Pages was configured after the push, run **Deploy GitHub Pages** manually in **Actions**.
3. The deployment adds the canonical URL, GitHub links, absolute social image URL, and sitemap. Local previews omit the repository links. Verify the English default, Chinese switch, search, themes, direct scene links, and both individual and full downloads on the deployed site.
4. Set **About → Website** to the Pages URL and include it in both README languages. Keep the local preview command. Record the release date in the changelog.
5. Under **Releases**, select the version tag, add the release notes, and attach the verified offline ZIP from that version.

## Announcement

> Little States brings together 120 hand-drawn illustrations for everyday UI states. Preview both themes, copy an SVG, or download the offline collection. Artwork is available under CC BY 4.0 with attribution.
