import api from './api'
import {
  mockAdvanceGeneration,
  mockCreateGeneration,
  mockGetGeneration,
} from '@/mocks/generations'
import type { ApiResponse } from '@/types/api'
import type {
  ComicStyle,
  CreateGenerationData,
  GenerationTask,
} from '@/types/generation'

export interface CreateGenerationInput {
  photos: File[]
  description: string
  style: ComicStyle
  petId?: string
}

export const generationService = {
  async createGeneration(input: CreateGenerationInput): Promise<ApiResponse<CreateGenerationData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockCreateGeneration(input.petId)
    }

    const formData = new FormData()
    input.photos.forEach((photo) => formData.append('photos', photo))
    formData.append('description', input.description)
    formData.append('style', input.style)
    if (input.petId) {
      formData.append('pet_id', input.petId)
    }

    const response = await api.post<ApiResponse<CreateGenerationData>>('/v1/generations', formData)
    return response.data
  },

  async getGeneration(id: string): Promise<ApiResponse<GenerationTask>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetGeneration(id)
    }
    const response = await api.get<ApiResponse<GenerationTask>>(`/v1/generations/${id}`)
    return response.data
  },

  mockAdvanceGeneration(id: string): void {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      mockAdvanceGeneration(id)
    }
  },
}
