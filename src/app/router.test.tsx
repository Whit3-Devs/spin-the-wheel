import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { routes } from '@/app/router'
import { render } from '@/shared/testing/render'

describe('router', () => {
  it('renders the home route at /', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/'] })

    render(<RouterProvider router={router} />)

    expect(
      screen.getByRole('heading', { name: /spin the wheel/i }),
    ).toBeInTheDocument()
  })
})
