export type SummaryPeriod = 'week' | 'month' | 'year'

export interface PeriodRange {
  period: SummaryPeriod
  start: Date
  end: Date
  startIso: string
  endIso: string
  label: string
  key: string
  isCurrent: boolean
}

export interface PeriodSummaryContent {
  title: string
  keywords: string[]
  pet_mood: string
  highlights: string
  daily_review: string
  pet_perspective: string
  relationship_change: string
  share_text: string
}

export interface PeriodSummary {
  id: string
  period: SummaryPeriod
  period_key: string
  period_start: string
  period_end: string
  period_label: string
  pet_id?: string
  pet_name?: string
  work_ids: string[]
  works_count: number
  content: PeriodSummaryContent
  saved: boolean
  created_at: string
}

export interface TimelineNodeData {
  range: PeriodRange
  works_count: number
  can_generate: boolean
  summary: PeriodSummary | null
}

export interface TimelineData {
  period: SummaryPeriod
  nodes: TimelineNodeData[]
}

export interface GeneratePeriodSummaryParams {
  period: SummaryPeriod
  period_key: string
  pet_id?: string
}

export const PERIOD_CONFIG: Record<
  SummaryPeriod,
  { label: string; unit: string; minWorks: number; count: number; generateLabel: string }
> = {
  week: { label: '周度', unit: '本周', minWorks: 2, count: 6, generateLabel: '生成本周总结' },
  month: { label: '月度', unit: '本月', minWorks: 3, count: 6, generateLabel: '生成本月总结' },
  year: { label: '年度', unit: '本年', minWorks: 4, count: 4, generateLabel: '生成本年总结' },
}

export function getSectionTitles(period: SummaryPeriod) {
  const unit = PERIOD_CONFIG[period].unit
  return {
    keywords: `${unit}关键词`,
    mood: `${unit}宠物情绪`,
    highlights: `${unit}高光时刻`,
    review: `${unit}日常回顾`,
    perspective: '宠物视角总结',
    relationship: '主人和宠物的关系变化',
    share: '适合分享的文案',
  }
}
