# Haonan Zhou · 学术主页

周浩男的中英双语学术主页，使用 HTML、CSS 和 JavaScript，直接由 GitHub Pages 托管。

## 本地预览

在本目录运行以下命令。

```bash
python3 -m http.server 8000
```

打开 [本地预览](http://localhost:8000/) 或 [中文版](http://localhost:8000/?lang=zh)。

## 修改内容

- `index.html` 包含个人简介、论文、链接和联系方式。中英文界面文字维护在对应元素的文本及 `data-zh` 属性中，英文论文题名保留原文。
- 新论文可复制一个 `article.paper`。将 `data-status` 设为 `published` 或 `preprint`，并在 `assets/` 放入配图。
- `style.css` 控制布局和颜色，`site.js` 负责语言切换和论文筛选。

## GitHub Pages

将本目录内容提交至 `ZHN202/zhn202.github.io` 的 `main` 分支。在 **Settings → Pages** 选择 **Deploy from a branch → main → /(root)**。保留根目录的 `.nojekyll` 文件。发布后可以通过 [英文主页](https://zhn202.github.io/) 或 [中文主页](https://zhn202.github.io/?lang=zh) 访问。

## 配图来源

头像来自 [CVNext Lab](https://cvnext.github.io/)。研究配图为下列论文图中的局部或组合。

- [LightFuse](https://arxiv.org/abs/2608.29269)，图 1。
- [ManiSplat](https://www.ijcai.org/proceedings/2026/133)，图 3。
- [IGFuse](https://arxiv.org/abs/2508.13153)，AAAI 会议版图 1。
- [Hand3R](https://arxiv.org/abs/2602.03200)，图 1。
- [RecurGS](https://arxiv.org/abs/2512.18386)，图 1。
