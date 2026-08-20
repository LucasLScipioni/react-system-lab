import { AppShell } from './components/AppShell'
import { MetricCard } from './components/MetricCard'

export function App() {
  return (
    <AppShell>
      <div className="page" id="top">
        <header className="page-intro">
          <div>
            <p className="eyebrow">Centro de operações</p>
            <h1>Visão operacional</h1>
            <p className="page-intro__description">
              Acompanhe a saúde dos serviços e os itens que exigem atenção da equipe.
            </p>
          </div>

          <p className="snapshot">
            <span className="status-dot" aria-hidden="true" />
            Snapshot estático
          </p>
        </header>

        <section id="overview" aria-labelledby="overview-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Agora</p>
              <h2 id="overview-title">Saúde dos serviços</h2>
            </div>
            <p>Últimos 30 minutos</p>
          </div>

          <div className="metrics-grid">
            <MetricCard
              label="Serviços saudáveis"
              value="8 de 10"
              description="Dois serviços exigem acompanhamento."
            />
            <MetricCard
              label="Incidentes ativos"
              value="3"
              description="Um incidente possui prioridade alta."
            />
            <MetricCard
              label="Mudanças hoje"
              value="12"
              description="Todas as implantações foram concluídas."
            />
          </div>
        </section>

        <section id="queue" aria-labelledby="queue-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Triagem</p>
              <h2 id="queue-title">Fila operacional</h2>
            </div>
            <p>1 item em destaque</p>
          </div>

          <article className="incident-card" aria-labelledby="incident-title">
            <div className="incident-card__content">
              <div className="incident-card__meta">
                <span className="status-badge">Investigando</span>
                <span>Prioridade alta</span>
              </div>
              <h3 id="incident-title">Latência elevada na API de pagamentos</h3>
              <p>
                O percentil 95 ultrapassou o limite operacional após a implantação mais recente.
              </p>
            </div>

            <dl className="incident-facts">
              <div>
                <dt>Serviço</dt>
                <dd>Payments API</dd>
              </div>
              <div>
                <dt>Responsável</dt>
                <dd>Marina Costa</dd>
              </div>
              <div>
                <dt>Aberto</dt>
                <dd>
                  <time dateTime="2026-08-19T14:32:00-03:00">há 12 minutos</time>
                </dd>
              </div>
            </dl>
          </article>
        </section>
      </div>
    </AppShell>
  )
}

