interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  accent?: boolean
}

export function Card({ children, className = '', hover = false, accent = false }: CardProps) {
  return (
    <div
      className={`
        rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6
        ${hover ? 'transition-all duration-200 hover:border-[var(--cf-accent)] hover:bg-[var(--cf-accent-dim)]' : ''}
        ${accent ? 'border-[var(--cf-accent)] bg-[var(--cf-accent-dim)]' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
