# 开发计划 — PetComic

> 设计阶段与开发阶段的衔接文件。所有开发进度以本文件为准。  
> 最后更新：2026-05-24

---

## 一、功能清单总览

| 序号 | 功能名称 | 一句话描述 | 对应页面 | 优先级 | 状态 |
|------|---------|-----------|---------|--------|------|
| F01 | 产品介绍展示 | 首页展示 Slogan 与三步说明 | P01 | MVP | 待开发 |
| F02 | 示例漫画轮播 | 展示预置示例漫画 | P01 | MVP | 待开发 |
| F03 | 开始创作入口 | CTA 跳转漫画生成页 | P01 | MVP | 待开发 |
| F04 | 上传宠物照片 | 上传 1~3 张参考照片 | P02 | MVP | 待开发 |
| F05 | 输入日常描述 | 10~500 字日常文字 | P02 | MVP | 待开发 |
| F06 | 选择漫画风格 | 日漫/Q版/水彩三选一 | P02 | MVP | 待开发 |
| F07 | 关联宠物 | 新建或选择已有宠物 | P02 | MVP | 待开发 |
| F08 | 触发生成 | 提交生成任务并展示进度 | P02 | MVP | 待开发 |
| F09 | 展示四格漫画 | 2×2 网格展示生成结果 | P03 | MVP | 待开发 |
| F10 | 展示台词 | 每格对白/旁白 | P03 | MVP | 待开发 |
| F11 | 重新生成 | 基于相同输入重新生成 | P03 | MVP | 待开发 |
| F12 | 下载/分享 | 下载 PNG、复制分享链接 | P03 | MVP | 待开发 |
| F13 | 宠物列表 | 展示 session 下所有宠物 | P04 | MVP | 待开发 |
| F14 | 编辑宠物档案 | 修改名字/性格/口头禅 | P04 | MVP | 待开发 |
| F15 | 宠物历史作品 | 单宠物作品列表 | P04 | MVP | 待开发 |
| F16 | 历史作品时间线 | 全部作品倒序列表 | P05 | MVP | 待开发 |
| F17 | 按宠物筛选 | 筛选历史作品 | P05 | MVP | 待开发 |
| F18 | 再次编辑 | 回填参数进入生成页 | P05 | MVP | 待开发 |

---

## 二、数据契约摘要

> 完整数据契约见 `docs/PRD.md` 第 6 章；接口契约见 `docs/api-contracts.md`

### 统一响应格式
- 成功：`{"code": 200, "message": "success", "data": { ... }}`
- 错误：`{"code": <错误码>, "message": "<错误描述>", "data": null}`
- 分页：`{"code": 200, "data": {"items": [...], "total": N, "page": N, "page_size": N}}`

### 会话
- 请求头 `X-Session-Id: <uuid>`，前端 localStorage 持久化

### 漫画风格枚举
`japanese_manga` / `q_cartoon` / `watercolor`

### 生成状态枚举
`pending` → `processing` → `completed` | `failed`

---

## 二点五、外部服务与测试权限清单

> 真实 Key/Token/Secret 不写入本文档，只记录字段名和状态；真实值只进入 `.env`。

| 服务 | 用途 | 配置项字段 | MVP 必需 | 缺失时策略 | 状态 |
|------|------|------------|----------|------------|------|
| 阿里云百炼（DashScope） | 剧情/分镜/台词 LLM | `DASHSCOPE_API_KEY`, `LLM_MODEL`（默认 qwen-plus） | 否 | 模板 Mock 文案，标记降级验收 | 待确认 |
| Pillow | Mock 四格图像合成 | 无（本地库） | 是 | 为核心 MVP 依赖 | 待安装 |
| 真实图像 API（V1.1） | AI 绘图 | `IMAGE_API_KEY`, `IMAGE_PROVIDER` | 否 | 继续使用 Pillow Mock | 未启用 |

### Python 环境

- **Python 指令**：`python3`（Homebrew `/opt/homebrew/bin/python3`）
- **虚拟环境**：待开发阶段创建（建议 `maddy` 或 `.venv`）
- **启动方式**：`cd backend && PYTHONPATH=.:.. python3 -m uvicorn src.main:app --host 127.0.0.1 --port 8098`

---

## 三、前端开发清单

