# 周浩男 · 学术主页

周浩男的中英双语学术主页，采用单栏学术简历版式，直接由 GitHub Pages 托管。

- [中文主页](https://zhn202.github.io/)
- [English homepage](https://zhn202.github.io/?lang=en)

## 本地预览

在本目录运行以下命令。

```bash
python3 -m http.server 8000
```

打开 [本地预览](http://localhost:8000/) 或 [英文版](http://localhost:8000/?lang=en)。

## 修改内容

- 在 `index.html` 修改教育、研究方向和论文。中文界面文字使用元素正文，英文译文使用 `data-en` 属性，论文题名和作者保留原文。
- 新论文可在相应章节复制一个列表项。已发表论文数量变化时，将预印本列表的 `start` 更新为已发表论文数量加一。
- `style.css` 控制网页与打印排版，`site.js` 根据网址的 `lang` 参数显示英文。

## GitHub Pages

仓库 `ZHN202/zhn202.github.io` 直接发布 `main` 分支根目录。提交并推送修改即可更新网站。

## 字体

正文使用未修改的 [Latin Modern Roman 字体](https://ctan.org/tex-archive/fonts/lm)，遵循仓库所附的 [GUST Font License](assets/GUST-FONT-LICENSE.txt)。中文使用系统宋体或可用的衬线字体。
