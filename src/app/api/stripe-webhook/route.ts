import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'
import { enviarConfirmacaoPagamento } from '@/lib/email'
import { CATEGORIAS_PROFISSIONAIS } from '@/types/contrato'
import type { CategoriaProfissional } from '@/types/contrato'

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log('[stripe-webhook] STRIPE_SECRET_KEY não configurada — ignorando evento')
    return NextResponse.json({ received: true })
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2026-03-25.dahlia',
  })
  // Sem STRIPE_WEBHOOK_SECRET: retorna 200 silencioso (aguardando configuração)
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.log('[stripe-webhook] STRIPE_WEBHOOK_SECRET não configurada — ignorando evento')
    return NextResponse.json({ received: true })
  }

  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Assinatura ausente' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    console.error('[stripe-webhook] Assinatura inválida:', err)
    return NextResponse.json({ error: 'Assinatura inválida' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session

    if (session.payment_status === 'paid') {
      const { contrato_id, user_id } = session.metadata ?? {}

      if (contrato_id && user_id) {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.SUPABASE_SERVICE_ROLE_KEY!
        )

        const { data: contrato, error } = await supabase
          .from('contratos')
          .update({ pago: true, stripe_session_id: session.id })
          .eq('id', contrato_id)
          .select('categoria')
          .single()

        if (error) {
          console.error('[stripe-webhook] Erro ao atualizar contrato:', error)
        }

        const { data: userData } = await supabase.auth.admin.getUserById(user_id)
        const email = userData.user?.email

        if (email && contrato) {
          const categoriaKey = contrato.categoria as CategoriaProfissional
          const categoriaLabel =
            CATEGORIAS_PROFISSIONAIS[categoriaKey]?.label ?? contrato.categoria

          await enviarConfirmacaoPagamento({
            email,
            contratoId: contrato_id,
            categoria: categoriaLabel,
          }).catch((err) => console.error('[stripe-webhook] Erro no e-mail:', err))
        }
      }
    }
  }

  return NextResponse.json({ received: true })
}
