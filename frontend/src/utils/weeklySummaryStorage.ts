import type { WeeklySummary } from '@/types/weeklySummary'

const STORAGE_PREFIX = 'petcomic_weekly_summary'

function storageKey(weekKey: string, petId?: string): string {
  return petId ? `${STORAGE_PREFIX}_${weekKey}_${petId}` : `${STORAGE_PREFIX}_${weekKey}_all`
}

export function loadSavedWeeklySummary(weekKey: string, petId?: string): WeeklySummary | null {
  const raw = localStorage.getItem(storageKey(weekKey, petId))
  if (!raw) return null
  try {
    return JSON.parse(raw) as WeeklySummary
  } catch {
    return null
  }
}

export function saveWeeklySummary(summary: WeeklySummary, petId?: string): void {
  localStorage.setItem(storageKey(summary.week_start, petId), JSON.stringify(summary))
}
