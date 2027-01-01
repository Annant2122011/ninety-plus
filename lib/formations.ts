import type { FORMATIONS } from '@/v0-cms.config'

export type Formation = (typeof FORMATIONS)[number]

export type PitchSlot = {
  code: string
  /** Horizontal position, 0 (left touchline) to 100 (right touchline). */
  x: number
  /** Vertical position, 0 (opponent goal) to 100 (own goal). */
  y: number
}

export const FORMATION_SLOTS: Record<Formation, PitchSlot[]> = {
  '4-3-3': [
    { code: 'GK', x: 50, y: 92 },
    { code: 'LB', x: 12, y: 73 },
    { code: 'CB', x: 36, y: 78 },
    { code: 'CB', x: 64, y: 78 },
    { code: 'RB', x: 88, y: 73 },
    { code: 'CDM', x: 50, y: 57 },
    { code: 'CM', x: 26, y: 48 },
    { code: 'CM', x: 74, y: 48 },
    { code: 'LW', x: 16, y: 24 },
    { code: 'ST', x: 50, y: 15 },
    { code: 'RW', x: 84, y: 24 },
  ],
  '4-2-3-1': [
    { code: 'GK', x: 50, y: 92 },
    { code: 'LB', x: 12, y: 74 },
    { code: 'CB', x: 36, y: 79 },
    { code: 'CB', x: 64, y: 79 },
    { code: 'RB', x: 88, y: 74 },
    { code: 'CDM', x: 35, y: 61 },
    { code: 'CDM', x: 65, y: 61 },
    { code: 'LM', x: 16, y: 42 },
    { code: 'CAM', x: 50, y: 38 },
    { code: 'RM', x: 84, y: 42 },
    { code: 'ST', x: 50, y: 16 },
  ],
  '4-4-2': [
    { code: 'GK', x: 50, y: 92 },
    { code: 'LB', x: 12, y: 74 },
    { code: 'CB', x: 36, y: 79 },
    { code: 'CB', x: 64, y: 79 },
    { code: 'RB', x: 88, y: 74 },
    { code: 'LM', x: 14, y: 50 },
    { code: 'CM', x: 38, y: 55 },
    { code: 'CM', x: 62, y: 55 },
    { code: 'RM', x: 86, y: 50 },
    { code: 'ST', x: 38, y: 18 },
    { code: 'ST', x: 62, y: 18 },
  ],
  '3-5-2': [
    { code: 'GK', x: 50, y: 92 },
    { code: 'CB', x: 24, y: 78 },
    { code: 'CB', x: 50, y: 81 },
    { code: 'CB', x: 76, y: 78 },
    { code: 'LM', x: 10, y: 52 },
    { code: 'CM', x: 33, y: 58 },
    { code: 'CM', x: 50, y: 62 },
    { code: 'CM', x: 67, y: 58 },
    { code: 'RM', x: 90, y: 52 },
    { code: 'ST', x: 38, y: 19 },
    { code: 'ST', x: 62, y: 19 },
  ],
}

export function formationSlots(formation: string): PitchSlot[] {
  return FORMATION_SLOTS[formation as Formation] ?? FORMATION_SLOTS['4-3-3']
}
