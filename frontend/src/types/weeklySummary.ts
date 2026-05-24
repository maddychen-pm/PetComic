import type { WorkListItem } from '@/types/work'

export interface WeeklySummaryContent {
  week_title: string
  keywords: string[]
  pet_mood: string
  highlights: string
  daily_review: string
  pet_perspective: string
  relationship_change: string
  share_text: string
}

export interface WeeklySummary {
  id: string
  week_start: string
  week_end: string
  pet_id?: string
  pet_name?: string
  work_ids: string[]
  works_count: number
  content: WeeklySummaryContent
  saved: boolean
  created_at: string
}

export interface WeeklyWorksData {
  week_start: string
  week_end: string
  week_label: string
  items: WorkListItem[]
  total: number
}

export interface GenerateWeeklySummaryParams {
  pet_id?: string
  week_start?: string
}
