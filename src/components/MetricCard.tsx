type MetricCardProps = Readonly<{
  label: string
  value: string
  description: string
}>

export function MetricCard({ label, value, description }: MetricCardProps) {
  return (
    <article className="metric-card">
      <h3>{label}</h3>
      <p className="metric-card__value">{value}</p>
      <p className="metric-card__description">{description}</p>
    </article>
  )
}

