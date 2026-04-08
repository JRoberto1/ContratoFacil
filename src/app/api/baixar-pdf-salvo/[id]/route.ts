import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { gerarPDF } from '@/lib/pdf'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
  }

  const { data: contrato } = await supabase
    .from('contratos')
    .select('conteudo, pago, categoria')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!contrato) {
    return NextResponse.json({ error: 'Contrato não encontrado' }, { status: 404 })
  }

  if (!contrato.pago) {
    return NextResponse.json({ error: 'Pagamento pendente' }, { status: 402 })
  }

  const pdfBytes = await gerarPDF(contrato.conteudo, 'Contrato de Prestação de Serviços')

  return new NextResponse(pdfBytes.buffer as ArrayBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="contrato-${id}.pdf"`,
    },
  })
}
