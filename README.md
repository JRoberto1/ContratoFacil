# ContratoFácil

Gerador de contratos profissionais por IA para MEIs e autônomos brasileiros.

Um produto [FlowIQ](https://flowiq.com.br).

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4**
- **Supabase** (auth + PostgreSQL)
- **Google Gemini** (geração de contratos por IA)
- **Stripe** (pagamentos)
- **Resend** (e-mails transacionais)
- **pdf-lib** (geração de PDF server-side)

---

## Setup local

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure as variáveis de ambiente

```bash
cp .env.example .env.local
```

Preencha `.env.local`:

| Variável | Onde obter |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | [supabase.com/dashboard](https://supabase.com/dashboard) → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API |
| `GEMINI_API_KEY` | [aistudio.google.com](https://aistudio.google.com) |
| `STRIPE_SECRET_KEY` | [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys) |
| `STRIPE_WEBHOOK_SECRET` | Gerado pelo `stripe listen` (veja passo 4) |
| `RESEND_API_KEY` | [resend.com/api-keys](https://resend.com/api-keys) |
| `EMAIL_FROM` | Ex: `ContratoFácil <noreply@seudominio.com>` |
| `PRECO_PDF_CENTAVOS` | Preço em centavos (ex: `990` = R$ 9,90) |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` em dev |

### 3. Execute a migration no Supabase

No [SQL Editor do Supabase](https://supabase.com/dashboard), execute o conteúdo de:

```
supabase/migrations/001_contratos.sql
```

### 4. Webhooks Stripe em desenvolvimento

Instale a [Stripe CLI](https://stripe.com/docs/stripe-cli) e execute:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe-webhook
```

Copie o `whsec_...` exibido para `STRIPE_WEBHOOK_SECRET` no `.env.local`.

### 5. Suba o servidor

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

---

## Deploy na Vercel

### 1. Conecte o repositório

No [Vercel Dashboard](https://vercel.com), importe o repositório. A Vercel detecta Next.js automaticamente.

### 2. Configure as variáveis de ambiente

No painel **Settings → Environment Variables**, adicione todas as variáveis do `.env.example` com os valores de produção.

> Use `STRIPE_SECRET_KEY=sk_live_...` e `NEXT_PUBLIC_APP_URL=https://seudominio.com` em produção.

### 3. Configure o webhook de produção no Stripe

No [Stripe Dashboard → Webhooks](https://dashboard.stripe.com/webhooks), adicione:

- **URL:** `https://seudominio.com/api/stripe-webhook`
- **Eventos:** `checkout.session.completed`

Copie o `Signing secret` gerado para `STRIPE_WEBHOOK_SECRET` nas env vars da Vercel.

### 4. Configure o redirect URL no Supabase

No Supabase → Authentication → URL Configuration, adicione:

```
https://seudominio.com/auth/callback
```

### 5. Configure o domínio no Resend

No [Resend Dashboard](https://resend.com/domains), adicione e verifique seu domínio para liberar o envio.

---

## Estrutura de pastas

```
src/
├── app/
│   ├── layout.tsx            # Root layout com fontes e GA4
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Painel do usuário (contratos salvos)
│   ├── gerar/
│   │   ├── page.tsx          # Fluxo: categoria → formulário → contrato
│   │   └── sucesso/          # Pós-pagamento Stripe
│   ├── auth/callback/        # Callback magic link Supabase
│   └── api/
│       ├── gerar-contrato/   # Proxy Gemini (server-side)
│       ├── gerar-pdf/        # Geração de PDF em memória
│       ├── salvar-contrato/  # Persiste contrato no Supabase
│       ├── criar-checkout/   # Cria sessão Stripe Checkout
│       ├── stripe-webhook/   # Confirma pagamento + envia e-mail
│       └── baixar-pdf-salvo/ # Re-download de contratos pagos
├── components/
│   ├── ui/                   # Button, Input, Select, Card
│   ├── layout/               # Header (auth-aware), Footer
│   ├── contrato/             # SeletorCategoria, Formulario, Visualizador, Toggle
│   ├── auth/                 # ModalLogin
│   └── dashboard/            # ListaContratos
├── lib/
│   ├── supabase/             # client.ts + server.ts
│   ├── gemini.ts             # Cliente Gemini isolado
│   ├── pdf.ts                # Geração de PDF
│   └── email.ts              # Resend — e-mails transacionais
├── middleware.ts             # Refresh de sessão Supabase
└── types/
    └── contrato.ts           # Tipos TypeScript do domínio
```

## Regras de segurança

- `GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` **nunca** chegam ao browser.
- Toda comunicação com APIs externas ocorre em API Routes no servidor.
- Login é solicitado **apenas** ao clicar em "Baixar PDF" — nunca antes.
- RLS ativo no Supabase: cada usuário acessa somente seus próprios contratos.

## Scripts

```bash
npm run dev      # Servidor de desenvolvimento (Turbopack)
npm run build    # Build de produção
npm run start    # Servidor de produção
npm run lint     # Lint
```

---

© 2026 FlowIQ. Todos os direitos reservados.
