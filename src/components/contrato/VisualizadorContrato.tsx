'use client'

import { useState } from 'react'
import { Download, Copy, Check, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { ToggleTipo } from '@/components/contrato/ToggleTipo'
import type { EstiloContrato } from '@/types/contrato'

interface VisualizadorContratoProps {
  conteudo: string
  estilo: EstiloContrato
  onEstiloChange: (estilo: EstiloContrato) => void
  onDownloadPDF: () => void
  loadingPDF: boolean
  loadingRegerar?: boolean
}

export function VisualizadorContrato({
  conteudo,
  estilo,
  onEstiloChange,
  onDownloadPDF,
  loadingPDF,
  loadingRegerar = false,
}: VisualizadorContratoProps) {
  const [copiado, setCopiado] = useState(false)

  async function copiarTexto() {
    await navigator.clipboard.writeText(conteudo)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-xl font-bold text-[var(--cf-text)]"
        >
          Seu contrato está pronto
        </h2>
        <p className="text-sm text-[var(--cf-muted)]">
          Ajuste o estilo abaixo e depois faça o download.
        </p>
      </div>

      {/* Toggle de estilo */}
      <div className="rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-4">
        <ToggleTipo valor={estilo} onChange={onEstiloChange} />
      </div>

      {/* Ações */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={copiarTexto}
          aria-label={copiado ? 'Texto copiado' : 'Copiar texto do contrato'}
        >
          {copiado ? (
            <Check size={16} className="text-[var(--cf-accent)]" aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          {copiado ? 'Copiado' : 'Copiar'}
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={onDownloadPDF}
          loading={loadingPDF}
          aria-label="Baixar contrato em PDF"
        >
          <Download size={16} aria-hidden="true" />
          Baixar PDF
        </Button>
      </div>

      {/* Conteúdo */}
      <div
        className={`relative rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6 max-h-[600px] overflow-y-auto transition-opacity duration-200 ${loadingRegerar ? 'opacity-40 pointer-events-none' : ''}`}
        role="region"
        aria-label="Conteúdo do contrato gerado"
        aria-busy={loadingRegerar}
      >
        {loadingRegerar && (
          <div className="absolute inset-0 flex items-center justify-center">
            <RefreshCw size={24} className="animate-spin text-[var(--cf-accent)]" aria-hidden="true" />
          </div>
        )}
        <pre className="whitespace-pre-wrap text-sm text-[var(--cf-text)] leading-relaxed font-sans">
          {conteudo}
        </pre>
      </div>

      <p className="text-center text-xs text-[var(--cf-muted)]">
        Recomendamos revisão por um advogado para casos de alto valor ou maior complexidade jurídica.
      </p>
    </div>
  )
}
