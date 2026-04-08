'use client'

import type { EstiloContrato, NivelContrato, TomContrato } from '@/types/contrato'

interface ToggleTipoProps {
  valor: EstiloContrato
  onChange: (estilo: EstiloContrato) => void
}

export function ToggleTipo({ valor, onChange }: ToggleTipoProps) {
  function setNivel(nivel: NivelContrato) {
    onChange({ ...valor, nivel })
  }

  function setTom(tom: TomContrato) {
    onChange({ ...valor, tom })
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Nível */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--cf-muted)]">
          Detalhamento
        </p>
        <div
          role="radiogroup"
          aria-label="Nível de detalhamento"
          className="flex rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-1 gap-1"
        >
          {(['completo', 'resumido'] as NivelContrato[]).map((n) => (
            <button
              key={n}
              role="radio"
              aria-checked={valor.nivel === n}
              onClick={() => setNivel(n)}
              className={`
                flex-1 rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium
                transition-all duration-150 min-h-[44px]
                ${
                  valor.nivel === n
                    ? 'bg-[var(--cf-accent)] text-[var(--cf-black)]'
                    : 'text-[var(--cf-muted)] hover:text-[var(--cf-text)]'
                }
              `}
            >
              {n === 'completo' ? 'Completo' : 'Resumido'}
            </button>
          ))}
        </div>
      </div>

      {/* Tom */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[var(--cf-muted)]">
          Linguagem
        </p>
        <div
          role="radiogroup"
          aria-label="Tom da linguagem"
          className="flex rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-1 gap-1"
        >
          {(['formal', 'dia-a-dia'] as TomContrato[]).map((t) => (
            <button
              key={t}
              role="radio"
              aria-checked={valor.tom === t}
              onClick={() => setTom(t)}
              className={`
                flex-1 rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium
                transition-all duration-150 min-h-[44px]
                ${
                  valor.tom === t
                    ? 'bg-[var(--cf-accent)] text-[var(--cf-black)]'
                    : 'text-[var(--cf-muted)] hover:text-[var(--cf-text)]'
                }
              `}
            >
              {t === 'formal' ? 'Formal' : 'Dia a dia'}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-[var(--cf-muted)]">
        {valor.nivel === 'completo' && valor.tom === 'formal' && 'Contrato completo com linguagem jurídica — máxima proteção.'}
        {valor.nivel === 'completo' && valor.tom === 'dia-a-dia' && 'Contrato completo em linguagem simples e direta.'}
        {valor.nivel === 'resumido' && valor.tom === 'formal' && 'Cláusulas essenciais com linguagem jurídica.'}
        {valor.nivel === 'resumido' && valor.tom === 'dia-a-dia' && 'Versão enxuta em linguagem do dia a dia — rápido de assinar.'}
      </p>
    </div>
  )
}
