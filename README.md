# Little States · 缺省插图库

[English](README.en.md) · [下载完整素材包](dist/assets/little-states-complete.zip?raw=true) · [插图许可与署名](dist/assets/ATTRIBUTION.md)

Little States 是一套为产品界面绘制的手绘插图库。它覆盖空内容、加载、错误、权限、操作反馈，以及文档、截图、待办和时钟工具中的具体状态。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="dist/social.png">
  <img src="docs/cover.gif" alt="Little States · 文档、搜索与暂停计时三种场景" width="1200">
</picture>


## 插图和格式

共 **120 种独立表意场景**。每种场景提供 2 套主题 × 5 种格式，合计 1,200 个文件。每个场景提供浅色和深色两套素材，画布为 16:9，背景透明。

| 文件 | 尺寸 | 用途 |
| --- | --- | --- |
| 静态 SVG | 192 × 108 | 编辑、缩放和界面使用 |
| PNG | 768 × 432 | 静态位图与设计稿 |
| 动态 SVG | 192 × 108 | 可缩放动画，支持减少动态效果 |
| 动态 WebP、GIF | 384 × 216 | 位图动画，6 FPS、3 秒循环 |

| 产品 | 场景数 |
| --- | ---: |
| 通用 | 59 |
| 待办 | 18 |
| 截图 | 17 |
| 文档 | 13 |
| 时钟 | 13 |

## 浏览和使用

- **网页图库**支持搜索、产品筛选、中英切换、明暗主题和动静态预览。GitHub Pages 发布后，仓库首页的 **About** 区域提供图库入口。
- **离线浏览**可解压完整素材包，打开其中的 `index.html`。包内还有状态清单 CSV、场景目录 JSON，以及浅色和深色总览。
- **单张素材**可从 [素材目录](dist/assets) 选择主题和格式。文件名与 [场景目录](dist/catalog.json) 的 `id` 对应。接入 WebP 或 GIF 时，可以为启用减少动态效果的用户选用对应的静态图。

在仓库根目录运行下面的命令可以预览网页图库。然后打开 `http://127.0.0.1:8773/`。

```sh
python3 -m http.server 8773 --bind 127.0.0.1 --directory dist
```

## 试用单张插图

启动本地服务后，打开[没有搜索结果](http://127.0.0.1:8773/#scene/no-search-results)，也可以在「应用示例」中查看文档、搜索和待办三种界面。

- **复制 SVG** 跟随下载格式。PNG 对应静态 SVG，WebP 和 GIF 对应动态 SVG。
- **复制署名** 默认标记为未修改。改过颜色或形状时，请把「未修改」替换为实际改动。
- **复制链接** 可直达当前场景。本地预览地址仅限本机，公开分享请使用部署后的网页。离线版隐藏此操作。

![浅色与深色插图对照](docs/little-states-preview.png)

## 参与和维护

[贡献指南](CONTRIBUTING.md) · [插图设计规范](DESIGN_GUIDELINES.md) · [更新记录](CHANGELOG.md) · [发展计划](ROADMAP.md)

浏览图库无需安装 npm 包。重新构建时使用 Node.js 22 或 24 和 Python 3.9+。首次运行 `npm ci` 安装锁定版本的构建工具。

```sh
npm ci
npm run build
npm test
```

构建命令从目录和每个场景的十份素材重新生成封面、明暗总览、CSV、离线包及 GitHub 源码包。Sharp 只用于预览排版。新增场景需要自行提供原始素材。首发说明和部署步骤见[发布指南](PUBLISHING.md)。

## 许可

© 2026 [Eddie Wu](https://eddiewu.art)

- **网站代码和工具**使用 [MIT](LICENSE)。
- **插图、插图预览和场景目录内容**使用 [CC BY 4.0](dist/assets/LICENSE.txt)。允许商用和修改，请保留适当署名、许可链接，并说明修改。 [署名示例](dist/assets/ATTRIBUTION.md)
