import type { WheelSegment } from './types'

export const WHEEL_SEGMENT_COLORS = [
  '#38bdf8',
  '#f97316',
  '#22c55e',
  '#8b5cf6',
  '#facc15',
  '#ef4444',
  '#14b8a6',
  '#f472b6',
] as const

export const DEFAULT_WHEEL_SEGMENTS: WheelSegment[] = [
  { id: 'option-1', label: 'Opción 1', color: WHEEL_SEGMENT_COLORS[0] },
  { id: 'option-2', label: 'Opción 2', color: WHEEL_SEGMENT_COLORS[1] },
  { id: 'option-3', label: 'Opción 3', color: WHEEL_SEGMENT_COLORS[2] },
  { id: 'option-4', label: 'Opción 4', color: WHEEL_SEGMENT_COLORS[3] },
]

export const MINIMUM_SPIN_SEGMENTS = 2

export const SPIN_DURATION_MS = 900
