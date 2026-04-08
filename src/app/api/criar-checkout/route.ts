import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-03-25.dahlia',
})

export async function POST(request: NextRequest) {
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

    // Verifica se o contrato pertence ao usuário
    const { data: contrato, error: contratoError } = await supabase
      .from('contratos')
      .select('id, pago')
      .eq('id', contrato_id)
      .eq('user_id', user.id)
      .single()

    if (contratoError || !contrato) {
      return NextResponse.json({ error: 'Contrato não encontrado' }, { status: 404 })
    }

    // Se já pagou, não cobra de novo
    if (contrato.pago) {
      return NextResponse.json({ already_paid: true })
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL
    const precoCentavos = Number(process.env.PRECO_PDF_CENTAVOS ?? '990')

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
      success_url: `${appUrl}/gerar/sucesso?contrato_id=${contrato_id}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/gerar`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('[criar-checkout]', error)
    return NextResponse.json({ error: 'Erro ao criar checkout' }, { status: 500 })
  }
}
