import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { DadosContrato } from '@/types/contrato'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })
    }

    const body: { dados: DadosContrato; conteudo: string } = await request.json()

    if (!body.dados || !body.conteudo) {
      return NextResponse.json({ error: 'Dados ausentes' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('contratos')
      .insert({
        user_id: user.id,
        categoria: body.dados.categoria,
        dados_formulario: body.dados,
        conteudo: body.conteudo,
      })
      .select('id')
      .single()

    if (error) throw error

    return NextResponse.json({ id: data.id })
  } catch (error) {
    console.error('[salvar-contrato]', error)
    return NextResponse.json({ error: 'Erro ao salvar contrato' }, { status: 500 })
  }
}
