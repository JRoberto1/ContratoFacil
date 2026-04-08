import Link from 'next/link'
import { FileText } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { HeaderNav } from './HeaderNav'

export async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--cf-border)] bg-[var(--cf-black)]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-[var(--cf-text)] transition-colors hover:text-[var(--cf-accent)]"
          aria-label="ContratoFácil — Página inicial"
        >
          <FileText size={22} className="text-[var(--cf-accent)]" aria-hidden="true" />
          <span
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-lg font-bold tracking-tight"
          >
            ContratoFácil
          </span>
        </Link>

        <HeaderNav user={user} />
      </div>
    </header>
  )
}
