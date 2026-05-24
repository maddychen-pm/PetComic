export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed'

export type GenerationStep =
  | 'photo_analysis'
  | 'role_extract'
  | 'desc_understand'
  | 'plot_generate'
  | 'storyboard'
  | 'dialogue'
  | 'prompt_assemble'
  | 'image_generate'
  | 'done'

export type ComicStyle = 'japanese_manga' | 'q_cartoon' | 'watercolor'

export interface GenerationTask {
  id: string
  status: GenerationStatus
  current_step: GenerationStep
  pet_id?: string
  result_work_id?: string
  created_at: string
  completed_at?: string
}

export interface CreateGenerationData {
  id: string
  status: GenerationStatus
  current_step: GenerationStep
  created_at: string
}
