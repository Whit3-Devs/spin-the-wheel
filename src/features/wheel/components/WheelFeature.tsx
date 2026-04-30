import { MINIMUM_SPIN_SEGMENTS } from '@/entities/wheel'
import { AppFooter } from '@/shared/ui/AppFooter'
import { useWheelStore } from '@/stores/wheelStore'

import { SpinButton } from './SpinButton'
import { WheelOptionsEditor } from './WheelOptionsEditor'
import { WheelResultModal } from './WheelResultModal'
import { WheelSvg } from './WheelSvg'
import styles from './WheelFeature.module.css'

export function WheelFeature() {
  const segments = useWheelStore((state) => state.segments)
  const selectedSegment = useWheelStore((state) => state.selectedSegment)
  const isSpinning = useWheelStore((state) => state.isSpinning)
  const rotation = useWheelStore((state) => state.rotation)
  const addSegment = useWheelStore((state) => state.addSegment)
  const updateSegment = useWheelStore((state) => state.updateSegment)
  const removeSegment = useWheelStore((state) => state.removeSegment)
  const resetResult = useWheelStore((state) => state.resetResult)
  const spin = useWheelStore((state) => state.spin)

  const disabledReason =
    segments.length < MINIMUM_SPIN_SEGMENTS
      ? `Necesitás al menos ${MINIMUM_SPIN_SEGMENTS} opciones para girar.`
      : isSpinning
        ? 'La ruleta ya está girando.'
        : null

  return (
    <main className={styles.layout}>
      <section className={styles.hero} aria-labelledby="wheel-title">
        <p className={styles.eyebrow}>Ruleta configurable</p>
        <h1 id="wheel-title" className={styles.title}>
          Spin the Wheel
        </h1>
        <p className={styles.description}>
          Agregá tus opciones, girá la rueda y dejá que la suerte elija por vos.
        </p>
      </section>

      <section className={styles.workspace} aria-label="Ruleta interactiva">
        <div className={styles.wheelPanel}>
          <WheelSvg
            isSpinning={isSpinning}
            rotation={rotation}
            segments={segments}
            selectedSegmentId={selectedSegment?.id ?? null}
          />
        </div>

        <aside className={styles.controlsPanel}>
          <div
            className={styles.controlsHeader}
            id="wheel-options"
          >
            <h2 className={styles.controlsTitle}>Opciones</h2>
            <p className={styles.controlsDescription}>
              Editá la lista y después girá. Sin humo, cada opción cuenta igual.
            </p>
          </div>

          <WheelOptionsEditor
            disabled={isSpinning}
            onAddSegment={addSegment}
            onRemoveSegment={removeSegment}
            onUpdateSegment={updateSegment}
            segments={segments}
          />

          <SpinButton
            className={styles.spinButton}
            disabledReason={disabledReason}
            disabledReasonClassName={styles.disabledReason}
            isSpinning={isSpinning}
            onSpin={() => spin()}
          />

          <WheelResultModal
            isSpinning={isSpinning}
            onClose={resetResult}
            selectedSegment={selectedSegment}
          />
        </aside>
      </section>

      <AppFooter />
    </main>
  )
}
