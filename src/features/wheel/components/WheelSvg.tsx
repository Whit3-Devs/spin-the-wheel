import type { WheelSegment } from '@/entities/wheel'
import { splitWheelLabel } from '@/features/wheel/model/wheelLabels'
import { getSegmentAngle } from '@/features/wheel/model/wheelGeometry'

import styles from './WheelSvg.module.css'

interface WheelSvgProps {
  isSpinning: boolean
  rotation: number
  segments: WheelSegment[]
  selectedSegmentId: string | null
}

const CENTER = 150
const OUTER_RADIUS = 136
const INNER_RADIUS = 32
const LABEL_RADIUS = 88
const SVG_LINE_HEIGHT = 11

export function WheelSvg({
  isSpinning,
  rotation,
  segments,
  selectedSegmentId,
}: WheelSvgProps) {
  if (segments.length === 0) {
    return (
      <div className={styles.empty}>
        Agregá opciones para visualizar la ruleta.
      </div>
    )
  }

  const segmentAngle = getSegmentAngle(segments.length)

  return (
    <div className={styles.frame}>
      <div className={styles.pointer} aria-hidden="true" />
      <svg
        aria-label="Ruleta de opciones"
        className={styles.svg}
        role="img"
        viewBox="0 0 300 300"
      >
        <g
          className={`${styles.wheel} ${isSpinning ? styles.spinning : ''}`}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {segments.map((segment, index) => {
            const startAngle = -90 + index * segmentAngle
            const endAngle = startAngle + segmentAngle
            const labelAngle = startAngle + segmentAngle / 2
            const labelPosition = polarToCartesian(LABEL_RADIUS, labelAngle)
            const labelLines = splitWheelLabel(
              segment.label,
              getMaxCharsPerLine(segments.length),
            )
            const firstLineOffset =
              -((labelLines.length - 1) * SVG_LINE_HEIGHT) / 2

            return (
              <g key={segment.id}>
                <path
                  className={`${styles.segment} ${
                    selectedSegmentId === segment.id && !isSpinning
                      ? styles.highlighted
                      : ''
                  }`}
                  d={describeSegment(startAngle, endAngle)}
                  fill={segment.color}
                />
                <text
                  className={styles.label}
                  dominantBaseline="middle"
                  textAnchor="middle"
                  transform={`rotate(${labelAngle + 90} ${labelPosition.x} ${labelPosition.y})`}
                  x={labelPosition.x}
                  y={labelPosition.y}
                >
                  {labelLines.map((line, lineIndex) => (
                    <tspan
                      dy={lineIndex === 0 ? firstLineOffset : SVG_LINE_HEIGHT}
                      key={`${segment.id}-${line}`}
                      x={labelPosition.x}
                    >
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            )
          })}
          <circle className={styles.hub} cx={CENTER} cy={CENTER} r={INNER_RADIUS} />
        </g>
      </svg>
    </div>
  )
}

function getMaxCharsPerLine(segmentCount: number) {
  if (segmentCount <= 4) {
    return 12
  }

  if (segmentCount <= 6) {
    return 9
  }

  return 7
}

function describeSegment(startAngle: number, endAngle: number) {
  const outerStart = polarToCartesian(OUTER_RADIUS, startAngle)
  const outerEnd = polarToCartesian(OUTER_RADIUS, endAngle)
  const innerEnd = polarToCartesian(INNER_RADIUS, endAngle)
  const innerStart = polarToCartesian(INNER_RADIUS, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${OUTER_RADIUS} ${OUTER_RADIUS} 0 ${largeArcFlag} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${INNER_RADIUS} ${INNER_RADIUS} 0 ${largeArcFlag} 0 ${innerStart.x} ${innerStart.y}`,
    'Z',
  ].join(' ')
}

function polarToCartesian(radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180

  return {
    x: CENTER + radius * Math.cos(angleInRadians),
    y: CENTER + radius * Math.sin(angleInRadians),
  }
}
