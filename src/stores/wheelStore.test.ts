import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { WheelSegment } from '@/entities/wheel'
import { useWheelStore } from '@/stores/wheelStore'

describe('useWheelStore', () => {
  beforeEach(() => {
    useWheelStore.getState().reset()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('starts with demo segments', () => {
    expect(useWheelStore.getState().segments).toHaveLength(4)
    expect(useWheelStore.getState().segments[0]).toMatchObject({
      label: 'Opción 1',
    })
  })

  it('updates wheel segments', () => {
    const segments: WheelSegment[] = [
      { color: '#000000', id: 'first', label: 'First option' },
      { color: '#ffffff', id: 'second', label: 'Second option' },
    ]

    useWheelStore.getState().setSegments(segments)

    expect(useWheelStore.getState().segments).toEqual(segments)
  })

  it('adds a non-empty segment', () => {
    useWheelStore.getState().addSegment('Nueva opción')

    expect(useWheelStore.getState().segments.at(-1)).toMatchObject({
      id: 'option-5',
      label: 'Nueva opción',
    })
  })

  it('does not add an empty segment', () => {
    useWheelStore.getState().addSegment('   ')

    expect(useWheelStore.getState().segments).toHaveLength(4)
  })

  it('edits an existing segment label', () => {
    useWheelStore.getState().updateSegment('option-1', 'Actualizada')

    expect(useWheelStore.getState().segments[0].label).toBe('Actualizada')
  })

  it('does not edit a segment to an empty label', () => {
    useWheelStore.getState().updateSegment('option-1', '   ')

    expect(useWheelStore.getState().segments[0].label).toBe('Opción 1')
  })

  it('removes a segment', () => {
    useWheelStore.getState().removeSegment('option-1')

    expect(useWheelStore.getState().segments).toHaveLength(3)
    expect(
      useWheelStore
        .getState()
        .segments.some((segment) => segment.id === 'option-1'),
    ).toBe(false)
  })

  it('does not spin with fewer than two options', () => {
    useWheelStore.getState().setSegments([
      { color: '#000000', id: 'only', label: 'Only option' },
    ])

    useWheelStore.getState().spin(() => 0)

    expect(useWheelStore.getState().selectedSegment).toBeNull()
    expect(useWheelStore.getState().isSpinning).toBe(false)
    expect(useWheelStore.getState().rotation).toBe(0)
  })

  it('stores the winner and rotation when spinning', () => {
    vi.useFakeTimers()

    useWheelStore.getState().spin(() => 0.3)

    expect(useWheelStore.getState().selectedSegment).toMatchObject({
      id: 'option-2',
      label: 'Opción 2',
    })
    expect(useWheelStore.getState().rotation).toBeGreaterThan(360)
    expect(useWheelStore.getState().isSpinning).toBe(true)

    vi.runOnlyPendingTimers()

    expect(useWheelStore.getState().isSpinning).toBe(false)
  })

  it('resets the wheel configuration', () => {
    useWheelStore
      .getState()
      .setSegments([
        { color: '#000000', id: 'temporary', label: 'Temporary option' },
      ])

    useWheelStore.getState().reset()

    expect(useWheelStore.getState().segments).toHaveLength(4)
    expect(useWheelStore.getState().selectedSegment).toBeNull()
    expect(useWheelStore.getState().rotation).toBe(0)
  })
})
