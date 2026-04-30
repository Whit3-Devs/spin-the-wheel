import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { SPIN_DURATION_MS } from '@/entities/wheel'
import { WheelFeature } from '@/features/wheel/components/WheelFeature'
import { render } from '@/shared/testing/render'
import { useWheelStore } from '@/stores/wheelStore'

describe('WheelFeature', () => {
  beforeEach(() => {
    useWheelStore.getState().reset()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('renders the initial wheel options', () => {
    render(<WheelFeature />)

    expect(screen.getByRole('heading', { name: /spin the wheel/i })).toBeVisible()
    expect(screen.getByDisplayValue('Opción 1')).toBeVisible()
    expect(screen.getByDisplayValue('Opción 4')).toBeVisible()
  })

  it('renders project footer links', () => {
    render(<WheelFeature />)

    expect(screen.getByText(/open source app/i)).toBeVisible()
    expect(screen.getByText(/spin the wheel/i, { selector: 'p' })).toBeVisible()
    expect(
      screen.getByRole('link', { name: /star this project on github/i }),
    ).toHaveAttribute('href', 'https://github.com/Whit3-Devs/spin-the-wheel')
    expect(
      screen.getByRole('link', { name: /explore more whit3-devs projects/i }),
    ).toHaveAttribute(
      'href',
      'https://github.com/Whit3-Devs',
    )
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/Whit3-Devs/spin-the-wheel',
    )
  })

  it('allows adding an option', async () => {
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.type(screen.getByLabelText(/nueva opción/i), 'Opción 5')
    await user.click(screen.getByRole('button', { name: /agregar/i }))

    expect(screen.getByDisplayValue('Opción 5')).toBeVisible()
  })

  it('allows editing an option', async () => {
    const user = userEvent.setup()
    render(<WheelFeature />)

    const optionInput = screen.getByDisplayValue('Opción 1')
    await user.clear(optionInput)
    await user.type(optionInput, 'Almuerzo')

    expect(screen.getByDisplayValue('Almuerzo')).toBeVisible()
  })

  it('allows removing an option', async () => {
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.click(screen.getByRole('button', { name: /eliminar opción 1/i }))

    expect(screen.queryByDisplayValue('Opción 1')).not.toBeInTheDocument()
  })

  it('disables spinning with fewer than two options', async () => {
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.click(screen.getByRole('button', { name: /eliminar opción 1/i }))
    await user.click(screen.getByRole('button', { name: /eliminar opción 2/i }))
    await user.click(screen.getByRole('button', { name: /eliminar opción 3/i }))

    expect(screen.getByRole('button', { name: /girar ruleta/i })).toBeDisabled()
    expect(screen.getByText(/necesitás al menos 2 opciones/i)).toBeVisible()
  })

  it('shows the result modal after spinning', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3)
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.click(screen.getByRole('button', { name: /girar ruleta/i }))

    await waitFor(
      () => {
        const modal = screen.getByRole('dialog', { name: /ganó esta opción/i })

        expect(within(modal).getByText('Opción 2')).toBeVisible()
      },
      { timeout: SPIN_DURATION_MS + 500 },
    )
  })

  it('closes the result modal', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3)
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.click(screen.getByRole('button', { name: /girar ruleta/i }))

    const modal = await screen.findByRole(
      'dialog',
      { name: /ganó esta opción/i },
      { timeout: SPIN_DURATION_MS + 500 },
    )

    expect(within(modal).getByText('Opción 2')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /cerrar resultado/i }))

    expect(
      screen.queryByRole('dialog', { name: /ganó esta opción/i }),
    ).not.toBeInTheDocument()
  })

  it('wraps long wheel labels into multiple SVG lines', async () => {
    const user = userEvent.setup()
    render(<WheelFeature />)

    await user.type(
      screen.getByLabelText(/nueva opción/i),
      'Opción muy larga para ruleta',
    )
    await user.click(screen.getByRole('button', { name: /agregar/i }))

    expect(screen.getByText('Opción')).toBeInTheDocument()
    expect(screen.getByText('muy larga')).toBeInTheDocument()
    expect(screen.getByText('para')).toBeInTheDocument()
  })
})
