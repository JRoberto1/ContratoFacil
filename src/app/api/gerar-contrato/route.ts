import { NextRequest, NextResponse } from 'next/server'
import { gerarContratoComGemini } from '@/lib/gemini'
import type { DadosContrato } from '@/types/contrato'

export async function POST(request: NextRequest) {
  try {
    const dados: DadosContrato = await request.json()

    if (!dados.categoria || !dados.contratante?.nome || !dados.contratado?.nome) {
      return NextResponse.json(
        { error: 'Dados obrigatórios ausentes' },
        { status: 400 }
      )
    }

    const conteudo = await gerarContratoComGemini(dados)

    return NextResponse.json({ conteudo })
  } catch (error) {
    console.error('[gerar-contrato]', error instanceof Error ? error.message : error)
    return NextResponse.json(
      { error: 'Não foi possível gerar o contrato. Tente novamente.' },
      { status: 500 }
    )
  }
}
