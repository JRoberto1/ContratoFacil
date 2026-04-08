'use client'

import Link from 'next/link'
import { LogOut, LayoutDashboard } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import type { User } from '@supabase/supabase-js'

interface HeaderNavProps {
  user: User | null
}

export function HeaderNav({ user }: HeaderNavProps) {
  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  if (!user) {
    return (
      <nav className="flex items-center gap-3">
        <Link href="/gerar">
          <Button variant="outline" size="sm">
            Entrar
          </Button>
        </Link>
      </nav>
    )
  }

  return (
    <nav className="flex items-center gap-2">
      <Link
        href="/dashboard"
        className="flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-sm text-[var(--cf-muted)] transition-colors hover:bg-[var(--cf-surface)] hover:text-[var(--cf-text)]"
      >
        <LayoutDashboard size={15} aria-hidden="true" />
        <span className="hidden sm:inline">Meus contratos</span>
      </Link>

      <button
        onClick={handleLogout}
        className="flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-sm text-[var(--cf-muted)] transition-colors hover:bg-[var(--cf-surface)] hover:text-[var(--cf-text)]"
        aria-label="Sair da conta"
      >
        <LogOut size={15} aria-hidden="true" />
        <span className="hidden sm:inline">Sair</span>
      </button>
    </nav>
  )
}