| 序号 | 页面名称 | 涉及功能 | Mock 数据来源 | 状态 |
|------|---------|---------|--------------|------|
| P01 | 首页 | F01 F02 F03 | `GET /api/v1/examples` | 待开发 |
| P02 | 漫画生成页 | F04~F08 | `GET /api/v1/pets`, `POST /api/v1/generations`, `GET /api/v1/generations/{id}` | 待开发 |
| P03 | 生成结果页 | F09~F12 | `GET /api/v1/works/{id}`, `GET /api/v1/works/{id}/download` | 待开发 |
| P04 | 宠物档案页 | F13~F15 | `GET /api/v1/pets`, `GET /api/v1/pets/{id}`, `PUT /api/v1/pets/{id}`, `GET /api/v1/pets/{id}/works` | 待开发 |
| P05 | 历史作品页 | F16~F18 | `GET /api/v1/works`, `GET /api/v1/pets` | 待开发 |

### 前端自动验收标准
- [ ] 所有页面 UI 与原型（`docs/prototypes/PetComic.pen`）一致
- [ ] 暖色手账漫画风：主色 `#E8654A`，背景 `#FFFBF5`，8px 圆角
- [ ] 全站顶部导航：首页/创作漫画/历史作品/我的宠物
- [ ] Mock 数据格式与 `api-contracts.md` 完全一致
- [ ] 生成进度轮询有步骤反馈
- [ ] `VITE_USE_MOCK=true` 时全部页面可用

> 前端 Mock 完成后触发用户门禁，确认 UI/UX 后进入后端开发。

---

## 四、后端开发清单

| 序号 | 功能名称 | 依赖 | 对应接口 | 状态 |
|------|---------|------|---------|------|
| B00 | 基础设施 | 无 | `GET /health` | 待开发 |
| B01 | 数据库与 Session 中间件 | B00 | `X-Session-Id` 隔离 | 待开发 |
| B02 | 示例漫画静态数据 | B00 | `GET /api/v1/examples` | 待开发 |
| B03 | 宠物 CRUD | B01 | `GET/PUT /api/v1/pets` | 待开发 |
| B04 | 文件上传 | B01 | multipart 照片存储 | 待开发 |
| B05 | 生成任务创建 | B03 B04 | `POST /api/v1/generations` | 待开发 |
| B06 | 生成 Pipeline（Mock） | B05 | 内部服务 + `GET /api/v1/generations/{id}` | 待开发 |
| B07 | 作品查询与下载 | B06 | `GET /api/v1/works`, `GET /api/v1/works/{id}`, download | 待开发 |
| B08 | 宠物作品列表 | B07 | `GET /api/v1/pets/{id}/works` | 待开发 |

### 后端任务验收规则

- B00~B01 基于 pycore 框架，禁止重写 `config.py` / `server.py` / `logger.py`
- B00~B01 自动连续执行，验收：ruff/mypy 通过、`GET /health` 200
- B02 起每个任务 = 后端 API + 前端 Mock 切真实 + 联调验收
- 图像生成 MVP 使用 Pillow Mock，不得依赖外部图像 API
- LLM 可选；无 Key 时剧情/台词用模板 Mock

---

## 五、功能详情（开发时逐个展开）

> 开发阶段由 Developer / Tester 逐个展开验收记录。

---

## 六、开发顺序建议

**阶段 1：前端 MVP（Mock，用户先验收 UI/UX）**
1. 公共布局（顶部导航 + session_id 工具）
2. P01 首页 → P02 漫画生成 → P03 生成结果 → P04 宠物档案 → P05 历史作品
3. **用户门禁**：布局、配色、交互与原型一致

**阶段 2：后端基础设施（自动连续，无用户门禁）**
1. B00 pycore 脚手架 → B01 SQLite + Session 中间件
2. 验收：ruff/mypy、`GET /health` 200

**阶段 3：逐功能闭环**
1. B02 示例 + P01 联调
2. B03~B06 生成链路 + P02/P03 联调
3. B07~B08 作品/档案 + P04/P05 联调

**阶段 4：E2E 回归**
1. 上传照片 → 生成四格 → 查看结果 → 档案沉淀 → 历史回看
2. **用户门禁**：全流程无阻塞 Bug

---

## 七、原型与文档索引

| 文件 | 路径 |
|------|------|
| PRD 定稿 | `docs/PRD.md` |
| 接口契约 | `docs/api-contracts.md` |
| 开发计划 | `docs/Plan.md` |
| 原型 | `docs/prototypes/PetComic.pen` |
