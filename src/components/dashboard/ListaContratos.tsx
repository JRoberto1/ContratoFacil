'use client'

import { useState } from 'react'
import { Download, FileText, Loader2, Plus } from 'lucide-react'
import Link from 'next/link'
import { CATEGORIAS_PROFISSIONAIS } from '@/types/contrato'
import type { CategoriaProfissional } from '@/types/contrato'

export interface ContratoResumo {
  id: string
  categoria: string
  pago: boolean
  criado_em: string
  dados_formulario: {
    contratante?: { nome?: string }
    contratado?: { nome?: string }
  }
}

interface ListaContratosProps {
  contratos: ContratoResumo[]
}

export function ListaContratos({ contratos }: ListaContratosProps) {
  const [baixando, setBaixando] = useState<string | null>(null)
  const [erros, setErros] = useState<Record<string, string>>({})

  async function baixarPDF(id: string) {
    setBaixando(id)
    setErros((prev) => ({ ...prev, [id]: '' }))
    try {
      const res = await fetch(`/api/baixar-pdf-salvo/${id}`)
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Erro ao gerar PDF')
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `contrato-${id}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      setErros((prev) => ({
        ...prev,
        [id]: e instanceof Error ? e.message : 'Erro ao baixar PDF',
      }))
    } finally {
      setBaixando(null)
    }
  }

  if (contratos.length === 0) {
    return (
      <div className="mt-12 flex flex-col items-center gap-4 text-center">
        <div className="rounded-full bg-[var(--cf-surface)] p-5">
          <FileText size={28} className="text-[var(--cf-muted)]" aria-hidden="true" />
        </div>
        <p className="text-[var(--cf-muted)]">Você ainda não tem contratos gerados.</p>
        <Link
          href="/gerar"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] px-6 text-sm font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)]"
        >
          <Plus size={16} aria-hidden="true" />
          Gerar primeiro contrato
        </Link>
      </div>
    )
  }

  return (
    <div className="mt-6 flex flex-col gap-3">
      {contratos.map((contrato) => {
        const categoriaKey = contrato.categoria as CategoriaProfissional
        const categoriaLabel =
          CATEGORIAS_PROFISSIONAIS[categoriaKey]?.label ?? contrato.categoria

        const contratante = contrato.dados_formulario?.contratante?.nome ?? '—'
        const contratado = contrato.dados_formulario?.contratado?.nome ?? '—'

        const dataCriacao = new Date(contrato.criado_em).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })

        return (
          <div
            key={contrato.id}
            className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div
                className="mt-0.5 shrink-0 rounded-[var(--radius-sm)] bg-[var(--cf-accent-dim)] p-2"
                aria-hidden="true"
              >
                <FileText size={16} className="text-[var(--cf-accent)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--cf-text)]">{categoriaLabel}</p>
                <p className="mt-0.5 text-xs text-[var(--cf-muted)]">
                  {contratante} → {contratado}
                </p>
                <p className="mt-1 text-xs text-[var(--cf-muted)]">{dataCriacao}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:shrink-0">
              {!contrato.pago && (
                <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-medium text-yellow-400">
                  Pendente
                </span>
              )}

              {contrato.pago && (
                <div className="flex flex-col items-end gap-1">
                  <button
                    onClick={() => baixarPDF(contrato.id)}
                    disabled={baixando === contrato.id}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] px-4 text-sm font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)] disabled:opacity-50"
                    aria-label={`Baixar PDF do contrato de ${categoriaLabel}`}
                  >
                    {baixando === contrato.id ? (
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <Download size={15} aria-hidden="true" />
                    )}
                    PDF
                  </button>
                  {erros[contrato.id] && (
                    <p role="alert" className="text-xs text-red-400">
                      {erros[contrato.id]}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
