'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import type { DadosContrato, CategoriaProfissional } from '@/types/contrato'
import { CATEGORIAS_PROFISSIONAIS } from '@/types/contrato'

const FORMAS_PAGAMENTO = [
  { value: 'pix', label: 'PIX' },
  { value: 'transferencia', label: 'Transferência bancária' },
  { value: 'boleto', label: 'Boleto' },
  { value: 'dinheiro', label: 'Dinheiro' },
  { value: 'cartao', label: 'Cartão de crédito/débito' },
]

interface FormularioProps {
  categoria: CategoriaProfissional
  categoriaCustom?: string
  onSubmit: (dados: DadosContrato) => void
  loading: boolean
}

export function Formulario({ categoria, categoriaCustom, onSubmit, loading }: FormularioProps) {
  const labelCategoria =
    categoria === 'outras' && categoriaCustom
      ? categoriaCustom
      : CATEGORIAS_PROFISSIONAIS[categoria].label

  const [dados, setDados] = useState<Partial<DadosContrato>>({
    categoria,
    categoriaCustom,
    estilo: { nivel: 'completo', tom: 'formal' },
    contratante: { nome: '', cpfCnpj: '', endereco: '', email: '' },
    contratado: { nome: '', cpfCnpj: '', endereco: '', email: '' },
    descricaoServico: '',
    valor: '',
    formaPagamento: '',
    prazoEntrega: '',
    dataInicio: new Date().toISOString().split('T')[0],
  })

  function update(field: string, value: string) {
    setDados((prev) => ({ ...prev, [field]: value }))
  }

  function updateParte(parte: 'contratante' | 'contratado', field: string, value: string) {
    setDados((prev) => ({
      ...prev,
      [parte]: { ...(prev[parte] ?? {}), [field]: value },
    }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit(dados as DadosContrato)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-surface)] px-4 py-2.5">
        <p className="text-xs text-[var(--cf-muted)]">
          Categoria: <span className="font-medium text-[var(--cf-accent)]">{labelCategoria}</span>
        </p>
      </div>

      {/* Contratante */}
      <section>
        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="mb-4 text-base font-semibold text-[var(--cf-text)]"
        >
          Quem está contratando
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nome ou Razão Social"
            required
            value={dados.contratante?.nome ?? ''}
            onChange={(e) => updateParte('contratante', 'nome', e.target.value)}
            placeholder="João da Silva MEI"
          />
          <Input
            label="CPF ou CNPJ"
            required
            value={dados.contratante?.cpfCnpj ?? ''}
            onChange={(e) => updateParte('contratante', 'cpfCnpj', e.target.value)}
            placeholder="000.000.000-00"
          />
          <div className="sm:col-span-2">
            <Input
              label="Endereço completo"
              required
              value={dados.contratante?.endereco ?? ''}
              onChange={(e) => updateParte('contratante', 'endereco', e.target.value)}
              placeholder="Rua das Flores, 123, São Paulo — SP"
            />
          </div>
          <Input
            label="E-mail"
            type="email"
            value={dados.contratante?.email ?? ''}
            onChange={(e) => updateParte('contratante', 'email', e.target.value)}
            placeholder="joao@email.com"
          />
        </div>
      </section>

      {/* Contratado */}
      <section>
        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="mb-4 text-base font-semibold text-[var(--cf-text)]"
        >
          Quem vai prestar o serviço
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nome ou Razão Social"
            required
            value={dados.contratado?.nome ?? ''}
            onChange={(e) => updateParte('contratado', 'nome', e.target.value)}
            placeholder="Maria Santos Freelancer"
          />
          <Input
            label="CPF ou CNPJ"
            required
            value={dados.contratado?.cpfCnpj ?? ''}
            onChange={(e) => updateParte('contratado', 'cpfCnpj', e.target.value)}
            placeholder="000.000.000-00"
          />
          <div className="sm:col-span-2">
            <Input
              label="Endereço completo"
              required
              value={dados.contratado?.endereco ?? ''}
              onChange={(e) => updateParte('contratado', 'endereco', e.target.value)}
              placeholder="Av. Paulista, 1000, São Paulo — SP"
            />
          </div>
          <Input
            label="E-mail"
            type="email"
            value={dados.contratado?.email ?? ''}
            onChange={(e) => updateParte('contratado', 'email', e.target.value)}
            placeholder="maria@email.com"
          />
        </div>
      </section>

      {/* Detalhes do serviço */}
      <section>
        <h3
          style={{ fontFamily: 'var(--font-display)' }}
          className="mb-4 text-base font-semibold text-[var(--cf-text)]"
        >
          Detalhes do serviço
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-[var(--cf-text)]">
              Descrição do serviço{' '}
              <span className="text-[var(--cf-accent)]" aria-hidden="true">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={dados.descricaoServico ?? ''}
              onChange={(e) => update('descricaoServico', e.target.value)}
              placeholder="Descreva o que será feito, os entregáveis esperados e outras informações relevantes..."
              className="w-full rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-surface)] px-4 py-3 text-sm text-[var(--cf-text)] placeholder:text-[var(--cf-muted)] focus:border-[var(--cf-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--cf-accent)] transition-colors resize-none"
            />
          </div>
          <Input
            label="Valor total (R$)"
            required
            value={dados.valor ?? ''}
            onChange={(e) => update('valor', e.target.value)}
            placeholder="R$ 2.500,00"
          />
          <Select
            label="Forma de pagamento"
            required
            options={FORMAS_PAGAMENTO}
            placeholder="Selecione..."
            value={dados.formaPagamento ?? ''}
            onChange={(e) => update('formaPagamento', e.target.value)}
          />
          <Input
            label="Prazo de entrega"
            required
            value={dados.prazoEntrega ?? ''}
            onChange={(e) => update('prazoEntrega', e.target.value)}
            placeholder="30 dias após a assinatura"
          />
          <Input
            label="Data de início"
            type="date"
            required
            value={dados.dataInicio ?? ''}
            onChange={(e) => update('dataInicio', e.target.value)}
          />
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-[var(--cf-text)]">
              Cláusulas adicionais{' '}
              <span className="text-[var(--cf-muted)] font-normal">(opcional)</span>
            </label>
            <textarea
              rows={3}
              value={dados.clausulasExtras ?? ''}
              onChange={(e) => update('clausulasExtras', e.target.value)}
              placeholder="Alguma condição especial que deve constar no contrato..."
              className="w-full rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-surface)] px-4 py-3 text-sm text-[var(--cf-text)] placeholder:text-[var(--cf-muted)] focus:border-[var(--cf-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--cf-accent)] transition-colors resize-none"
            />
          </div>
        </div>
      </section>

      <Button type="submit" size="lg" fullWidth loading={loading}>
        Gerar contrato
      </Button>
    </form>
  )
}
