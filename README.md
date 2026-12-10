# Jiaquan Fu (LoveGump) 的个人主页与博客

一个为南开大学计算机科学与技术专业学生设计的响应式个人主页与静态博客，可直接部署到 GitHub Pages，无需安装依赖或执行构建命令。

## 本地预览

直接用浏览器打开 `index.html`，或在当前目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 页面结构

- `index.html`：个人主页（开放式 Hero 简介、Featured + 三栏 Projects、Education & Honors、Posts & Notes）
- `blog.html`：全部文章与专题归档
- `cs336.html`：Stanford CS336 学习笔记专题页
- `posts/`：独立文章页及配图资源
- `styles.css` / `script.js`：全站配色变量、排版样式、深浅色主题切换与交互动效

## 已包含

- 桌面端与移动端响应式布局
- 深色 / 浅色主题切换及本地记忆（联动 `theme-color`）
- 移动端导航菜单
- 滚动出现动效与 `prefers-reduced-motion` 无障碍适配
- 专题页面、博客归档与支持 MathJax 的技术文章阅读页
