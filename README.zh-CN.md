# Little States · 界面状态插图库

**120 张手绘插图**，为产品中的空状态、加载、错误、权限请求和操作反馈而绘制。

[在线图库](https://eddiewu-gmail.github.io/little-states/) · [下载素材包](dist/assets/little-states-complete.zip?raw=true) · [署名示例](dist/assets/ATTRIBUTION.md) · [English](README.md)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="dist/social.png">
  <img src="docs/cover.gif" alt="暂无文档、没有搜索结果、计时暂停" width="1200">
</picture>

## 插图与格式

每张插图对应一种界面场景，采用透明的 16∶9 画布。**120 张插图 × 2 套主题（浅色、深色）× 5 种格式 = 1,200 个文件**。

| 格式 | 尺寸 | 用途 |
| --- | --- | --- |
| 静态 SVG | 192 × 108 | 编辑与缩放 |
| PNG | 768 × 432 | 静态预览与设计稿 |
| 动态 SVG | 192 × 108 | 支持减少动态效果 |
| 动态 WebP | 384 × 216 | 网页动画 |
| 动态 GIF | 384 × 216 | 文档与演示 |

WebP 和 GIF 均为每秒 6 帧，3 秒循环。用户偏好减少动态效果时，请提供对应的静态图。

| 分类 | 场景数 |
| --- | ---: |
| 通用 | 59 |
| 待办 | 18 |
| 截图 | 17 |
| 文档 | 13 |
| 时钟 | 13 |
| **合计** | **120** |

## 浏览与下载

图库默认显示英文。点击右上角的「中文」即可切换，浏览器会记住你的选择。

解压[完整素材包](dist/assets/little-states-complete.zip?raw=true)，打开其中的 `index.html` 即可离线搜索、按产品筛选、切换中英文，并预览明暗主题和动画。包内附 CSV 清单、JSON 目录和两套主题的总览图。

只需要一张插图？在[素材目录](dist/assets)中选择主题和格式，用[场景目录](dist/catalog.json)里的 `id` 查找同名文件。

![浅色与深色插图对照](docs/little-states-preview.png)

## 本地预览

在仓库根目录运行以下命令，无需安装 npm 依赖。

```sh
python3 -m http.server 8773 --bind 127.0.0.1 --directory dist
```

打开[本地图库](http://127.0.0.1:8773/)，也可以在线试用[没有搜索结果](https://eddiewu-gmail.github.io/little-states/#scene/no-search-results)。在「应用示例」中查看插图在文档、搜索和待办界面中的效果。

| 操作 | 说明 |
| --- | --- |
| 复制 SVG | PNG 对应静态 SVG，WebP 和 GIF 对应动态 SVG。 |
| 复制署名 | 默认标注「未修改」。如有改动，请写明改动内容。 |
| 复制链接 | 本地链接仅限本机，公开分享请用已部署的网址。离线版隐藏此操作。 |

## 参与和维护

[贡献指南](CONTRIBUTING.md) · [设计规范](DESIGN_GUIDELINES.md) · [更新记录](CHANGELOG.md) · [发展计划](ROADMAP.md) · [发布指南](PUBLISHING.md)

使用 Node.js 22 或 24 和 Python 3.9+ 构建项目。新增场景时，请先提供两套主题的全部十个素材文件。

```sh
npm ci
npm run build
npm test
```

构建脚本使用 Sharp 排版封面和总览图，并从现有素材和目录生成 CSV、离线包和源码包。

## 许可与署名

© 2026 [Eddie Wu](https://eddiewu.art)

- **网站代码和工具** — [MIT](LICENSE)
- **插图、预览和场景目录** — [CC BY 4.0](dist/assets/LICENSE.txt)

插图可商用和修改。请注明作者、附上许可链接，并说明修改内容。[署名示例](dist/assets/ATTRIBUTION.md)
