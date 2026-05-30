import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createClient } from '@/lib/supabase/server'

/**
 * Fallback para quando o webhook não está configurado.
 * Verifica o pagamento diretamente na Stripe API e marca o contrato como pago.
 * Chamado pela página /gerar/sucesso após redirect do Stripe.
 */
export async function GET(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'Pagamento não configurado' }, { status: 503 })
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2026-03-25.dahlia',
  })

  const { searchParams } = new URL(request.url)
  const sessionId = searchParams.get('session_id')
  const contratoId = searchParams.get('contrato_id')

  if (!sessionId || !contratoId) {
    return NextResponse.json({ error: 'Parâmetros ausentes' }, { status: 400 })
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
  }

  // Verifica se o contrato pertence ao usuário
  const { data: contrato } = await supabase
    .from('contratos')
    .select('id, pago, conteudo')
    .eq('id', contratoId)
    .eq('user_id', user.id)
    .single()

  if (!contrato) {
    return NextResponse.json({ error: 'Contrato não encontrado' }, { status: 404 })
  }

  // Já marcado como pago (webhook chegou antes) — retorna direto
  if (contrato.pago) {
    return NextResponse.json({ pago: true })
  }

  // Consulta a sessão diretamente no Stripe
  let session: Stripe.Checkout.Session
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId)
  } catch {
    return NextResponse.json({ error: 'Sessão Stripe inválida' }, { status: 400 })
  }

  if (
    session.payment_status !== 'paid' ||
    session.metadata?.contrato_id !== contratoId
  ) {
    return NextResponse.json({ pago: false })
  }

  // Pagamento confirmado — marca no banco (idempotente)
  await supabase
    .from('contratos')
    .update({ pago: true, stripe_session_id: session.id })
    .eq('id', contratoId)

  return NextResponse.json({ pago: true })
}
