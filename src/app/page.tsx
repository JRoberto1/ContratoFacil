import Link from 'next/link'
import { Zap, Shield, DollarSign, ArrowRight, Check } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Card } from '@/components/ui/Card'

const beneficios = [
  {
    icone: Zap,
    titulo: 'Rápido',
    descricao: 'Contrato gerado em menos de 2 minutos. Sem burocracia, sem espera.',
  },
  {
    icone: Shield,
    titulo: 'Jurídico',
    descricao: 'Baseado no Código Civil Brasileiro. Válido e reconhecido legalmente.',
  },
  {
    icone: DollarSign,
    titulo: 'Acessível',
    descricao: 'Sem taxas de advogado. Pague apenas quando precisar do PDF.',
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--cf-border)] bg-[var(--cf-surface)] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--cf-accent)]" aria-hidden="true" />
              <span className="text-xs font-medium text-[var(--cf-muted)]">
                Para MEIs e autônomos brasileiros
              </span>
            </div>

            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[var(--cf-text)] sm:text-5xl lg:text-6xl"
            >
              Pare de tomar{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, var(--cf-accent), var(--cf-accent-hover))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                calote
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--cf-muted)]">
              Gere um contrato profissional em 5 minutos — sem saber nada de direito
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/gerar"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] px-8 text-base font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)] active:scale-[0.98] sm:w-auto"
              >
                Gerar meu contrato — grátis
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-4 text-xs text-[var(--cf-muted)]">
              Sem cadastro obrigatório · Sem cartão de crédito
            </p>
          </div>
        </section>

        {/* Benefícios */}
        <section className="px-4 pb-20 sm:px-6" aria-labelledby="beneficios-titulo">
          <div className="mx-auto max-w-4xl">
            <h2
              id="beneficios-titulo"
              style={{ fontFamily: 'var(--font-display)' }}
              className="mb-10 text-center text-2xl font-bold text-[var(--cf-text)] sm:text-3xl"
            >
              Por que usar o ContratoFácil?
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {beneficios.map(({ icone: Icone, titulo, descricao }) => (
                <Card key={titulo} hover>
                  <div
                    className="mb-4 inline-flex rounded-[var(--radius-sm)] bg-[var(--cf-accent-dim)] p-3"
                    aria-hidden="true"
                  >
                    <Icone size={22} className="text-[var(--cf-accent)]" />
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="mb-2 text-base font-bold text-[var(--cf-text)]"
                  >
                    {titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--cf-muted)]">{descricao}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-2xl rounded-[var(--radius-md)] border border-[var(--cf-accent)] bg-[var(--cf-accent-dim)] p-8 text-center sm:p-12">
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-2xl font-bold text-[var(--cf-text)] sm:text-3xl"
            >
              Proteja o seu trabalho hoje
            </h2>
            <p className="mt-3 text-[var(--cf-muted)]">
              Mais de 5 tipos de contrato disponíveis. Geração instantânea.
            </p>
            <Link
              href="/gerar"
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] px-8 text-base font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)] active:scale-[0.98]"
            >
              Começar agora
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
        {/* Planos de Preço */}
        <section className="px-4 pb-20 sm:px-6" aria-labelledby="planos-titulo">
          <div className="mx-auto max-w-6xl">
            <h2
              id="planos-titulo"
              style={{ fontFamily: 'var(--font-display)' }}
              className="mb-10 text-center text-2xl font-bold text-[var(--cf-text)] sm:text-3xl"
            >
              Nossos Planos
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Grátis */}
              <div className="flex flex-col rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6">
                <h3 className="text-lg font-bold text-[var(--cf-text)]">Plano Grátis</h3>
                <p className="mt-2 text-3xl font-bold text-[var(--cf-text)]">R$ 0</p>
                <ul className="mt-6 flex-1 space-y-3">
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> 2 contratos por mês</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Download em PDF</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Categorias básicas</li>
                </ul>
              </div>

              {/* Avulso */}
              <div className="flex flex-col rounded-[var(--radius-md)] border-2 border-[var(--cf-accent)] bg-[var(--cf-surface)] p-6 relative">
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[var(--cf-accent)] text-[var(--cf-black)] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Recomendado
                </div>
                <h3 className="text-lg font-bold text-[var(--cf-text)]">Avulso</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <p className="text-3xl font-bold text-[var(--cf-text)]">R$ 4,90</p>
                  <span className="text-sm text-[var(--cf-muted)]">por contrato</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> 1 contrato completo</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Todas as categorias</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Download imediato em PDF</li>
                </ul>
                <Link
                  href="/gerar"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--cf-accent)] py-2.5 text-sm font-semibold text-[var(--cf-black)] transition-all hover:bg-[var(--cf-accent-hover)]"
                >
                  Começar agora
                </Link>
              </div>

              {/* Mensal */}
              <div className="flex flex-col rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6">
                <h3 className="text-lg font-bold text-[var(--cf-text)]">Mensal</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <p className="text-3xl font-bold text-[var(--cf-text)]">R$ 19</p>
                  <span className="text-sm text-[var(--cf-muted)]">/mês</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Contratos ilimitados</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Todas as categorias</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Histórico de contratos</li>
                </ul>
              </div>

              {/* Anual */}
              <div className="flex flex-col rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6">
                <h3 className="text-lg font-bold text-[var(--cf-text)]">Anual</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <p className="text-3xl font-bold text-[var(--cf-text)]">R$ 159</p>
                  <span className="text-sm text-[var(--cf-muted)]">/ano</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Tudo do Mensal</li>
                  <li className="flex gap-2 text-[var(--cf-muted)] text-sm"><Check size={18} className="text-[var(--cf-accent)] shrink-0"/> Melhor custo-benefício</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
