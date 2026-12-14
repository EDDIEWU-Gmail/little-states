# Little States · 界面状态插图库

**120 张手绘插图**，为产品中的空状态、加载、错误、权限请求和操作反馈而绘制。

**120 hand-drawn illustrations** for empty states, loading screens, errors, permission requests, and action feedback.

[在线图库 · Live gallery](https://eddiewu-gmail.github.io/little-states/) · [下载素材包 · Download ZIP](dist/assets/little-states-complete.zip?raw=true) · [署名示例 · Attribution](dist/assets/ATTRIBUTION.md) · [English only](README.en.md)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="dist/social.png">
  <img src="docs/cover.gif" alt="暂无文档、没有搜索结果、计时暂停 · No documents, no search results, and a paused timer" width="1200">
</picture>

## 插图与格式 · Illustrations and formats

每张插图对应一种界面场景，采用透明的 16∶9 画布。**120 张插图 × 2 套主题（浅色、深色）× 5 种格式 = 1,200 个文件**。

Each illustration depicts a distinct UI state on a transparent 16∶9 canvas. **120 illustrations × 2 themes (light and dark) × 5 formats = 1,200 files**.

| 格式 · Format | 尺寸 · Size | 用途 · Use |
| --- | --- | --- |
| 静态 SVG · Still SVG | 192 × 108 | 编辑与缩放 · Editable vector artwork |
| PNG | 768 × 432 | 静态预览与设计稿 · Previews and mockups |
| 动态 SVG · Animated SVG | 192 × 108 | 支持减少动态效果 · Respects reduced motion |
| 动态 WebP · Animated WebP | 384 × 216 | 网页动画 · Web animation |
| 动态 GIF · Animated GIF | 384 × 216 | 文档与演示 · Docs and presentations |

WebP 和 GIF 均为每秒 6 帧，3 秒循环。用户偏好减少动态效果时，请提供对应的静态图。

WebP and GIF animations loop every 3 seconds at 6 fps. Offer the matching still image to users who prefer reduced motion.

| 分类 · Category | 场景数 · Scenes |
| --- | ---: |
| 通用 · Shared | 59 |
| 待办 · To-do | 18 |
| 截图 · Screen capture | 17 |
| 文档 · Documents | 13 |
| 时钟 · Clocks | 13 |
| **合计 · Total** | **120** |

## 浏览与下载 · Browse and download

解压[完整素材包](dist/assets/little-states-complete.zip?raw=true)，打开其中的 `index.html` 即可离线搜索、按产品筛选、切换中英文，并预览明暗主题和动画。包内附 CSV 清单、JSON 目录和两套主题的总览图。

Extract the [full library](dist/assets/little-states-complete.zip?raw=true) and open `index.html` to browse offline. Search, filter by product, switch languages, and preview both themes with or without animation. The ZIP includes a CSV index, a JSON catalog, and a contact sheet for each theme.

只需要一张插图？在[素材目录](dist/assets)中选择主题和格式，用[场景目录](dist/catalog.json)里的 `id` 查找同名文件。

For a single illustration, choose a theme and format in the [asset folders](dist/assets). Match the filename to the scene’s `id` in the [catalog](dist/catalog.json).

![浅色与深色插图对照 · Light and dark illustrations side by side](docs/little-states-preview.png)

## 本地预览 · Local preview

在仓库根目录运行以下命令，无需安装 npm 依赖。

Run this command from the repository root. The gallery needs no npm packages.

```sh
python3 -m http.server 8773 --bind 127.0.0.1 --directory dist
```

打开[本地图库](http://127.0.0.1:8773/)，也可以在线试用[没有搜索结果](https://eddiewu-gmail.github.io/little-states/#scene/no-search-results)。在「应用示例」中查看插图在文档、搜索和待办界面中的效果。

Open the [local gallery](http://127.0.0.1:8773/) or try [No search results](https://eddiewu-gmail.github.io/little-states/#scene/no-search-results). Choose **In context** to see examples in document, search, and to-do interfaces.

| 操作 · Action | 说明 · How it works |
| --- | --- |
| 复制 SVG · Copy SVG | PNG 对应静态 SVG，WebP 和 GIF 对应动态 SVG。<br>PNG copies a still SVG. WebP and GIF copy an animated SVG. |
| 复制署名 · Copy credit | 默认标注「未修改」。如有改动，请写明改动内容。<br>Replace “unchanged” with a description of any edits you made. |
| 复制链接 · Copy link | 本地链接仅限本机，公开分享请用已部署的网址。离线版隐藏此操作。<br>Local links work only on your device. Share links from a deployed gallery. This option is hidden offline. |

## 参与和维护 · Contributing

[贡献指南 · Contributing](CONTRIBUTING.md) · [设计规范 · Design guidelines](DESIGN_GUIDELINES.md) · [更新记录 · Changelog](CHANGELOG.md) · [发展计划 · Roadmap](ROADMAP.md) · [发布指南 · Publishing](PUBLISHING.md)

使用 Node.js 22 或 24 和 Python 3.9+ 构建项目。新增场景时，请先提供两套主题的全部十个素材文件。

Build with Node.js 22 or 24 and Python 3.9+. For each new scene, supply all ten files across both themes.

```sh
npm ci
npm run build
npm test
```

构建脚本使用 Sharp 排版封面和总览图，并从现有素材和目录生成 CSV、离线包和源码包。

The build uses Sharp for the cover and contact sheets. It also generates the CSV index, offline library, and source archive from the catalog and artwork.

## 许可与署名 · License and attribution

© 2026 [Eddie Wu](https://eddiewu.art)

- **网站代码和工具 · Website code and tools** — [MIT](LICENSE)
- **插图、预览和场景目录 · Illustrations, previews, and catalog content** — [CC BY 4.0](dist/assets/LICENSE.txt)

插图可商用和修改。请注明作者、附上许可链接，并说明修改内容。[署名示例](dist/assets/ATTRIBUTION.md)

You may adapt the illustrations and use them commercially. Credit the creator, link to the license, and describe any changes. [Attribution example](dist/assets/ATTRIBUTION.md#attribution-and-reuse)
