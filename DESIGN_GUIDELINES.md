# 插图设计规范 · Artwork guide

## 从用户遇到的状态开始

每幅插图表达一个场景。先写出「发生了什么」和「下一步能做什么」，再选择物件。颜色、文件格式和同义文案不增加场景数。

| 场景 | 主要形象 | 文案与操作 |
| --- | --- | --- |
| [没有文档](dist/assets/light/svg/no-documents.svg) | 纸张与铅笔 | 当前没有文档 · 新建文档 |
| [没有搜索结果](dist/assets/light/svg/no-search-results.svg) | 镜片中的短横线 | 换个关键词 · 清除搜索 |
| [计时已暂停](dist/assets/light/svg/timer-paused.svg) | 秒表与暂停标记 | 计时已暂停 · 继续 |

## 绘制

- 透明画布 `viewBox="0 0 192 108"`。物件放在视觉中心，四周留白。在 160 × 90 和 192 × 108 两档检查可辨性，避免裁切阴影或动态轨迹。
- 主线宽 1.55，圆形端点、圆角连接。轮廓可略有起伏。只在关键信息处加小符号，避免装饰抢走注意力。标题、说明、操作文案由界面提供。
- 浅色线条 `#292927`、填充 `#EBEBE8`、纸面 `#FAFAF8`。深色线条 `#E8E6E1`、填充 `#363633`、纸面 `#242423`。明暗使用同一构图。
- SVG 提供简短的 title 和可理解的描述。使用本地路径和形状，不嵌入脚本、外部图像、字体或远程引用。正文已表达全部含义的装饰图用空 alt。
- 每个循环 3 秒，6 FPS，18 帧。仅让核心动作发生变化，如铅笔轻点、秒针停住。检查首尾衔接。动态 SVG 在 `prefers-reduced-motion: reduce` 下显示静帧，位图由调用方切换为静态图。

## 交付目录

在 `dist/assets/light/` 和 `dist/assets/dark/` 中分别提供以下文件。用小写英文和连字符命名，例如 `no-documents`。

| 目录 | 后缀 | 尺寸 |
| --- | --- | --- |
| svg | .svg | 192 × 108 |
| png | .png | 768 × 432 |
| animated-svg | .svg | 192 × 108 |
| animated-webp | .webp | 384 × 216 |
| animated-gif | .gif | 384 × 216 |

复制 [catalog.json](dist/catalog.json) 中相近的记录，填写稳定的 id、连续的 number、中文 name、category、product、scenario、action、英文 en、descriptionEn 和 motion。没有合适的操作时 action 留空。用两套总览图对照相邻插图的大小和笔触。

## English checklist

Draw a single, identifiable state on a transparent 192 × 108 canvas. Use rounded strokes at 1.55 units, preserve whitespace, and keep visible copy outside the artwork. Use matching geometry across themes. Provide five files per theme as listed above. Loop 18 frames over three seconds with a still fallback. Use stable lowercase hyphenated IDs, local vector paths, accessible descriptions and bilingual catalog entries.
