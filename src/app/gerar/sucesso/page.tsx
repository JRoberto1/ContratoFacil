'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, Download, Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { createClient } from '@/lib/supabase/client'

function SucessoContent() {
  const searchParams = useSearchParams()
  const contratoId = searchParams.get('contrato_id')
  const sessionId = searchParams.get('session_id')

  const [loadingPDF, setLoadingPDF] = useState(false)
  const [verificando, setVerificando] = useState(true)
  const [conteudo, setConteudo] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    if (!contratoId) {
      setErro('Link inválido. Nenhum contrato encontrado.')
      setVerificando(false)
      return
    }

    async function confirmarPagamento() {
      // 1. Tenta verificação direta via Stripe (funciona sem webhook)
      if (sessionId) {
        try {
          const res = await fetch(
            `/api/verificar-pagamento?session_id=${sessionId}&contrato_id=${contratoId}`
          )
          const data = await res.json()
          if (data.pago) {
            await carregarConteudo()
            return
          }
        } catch {
          // fallback para polling abaixo
        }
      }

      // 2. Polling como fallback (webhook chegou antes)
      await pollBancoDados()
    }

    async function carregarConteudo() {
      const supabase = createClient()
      const { data } = await supabase
        .from('contratos')
        .select('conteudo')
        .eq('id', contratoId)
        .single()

      if (data?.conteudo) {
        setConteudo(data.conteudo)
        setVerificando(false)
      } else {
        setErro('Não foi possível carregar o contrato.')
        setVerificando(false)
      }
    }

    async function pollBancoDados() {
      const supabase = createClient()
      const TENTATIVAS = 8
      const INTERVALO = 1500

      for (let i = 0; i < TENTATIVAS; i++) {
        const { data } = await supabase
          .from('contratos')
          .select('conteudo, pago')
          .eq('id', contratoId)
          .single()

        if (data?.pago && data.conteudo) {
          setConteudo(data.conteudo)
          setVerificando(false)
          return
        }

        await new Promise((r) => setTimeout(r, INTERVALO))
      }

      setErro(
        'Não foi possível confirmar o pagamento. Se você foi cobrado, entre em contato.'
      )
      setVerificando(false)
    }

    confirmarPagamento()
  }, [contratoId, sessionId])

  async function baixarPDF() {
    if (!conteudo) return
    setLoadingPDF(true)
    try {
      const res = await fetch('/api/gerar-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conteudo,
          titulo: 'Contrato de Prestação de Serviços',
        }),
      })
      if (!res.ok) throw new Error()
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `contrato-${contratoId}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setErro('Erro ao gerar o PDF. Tente novamente.')
    } finally {
      setLoadingPDF(false)
    }
  }

  return (
    <div className="w-full max-w-md text-center">
      {verificando && (
        <>
          <Loader2
            size={40}
            className="mx-auto mb-4 animate-spin text-[var(--cf-accent)]"
            aria-hidden="true"
          />
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl font-bold text-[var(--cf-text)]"
          >
            Confirmando pagamento...
          </h1>
          <p className="mt-2 text-sm text-[var(--cf-muted)]">Aguarde um instante.</p>
        </>
      )}

      {!verificando && erro && (
        <>
          <AlertCircle size={40} className="mx-auto mb-4 text-red-400" aria-hidden="true" />
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl font-bold text-[var(--cf-text)]"
          >
            Algo deu errado
          </h1>
          <p className="mt-2 text-sm text-[var(--cf-muted)]">{erro}</p>
          <Link href="/gerar" className="mt-6 inline-block text-sm text-[var(--cf-accent)] hover:underline">
            Voltar e tentar novamente
          </Link>
        </>
      )}

      {!verificando && !erro && conteudo && (
        <>
          <CheckCircle size={48} className="mx-auto mb-4 text-[var(--cf-accent)]" aria-hidden="true" />
          <h1
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-2xl font-bold text-[var(--cf-text)]"
          >
            Pagamento confirmado!
          </h1>
          <p className="mt-3 text-[var(--cf-muted)]">
            Seu contrato está pronto para download.
          </p>

          <div className="mt-8">
            <Button onClick={baixarPDF} loading={loadingPDF} size="lg">
              <Download size={18} aria-hidden="true" />
              Baixar PDF
            </Button>
          </div>

          {erro && (
            <p role="alert" className="mt-3 text-sm text-red-400">{erro}</p>
          )}

          <div className="mt-6">
            <Link
              href="/dashboard"
              className="text-sm text-[var(--cf-muted)] transition-colors hover:text-[var(--cf-accent)]"
            >
              Ver todos os meus contratos
            </Link>
          </div>
        </>
      )}
    </div>
  )
}

export default function SucessoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <Suspense
          fallback={
            <div className="text-center">
              <Loader2 size={32} className="mx-auto animate-spin text-[var(--cf-accent)]" aria-hidden="true" />
            </div>
          }
        >
          <SucessoContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
