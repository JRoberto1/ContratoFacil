import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ListaContratos } from '@/components/dashboard/ListaContratos'
import type { ContratoResumo } from '@/components/dashboard/ListaContratos'

export const metadata = {
  title: 'Meus Contratos — ContratoFácil',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/')

  const { data: contratos } = await supabase
    .from('contratos')
    .select('id, categoria, pago, criado_em, dados_formulario')
    .order('criado_em', { ascending: false })
    .limit(50)

  const totalPagos = (contratos ?? []).filter((c) => c.pago).length

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          {/* Page header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 text-sm font-medium text-[var(--cf-accent)]">
                Bem-vindo(a), {user.user_metadata?.full_name || user.email}
              </div>
              <h1
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-2xl font-bold text-[var(--cf-text)] sm:text-3xl"
              >
                Meus Contratos
              </h1>
              <p className="mt-1 text-sm text-[var(--cf-muted)]">
                {totalPagos > 0
                  ? `${totalPagos} contrato${totalPagos > 1 ? 's' : ''} disponível${totalPagos > 1 ? 'is' : ''} para download`
                  : 'Seus contratos gerados aparecem aqui'}
              </p>
            </div>

            <Link
              href="/gerar"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] px-5 text-sm font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)] sm:w-auto"
            >
              <Plus size={16} aria-hidden="true" />
              Novo contrato
            </Link>
          </div>

          {/* Stats strip */}
          {(contratos ?? []).length > 0 && (
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-4">
                <p className="text-xs text-[var(--cf-muted)]">Total gerados</p>
                <p
                  style={{ fontFamily: 'var(--font-display)' }}
                  className="mt-1 text-2xl font-bold text-[var(--cf-text)]"
                >
                  {(contratos ?? []).length}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-4">
                <p className="text-xs text-[var(--cf-muted)]">PDFs disponíveis</p>
                <p
                  style={{ fontFamily: 'var(--font-display)' }}
                  className="mt-1 text-2xl font-bold text-[var(--cf-accent)]"
                >
                  {totalPagos}
                </p>
              </div>
            </div>
          )}

          <ListaContratos contratos={(contratos ?? []) as ContratoResumo[]} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
