import { PDFDocument, StandardFonts, rgb, PDFPage, PDFFont } from 'pdf-lib'

const MARGIN = 50
const LINE_HEIGHT = 16
const FONT_SIZE = 11
const TITLE_SIZE = 14

function drawWrappedText(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  font: PDFFont,
  fontSize: number
): number {
  const words = text.split(' ')
  let line = ''
  let currentY = y

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word
    const width = font.widthOfTextAtSize(testLine, fontSize)

    if (width > maxWidth && line) {
      page.drawText(line, { x, y: currentY, size: fontSize, font, color: rgb(0, 0, 0) })
      currentY -= LINE_HEIGHT
      line = word
    } else {
      line = testLine
    }
  }

  if (line) {
    page.drawText(line, { x, y: currentY, size: fontSize, font, color: rgb(0, 0, 0) })
    currentY -= LINE_HEIGHT
  }

  return currentY
}

export async function gerarPDF(conteudo: string, titulo: string): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create()
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  let page = pdfDoc.addPage([595, 842]) // A4
  const { width, height } = page.getSize()
  const maxWidth = width - MARGIN * 2
  let y = height - MARGIN

  // Título
  const titleWidth = fontBold.widthOfTextAtSize(titulo, TITLE_SIZE)
  page.drawText(titulo, {
    x: (width - titleWidth) / 2,
    y,
    size: TITLE_SIZE,
    font: fontBold,
    color: rgb(0, 0, 0),
  })
  y -= LINE_HEIGHT * 2

  // Linha separadora
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: width - MARGIN, y },
    thickness: 0.5,
    color: rgb(0.7, 0.7, 0.7),
  })
  y -= LINE_HEIGHT * 1.5

  const paragrafos = conteudo.split('\n')

  for (const paragrafo of paragrafos) {
    if (!paragrafo.trim()) {
      y -= LINE_HEIGHT * 0.5
      continue
    }

    // Nova página se necessário
    if (y < MARGIN + LINE_HEIGHT * 3) {
      page = pdfDoc.addPage([595, 842])
      y = page.getSize().height - MARGIN
    }

    const isTitulo = /^(CLÁUSULA|Cláusula|§|Art\.|CONTRATO|ACORDO)/i.test(paragrafo.trim())
    const currentFont = isTitulo ? fontBold : font
    const currentSize = isTitulo ? FONT_SIZE + 1 : FONT_SIZE

    if (isTitulo) y -= LINE_HEIGHT * 0.5

    y = drawWrappedText(page, paragrafo.trim(), MARGIN, y, maxWidth, currentFont, currentSize)
  }

  // Rodapé em todas as páginas
  const pages = pdfDoc.getPages()
  const totalPages = pages.length
  for (let i = 0; i < totalPages; i++) {
    const p = pages[i]
    const footerText = `Gerado pelo ContratoFácil — Um produto FlowIQ | Página ${i + 1} de ${totalPages}`
    const footerWidth = font.widthOfTextAtSize(footerText, 8)
    p.drawText(footerText, {
      x: (p.getSize().width - footerWidth) / 2,
      y: 25,
      size: 8,
      font,
      color: rgb(0.5, 0.5, 0.5),
    })
  }

  return pdfDoc.save()
}
