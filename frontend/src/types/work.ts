import type { ComicStyle } from '@/types/generation'

export interface WorkPanel {
  index: number
  image_url: string
  dialogue: string
  narration: string
  shot_type: string
}

export interface WorkListItem {
  id: string
  title: string
  pet_id: string
  pet_name: string
  style: ComicStyle
  mode: 'daily_funny'
  cover_url: string
  created_at: string
}

export interface WorkListData {
  items: WorkListItem[]
  total: number
  page: number
  page_size: number
}

export interface WorkDetail {
  id: string
  title: string
  description: string
  pet_id: string
  pet_name: string
  style: ComicStyle
  mode: 'daily_funny'
  cover_url: string
  panels: WorkPanel[]
  generation_id: string
  created_at: string
}

export const styleLabels: Record<ComicStyle, string> = {
  japanese_manga: '日漫',
  q_cartoon: 'Q版卡通',
  watercolor: '水彩手绘',
}

export function formatWorkTime(iso: string): string {
  const date = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function panelLineText(panel: WorkPanel): string {
  if (panel.narration) return panel.narration
  return panel.dialogue
}
