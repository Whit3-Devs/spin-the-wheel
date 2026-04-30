import { describe, expect, it } from 'vitest'

import {
  getSegmentAngle,
  getWheelRotationForWinner,
  getWinningSegmentIndex,
} from './wheelGeometry'

describe('wheelGeometry', () => {
  it('calculates the angle for each segment', () => {
    expect(getSegmentAngle(4)).toBe(90)
    expect(getSegmentAngle(6)).toBe(60)
  })

  it('selects a winning index inside the segment range', () => {
    expect(getWinningSegmentIndex(4, () => 0)).toBe(0)
    expect(getWinningSegmentIndex(4, () => 0.24)).toBe(0)
    expect(getWinningSegmentIndex(4, () => 0.25)).toBe(1)
    expect(getWinningSegmentIndex(4, () => 0.99)).toBe(3)
    expect(getWinningSegmentIndex(4, () => 1)).toBe(3)
  })

  it('generates a forward rotation that aligns the winner with the pointer', () => {
    const rotation = getWheelRotationForWinner({
      currentRotation: 30,
      extraSpins: 4,
      segmentCount: 4,
      winnerIndex: 1,
    })

    expect(rotation).toBeGreaterThan(30 + 360 * 4)
    expect(rotation % 360).toBe(225)
  })
})
