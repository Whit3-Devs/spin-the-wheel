export interface WheelSegment {
  id: string
  label: string
  color: string
}

export interface WheelConfig {
  segments: WheelSegment[]
}

export interface WheelSpinResult {
  rotation: number
  winner: WheelSegment
}
