import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  console.log('[criar-checkout] Stripe key presente:', !!process.env.STRIPE_SECRET_KEY)

  if (!process.env.STRIPE_SECRET_KEY) {
    console.error('[criar-checkout] STRIPE_SECRET_KEY não configurada')
    return NextResponse.json({ error: 'Pagamento não configurado' }, { status: 503 })
  }

  // Inicializa dentro do handler para falhar com mensagem clara
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2026-03-25.dahlia',
  })

  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const { contrato_id }: { contrato_id: string } = await request.json()

    if (!contrato_id) {
      return NextResponse.json({ error: 'ID do contrato ausente' }, { status: 400 })
    }

    const { data: contrato, error: contratoError } = await supabase
      .from('contratos')
      .select('id, pago')
      .eq('id', contrato_id)
      .eq('user_id', user.id)
      .single()

    if (contratoError || !contrato) {
      console.error('[criar-checkout] Contrato não encontrado:', contratoError?.message)
      return NextResponse.json({ error: 'Contrato não encontrado' }, { status: 404 })
    }

    if (contrato.pago) {
      return NextResponse.json({ already_paid: true })
    }

    let appUrl = process.env.NEXT_PUBLIC_APP_URL || request.headers.get('origin') || 'http://localhost:3000'
    if (!appUrl.startsWith('http://') && !appUrl.startsWith('https://')) {
      appUrl = appUrl.includes('localhost') ? `http://${appUrl}` : `https://${appUrl}`
    }
    const precoCentavos = parseInt(process.env.PRECO_PDF_CENTAVOS || '490')

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: user.email,
      metadata: {
        contrato_id,
        user_id: user.id,
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'brl',
            unit_amount: precoCentavos,
            product_data: {
              name: 'ContratoFácil — PDF do Contrato',
              description: 'Download em PDF do contrato gerado por IA',
            },
          },
        },
      ],
      success_url: `${appUrl}/gerar?sucesso=true`,
      cancel_url: `${appUrl}/gerar`,
    })

    console.log('[criar-checkout] Sessão criada:', session.id)
    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('[criar-checkout] Erro:', error instanceof Error ? error.message : error)
    console.error('[criar-checkout] Stripe key presente:', !!process.env.STRIPE_SECRET_KEY)
    return NextResponse.json(
      { error: 'Erro ao criar checkout', detalhe: error instanceof Error ? error.message : 'Erro desconhecido' },
      { status: 500 }
    )
  }
}
