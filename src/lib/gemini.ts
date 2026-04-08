import type { DadosContrato } from '@/types/contrato'
import { CATEGORIAS_PROFISSIONAIS } from '@/types/contrato'

const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent'

export async function gerarContratoComGemini(dados: DadosContrato): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('GEMINI_API_KEY não configurada')

  const prompt = buildPrompt(dados)

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 4096,
      },
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Gemini API error ${response.status}: ${error}`)
  }

  const data = await response.json()
  const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!texto) throw new Error('Resposta inválida da Gemini API')

  return texto
}

function buildPrompt(dados: DadosContrato): string {
  const labelCategoria =
    dados.categoria === 'outras' && dados.categoriaCustom
      ? dados.categoriaCustom
      : CATEGORIAS_PROFISSIONAIS[dados.categoria].label

  const nivel = dados.estilo.nivel === 'completo'
    ? 'completo, com todas as cláusulas de proteção (confidencialidade, propriedade intelectual, penalidades)'
    : 'resumido, com apenas as cláusulas essenciais (objeto, valor, prazo, rescisão)'

  const tom = dados.estilo.tom === 'formal'
    ? 'linguagem jurídica formal, técnica e precisa'
    : 'linguagem simples e direta, acessível ao dia a dia, sem jargão jurídico excessivo'

  return `Você é um especialista em direito contratual brasileiro. Gere um contrato de prestação de serviços em português do Brasil para profissional da área de ${labelCategoria}.

DADOS DO CONTRATO:
- Profissão/Área: ${labelCategoria}
- Nível de detalhe: ${nivel}
- Tom: ${tom}
- Contratante: ${dados.contratante.nome} (CPF/CNPJ: ${dados.contratante.cpfCnpj})
  Endereço: ${dados.contratante.endereco}
  ${dados.contratante.email ? `Email: ${dados.contratante.email}` : ''}
- Contratado: ${dados.contratado.nome} (CPF/CNPJ: ${dados.contratado.cpfCnpj})
  Endereço: ${dados.contratado.endereco}
  ${dados.contratado.email ? `Email: ${dados.contratado.email}` : ''}
- Descrição do serviço: ${dados.descricaoServico}
- Valor: ${dados.valor}
- Forma de pagamento: ${dados.formaPagamento}
- Prazo de entrega: ${dados.prazoEntrega}
- Data de início: ${dados.dataInicio}
${dados.clausulasExtras ? `- Cláusulas adicionais: ${dados.clausulasExtras}` : ''}

INSTRUÇÕES:
1. Siga as normas do Código Civil Brasileiro
2. Use ${tom}
3. Inclua: identificação das partes, objeto, obrigações, valor e pagamento, prazo, rescisão, foro
4. Formate com numeração de cláusulas clara
5. Inclua espaços para assinatura e data ao final
6. Responda APENAS com o texto do contrato, sem explicações adicionais`
}
