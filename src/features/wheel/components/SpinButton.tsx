interface SpinButtonProps {
  className?: string
  disabledReason: string | null
  disabledReasonClassName?: string
  isSpinning: boolean
  onSpin: () => void
}

export function SpinButton({
  className,
  disabledReason,
  disabledReasonClassName,
  isSpinning,
  onSpin,
}: SpinButtonProps) {
  return (
    <div>
      <button
        className={className}
        disabled={Boolean(disabledReason)}
        type="button"
        onClick={onSpin}
      >
        {isSpinning ? 'Girando...' : 'Girar ruleta'}
      </button>
      {disabledReason ? (
        <p className={disabledReasonClassName} role="status">
          {disabledReason}
        </p>
      ) : null}
    </div>
  )
}
