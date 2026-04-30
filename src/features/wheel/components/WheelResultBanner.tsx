import type { WheelSegment } from '@/entities/wheel'

import styles from './WheelResultBanner.module.css'

interface WheelResultBannerProps {
  isSpinning: boolean
  selectedSegment: WheelSegment | null
}

export function WheelResultBanner({
  isSpinning,
  selectedSegment,
}: WheelResultBannerProps) {
  if (!selectedSegment || isSpinning) {
    return null
  }

  return (
    <section className={styles.banner} aria-live="polite">
      <p className={styles.label}>Resultado</p>
      <p className={styles.value}>{selectedSegment.label}</p>
    </section>
  )
}
