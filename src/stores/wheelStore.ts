import { create } from 'zustand'

import {
  DEFAULT_WHEEL_SEGMENTS,
  MINIMUM_SPIN_SEGMENTS,
  SPIN_DURATION_MS,
  WHEEL_SEGMENT_COLORS,
  type WheelSegment,
} from '@/entities/wheel'
import {
  getWheelRotationForWinner,
  getWinningSegmentIndex,
} from '@/features/wheel/model/wheelGeometry'

interface WheelState {
  isSpinning: boolean
  nextSegmentNumber: number
  rotation: number
  selectedSegment: WheelSegment | null
  segments: WheelSegment[]
}

interface WheelActions {
  addSegment: (label: string) => void
  removeSegment: (id: string) => void
  resetResult: () => void
  setSegments: (segments: WheelSegment[]) => void
  spin: (random?: () => number) => void
  updateSegment: (id: string, label: string) => void
  reset: () => void
}

type WheelStore = WheelState & WheelActions

const initialState: WheelState = {
  isSpinning: false,
  nextSegmentNumber: DEFAULT_WHEEL_SEGMENTS.length + 1,
  rotation: 0,
  selectedSegment: null,
  segments: DEFAULT_WHEEL_SEGMENTS,
}

let spinTimeout: ReturnType<typeof setTimeout> | undefined

function clearSpinTimeout() {
  if (spinTimeout) {
    clearTimeout(spinTimeout)
    spinTimeout = undefined
  }
}

export const useWheelStore = create<WheelStore>()((set) => ({
  ...initialState,
  addSegment: (label) =>
    set((state) => {
      const trimmedLabel = label.trim()

      if (!trimmedLabel) {
        return state
      }

      const nextSegment: WheelSegment = {
        color: WHEEL_SEGMENT_COLORS[state.segments.length % WHEEL_SEGMENT_COLORS.length],
        id: `option-${state.nextSegmentNumber}`,
        label: trimmedLabel,
      }

      return {
        nextSegmentNumber: state.nextSegmentNumber + 1,
        selectedSegment: null,
        segments: [...state.segments, nextSegment],
      }
    }),
  removeSegment: (id) =>
    set((state) => ({
      selectedSegment:
        state.selectedSegment?.id === id ? null : state.selectedSegment,
      segments: state.segments.filter((segment) => segment.id !== id),
    })),
  reset: () => {
    clearSpinTimeout()
    set(initialState)
  },
  resetResult: () => set({ selectedSegment: null }),
  setSegments: (segments) =>
    set((state) => ({
      nextSegmentNumber: Math.max(state.nextSegmentNumber, segments.length + 1),
      selectedSegment: null,
      segments,
    })),
  spin: (random = Math.random) => {
    clearSpinTimeout()

    set((state) => {
      if (
        state.isSpinning ||
        state.segments.length < MINIMUM_SPIN_SEGMENTS
      ) {
        return state
      }

      const winnerIndex = getWinningSegmentIndex(state.segments.length, random)
      const winner = state.segments[winnerIndex]
      const rotation = getWheelRotationForWinner({
        currentRotation: state.rotation,
        segmentCount: state.segments.length,
        winnerIndex,
      })

      spinTimeout = setTimeout(() => {
        useWheelStore.setState({ isSpinning: false })
        spinTimeout = undefined
      }, SPIN_DURATION_MS)

      return {
        isSpinning: true,
        rotation,
        selectedSegment: winner,
      }
    })
  },
  updateSegment: (id, label) =>
    set((state) => {
      const trimmedLabel = label.trim()

      if (!trimmedLabel) {
        return state
      }

      const segments = state.segments.map((segment) =>
        segment.id === id ? { ...segment, label: trimmedLabel } : segment,
      )
      const selectedSegment =
        state.selectedSegment?.id === id
          ? segments.find((segment) => segment.id === id) ?? null
          : state.selectedSegment

      return { selectedSegment, segments }
    }),
}))
