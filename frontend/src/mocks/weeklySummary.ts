import type { ApiResponse } from '@/types/api'
import type { WorkListItem } from '@/types/work'
import type {
  GenerateWeeklySummaryParams,
  WeeklySummary,
  WeeklySummaryContent,
  WeeklyWorksData,
} from '@/types/weeklySummary'
import { getWeekRange, isDateInWeek } from '@/utils/weekRange'
import { loadSavedWeeklySummary, saveWeeklySummary } from '@/utils/weeklySummaryStorage'
import { mockGetWorks } from '@/mocks/works'

const MIN_WORKS_FOR_SUMMARY = 2

function filterWeeklyWorks(petId?: string): WorkListItem[] {
  const week = getWeekRange()
  const response = mockGetWorks({ pet_id: petId, page_size: 100 })
  return response.data.items
    .filter((item) => isDateInWeek(item.created_at, week))
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

function buildSummaryContent(works: WorkListItem[], petName?: string): WeeklySummaryContent {
  const names = [...new Set(works.map((w) => w.pet_name))]
  const displayPet = petName ?? (names.length === 1 ? names[0] : '毛孩子们')
  const titles = works.map((w) => w.title).join('、')

  return {
    week_title: `${displayPet}的元气一周`,
    keywords: ['偷吃现场', '装无辜', '日常搞笑', '陪伴感'],
    pet_mood: works.length >= 3
      ? '本周整体情绪偏活泼，偶尔捣蛋，但大部分时间都在用可爱换取原谅。'
      : '本周记录不多，但每一次互动都充满了熟悉的日常感。',
    highlights: `本周最出圈的时刻是「${works[0]?.title ?? '某次日常'}」——${displayPet}再次用实力证明：可爱是最好的免罪金牌。`,
    daily_review: works
      .map((work, index) => `${index + 1}. ${work.title}（${work.pet_name}）`)
      .join('\n'),
    pet_perspective: `本${names.length > 1 ? '们' : '喵/汪'}觉得，这周主人记录得不错。${titles} 都是真实发生的精彩瞬间，本${names.length > 1 ? '们' : '喵/汪'}表示：下次还敢。`,
    relationship_change: `你和 ${displayPet} 的默契又加深了一层——你负责记录，${displayPet} 负责提供素材。信任值 +1，捣蛋值也 +1。`,
    share_text: `和 ${displayPet} 又度过了一周！本周关键词：${['偷吃', '装无辜', '贴贴'].join(' · ')}。用 PetComic 把日常变成漫画，每一格都是回忆 🐾`,
  }
}

export function mockGetWeeklyWorks(petId?: string): ApiResponse<WeeklyWorksData> {
  const week = getWeekRange()
  const items = filterWeeklyWorks(petId)

  return {
    code: 200,
    message: 'success',
    data: {
      week_start: week.startIso,
      week_end: week.endIso,
      week_label: week.label,
      items,
      total: items.length,
    },
  }
}

export async function mockGenerateWeeklySummary(
  params?: GenerateWeeklySummaryParams,
): Promise<ApiResponse<WeeklySummary>> {
  await new Promise((resolve) => window.setTimeout(resolve, 1500))

  const week = getWeekRange()
  const works = filterWeeklyWorks(params?.pet_id)

  if (works.length < MIN_WORKS_FOR_SUMMARY) {
    return {
      code: 400,
      message: `本周记录不足 ${MIN_WORKS_FOR_SUMMARY} 条，继续记录更多宠物日常后再生成周报吧`,
      data: null as unknown as WeeklySummary,
    }
  }

  const petName = params?.pet_id
    ? works[0]?.pet_name
    : undefined

  const summary: WeeklySummary = {
    id: `weekly-${week.key}-${params?.pet_id ?? 'all'}`,
    week_start: week.startIso,
    week_end: week.endIso,
    pet_id: params?.pet_id,
    pet_name: petName,
    work_ids: works
      .slice()
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      .map((w) => w.id),
    works_count: works.length,
    content: buildSummaryContent(works, petName),
    saved: false,
    created_at: new Date().toISOString(),
  }

  return { code: 200, message: 'success', data: summary }
}

export function mockGetSavedWeeklySummary(petId?: string): ApiResponse<WeeklySummary | null> {
  const week = getWeekRange()
  const saved = loadSavedWeeklySummary(week.key, petId)
  return {
    code: 200,
    message: 'success',
    data: saved,
  }
}

export function mockSaveWeeklySummary(summary: WeeklySummary): ApiResponse<WeeklySummary> {
  const saved: WeeklySummary = { ...summary, saved: true }
  saveWeeklySummary(saved, summary.pet_id)
  return { code: 200, message: 'success', data: saved }
}
