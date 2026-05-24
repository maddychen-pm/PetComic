import api from './api'
import {
  mockGenerateWeeklySummary,
  mockGetSavedWeeklySummary,
  mockGetWeeklyWorks,
  mockSaveWeeklySummary,
} from '@/mocks/weeklySummary'
import type { ApiResponse } from '@/types/api'
import type {
  GenerateWeeklySummaryParams,
  WeeklySummary,
  WeeklyWorksData,
} from '@/types/weeklySummary'

export const weeklySummaryService = {
  async getWeeklyWorks(petId?: string): Promise<ApiResponse<WeeklyWorksData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetWeeklyWorks(petId)
    }
    const response = await api.get<ApiResponse<WeeklyWorksData>>('/v1/weekly-summary/works', {
      params: { pet_id: petId },
    })
    return response.data
  },

  async generate(params?: GenerateWeeklySummaryParams): Promise<ApiResponse<WeeklySummary>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGenerateWeeklySummary(params)
    }
    const response = await api.post<ApiResponse<WeeklySummary>>('/v1/weekly-summary/generate', params)
    return response.data
  },

  async getSaved(petId?: string): Promise<ApiResponse<WeeklySummary | null>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetSavedWeeklySummary(petId)
    }
    const response = await api.get<ApiResponse<WeeklySummary | null>>('/v1/weekly-summary/saved', {
      params: { pet_id: petId },
    })
    return response.data
  },

  async save(summary: WeeklySummary): Promise<ApiResponse<WeeklySummary>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockSaveWeeklySummary(summary)
    }
    const response = await api.post<ApiResponse<WeeklySummary>>('/v1/weekly-summary/save', summary)
    return response.data
  },
}
