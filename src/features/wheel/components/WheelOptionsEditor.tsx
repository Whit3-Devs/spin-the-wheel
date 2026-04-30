import { type ChangeEvent, type FormEvent, useState } from 'react'

import type { WheelSegment } from '@/entities/wheel'

import styles from './WheelOptionsEditor.module.css'

interface WheelOptionsEditorProps {
  disabled: boolean
  onAddSegment: (label: string) => void
  onRemoveSegment: (id: string) => void
  onUpdateSegment: (id: string, label: string) => void
  segments: WheelSegment[]
}

export function WheelOptionsEditor({
  disabled,
  onAddSegment,
  onRemoveSegment,
  onUpdateSegment,
  segments,
}: WheelOptionsEditorProps) {
  const [newSegmentLabel, setNewSegmentLabel] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!newSegmentLabel.trim()) {
      return
    }

    onAddSegment(newSegmentLabel)
    setNewSegmentLabel('')
  }

  return (
    <div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="new-wheel-option">
          Nueva opción
        </label>
        <input
          className={styles.input}
          disabled={disabled}
          id="new-wheel-option"
          onChange={(event) => setNewSegmentLabel(event.target.value)}
          placeholder="Nueva opción"
          value={newSegmentLabel}
        />
        <button
          className={styles.addButton}
          disabled={disabled || !newSegmentLabel.trim()}
          type="submit"
        >
          Agregar
        </button>
      </form>

      {segments.length > 0 ? (
        <ul className={styles.list} aria-label="Opciones de la ruleta">
          {segments.map((segment) => (
            <WheelOptionItem
              disabled={disabled}
              key={segment.id}
              onRemoveSegment={onRemoveSegment}
              onUpdateSegment={onUpdateSegment}
              segment={segment}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.emptyState}>Agregá opciones para armar la rueda.</p>
      )}
    </div>
  )
}

interface WheelOptionItemProps {
  disabled: boolean
  onRemoveSegment: (id: string) => void
  onUpdateSegment: (id: string, label: string) => void
  segment: WheelSegment
}

function WheelOptionItem({
  disabled,
  onRemoveSegment,
  onUpdateSegment,
  segment,
}: WheelOptionItemProps) {
  const [draftLabel, setDraftLabel] = useState(segment.label)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextLabel = event.target.value

    setDraftLabel(nextLabel)

    if (nextLabel.trim()) {
      onUpdateSegment(segment.id, nextLabel)
    }
  }

  function handleBlur() {
    if (!draftLabel.trim()) {
      setDraftLabel(segment.label)
    }
  }

  return (
    <li className={styles.item}>
      <span
        className={styles.swatch}
        style={{ backgroundColor: segment.color }}
      />
      <label className="sr-only" htmlFor={`wheel-option-${segment.id}`}>
        Editar {segment.label}
      </label>
      <input
        className={styles.input}
        disabled={disabled}
        id={`wheel-option-${segment.id}`}
        onBlur={handleBlur}
        onChange={handleChange}
        value={draftLabel}
      />
      <button
        aria-label={`Eliminar ${segment.label}`}
        className={styles.removeButton}
        disabled={disabled}
        onClick={() => onRemoveSegment(segment.id)}
        type="button"
      >
        Eliminar
      </button>
    </li>
  )
}
