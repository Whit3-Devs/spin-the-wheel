interface WheelRotationInput {
  currentRotation: number
  extraSpins?: number
  segmentCount: number
  winnerIndex: number
}

const FULL_TURN_DEGREES = 360

export function getSegmentAngle(segmentCount: number) {
  if (segmentCount <= 0) {
    throw new Error('The wheel needs at least one segment.')
  }

  return FULL_TURN_DEGREES / segmentCount
}

export function getWinningSegmentIndex(
  segmentCount: number,
  random: () => number = Math.random,
) {
  if (segmentCount <= 0) {
    throw new Error('The wheel needs at least one segment.')
  }

  const randomValue = Math.min(Math.max(random(), 0), 0.999_999)

  return Math.floor(randomValue * segmentCount)
}

export function getWheelRotationForWinner({
  currentRotation,
  extraSpins = 5,
  segmentCount,
  winnerIndex,
}: WheelRotationInput) {
  const segmentAngle = getSegmentAngle(segmentCount)
  const winnerCenterAngle = winnerIndex * segmentAngle + segmentAngle / 2
  const targetRotation = normalizeDegrees(FULL_TURN_DEGREES - winnerCenterAngle)
  const currentNormalizedRotation = normalizeDegrees(currentRotation)
  const forwardDelta = normalizeDegrees(
    targetRotation - currentNormalizedRotation,
  )

  return currentRotation + extraSpins * FULL_TURN_DEGREES + forwardDelta
}

function normalizeDegrees(degrees: number) {
  return ((degrees % FULL_TURN_DEGREES) + FULL_TURN_DEGREES) % FULL_TURN_DEGREES
}
