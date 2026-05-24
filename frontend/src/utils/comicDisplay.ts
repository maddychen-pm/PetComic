import type { WorkPanel } from '@/types/work'
import { panelLineText } from '@/types/work'
import { mockGetWork } from '@/mocks/works'

const exampleToWorkId: Record<string, string> = {
  'ex-001': 'work-mock-001',
  'ex-002': 'work-tudou-001',
  'ex-003': 'work-tuanzi-001',
  'ex-004': 'work-nini-001',
}

const sceneEmojis: Record<string, string[]> = {
  'work-mock-001': ['🍳', '😼', '😇', '🐱'],
  'work-nini-001': ['⏰', '🐾', '😊', '😴'],
  'work-tudou-001': ['🛋️', '🐶', '🐾', '🙈'],
  'work-niangao-002': ['🤖', '😼', '⚔️', '🐱'],
  'work-tuanzi-001': ['☀️', '😺', '📸', '🔋'],
}

const panelTints = ['#FFF7ED', '#FEF3C7', '#FFEDD5', '#FCE7F3']

export interface ComicDisplayPanel {
  index: number
  line: string
  emoji: string
  tint: string
  isNarration: boolean
}

function resolveWorkId(comicId: string): string {
  return exampleToWorkId[comicId] ?? comicId
}

export function getComicPanels(comicId: string): ComicDisplayPanel[] | null {
  const workId = resolveWorkId(comicId)
  const response = mockGetWork(workId)
  if (response.code !== 200) return null

  const emojis = sceneEmojis[workId] ?? ['🐾', '🐾', '🐾', '🐾']
  return response.data.panels.map((panel, i) => ({
    index: panel.index,
    line: panelLineText(panel),
    emoji: emojis[i] ?? '🐾',
    tint: panelTints[i] ?? '#FFF7ED',
    isNarration: Boolean(panel.narration),
  }))
}

export function getComicPanelsFromWork(panels: WorkPanel[], workId?: string): ComicDisplayPanel[] {
  const emojis = workId ? (sceneEmojis[workId] ?? []) : []
  return panels.map((panel, i) => ({
    index: panel.index,
    line: panelLineText(panel),
    emoji: emojis[i] ?? '🐾',
    tint: panelTints[i] ?? '#FFF7ED',
    isNarration: Boolean(panel.narration),
  }))
}

export function shortLine(text: string, max = 28): string {
  const cleaned = text.replace(/^旁白：/, '').replace(/^[^：]+：/, '')
  if (cleaned.length <= max) return cleaned
  return `${cleaned.slice(0, max)}…`
}
