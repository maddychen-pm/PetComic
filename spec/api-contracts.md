# 接口契约 — PetComic

> 前端 Mock 和后端实现的唯一对齐依据。任何变更必须同步更新本文件。  
> 最后更新：2026-05-24

---

## 通用约定

### 统一响应格式

```json
// 成功
{"code": 200, "message": "success", "data": { ... }}

// 错误
{"code": 400, "message": "参数错误：description 不能为空", "data": null}

// 分页
{"code": 200, "message": "success", "data": {"items": [...], "total": 100, "page": 1, "page_size": 20}}
```

### HTTP 状态码

| 状态码 | 含义 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 403 | 访问非本 session 资源 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

### 会话标识（MVP 无登录）

所有接口（除 `/health`、`/api/v1/examples`）需在请求头携带：

```
X-Session-Id: <uuid>
```

前端首次访问生成 UUID 写入 `localStorage`，后续请求自动附带。

### 枚举值

**漫画风格 `style`：** `japanese_manga` | `q_cartoon` | `watercolor`

**漫画模式 `mode`：** MVP 固定 `daily_funny`

**物种 `species`：** `cat` | `dog` | `other`

**生成状态 `status`：** `pending` | `processing` | `completed` | `failed`

**生成步骤 `current_step`：** `photo_analysis` | `role_extract` | `desc_understand` | `plot_generate` | `storyboard` | `dialogue` | `prompt_assemble` | `image_generate` | `done`

---

## 接口清单

---

### 零、健康检查

#### GET /health

**描述：** 服务健康检查

**响应（成功 200）：**
```json
{"status": "ok"}
```

---

### 一、示例模块

#### GET /api/v1/examples

**描述：** 首页示例漫画列表（静态预置，无需 session）

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "id": "ex-001",
        "title": "橘猫的偷吃计划",
        "pet_name": "年糕",
        "style": "q_cartoon",
        "cover_url": "/static/examples/ex-001-cover.png",
        "panels_preview": [
          "/static/examples/ex-001-p1.png",
          "/static/examples/ex-001-p2.png",
          "/static/examples/ex-001-p3.png",
          "/static/examples/ex-001-p4.png"
        ]
      }
    ]
  }
}
```

---

### 二、宠物模块

#### GET /api/v1/pets

**描述：** 列出当前 session 下所有宠物档案

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "id": "pet-uuid-001",
        "name": "年糕",
        "avatar_url": "/uploads/sessions/abc/photo1.jpg",
        "species": "cat",
        "personality": "贪吃、装无辜、戏精",
        "catchphrase": "本喵今天也要努力装无辜！",
        "work_count": 3,
        "created_at": "2026-05-22T10:00:00Z",
        "updated_at": "2026-05-24T14:30:00Z"
      }
    ]
  }
}
```

---

#### GET /api/v1/pets/{id}

**描述：** 获取单只宠物详情

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "pet-uuid-001",
    "name": "年糕",
    "avatar_url": "/uploads/sessions/abc/photo1.jpg",
    "species": "cat",
    "personality": "贪吃、装无辜、戏精",
    "catchphrase": "本喵今天也要努力装无辜！",
    "traits": {
      "coat_color": "橘色",
      "features": ["圆脸", "大眼睛"]
    },
    "work_count": 3,
    "created_at": "2026-05-22T10:00:00Z",
    "updated_at": "2026-05-24T14:30:00Z"
  }
}
```

**响应（失败 404）：**
```json
{"code": 404, "message": "宠物不存在", "data": null}
```

**响应（失败 403）：**
```json
{"code": 403, "message": "无权访问该宠物", "data": null}
```

---

#### PUT /api/v1/pets/{id}

**描述：** 更新宠物档案（name / personality / catchphrase）

**请求体：**
```json
{
  "name": "年糕",
  "personality": "贪吃、装无辜、戏精",
  "catchphrase": "本喵今天也要努力装无辜！"
}
```

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "pet-uuid-001",
    "name": "年糕",
    "personality": "贪吃、装无辜、戏精",
    "catchphrase": "本喵今天也要努力装无辜！",
    "updated_at": "2026-05-24T15:00:00Z"
  }
}
```

**响应（失败 400）：**
```json
{"code": 400, "message": "参数错误：name 不能为空", "data": null}
```

---

### 三、漫画生成模块

#### POST /api/v1/generations

**描述：** 提交漫画生成任务（multipart/form-data）

