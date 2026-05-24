import type { PeriodSummary, SummaryPeriod } from '@/types/periodSummary'

const STORAGE_PREFIX = 'petcomic_period_summary'

function storageKey(period: SummaryPeriod, periodKey: string, petId?: string): string {
  const scope = petId ?? 'all'
  return `${STORAGE_PREFIX}_${period}_${periodKey}_${scope}`
}

export function loadSavedPeriodSummary(
  period: SummaryPeriod,
  periodKey: string,
  petId?: string,
): PeriodSummary | null {
  const raw = localStorage.getItem(storageKey(period, periodKey, petId))
  if (!raw) return null
  try {
    return JSON.parse(raw) as PeriodSummary
  } catch {
    return null
  }
}

export function savePeriodSummary(summary: PeriodSummary, petId?: string): void {
  localStorage.setItem(
    storageKey(summary.period, summary.period_key, petId),
    JSON.stringify(summary),
  )
}

// 兼容旧周报存储 key
const LEGACY_PREFIX = 'petcomic_weekly_summary'

export function loadLegacyWeeklySummary(weekKey: string, petId?: string): PeriodSummary | null {
  const scope = petId ?? 'all'
  const raw = localStorage.getItem(`${LEGACY_PREFIX}_${weekKey}_${scope}`)
  if (!raw) return null
  try {
    const legacy = JSON.parse(raw) as {
      id: string
      week_start: string
      week_end: string
      pet_id?: string
      pet_name?: string
      work_ids: string[]
      works_count: number
      content: {
        week_title: string
        keywords: string[]
        pet_mood: string
        highlights: string
        daily_review: string
        pet_perspective: string
        relationship_change: string
        share_text: string
      }
      saved: boolean
      created_at: string
    }
    return {
      id: legacy.id,
      period: 'week',
      period_key: legacy.week_start,
      period_start: legacy.week_start,
      period_end: legacy.week_end,
      period_label: '',
      pet_id: legacy.pet_id,
      pet_name: legacy.pet_name,
      work_ids: legacy.work_ids,
      works_count: legacy.works_count,
      content: {
        title: legacy.content.week_title,
        keywords: legacy.content.keywords,
        pet_mood: legacy.content.pet_mood,
        highlights: legacy.content.highlights,
        daily_review: legacy.content.daily_review,
        pet_perspective: legacy.content.pet_perspective,
        relationship_change: legacy.content.relationship_change,
        share_text: legacy.content.share_text,
      },
      saved: legacy.saved,
      created_at: legacy.created_at,
    }
  } catch {
    return null
  }
}
