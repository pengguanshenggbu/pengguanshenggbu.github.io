# Guansheng Peng — 学术个人主页

这是一个纯静态（零构建）的学术个人主页，可直接部署到 GitHub Pages（`<你的用户名>.github.io`）。

## 文件结构

- `index.html`：页面内容（个人简介、教育与经历、研究方向、论文列表与 BibTeX、报告、学术服务）
- `styles.css`：样式与深浅色主题、响应式布局及打印样式
- `script.js`：主题切换、论文分类筛选、BibTeX 展开与一键复制、侧栏滚动高亮
- `.nojekyll`：禁用 GitHub Pages 的 Jekyll 处理，直接托管静态文件

## 本地预览

方式一：直接双击打开 `index.html`。

方式二：在当前目录启动本地静态服务器（推荐，剪贴板复制等功能更稳定）：

```bash
python3 -m http.server 8000
```

然后在浏览器访问 `http://localhost:8000`。

## 个性化修改

1. **更换头像**：将证件照放到 `assets/avatar.jpg`，然后在 `index.html` 的 `<div class="avatar-wrap">` 中，用注释里的 `<img class="avatar-photo" src="assets/avatar.jpg" alt="Guansheng Peng" />` 替换掉 SVG 头像。
2. **添加邮箱与学术链接**：在 `index.html` 的 `.profile-meta` 区域取消对应注释，填入你的邮箱、Google Scholar、ORCID 和 GitHub 地址。
3. **更新论文或经历**：直接在 `index.html` 中按现有卡片结构增删即可。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个 **Public** 仓库，命名为 `<你的用户名>.github.io`（必须与用户名完全一致）。
2. 在当前目录执行以下命令推送代码：

```bash
git init
git add .
git commit -m "init academic homepage"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
git push -u origin main
```

3. 打开仓库的 **Settings → Pages**，在 **Build and deployment** 中确认：
   - **Source**：`Deploy from a branch`
   - **Branch**：`main` / `(root)`，点击 **Save**。
4. 等待约 1～2 分钟，访问 `https://<你的用户名>.github.io`。
