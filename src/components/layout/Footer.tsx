export function Footer() {
  return (
    <footer className="border-t border-[var(--cf-border)] py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm text-[var(--cf-muted)]">
          Um produto{' '}
          <span style={{ fontFamily: 'var(--font-display)' }} className="font-semibold text-[var(--cf-text)]">
            FlowIQ
          </span>
        </p>
        <p className="mt-1 text-center text-xs text-[var(--cf-muted)]">
          © 2026 FlowIQ. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
