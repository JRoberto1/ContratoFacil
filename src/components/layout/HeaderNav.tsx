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

  async function handleLogin() {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  if (!user) {
    return (
      <nav className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={handleLogin}>
          Entrar
        </Button>
      </nav>
    )
  }

  const getInitials = (name?: string) => {
    if (!name) return 'U'
    const parts = name.split(' ').filter(Boolean)
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
    return name.slice(0, 2).toUpperCase()
  }

  const userName = user.user_metadata?.full_name || user.email || 'User'
  const initials = getInitials(userName)

  return (
    <nav className="flex items-center gap-2">
      <Link
        href="/dashboard"
        className="flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-sm text-[var(--cf-muted)] transition-colors hover:bg-[var(--cf-surface)] hover:text-[var(--cf-text)]"
      >
        <LayoutDashboard size={15} aria-hidden="true" />
        <span className="hidden sm:inline">Meus contratos</span>
      </Link>

      <div 
        className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--cf-accent)] text-xs font-bold text-[var(--cf-black)]" 
        title={userName}
      >
        {initials}
      </div>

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
