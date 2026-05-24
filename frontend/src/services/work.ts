import api from './api'
import { mockDownloadWork, mockGetWork, mockGetWorks } from '@/mocks/works'
import type { ApiResponse } from '@/types/api'
import type { WorkDetail, WorkListData } from '@/types/work'

export interface GetWorksParams {
  pet_id?: string
  page?: number
  page_size?: number
}

export const workService = {
  async getWorks(params?: GetWorksParams): Promise<ApiResponse<WorkListData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetWorks(params)
    }
    const response = await api.get<ApiResponse<WorkListData>>('/v1/works', { params })
    return response.data
  },

  async getWork(id: string): Promise<ApiResponse<WorkDetail>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetWork(id)
    }
    const response = await api.get<ApiResponse<WorkDetail>>(`/v1/works/${id}`)
    return response.data
  },

  async downloadWork(id: string): Promise<Blob> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockDownloadWork(id)
    }
    const response = await api.get(`/v1/works/${id}/download`, { responseType: 'blob' })
    return response.data
  },
}
