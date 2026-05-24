import type { ApiResponse } from '@/types/api'
import type { WorkListItem } from '@/types/work'
import type {
  GeneratePeriodSummaryParams,
  PeriodSummary,
  PeriodSummaryContent,
  SummaryPeriod,
  TimelineData,
} from '@/types/periodSummary'
import { PERIOD_CONFIG } from '@/types/periodSummary'
import {
  getPeriodRangeByKey,
  isDateInPeriod,
  listPeriodRanges,
} from '@/utils/periodRange'
import {
  loadLegacyWeeklySummary,
  loadSavedPeriodSummary,
  savePeriodSummary,
} from '@/utils/periodSummaryStorage'
import { mockGetWorks } from '@/mocks/works'

function getAllWorks(petId?: string): WorkListItem[] {
  const response = mockGetWorks({ pet_id: petId, page_size: 100 })
  return response.data.items.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  )
}

function filterWorksInRange(works: WorkListItem[], periodKey: string, period: SummaryPeriod): WorkListItem[] {
  const target = getPeriodRangeByKey(period, periodKey)
  if (!target) return []
  return works
    .filter((item) => isDateInPeriod(item.created_at, target))
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
}

function loadSavedSummary(
  period: SummaryPeriod,
  periodKey: string,
  petId?: string,
): PeriodSummary | null {
  const saved = loadSavedPeriodSummary(period, periodKey, petId)
  if (saved) return saved
  if (period === 'week') {
    return loadLegacyWeeklySummary(periodKey, petId)
  }
  return null
}

function buildSummaryContent(
  works: WorkListItem[],
  period: SummaryPeriod,
  petName?: string,
): PeriodSummaryContent {
  const config = PERIOD_CONFIG[period]
  const names = [...new Set(works.map((w) => w.pet_name))]
  const displayPet = petName ?? (names.length === 1 ? names[0] : '毛孩子们')
  const titles = works.map((w) => w.title).join('、')
  const titleSuffix = period === 'week' ? '元气一周' : period === 'month' ? '温暖一月' : '陪伴一年'

  return {
    title: `${displayPet}的${titleSuffix}`,
    keywords: ['偷吃现场', '装无辜', '日常搞笑', '陪伴感'],
    pet_mood: works.length >= 3
      ? `${config.unit}整体情绪偏活泼，偶尔捣蛋，但大部分时间都在用可爱换取原谅。`
      : `${config.unit}记录不多，但每一次互动都充满了熟悉的日常感。`,
    highlights: `${config.unit}最出圈的时刻是「${works[0]?.title ?? '某次日常'}」——${displayPet}再次用实力证明：可爱是最好的免罪金牌。`,
    daily_review: works
      .map((work, index) => `${index + 1}. ${work.title}（${work.pet_name}）`)
      .join('\n'),
    pet_perspective: `${names.length > 1 ? '我们' : '本喵/汪'}觉得，${config.unit}主人记录得不错。${titles} 都是真实发生的精彩瞬间，下次还敢。`,
    relationship_change: `你和 ${displayPet} 的默契又加深了一层——你负责记录，${displayPet} 负责提供素材。信任值 +1，捣蛋值也 +1。`,
    share_text: `和 ${displayPet} 的${config.label}回忆已存档！关键词：${['偷吃', '装无辜', '贴贴'].join(' · ')}。用 PetComic 把日常变成漫画，每一格都是回忆 🐾`,
  }
}

export function mockGetTimeline(petId?: string, period: SummaryPeriod = 'week'): ApiResponse<TimelineData> {
  const works = getAllWorks(petId)
  const ranges = listPeriodRanges(period, PERIOD_CONFIG[period].count)
  const minWorks = PERIOD_CONFIG[period].minWorks

  const nodes = ranges.map((range) => {
    const periodWorks = works.filter((item) => isDateInPeriod(item.created_at, range))
    const summary = loadSavedSummary(period, range.key, petId)
    return {
      range,
      works_count: periodWorks.length,
      can_generate: periodWorks.length >= minWorks,
      summary,
    }
  })

  return {
    code: 200,
    message: 'success',
    data: { period, nodes },
  }
}

export function mockGetPeriodWorks(
  period: SummaryPeriod,
  periodKey: string,
  petId?: string,
): ApiResponse<{ items: WorkListItem[]; total: number }> {
  const works = filterWorksInRange(getAllWorks(petId), periodKey, period)
  return {
    code: 200,
    message: 'success',
    data: { items: works, total: works.length },
  }
}

export async function mockGeneratePeriodSummary(
  params: GeneratePeriodSummaryParams,
): Promise<ApiResponse<PeriodSummary>> {
  await new Promise((resolve) => window.setTimeout(resolve, 1500))

  const { period, period_key: periodKey, pet_id: petId } = params
  const config = PERIOD_CONFIG[period]
  const works = filterWorksInRange(getAllWorks(petId), periodKey, period)

  if (works.length < config.minWorks) {
    return {
      code: 400,
      message: `${config.unit}记录不足 ${config.minWorks} 条，继续记录更多宠物日常后再生成${config.label}总结吧`,
      data: null as unknown as PeriodSummary,
    }
  }

  const range = getPeriodRangeByKey(period, periodKey)
  if (!range) {
    return { code: 404, message: '时间范围不存在', data: null as unknown as PeriodSummary }
  }

  const petName = petId ? works[0]?.pet_name : undefined
  const chronologicalIds = works
    .slice()
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .map((w) => w.id)

  const summary: PeriodSummary = {
    id: `${period}-${periodKey}-${petId ?? 'all'}`,
    period,
    period_key: periodKey,
    period_start: range.startIso,
    period_end: range.endIso,
    period_label: range.label,
    pet_id: petId,
    pet_name: petName,
    work_ids: chronologicalIds,
    works_count: works.length,
    content: buildSummaryContent(works, period, petName),
    saved: false,
    created_at: new Date().toISOString(),
  }

  return { code: 200, message: 'success', data: summary }
}

export function mockSavePeriodSummary(summary: PeriodSummary): ApiResponse<PeriodSummary> {
  const saved: PeriodSummary = { ...summary, saved: true }
  savePeriodSummary(saved, summary.pet_id)
  return { code: 200, message: 'success', data: saved }
}
