import type { ApiResponse } from '@/types/api'
import type { WorkDetail, WorkListData } from '@/types/work'
import { getComicMergedImage } from '@/utils/comicAssets'

const nianGaoWork: WorkDetail = {
  id: 'work-mock-001',
  title: '年糕的小鱼干保卫战',
  description: '今天年糕趁我不注意，偷吃了桌上的小鱼干，被发现后装无辜，最后还舔了舔嘴巴。',
  pet_id: 'pet-uuid-001',
  pet_name: '年糕',
  style: 'q_cartoon',
  mode: 'daily_funny',
  cover_url: '/comics/niangao-merged.png',
  panels: [
    {
      index: 1,
      image_url: '/generated/work-mock-001/panel-1.png',
      dialogue: '',
      narration: '旁白：一个寻常的午后，厨房飘来可疑香味…',
      shot_type: '全景',
    },
    {
      index: 2,
      image_url: '/generated/work-mock-001/panel-2.png',
      dialogue: '年糕：「我就闻闻，绝对不吃！」',
      narration: '',
      shot_type: '特写',
    },
    {
      index: 3,
      image_url: '/generated/work-mock-001/panel-3.png',
      dialogue: '',
      narration: '旁白：三秒后，案发现场只留下空袋子和无辜脸。',
      shot_type: '中景',
    },
    {
      index: 4,
      image_url: '/generated/work-mock-001/panel-4.png',
      dialogue: '年糕：「本喵今天也要努力装无辜！」',
      narration: '',
      shot_type: '特写',
    },
  ],
  generation_id: 'gen-mock-001',
  created_at: '2026-05-24T14:31:30Z',
}

const niniWork: WorkDetail = {
  id: 'work-nini-001',
  title: '妮妮的叫早与装睡',
  description: '每天早上妮妮准时叫醒主人，确认主人醒了之后就安心继续睡。',
  pet_id: 'pet-uuid-003',
  pet_name: '妮妮',
  style: 'q_cartoon',
  mode: 'daily_funny',
  cover_url: '/comics/nini-merged.png',
  panels: [
    {
      index: 1,
      image_url: '/generated/work-nini-001/panel-1.png',
      dialogue: '',
      narration: '旁白：又是一个工作日的早晨，2岁的银渐层妮妮，准时比闹钟先上岗。',
      shot_type: '全景',
    },
    {
      index: 2,
      image_url: '/generated/work-nini-001/panel-2.png',
      dialogue: '妮妮：「起床啦！太阳都晒屁股啦！」（小脚踩踩踩）',
      narration: '',
      shot_type: '特写',
    },
    {
      index: 3,
      image_url: '/generated/work-nini-001/panel-3.png',
      dialogue: '',
      narration: '旁白：我终于睁开眼。她确认我真的醒了——表情瞬间松弛下来。',
      shot_type: '中景',
    },
    {
      index: 4,
      image_url: '/generated/work-nini-001/panel-4.png',
      dialogue: '妮妮：（安心蜷成团）「zzZ…看见你醒了我就放心了，本喵继续睡。」',
      narration: '',
      shot_type: '特写',
    },
  ],
  generation_id: 'gen-mock-nini',
  created_at: '2026-05-24T07:30:00Z',
}

const tudouWork: WorkDetail = {
  id: 'work-tudou-001',
  title: '柯基今天又不听话',
  description: '土豆又把沙发垫啃了一个角，被发现后立刻装傻。',
  pet_id: 'pet-uuid-002',
  pet_name: '土豆',
  style: 'q_cartoon',
  mode: 'daily_funny',
  cover_url: '/comics/tudou-merged.png',
  panels: [
    { index: 1, image_url: '/generated/work-tudou-001/panel-1.png', dialogue: '', narration: '旁白：又是一个平静的下午…', shot_type: '全景' },
    { index: 2, image_url: '/generated/work-tudou-001/panel-2.png', dialogue: '土豆：「我只是帮沙发通风！」', narration: '', shot_type: '特写' },
    { index: 3, image_url: '/generated/work-tudou-001/panel-3.png', dialogue: '', narration: '旁白：案发现场留下一排小脚印。', shot_type: '中景' },
    { index: 4, image_url: '/generated/work-tudou-001/panel-4.png', dialogue: '土豆：「汪！这不是我干的！」', narration: '', shot_type: '特写' },
  ],
  generation_id: 'gen-mock-tudou',
  created_at: '2026-05-23T11:00:00Z',
}

