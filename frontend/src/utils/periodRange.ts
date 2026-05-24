import type { PeriodRange, SummaryPeriod } from '@/types/periodSummary'

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function formatShortDate(date: Date): string {
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

function startOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function endOfDay(date: Date): Date {
  const d = new Date(date)
  d.setHours(23, 59, 59, 999)
  return d
}

export function getWeekRange(referenceDate: Date = new Date()): PeriodRange {
  const base = startOfDay(referenceDate)
  const day = base.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day

  const start = new Date(base)
  start.setDate(base.getDate() + diffToMonday)

  const end = endOfDay(new Date(start))
  end.setDate(start.getDate() + 6)

  const key = toDateKey(start)
  const nowKey = toDateKey(getWeekRangeStart(new Date()))

  return {
    period: 'week',
    start,
    end,
    startIso: key,
    endIso: toDateKey(end),
    label: `${formatShortDate(start)} - ${formatShortDate(end)}`,
    key,
    isCurrent: key === nowKey,
  }
}

function getWeekRangeStart(date: Date): Date {
  const base = startOfDay(date)
  const day = base.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day
  const start = new Date(base)
  start.setDate(base.getDate() + diffToMonday)
  return start
}

export function getMonthRange(referenceDate: Date = new Date()): PeriodRange {
  const base = new Date(referenceDate)
  const start = startOfDay(new Date(base.getFullYear(), base.getMonth(), 1))
  const end = endOfDay(new Date(base.getFullYear(), base.getMonth() + 1, 0))
  const key = `${base.getFullYear()}-${pad(base.getMonth() + 1)}`
  const now = new Date()

  return {
    period: 'month',
    start,
    end,
    startIso: toDateKey(start),
    endIso: toDateKey(end),
    label: `${base.getFullYear()}年${base.getMonth() + 1}月`,
    key,
    isCurrent: key === `${now.getFullYear()}-${pad(now.getMonth() + 1)}`,
  }
}

export function getYearRange(referenceDate: Date = new Date()): PeriodRange {
  const year = referenceDate.getFullYear()
  const start = startOfDay(new Date(year, 0, 1))
  const end = endOfDay(new Date(year, 11, 31))
  const key = String(year)

  return {
    period: 'year',
    start,
    end,
    startIso: toDateKey(start),
    endIso: toDateKey(end),
    label: `${year}年`,
    key,
    isCurrent: year === new Date().getFullYear(),
  }
}

export function getPeriodRangeByKey(period: SummaryPeriod, periodKey: string): PeriodRange | null {
  if (period === 'year') {
    const year = Number.parseInt(periodKey, 10)
    if (Number.isNaN(year)) return null
    return getYearRange(new Date(year, 6, 1))
  }
  if (period === 'month') {
    const [yearStr, monthStr] = periodKey.split('-')
    const year = Number.parseInt(yearStr, 10)
    const month = Number.parseInt(monthStr, 10) - 1
    if (Number.isNaN(year) || Number.isNaN(month)) return null
    return getMonthRange(new Date(year, month, 1))
  }
  const date = new Date(`${periodKey}T00:00:00`)
  if (Number.isNaN(date.getTime())) return null
  return getWeekRange(date)
}

export function getPeriodRange(period: SummaryPeriod, referenceDate: Date = new Date()): PeriodRange {
  if (period === 'month') return getMonthRange(referenceDate)
  if (period === 'year') return getYearRange(referenceDate)
  return getWeekRange(referenceDate)
}

export function listPeriodRanges(period: SummaryPeriod, count: number, referenceDate = new Date()): PeriodRange[] {
  const ranges: PeriodRange[] = []
  for (let i = 0; i < count; i += 1) {
    const date = new Date(referenceDate)
    if (period === 'week') {
      date.setDate(date.getDate() - i * 7)
      ranges.push(getWeekRange(date))
    } else if (period === 'month') {
      date.setMonth(date.getMonth() - i)
      ranges.push(getMonthRange(date))
    } else {
      date.setFullYear(date.getFullYear() - i)
      ranges.push(getYearRange(date))
    }
  }
  return ranges
}

export function isDateInPeriod(iso: string, range: PeriodRange): boolean {
  const date = new Date(iso)
  return date >= range.start && date <= range.end
}

// 兼容旧引用
export type WeekRange = PeriodRange
export const isDateInWeek = isDateInPeriod
