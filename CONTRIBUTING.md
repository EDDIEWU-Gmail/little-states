# 参与 Little States

欢迎提议新场景、纠正文案、补无障碍支持，或直接改进网页。请在 Issue 和 PR 中使用中文或英文。

## 提议一个场景

先用中文、英文或文件名在图库里搜索。若已有插图能表达你的意思，可以建议增加搜索词。例如「没有收藏的文档」通常可以复用 `no-favorites`。若是「尚未完成」和「已完成全部任务」，用户下一步的操作不同，值得分别讨论。

使用「新增场景」模板说明出现条件、用户希望做什么、最接近的现有插图和区别。请用虚构数据举例，避免上传客户资料或无权公开的设计稿。没有绘图经验也可以参与。

## 提交改动

1. 从最新的 `main` 建立分支。一次 PR 集中完成一个主题，附上关联 Issue 或复现步骤。
2. 本地预览只需 Python 3。在仓库根目录执行 `python3 -m http.server 8773 --bind 127.0.0.1 --directory dist`，访问 <http://127.0.0.1:8773/>。
3. 新增插图时遵循[绘制规范](DESIGN_GUIDELINES.md)。将一条新记录追加到 `dist/catalog.json`，在明暗目录放入十个文件。沿用已有 ID 和序号，避免旧链接失效。新类别还需在 `dist/app.js` 中补全英文映射。同步更新主页元数据和两份 README 的计数。
4. 涉及网页、素材、署名、离线说明或目录时，用 Node.js 22 或 24 和 Python 3.9+ 运行以下命令。请将生成的预览和 `dist/assets/little-states-complete.zip` 一起提交。`.release/`、`node_modules/` 和本机托管配置无需提交。

```sh
npm ci
npm run build
npm test
```

5. 抽查窄屏和桌面、中英文、明暗、静态和动态。确认按 `/` 能搜索，Escape 能关闭预览，单张下载、链接直达、复制和离线预览正常。涉及视觉变化时附截图。
6. 提交前说明插图来源、协作者、已有署名要求和使用的辅助工具。只提交有权按项目许可分享的内容。网站和工具使用 MIT，插图、插图预览和目录内容使用 CC BY 4.0。新增作者时请同步检查[署名文件](dist/assets/ATTRIBUTION.md)和复制文案，避免将贡献归给其他人。

## English

Use an issue to describe the trigger, intended next action, and the closest existing scene. A sketch is optional. For a pull request, keep existing IDs stable, follow the [artwork guide](DESIGN_GUIDELINES.md), and include both themes and all five formats. List sources, credits and tools. Submit only work you may share under MIT for code or CC BY 4.0 for artwork and catalog content.

Use the commands above to rebuild and test. Include the updated distribution ZIP. Check both languages and themes, keyboard navigation, reduced motion and the extracted offline viewer. Screenshots are helpful for visual changes.
