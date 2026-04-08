'use client'

import { useState, useCallback } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SeletorCategoria } from '@/components/contrato/SeletorCategoria'
import { Formulario } from '@/components/contrato/Formulario'
import { VisualizadorContrato } from '@/components/contrato/VisualizadorContrato'
import { ModalLogin } from '@/components/auth/ModalLogin'
import { createClient } from '@/lib/supabase/client'
import type { CategoriaProfissional, EstiloContrato, DadosContrato } from '@/types/contrato'

type Etapa = 'categoria' | 'formulario' | 'contrato'

const ESTILO_PADRAO: EstiloContrato = { nivel: 'completo', tom: 'formal' }

export default function GerarPage() {
  const [etapa, setEtapa] = useState<Etapa>('categoria')
  const [categoria, setCategoria] = useState<CategoriaProfissional | null>(null)
  const [categoriaCustom, setCategoriaCustom] = useState('')
  const [estilo, setEstilo] = useState<EstiloContrato>(ESTILO_PADRAO)
  const [contratoGerado, setContratoGerado] = useState<string | null>(null)
  const [dadosContrato, setDadosContrato] = useState<DadosContrato | null>(null)

  const [loading, setLoading] = useState(false)
  const [loadingRegerar, setLoadingRegerar] = useState(false)
  const [loadingPDF, setLoadingPDF] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  // Auth modal
  const [modalLoginAberto, setModalLoginAberto] = useState(false)

  async function gerarContrato(dados: DadosContrato, novoEstilo?: EstiloContrato) {
    const dadosComEstilo = { ...dados, estilo: novoEstilo ?? dados.estilo }
    const res = await fetch('/api/gerar-contrato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dadosComEstilo),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data.conteudo as string
  }

  async function handleSubmitFormulario(dados: DadosContrato) {
    setLoading(true)
    setErro(null)
    try {
      const conteudo = await gerarContrato(dados)
      setContratoGerado(conteudo)
      setDadosContrato(dados)
      setEstilo(ESTILO_PADRAO)
      setEtapa('contrato')
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao gerar contrato.')
    } finally {
      setLoading(false)
    }
  }

  async function handleEstiloChange(novoEstilo: EstiloContrato) {
    setEstilo(novoEstilo)
    if (!dadosContrato) return
    setLoadingRegerar(true)
    setErro(null)
    try {
      const conteudo = await gerarContrato(dadosContrato, novoEstilo)
      setContratoGerado(conteudo)
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao regenerar contrato.')
    } finally {
      setLoadingRegerar(false)
    }
  }

  // Salva contrato no Supabase e inicia checkout Stripe
  const iniciarCheckout = useCallback(async () => {
    if (!contratoGerado || !dadosContrato) return
    setLoadingPDF(true)
    setErro(null)
    try {
      // 1. Salvar contrato
      const salvarRes = await fetch('/api/salvar-contrato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dados: dadosContrato, conteudo: contratoGerado }),
      })
      const salvarData = await salvarRes.json()
      if (!salvarRes.ok) throw new Error(salvarData.error ?? 'Erro ao salvar contrato')

      // 2. Criar sessão de checkout
      const checkoutRes = await fetch('/api/criar-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contrato_id: salvarData.id }),
      })
      const checkoutData = await checkoutRes.json()
      if (!checkoutRes.ok) throw new Error(checkoutData.error ?? 'Erro ao criar checkout')

      if (checkoutData.already_paid) {
        // Já pagou antes — leva direto para sucesso
        window.location.href = `/gerar/sucesso?contrato_id=${salvarData.id}`
        return
      }

      if (checkoutData.url) {
        window.location.href = checkoutData.url
      }
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao processar pagamento.')
      setLoadingPDF(false)
    }
  }, [contratoGerado, dadosContrato])

  // Clique em "Baixar PDF": verifica auth antes de cobrar
  async function handleDownloadPDF() {
    if (!contratoGerado || !dadosContrato) return

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setModalLoginAberto(true)
      return
    }

    await iniciarCheckout()
  }

  // Callback do modal: usuário fez login, continua checkout
  const handleLoginSucesso = useCallback(async () => {
    setModalLoginAberto(false)
    await iniciarCheckout()
  }, [iniciarCheckout])

  const ETAPA_LABEL: Record<Etapa, string> = {
    categoria: 'Escolha o tipo',
    formulario: 'Preencha os dados',
    contrato: 'Seu contrato',
  }

  const ETAPAS: Etapa[] = ['categoria', 'formulario', 'contrato']
  const etapaIndex = ETAPAS.indexOf(etapa)

  function voltarEtapa() {
    if (etapa === 'contrato') setEtapa('formulario')
    else if (etapa === 'formulario') setEtapa('categoria')
  }

  const podeContinuar =
    categoria !== null && (categoria !== 'outras' || categoriaCustom.trim().length > 0)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-2xl">
          {/* Breadcrumb */}
          <nav aria-label="Progresso" className="mb-8">
            <ol className="flex items-center gap-2">
              {ETAPAS.map((e, i) => (
                <li key={e} className="flex items-center gap-2">
                  <span
                    className={`text-xs font-medium ${
                      i <= etapaIndex ? 'text-[var(--cf-accent)]' : 'text-[var(--cf-muted)]'
                    }`}
                  >
                    {ETAPA_LABEL[e]}
                  </span>
                  {i < ETAPAS.length - 1 && (
                    <span className="text-[var(--cf-border)]" aria-hidden="true">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Voltar */}
          {etapa !== 'categoria' && (
            <button
              onClick={voltarEtapa}
              className="mb-6 flex min-h-[44px] items-center gap-1.5 text-sm text-[var(--cf-muted)] transition-colors hover:text-[var(--cf-text)]"
              aria-label="Voltar para etapa anterior"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar
            </button>
          )}

          {erro && (
            <div
              role="alert"
              className="mb-6 rounded-[var(--radius-sm)] border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              {erro}
            </div>
          )}

          {/* Etapa 1 */}
          {etapa === 'categoria' && (
            <div className="space-y-6">
              <SeletorCategoria
                valor={categoria}
                categoriaCustom={categoriaCustom}
                onChange={setCategoria}
                onCustomChange={setCategoriaCustom}
              />
              <button
                onClick={() => podeContinuar && setEtapa('formulario')}
                disabled={!podeContinuar}
                className="w-full min-h-[44px] rounded-[var(--radius-sm)] bg-[var(--cf-accent)] py-3 text-sm font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continuar
              </button>
            </div>
          )}

          {/* Etapa 2 */}
          {etapa === 'formulario' && categoria && (
            <Formulario
              categoria={categoria}
              categoriaCustom={categoriaCustom}
              onSubmit={handleSubmitFormulario}
              loading={loading}
            />
          )}

          {/* Etapa 3 */}
          {etapa === 'contrato' && contratoGerado && (
            <div className="space-y-6">
              <VisualizadorContrato
                conteudo={contratoGerado}
                estilo={estilo}
                onEstiloChange={handleEstiloChange}
                onDownloadPDF={handleDownloadPDF}
                loadingPDF={loadingPDF}
                loadingRegerar={loadingRegerar}
              />
              <div className="text-center">
                <Link
                  href="/"
                  className="text-sm text-[var(--cf-muted)] transition-colors hover:text-[var(--cf-accent)]"
                >
                  Gerar outro contrato
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Modal de login — aparece APENAS ao clicar "Baixar PDF" */}
      <ModalLogin
        aberto={modalLoginAberto}
        onFechar={() => setModalLoginAberto(false)}
        onSucesso={handleLoginSucesso}
        mensagem="Entre com seu e-mail para baixar o PDF do contrato."
      />
    </div>
  )
}