**请求体（multipart）：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| photos | file[] | 是 | 1~3 张宠物照片，JPG/PNG/WebP，单张 ≤5MB |
| description | string | 是 | 日常描述，10~500 字 |
| style | string | 是 | `japanese_manga` / `q_cartoon` / `watercolor` |
| mode | string | 否 | MVP 固定 `daily_funny`，可省略 |
| pet_id | string | 否 | 关联已有宠物；省略则新建 |

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "gen-uuid-001",
    "status": "pending",
    "current_step": "photo_analysis",
    "created_at": "2026-05-24T14:30:00Z"
  }
}
```

**响应（失败 400）：**
```json
{"code": 400, "message": "参数错误：至少需要上传 1 张照片", "data": null}
```

---

#### GET /api/v1/generations/{id}

**描述：** 查询生成任务进度；完成后返回作品摘要

**响应（进行中 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "gen-uuid-001",
    "status": "processing",
    "current_step": "plot_generate",
    "pet_id": "pet-uuid-001",
    "created_at": "2026-05-24T14:30:00Z"
  }
}
```

**响应（完成 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "gen-uuid-001",
    "status": "completed",
    "current_step": "done",
    "pet_id": "pet-uuid-001",
    "result_work_id": "work-uuid-001",
    "completed_at": "2026-05-24T14:31:30Z"
  }
}
```

**响应（失败 200，任务失败）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "gen-uuid-001",
    "status": "failed",
    "current_step": "dialogue",
    "error_message": "台词生成失败，请重试",
    "completed_at": "2026-05-24T14:31:00Z"
  }
}
```

**响应（失败 404）：**
```json
{"code": 404, "message": "生成任务不存在", "data": null}
```

---

### 四、作品模块

#### GET /api/v1/works

**描述：** 历史作品列表，支持按宠物筛选与分页

**Query 参数：**

| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| pet_id | string | 否 | 筛选指定宠物作品 |
| page | int | 否 | 默认 1 |
| page_size | int | 否 | 默认 12 |

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "id": "work-uuid-001",
        "title": "年糕的小鱼干保卫战",
        "pet_id": "pet-uuid-001",
        "pet_name": "年糕",
        "style": "q_cartoon",
        "mode": "daily_funny",
        "cover_url": "/generated/work-uuid-001/cover.png",
        "created_at": "2026-05-24T14:31:30Z"
      }
    ],
    "total": 4,
    "page": 1,
    "page_size": 12
  }
}
```

---

#### GET /api/v1/works/{id}

**描述：** 作品详情（含四格 panels）

**响应（成功 200）：**
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": "work-uuid-001",
    "title": "年糕的小鱼干保卫战",
    "description": "今天年糕趁我不注意，偷吃了桌上的小鱼干…",
    "pet_id": "pet-uuid-001",
    "pet_name": "年糕",
    "style": "q_cartoon",
    "mode": "daily_funny",
    "cover_url": "/generated/work-uuid-001/cover.png",
    "panels": [
      {
        "index": 1,
        "image_url": "/generated/work-uuid-001/panel-1.png",
        "dialogue": "",
        "narration": "旁白：一个寻常的午后，厨房飘来可疑香味…",
        "shot_type": "全景"
      },
      {
        "index": 2,
        "image_url": "/generated/work-uuid-001/panel-2.png",
        "dialogue": "年糕：「我就闻闻，绝对不吃！」",
        "narration": "",
        "shot_type": "特写"
      },
      {
        "index": 3,
        "image_url": "/generated/work-uuid-001/panel-3.png",
        "dialogue": "",
        "narration": "旁白：三秒后，案发现场只留下空袋子和无辜脸。",
        "shot_type": "中景"
      },
      {
        "index": 4,
        "image_url": "/generated/work-uuid-001/panel-4.png",
        "dialogue": "年糕：「本喵今天也要努力装无辜！」",
        "narration": "",
        "shot_type": "特写"
      }
    ],
    "generation_id": "gen-uuid-001",
    "created_at": "2026-05-24T14:31:30Z"
  }
}
```

**响应（失败 404）：**
```json
{"code": 404, "message": "作品不存在", "data": null}
```

---

#### GET /api/v1/works/{id}/download

**描述：** 下载四格合集 PNG

**响应（成功 200）：**  
`Content-Type: image/png`，二进制流

**响应（失败 404）：**
```json
{"code": 404, "message": "作品不存在", "data": null}
```

---

#### GET /api/v1/pets/{id}/works

**描述：** 获取指定宠物的历史作品（P04 档案页用）

**Query 参数：** `page`、`page_size`（同上）

**响应（成功 200）：** 同 `GET /api/v1/works`，items 仅含该 pet_id 作品

---
