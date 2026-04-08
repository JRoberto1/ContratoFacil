export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header placeholder */}
      <div className="border-b border-[var(--cf-border)] bg-[var(--cf-black)] h-16" aria-hidden="true" />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Title skeleton */}
          <div className="mb-2 h-8 w-48 animate-pulse rounded-[var(--radius-sm)] bg-[var(--cf-surface)]" />
          <div className="mb-8 h-4 w-64 animate-pulse rounded-[var(--radius-sm)] bg-[var(--cf-surface)]" />

          {/* Cards skeleton */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="mb-3 h-20 animate-pulse rounded-[var(--radius-md)] bg-[var(--cf-surface)]"
            />
          ))}
        </div>
      </main>
    </div>
  )
}
