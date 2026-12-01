# 周浩男 · 学术主页

周浩男的中英双语学术主页，采用单栏学术简历版式，直接由 GitHub Pages 托管。

- [English homepage](https://zhn202.github.io/)
- [中文主页](https://zhn202.github.io/?lang=zh)

## 本地预览

在本目录运行以下命令。

```bash
python3 -m http.server 8000
```

打开 [本地预览](http://localhost:8000/) 或 [中文版](http://localhost:8000/?lang=zh)。

## 修改内容

- 在 `index.html` 修改教育、研究方向、学术动态和论文。英文界面文字使用元素正文，中文译文使用 `data-zh` 属性，论文题名和作者保留原文。
- 首屏显示最近两条动态和前三篇论文，其余条目放在对应的 `details` 中。若调整首屏论文数量，把折叠列表的 `start` 更新为首屏论文数量加一，以延续编号。
- `style.css` 控制网页与打印排版，`site.js` 在网址带 `?lang=zh` 时显示中文。

## GitHub Pages

仓库 `ZHN202/zhn202.github.io` 直接发布 `main` 分支根目录。提交并推送修改即可更新网站。

## 字体

正文使用未修改的 [Latin Modern Roman 字体](https://ctan.org/tex-archive/fonts/lm)，遵循仓库所附的 [GUST Font License](assets/GUST-FONT-LICENSE.txt)。中文使用系统宋体或可用的衬线字体。

## 标志来源

`assets/marks/` 中的校徽和实验室标志分别取自[浙江大学校标页](https://www.zju.edu.cn/514/listm.htm)和 [CVNext Lab](https://cvnext.github.io/)。论文图标使用作者在项目页中使用的原图，PNG 已缩小以适应行内显示。

- [ManiSplat](https://whhu7.github.io/ManiSplat/static/images/logo.png)、[IGFuse](https://whhu7.github.io/IGFuse/static/images/logo.png)、[LightFuse](https://zhn202.github.io/LightFuse/static/images/logo.png)、[RecurGS](https://whhu7.github.io/RecurGS/static/images/logo.png)
- [Go Far, Look Less](https://roamgs.github.io/figures/roam-orbit.svg)、[GaussLearner](https://gaoxiang-linghu.github.io/GaussLearner/assets/favicon.svg)
