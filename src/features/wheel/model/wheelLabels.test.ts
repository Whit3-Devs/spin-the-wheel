import { describe, expect, it } from 'vitest'

import { splitWheelLabel } from './wheelLabels'

describe('splitWheelLabel', () => {
  it('keeps a short label in one line', () => {
    expect(splitWheelLabel('Opción 1', 10)).toEqual(['Opción 1'])
  })

  it('splits a long label into multiple lines', () => {
    expect(splitWheelLabel('Una opción bastante larga', 9)).toEqual([
      'Una',
      'opción',
      'bastante',
    ])
  })

  it('cuts an extremely long word defensively', () => {
    expect(splitWheelLabel('supercalifragilistico', 6)).toEqual([
      'super…',
      'calif…',
      'ragil…',
    ])
  })
})
