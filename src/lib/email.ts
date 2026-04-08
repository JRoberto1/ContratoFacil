import { Resend } from 'resend'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://contratofacil.com.br'

export async function enviarConfirmacaoPagamento({
  email,
  contratoId,
  categoria,
}: {
  email: string
  contratoId: string
  categoria: string
}) {
  // Sem RESEND_API_KEY: loga no console e retorna sem erro
  if (!process.env.RESEND_API_KEY) {
    console.log(
      `[email] RESEND_API_KEY não configurada — e-mail não enviado para ${email} (contrato ${contratoId})`
    )
    return
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const FROM =
    process.env.EMAIL_FROM ?? 'ContratoFácil <noreply@contratofacil.com.br>'
  const dashboardUrl = `${APP_URL}/dashboard`

  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Seu contrato está pronto</title>
</head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;max-width:560px;width:100%;">
          <tr>
            <td style="background:#0A0A0B;padding:28px 32px;">
              <span style="font-size:20px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">
                Contrato<span style="color:#00DC82;">Fácil</span>
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px;">
              <p style="margin:0 0 8px;font-size:22px;font-weight:700;color:#0A0A0B;">
                Pagamento confirmado!
              </p>
              <p style="margin:0 0 24px;font-size:15px;color:#555;line-height:1.6;">
                Seu contrato de <strong>${categoria}</strong> foi pago com sucesso
                e está disponível para download no seu painel.
              </p>
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#00DC82;border-radius:8px;">
                    <a href="${dashboardUrl}"
                       style="display:inline-block;padding:14px 28px;font-size:15px;font-weight:600;color:#0A0A0B;text-decoration:none;">
                      Acessar meu painel
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:24px 0 0;font-size:13px;color:#888;">
                Se o botão não funcionar: <a href="${dashboardUrl}" style="color:#00DC82;">${dashboardUrl}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background:#f9f9f9;padding:20px 32px;border-top:1px solid #eee;">
              <p style="margin:0;font-size:12px;color:#aaa;text-align:center;">
                Um produto <strong style="color:#555;">FlowIQ</strong> &nbsp;·&nbsp; © 2026 FlowIQ
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const { error } = await resend.emails.send({
    from: FROM,
    to: email,
    subject: 'Seu contrato está pronto para download — ContratoFácil',
    html,
  })

  if (error) {
    console.error('[email] Erro ao enviar confirmação:', error)
  }
}
