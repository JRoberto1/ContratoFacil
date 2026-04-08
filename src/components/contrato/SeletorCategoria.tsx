'use client'

import { useState } from 'react'
import {
  Camera, Video, Palette, Code2, Share2, PenLine, Brush, Layers, Film, Plus,
} from 'lucide-react'
import type { CategoriaProfissional } from '@/types/contrato'
import { CATEGORIAS_PROFISSIONAIS } from '@/types/contrato'

const ICONES: Record<CategoriaProfissional, React.ElementType> = {
  fotografo:           Camera,
  videomaker:          Video,
  'designer-grafico':  Palette,
  'desenvolvedor-web': Code2,
  'social-media':      Share2,
  redator:             PenLine,
  ilustrador:          Brush,
  'motion-designer':   Layers,
  'editor-de-video':   Film,
  outras:              Plus,
}

interface SeletorCategoriaProps {
  valor: CategoriaProfissional | null
  categoriaCustom: string
  onChange: (categoria: CategoriaProfissional) => void
  onCustomChange: (texto: string) => void
}

export function SeletorCategoria({
  valor,
  categoriaCustom,
  onChange,
  onCustomChange,
}: SeletorCategoriaProps) {
  const categorias = Object.keys(CATEGORIAS_PROFISSIONAIS) as CategoriaProfissional[]

  return (
    <div>
      <h2
        style={{ fontFamily: 'var(--font-display)' }}
        className="mb-2 text-xl font-bold text-[var(--cf-text)]"
      >
        Qual é a sua área de atuação?
      </h2>
      <p className="mb-6 text-sm text-[var(--cf-muted)]">
        Escolha a categoria que melhor descreve o seu trabalho.
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {categorias.map((cat) => {
          const Icone = ICONES[cat]
          const isSelected = valor === cat
          const isOutras = cat === 'outras'

          return (
            <div key={cat} className="flex flex-col gap-2">
              <button
                onClick={() => onChange(cat)}
                aria-pressed={isSelected}
                className={`
                  flex items-center gap-3 rounded-[var(--radius-md)] border p-4 text-left
                  transition-all duration-150 min-h-[44px] w-full
                  ${
                    isSelected
                      ? 'border-[var(--cf-accent)] bg-[var(--cf-accent-dim)]'
                      : 'border-[var(--cf-border)] bg-[var(--cf-surface)] hover:border-[var(--cf-muted)]'
                  }
                `}
              >
                <div
                  className={`shrink-0 rounded-[var(--radius-sm)] p-1.5 ${
                    isSelected
                      ? 'bg-[var(--cf-accent)] text-[var(--cf-black)]'
                      : 'bg-[var(--cf-border)] text-[var(--cf-muted)]'
                  }`}
                >
                  <Icone size={16} aria-hidden="true" />
                </div>
                <span className="text-sm font-medium text-[var(--cf-text)] leading-snug">
                  {CATEGORIAS_PROFISSIONAIS[cat].label}
                </span>
              </button>

              {isOutras && isSelected && (
                <input
                  type="text"
                  autoFocus
                  value={categoriaCustom}
                  onChange={(e) => onCustomChange(e.target.value)}
                  placeholder="Qual é o seu tipo de serviço?"
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--cf-accent)] bg-[var(--cf-surface)] px-4 py-2.5 text-sm text-[var(--cf-text)] placeholder:text-[var(--cf-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--cf-accent)] transition-colors"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
