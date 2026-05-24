// 漫画 ID → Pencil 原型导出的 PNG（位于 frontend/public/comics/）

const PENCIL = '/comics/pencil'

/** 四格合并大图（结果页 / Hero） */
export const comicMergedImages: Record<string, string> = {
  'work-nini-001': '/comics/nini-merged.png',
  'ex-004': '/comics/nini-merged.png',
  'work-mock-001': '/comics/niangao-merged.png',
  'ex-001': '/comics/niangao-merged.png',
  'work-niangao-002': `${PENCIL}/generated-1779605756871.png`,
  'work-tudou-001': '/comics/tudou-merged.png',
  'ex-002': '/comics/tudou-merged.png',
  'work-tuanzi-001': '/comics/tuanzi-merged.png',
  'ex-003': '/comics/tuanzi-merged.png',
}

/** 列表/轮播缩略图 */
export const comicThumbImages: Record<string, string> = {
  'work-nini-001': `${PENCIL}/generated-1779606018111.png`,
  'ex-004': `${PENCIL}/generated-1779606018111.png`,
  'work-mock-001': `${PENCIL}/generated-1779605782387.png`,
  'ex-001': `${PENCIL}/generated-1779605782387.png`,
  'work-niangao-002': `${PENCIL}/generated-1779605785420.png`,
  'work-tudou-001': `${PENCIL}/generated-1779605856992.png`,
  'ex-002': `${PENCIL}/generated-1779605856992.png`,
  'work-tuanzi-001': `${PENCIL}/generated-1779605863722.png`,
  'ex-003': `${PENCIL}/generated-1779605863722.png`,
}

const exampleToWorkId: Record<string, string> = {
  'ex-001': 'work-mock-001',
  'ex-002': 'work-tudou-001',
  'ex-003': 'work-tuanzi-001',
  'ex-004': 'work-nini-001',
}

export const petAvatarImages: Record<string, string> = {
  'pet-uuid-001': `${PENCIL}/generated-1779605755009.png`,
  'pet-uuid-002': `${PENCIL}/generated-1779605746434.png`,
  'pet-uuid-003': `${PENCIL}/generated-1779605760866.png`,
}

function resolveComicId(comicId: string): string {
  return exampleToWorkId[comicId] ?? comicId
}

export function getComicMergedImage(comicId?: string): string | null {
  if (!comicId) return null
  return comicMergedImages[comicId] ?? comicMergedImages[resolveComicId(comicId)] ?? null
}

export function getComicThumbImage(comicId?: string): string | null {
  if (!comicId) return null
  return comicThumbImages[comicId] ?? comicThumbImages[resolveComicId(comicId)] ?? getComicMergedImage(comicId)
}

export function getPetAvatarImage(petId: string): string | null {
  return petAvatarImages[petId] ?? null
}
