# PetComic

把宠物日常变成四格漫画的 Web 应用（Vue 3 + Mock MVP）。

## 目录

- `frontend/`：前端源码
- `docs/`：GitHub Pages 静态站点（构建产物，勿手改）
- `spec/`：PRD、API 契约、开发计划、原型资源
- `backend/`：后端（开发中）
- `.sdd/`：SDD 项目状态

## 本地开发

```bash
cd frontend
npm install
npm run dev
```

## 部署到 GitHub Pages（docs 文件夹）

本项目托管在：**https://maddychen-pm.github.io/PetComic/**

### 构建并更新 docs/

```bash
cd frontend
npm run build:pages
```

该命令会：

1. 以 `base: /PetComic/` 构建前端
2. 输出到仓库根目录 `docs/`
3. 生成 `404.html`（SPA 路由回退）
4. 生成 `.nojekyll`（禁用 Jekyll，避免 Vite 资源被错误处理）

### GitHub 仓库设置

1. 打开 **Settings → Pages**
2. **Build and deployment → Source**：Deploy from a branch
3. **Branch**：`main`，**Folder**：`/docs`
4. 保存后等待 1–3 分钟，访问上述 URL

### 推送更新

修改前端后重新执行 `npm run build:pages`，提交 `docs/` 变更并 push 到 `main`。

## 在线演示说明

GitHub Pages 为纯静态托管，当前使用 **Mock 数据**（`VITE_USE_MOCK=true`），无需后端即可浏览全部页面。
