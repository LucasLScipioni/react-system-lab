import type { ReactNode } from 'react'

type AppShellProps = Readonly<{
  children: ReactNode
}>

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="React Systems Lab — início">
          <span className="brand__mark" aria-hidden="true">
            R
          </span>
          <span>React Systems Lab</span>
        </a>

        <nav className="primary-nav" aria-label="Navegação principal">
          <a href="#overview" aria-current="page">
            Visão geral
          </a>
          <a href="#queue">Fila</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="footer">
        <p>React Systems Lab · ambiente operacional</p>
      </footer>
    </div>
  )
}

