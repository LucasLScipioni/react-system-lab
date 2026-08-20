import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('renders an accessible operational overview', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: /visão operacional/i }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('navigation', { name: /navegação principal/i }),
    ).toBeInTheDocument()

    const overview = screen.getByRole('region', {
      name: /saúde dos serviços/i,
    })

    expect(
      within(overview).getByRole('heading', {
        level: 3,
        name: /serviços saudáveis/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('article', {
        name: /latência elevada na api de pagamentos/i,
      }),
    ).toBeInTheDocument()
  })
})

