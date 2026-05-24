import type { ApiResponse } from '@/types/api'
import type {
  CreateGenerationData,
  GenerationStep,
  GenerationTask,
} from '@/types/generation'

interface MockGenerationState {
  stepIndex: number
  petId?: string
  createdAt: string
}

const mockGenerations = new Map<string, MockGenerationState>()

const progressSteps: GenerationStep[] = [
  'photo_analysis',
  'role_extract',
  'plot_generate',
  'storyboard',
  'dialogue',
  'image_generate',
  'done',
]

export function mockCreateGeneration(petId?: string): ApiResponse<CreateGenerationData> {
  const id = `gen-mock-${Date.now()}`
  mockGenerations.set(id, {
    stepIndex: 0,
    petId,
    createdAt: new Date().toISOString(),
  })

  return {
    code: 200,
    message: 'success',
    data: {
      id,
      status: 'pending',
      current_step: 'photo_analysis',
      created_at: new Date().toISOString(),
    },
  }
}

export function mockGetGeneration(id: string): ApiResponse<GenerationTask> {
  const state = mockGenerations.get(id)
  if (!state) {
    return {
      code: 404,
      message: '生成任务不存在',
      data: null as unknown as GenerationTask,
    }
  }

  const currentStep = progressSteps[state.stepIndex] ?? 'done'
  const isDone = currentStep === 'done'

  return {
    code: 200,
    message: 'success',
    data: {
      id,
      status: isDone ? 'completed' : 'processing',
      current_step: currentStep,
      pet_id: state.petId,
      result_work_id: isDone ? 'work-mock-001' : undefined,
      created_at: state.createdAt,
      completed_at: isDone ? new Date().toISOString() : undefined,
    },
  }
}

export function mockAdvanceGeneration(id: string): void {
  const state = mockGenerations.get(id)
  if (!state) return
  if (state.stepIndex < progressSteps.length - 1) {
    state.stepIndex += 1
  }
}

export function mockResetGenerations(): void {
  mockGenerations.clear()
}
