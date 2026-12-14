# Little States 发布指南

## 首发信息

| 项目 | 建议值 |
| --- | --- |
| 仓库名 | `little-states` |
| 仓库简介 | 120 hand-drawn illustrations for empty states and product feedback. Light and dark, still and animated. |
| Topics | `empty-states`、`illustrations`、`design-resources`、`svg`、`ui-design` |
| 版本标签 | `v2.3.0` |
| 发布标题 | Little States v2.3.0 · 120 种缺省插图 |
| 首发文案 | [v2.3.0 发布说明](docs/release-notes/v2.3.0.md) |
| Release 附件 | [little-states-complete.zip](dist/assets/little-states-complete.zip) |

## 发布流程

1. 确认版权署名和原始素材的再授权权利。当前文件按网站代码 MIT、插图及场景目录 CC BY 4.0 草拟，署名沿用本地 Git 作者名 **EDDIE NG**。如有调整，同步更新根目录许可、素材目录署名、dist/app.js 的复制署名、双语 README 和 Release 文案，然后重新构建。
2. 在目标 GitHub 账户下创建公开仓库，以 `main` 作为默认分支。首次上传可以使用整理好的 GitHub 源码包，解压后将其中的源码与隐藏的 `.github` 目录一起纳入 Git。源码包排除了当前工作区的 Sites 配置和 Git 历史。
3. 在仓库 **Settings → Pages → Build and deployment** 中把 **Source** 设为 **GitHub Actions**。提交到 `main` 后，工作流会验证并发布 `dist/`。首次推送早于 Pages 设置时，在 **Actions** 里手动运行 **Deploy GitHub Pages**。
4. 在 **Releases** 创建 `v2.3.0`，粘贴首发文案并上传 `dist/assets/little-states-complete.zip` 作为附件。这个文件包含可离线使用的图库。
5. 打开部署成功的 Pages 地址，检查搜索、主题切换、单张下载和整包下载。在仓库 **About → Website** 填入该地址，并在中英文 README 顶部加上实际的图库链接。

## 构建与推广

使用 Node.js 22 或 24 和 Python 3.9+，在根目录运行 `npm ci` 和 `npm run build`。构建读取 1,200 份源文件，可以从空白输出目录重建两份 ZIP。生成的文件包括下列内容。

| 文件 | 用途 |
| --- | --- |
| `.release/little-states-github-source.zip` | 解压后作为公开仓库的初始目录，含工作流，排除本机配置和历史记录 |
| `dist/assets/little-states-complete.zip` | Release 附件和网站的离线下载 |
| [social.png](dist/social.png) | 1200 × 630 网站分享图，也可用作仓库社交预览图 |
| [cover.gif](docs/cover.gif) | 动态 README 封面与发布配图 |

首次发布建议从解压后的源码包建立全新仓库。开发目录已有 Git 历史，曾跟踪本机托管设置，仅修改忽略规则不会清除历史。不要将整份开发目录直接推送。

Pages 部署时自动填入项目地址、GitHub 入口、分享图绝对地址和站点地图。没有配置仓库的本地预览隐藏 GitHub 入口。发布后将 README 的本机试用链接替换为真实网址，保留本地启动命令。将 CHANGELOG 中的待发布标记更新为实际发布日期。

### 推广文案

> 给搜索不到内容、第一次打开文档和完成今天的待办各配一张插图。Little States 收录 120 种界面状态，支持明暗主题与静态、动态版本。在线挑选、复制 SVG 或下载整套离线图库。插图采用 CC BY 4.0，使用时请署名。

> Little States brings together 120 illustrations for everyday UI states. Preview both themes, copy an SVG or grab the offline collection. Artwork is available under CC BY 4.0 with attribution.

## 发布检查

在项目根目录运行 `python3 scripts/check_release.py`。它会检查场景数量及编号、两套主题下的五种格式、网页与离线包对应的文件，以及许可内容。
