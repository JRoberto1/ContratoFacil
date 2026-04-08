export type CategoriaProfissional =
  | 'fotografo'
  | 'videomaker'
  | 'designer-grafico'
  | 'desenvolvedor-web'
  | 'social-media'
  | 'redator'
  | 'ilustrador'
  | 'motion-designer'
  | 'editor-de-video'
  | 'outras'

export type NivelContrato = 'completo' | 'resumido'
export type TomContrato = 'formal' | 'dia-a-dia'

export interface EstiloContrato {
  nivel: NivelContrato
  tom: TomContrato
}

export interface ParteContrato {
  nome: string
  cpfCnpj: string
  endereco: string
  email?: string
  telefone?: string
}

export interface DadosContrato {
  categoria: CategoriaProfissional
  categoriaCustom?: string
  estilo: EstiloContrato
  contratante: ParteContrato
  contratado: ParteContrato
  descricaoServico: string
  valor: string
  formaPagamento: string
  prazoEntrega: string
  dataInicio: string
  clausulasExtras?: string
}

export const CATEGORIAS_PROFISSIONAIS: Record<
  CategoriaProfissional,
  { label: string; icone: string }
> = {
  fotografo:         { label: 'Fotógrafo',        icone: 'Camera' },
  videomaker:        { label: 'Videomaker',        icone: 'Video' },
  'designer-grafico':{ label: 'Designer Gráfico',  icone: 'Palette' },
  'desenvolvedor-web':{ label: 'Desenvolvedor Web', icone: 'Code2' },
  'social-media':    { label: 'Social Media',      icone: 'Share2' },
  redator:           { label: 'Redator',           icone: 'PenLine' },
  ilustrador:        { label: 'Ilustrador',        icone: 'Brush' },
  'motion-designer': { label: 'Motion Designer',   icone: 'Layers' },
  'editor-de-video': { label: 'Editor de Vídeo',   icone: 'Film' },
  outras:            { label: 'Outras',             icone: 'Plus' },
}
