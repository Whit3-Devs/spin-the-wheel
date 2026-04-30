import type { ReactElement } from 'react'
import { render as rtlRender } from '@testing-library/react'

import { AppProviders } from '@/app/providers'

export function render(ui: ReactElement) {
  return rtlRender(ui, { wrapper: AppProviders })
}
