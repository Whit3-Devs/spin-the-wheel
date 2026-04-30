import type { KeyboardEvent } from 'react'

import type { WheelSegment } from '@/entities/wheel'

import styles from './WheelResultModal.module.css'

interface WheelResultModalProps {
  isSpinning: boolean
  onClose: () => void
  selectedSegment: WheelSegment | null
}

export function WheelResultModal({
  isSpinning,
  onClose,
  selectedSegment,
}: WheelResultModalProps) {
  if (!selectedSegment || isSpinning) {
    return null
  }

  function handleBackdropKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      onKeyDown={handleBackdropKeyDown}
      role="presentation"
    >
      <section
        aria-labelledby="wheel-result-title"
        aria-modal="true"
        className={styles.dialog}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <p className={styles.eyebrow}>Resultado</p>
        <h2 className={styles.title} id="wheel-result-title">
          Ganó esta opción
        </h2>

        <div className={styles.winner}>
          <p className={styles.winnerLabel}>Opción seleccionada</p>
          <p className={styles.winnerValue}>{selectedSegment.label}</p>
        </div>

        <div className={styles.actions}>
          <button className={styles.closeButton} onClick={onClose} type="button">
            Cerrar resultado
          </button>
        </div>
      </section>
    </div>
  )
}
