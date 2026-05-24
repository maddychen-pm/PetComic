import api from './api'
import {
  mockGeneratePeriodSummary,
  mockGetPeriodWorks,
  mockGetTimeline,
  mockSavePeriodSummary,
} from '@/mocks/periodSummary'
import type { ApiResponse } from '@/types/api'
import type {
  GeneratePeriodSummaryParams,
  PeriodSummary,
  SummaryPeriod,
  TimelineData,
} from '@/types/periodSummary'
import type { WorkListItem } from '@/types/work'

export const periodSummaryService = {
  async getTimeline(petId?: string, period: SummaryPeriod = 'week'): Promise<ApiResponse<TimelineData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetTimeline(petId, period)
    }
    const response = await api.get<ApiResponse<TimelineData>>('/v1/timeline', {
      params: { pet_id: petId, period },
    })
    return response.data
  },

  async getPeriodWorks(
    period: SummaryPeriod,
    periodKey: string,
    petId?: string,
  ): Promise<ApiResponse<{ items: WorkListItem[]; total: number }>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetPeriodWorks(period, periodKey, petId)
    }
    const response = await api.get<ApiResponse<{ items: WorkListItem[]; total: number }>>(
      '/v1/timeline/works',
      { params: { period, period_key: periodKey, pet_id: petId } },
    )
    return response.data
  },

  async generate(params: GeneratePeriodSummaryParams): Promise<ApiResponse<PeriodSummary>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGeneratePeriodSummary(params)
    }
    const response = await api.post<ApiResponse<PeriodSummary>>('/v1/timeline/generate', params)
    return response.data
  },

  async save(summary: PeriodSummary): Promise<ApiResponse<PeriodSummary>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockSavePeriodSummary(summary)
    }
    const response = await api.post<ApiResponse<PeriodSummary>>('/v1/timeline/save', summary)
    return response.data
  },
}

// 兼容旧引用
export const weeklySummaryService = periodSummaryService
