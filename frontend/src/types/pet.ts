export type PetSpecies = 'cat' | 'dog' | 'other'

export interface PetTraits {
  coat_color: string
  features: string[]
}

export interface Pet {
  id: string
  name: string
  avatar_url: string
  species: PetSpecies
  personality: string
  catchphrase: string
  work_count: number
  created_at: string
  updated_at: string
}

export interface PetDetail extends Pet {
  traits: PetTraits
}

export interface PetsListData {
  items: Pet[]
}

export interface UpdatePetPayload {
  name: string
  personality: string
  catchphrase: string
}

export interface UpdatePetData {
  id: string
  name: string
  personality: string
  catchphrase: string
  updated_at: string
}

export const speciesLabels: Record<PetSpecies, string> = {
  cat: '猫',
  dog: '狗',
  other: '其他',
}

export const petBreedLabels: Record<string, string> = {
  'pet-uuid-001': '橘猫',
  'pet-uuid-002': '柯基',
  'pet-uuid-003': '银渐层',
}
