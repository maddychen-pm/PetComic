export const CREATE_FORM_STORAGE_KEY = 'petcomic_create_form'

export interface StoredCreateForm {
  description: string
  style: string
  petId: string | 'new'
}

export function saveCreateForm(data: StoredCreateForm): void {
  sessionStorage.setItem(CREATE_FORM_STORAGE_KEY, JSON.stringify(data))
}

export function loadCreateForm(): StoredCreateForm | null {
  const raw = sessionStorage.getItem(CREATE_FORM_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as StoredCreateForm
  } catch {
    return null
  }
}

export function clearCreateForm(): void {
  sessionStorage.removeItem(CREATE_FORM_STORAGE_KEY)
}
