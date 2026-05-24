import type { ApiResponse } from '@/types/api'
import type {
  PetDetail,
  PetsListData,
  UpdatePetData,
  UpdatePetPayload,
} from '@/types/pet'
import type { WorkListItem } from '@/types/work'

const initialPets: PetDetail[] = [
  {
    id: 'pet-uuid-001',
    name: '年糕',
    avatar_url: '/uploads/sessions/mock/niangao.jpg',
    species: 'cat',
    personality: '贪吃、装无辜、戏精',
    catchphrase: '本喵今天也要努力装无辜！',
    work_count: 3,
    created_at: '2026-05-22T10:00:00Z',
    updated_at: '2026-05-24T14:30:00Z',
    traits: { coat_color: '橘色', features: ['圆脸', '大眼睛'] },
  },
  {
    id: 'pet-uuid-002',
    name: '土豆',
    avatar_url: '/uploads/sessions/mock/tudou.jpg',
    species: 'dog',
    personality: '精力旺盛、拆家高手',
    catchphrase: '汪！这不是我干的！',
    work_count: 2,
    created_at: '2026-05-21T09:00:00Z',
    updated_at: '2026-05-23T11:00:00Z',
    traits: { coat_color: '黄白', features: ['短腿', '大耳朵'] },
  },
  {
    id: 'pet-uuid-003',
    name: '妮妮',
    avatar_url: '/uploads/sessions/mock/nini.jpg',
    species: 'cat',
    personality: '粘人、爱叫醒主人、装睡高手',
    catchphrase: '看见你醒了我就放心了，本喵继续睡。',
    work_count: 1,
    created_at: '2026-05-20T08:00:00Z',
    updated_at: '2026-05-24T07:30:00Z',
    traits: { coat_color: '银渐层', features: ['圆眼', '软萌'] },
  },
]

const mockPetWorks: Record<string, WorkListItem[]> = {
  'pet-uuid-001': [
    {
      id: 'work-mock-001',
      title: '年糕的小鱼干保卫战',
      pet_id: 'pet-uuid-001',
      pet_name: '年糕',
      style: 'q_cartoon',
      mode: 'daily_funny',
      cover_url: '/comics/niangao-merged.png',
      created_at: '2026-05-24T14:31:30Z',
    },
    {
      id: 'work-niangao-002',
      title: '橘猫与扫地机器人的战争',
      pet_id: 'pet-uuid-001',
      pet_name: '年糕',
      style: 'japanese_manga',
      mode: 'daily_funny',
      cover_url: '/comics/pencil/generated-1779605756871.png',
      created_at: '2026-05-22T10:15:00Z',
    },
  ],
  'pet-uuid-002': [
    {
      id: 'work-tudou-001',
      title: '柯基今天又不听话',
      pet_id: 'pet-uuid-002',
      pet_name: '土豆',
      style: 'q_cartoon',
      mode: 'daily_funny',
      cover_url: '/comics/tudou-merged.png',
      created_at: '2026-05-23T11:00:00Z',
    },
  ],
  'pet-uuid-003': [
    {
      id: 'work-nini-001',
      title: '妮妮的叫早与装睡',
      pet_id: 'pet-uuid-003',
      pet_name: '妮妮',
      style: 'q_cartoon',
      mode: 'daily_funny',
      cover_url: '/comics/nini-merged.png',
      created_at: '2026-05-24T07:30:00Z',
    },
  ],
}

let petsStore: PetDetail[] = initialPets.map((pet) => ({ ...pet }))

export function mockGetPets(): ApiResponse<PetsListData> {
  return {
    code: 200,
    message: 'success',
    data: {
      items: petsStore.map(({ traits: _traits, ...pet }) => pet),
    },
  }
}

export function mockGetPet(id: string): ApiResponse<PetDetail> {
  const pet = petsStore.find((item) => item.id === id)
  if (!pet) {
    return {
      code: 404,
      message: '宠物不存在',
      data: null as unknown as PetDetail,
    }
  }
  return { code: 200, message: 'success', data: { ...pet } }
}

export function mockUpdatePet(id: string, payload: UpdatePetPayload): ApiResponse<UpdatePetData> {
  const index = petsStore.findIndex((item) => item.id === id)
  if (index < 0) {
    return {
      code: 404,
      message: '宠物不存在',
      data: null as unknown as UpdatePetData,
    }
  }
  if (!payload.name.trim()) {
    return {
      code: 400,
      message: '参数错误：name 不能为空',
      data: null as unknown as UpdatePetData,
    }
  }

  const updatedAt = new Date().toISOString()
  petsStore[index] = {
    ...petsStore[index],
    name: payload.name,
    personality: payload.personality,
    catchphrase: payload.catchphrase,
    updated_at: updatedAt,
  }

  return {
    code: 200,
    message: 'success',
    data: {
      id,
      name: payload.name,
      personality: payload.personality,
      catchphrase: payload.catchphrase,
      updated_at: updatedAt,
    },
  }
}

export function mockGetPetWorks(id: string): ApiResponse<{
  items: WorkListItem[]
  total: number
  page: number
  page_size: number
}> {
  const items = mockPetWorks[id] ?? []
  return {
    code: 200,
    message: 'success',
    data: {
      items,
      total: items.length,
      page: 1,
      page_size: 12,
    },
  }
}

export function mockResetPets(): void {
  petsStore = initialPets.map((pet) => ({ ...pet }))
}
