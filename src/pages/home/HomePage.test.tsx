import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { HomePage } from '@/pages/home/HomePage'
import { render } from '@/shared/testing/render'

describe('HomePage', () => {
  it('renders the wheel feature', () => {
    render(<HomePage />)

    expect(
      screen.getByRole('heading', { name: /spin the wheel/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /girar ruleta/i })).toBeVisible()
  })
})