const nianGaoWork2: WorkDetail = {
  id: 'work-niangao-002',
  title: '橘猫与扫地机器人的战争',
  description: '年糕和扫地机器人对峙了一整个下午。',
  pet_id: 'pet-uuid-001',
  pet_name: '年糕',
  style: 'japanese_manga',
  mode: 'daily_funny',
  cover_url: '/comics/pencil/generated-1779605756871.png',
  panels: [
    { index: 1, image_url: '/generated/work-niangao-002/panel-1.png', dialogue: '', narration: '旁白：客厅迎来新成员——扫地机器人。', shot_type: '全景' },
    { index: 2, image_url: '/generated/work-niangao-002/panel-2.png', dialogue: '年糕：「此路是我开！」', narration: '', shot_type: '特写' },
    { index: 3, image_url: '/generated/work-niangao-002/panel-3.png', dialogue: '', narration: '旁白：双方僵持，互不相让。', shot_type: '中景' },
    { index: 4, image_url: '/generated/work-niangao-002/panel-4.png', dialogue: '年糕：「本喵今天也要努力装无辜！」', narration: '', shot_type: '特写' },
  ],
  generation_id: 'gen-mock-niangao-2',
  created_at: '2026-05-22T10:15:00Z',
}

const mockWorks: Record<string, WorkDetail> = {
  'work-mock-001': nianGaoWork,
  'work-nini-001': niniWork,
  'work-tudou-001': tudouWork,
  'work-niangao-002': nianGaoWork2,
  'work-tuanzi-001': {
    id: 'work-tuanzi-001',
    title: '银渐层的午后阳光',
    description: '团子在阳光里睡了一整个下午，谁叫都不醒。',
    pet_id: 'pet-uuid-tuanzi',
    pet_name: '团子',
    style: 'watercolor',
    mode: 'daily_funny',
    cover_url: '/comics/tuanzi-merged.png',
    panels: [
      { index: 1, image_url: '/generated/work-tuanzi-001/panel-1.png', dialogue: '', narration: '旁白：午后的阳光洒满窗台…', shot_type: '全景' },
      { index: 2, image_url: '/generated/work-tuanzi-001/panel-2.png', dialogue: '团子：「呼噜呼噜…」', narration: '', shot_type: '特写' },
      { index: 3, image_url: '/generated/work-tuanzi-001/panel-3.png', dialogue: '', narration: '旁白：叫不醒，抱不动，只能拍照留念。', shot_type: '中景' },
      { index: 4, image_url: '/generated/work-tuanzi-001/panel-4.png', dialogue: '团子：「别吵，我在充电。」', narration: '', shot_type: '特写' },
    ],
    generation_id: 'gen-mock-tuanzi',
    created_at: '2026-05-21T15:00:00Z',
  },
}

function toListItem(work: WorkDetail) {
  return {
    id: work.id,
    title: work.title,
    pet_id: work.pet_id,
    pet_name: work.pet_name,
    style: work.style,
    mode: work.mode,
    cover_url: work.cover_url,
    created_at: work.created_at,
  }
}

export function mockGetWorks(params?: {
  pet_id?: string
  page?: number
  page_size?: number
}): ApiResponse<WorkListData> {
  let items = Object.values(mockWorks).map(toListItem)
  if (params?.pet_id) {
    items = items.filter((item) => item.pet_id === params.pet_id)
  }
  items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  const page = params?.page ?? 1
  const pageSize = params?.page_size ?? 12
  return {
    code: 200,
    message: 'success',
    data: {
      items,
      total: items.length,
      page,
      page_size: pageSize,
    },
  }
}

export function mockGetWork(id: string): ApiResponse<WorkDetail> {
  const work = mockWorks[id]
  if (!work) {
    return {
      code: 404,
      message: '作品不存在',
      data: null as unknown as WorkDetail,
    }
  }
  return { code: 200, message: 'success', data: work }
}

export async function mockDownloadWork(id: string): Promise<Blob> {
  const imageUrl = getComicMergedImage(id)
  if (imageUrl) {
    const response = await fetch(imageUrl)
    if (response.ok) {
      return response.blob()
    }
  }

  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 520
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('无法创建画布')

  ctx.fillStyle = '#FFFBF5'
  ctx.fillRect(0, 0, 640, 520)
  ctx.strokeStyle = '#E8654A'
  ctx.lineWidth = 4
  ctx.strokeRect(8, 8, 624, 504)
  ctx.fillStyle = '#E8654A'
  ctx.font = '24px sans-serif'
  ctx.fillText('PetComic', 280, 270)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('生成图片失败'))
    }, 'image/png')
  })
}
