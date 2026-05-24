import api from './api'
import { mockGetExamples } from '@/mocks/examples'
import type { ApiResponse } from '@/types/api'
import type { ExamplesListData } from '@/types/example'

export const exampleService = {
  async getExamples(): Promise<ApiResponse<ExamplesListData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetExamples()
    }
    const response = await api.get<ApiResponse<ExamplesListData>>('/v1/examples')
    return response.data
  },
}
