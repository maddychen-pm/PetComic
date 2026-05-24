import api from './api'
import {
  mockGetPet,
  mockGetPets,
  mockGetPetWorks,
  mockUpdatePet,
} from '@/mocks/pets'
import type { ApiResponse } from '@/types/api'
import type {
  PetDetail,
  PetsListData,
  UpdatePetData,
  UpdatePetPayload,
} from '@/types/pet'
import type { WorkListItem } from '@/types/work'

export interface PetWorksData {
  items: WorkListItem[]
  total: number
  page: number
  page_size: number
}

export const petService = {
  async getPets(): Promise<ApiResponse<PetsListData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetPets()
    }
    const response = await api.get<ApiResponse<PetsListData>>('/v1/pets')
    return response.data
  },

  async getPet(id: string): Promise<ApiResponse<PetDetail>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetPet(id)
    }
    const response = await api.get<ApiResponse<PetDetail>>(`/v1/pets/${id}`)
    return response.data
  },

  async updatePet(id: string, payload: UpdatePetPayload): Promise<ApiResponse<UpdatePetData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockUpdatePet(id, payload)
    }
    const response = await api.put<ApiResponse<UpdatePetData>>(`/v1/pets/${id}`, payload)
    return response.data
  },

  async getPetWorks(id: string): Promise<ApiResponse<PetWorksData>> {
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      return mockGetPetWorks(id)
    }
    const response = await api.get<ApiResponse<PetWorksData>>(`/v1/pets/${id}/works`)
    return response.data
  },
}
