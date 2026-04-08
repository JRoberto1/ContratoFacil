import { NextRequest, NextResponse } from 'next/server'
import { gerarPDF } from '@/lib/pdf'

export async function POST(request: NextRequest) {
  try {
    const { conteudo, titulo } = await request.json()

    if (!conteudo) {
      return NextResponse.json({ error: 'Conteúdo ausente' }, { status: 400 })
    }

    const pdfBytes = await gerarPDF(conteudo, titulo ?? 'Contrato')

    return new NextResponse(pdfBytes.buffer as ArrayBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="contrato-${Date.now()}.pdf"`,
      },
    })
  } catch (error) {
    console.error('[gerar-pdf]', error)
    return NextResponse.json(
      { error: 'Não foi possível gerar o PDF. Tente novamente.' },
      { status: 500 }
    )
  }
}
