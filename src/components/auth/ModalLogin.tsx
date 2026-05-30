'use client'

import { useState, useEffect, useCallback } from 'react'
import { X, Mail, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'

interface ModalLoginProps {
  aberto: boolean
  onFechar: () => void
  onSucesso: () => void
  mensagem?: string
}

export function ModalLogin({ aberto, onFechar, onSucesso, mensagem }: ModalLoginProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  // Reset state when modal closes
  useEffect(() => {
    if (!aberto) {
      /* eslint-disable react-hooks/set-state-in-effect */
      setEmail('')
      setEnviado(false)
      setErro(null)
      setLoading(false)
      /* eslint-enable react-hooks/set-state-in-effect */
    }
  }, [aberto])

  // ESC to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onFechar()
    }
    if (aberto) document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [aberto, onFechar])

  // Watch for sign-in after magic link click
  const handleSucesso = useCallback(() => onSucesso(), [onSucesso])
  useEffect(() => {
    if (!aberto) return
    const supabase = createClient()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') handleSucesso()
    })
    return () => subscription.unsubscribe()
  }, [aberto, handleSucesso])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErro(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      setErro('Não foi possível enviar o link. Tente novamente.')
    } else {
      setEnviado(true)
    }
    setLoading(false)
  }

  if (!aberto) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-login-titulo"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onFechar}
        aria-hidden="true"
      />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-[var(--radius-md)] border border-[var(--cf-border)] bg-[var(--cf-surface)] p-6 shadow-2xl">
        <button
          onClick={onFechar}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--cf-muted)] transition-colors hover:bg-[var(--cf-border)] hover:text-[var(--cf-text)]"
          aria-label="Fechar"
        >
          <X size={16} aria-hidden="true" />
        </button>

        {!enviado ? (
          <>
            <h2
              id="modal-login-titulo"
              style={{ fontFamily: 'var(--font-display)' }}
              className="mb-1 text-xl font-bold text-[var(--cf-text)]"
            >
              Acesse para continuar
            </h2>
            <p className="mb-6 text-sm text-[var(--cf-muted)]">
              {mensagem ?? 'Entre com seu e-mail para baixar o PDF do contrato.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="email-login"
                  className="mb-1.5 block text-sm font-medium text-[var(--cf-text)]"
                >
                  E-mail
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--cf-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="email-login"
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--cf-border)] bg-[var(--cf-black)] py-3 pl-9 pr-4 text-sm text-[var(--cf-text)] placeholder:text-[var(--cf-muted)] transition-colors focus:border-[var(--cf-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--cf-accent)]"
                  />
                </div>
              </div>

              {erro && (
                <p role="alert" className="text-sm text-red-400">
                  {erro}
                </p>
              )}

              <Button type="submit" fullWidth loading={loading}>
                Enviar link de acesso
              </Button>
            </form>

            <p className="mt-4 text-center text-xs text-[var(--cf-muted)]">
              Você receberá um link mágico por e-mail. Sem senha necessária.
            </p>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle
              size={40}
              className="mx-auto mb-4 text-[var(--cf-accent)]"
              aria-hidden="true"
            />
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="mb-2 text-lg font-bold text-[var(--cf-text)]"
            >
              Verifique seu e-mail
            </h2>
            <p className="text-sm text-[var(--cf-muted)]">
              Enviamos um link de acesso para{' '}
              <span className="font-medium text-[var(--cf-text)]">{email}</span>.
              Clique no link para entrar e o download iniciará automaticamente.
            </p>
            <p className="mt-4 text-xs text-[var(--cf-muted)]">
              Não recebeu? Verifique a caixa de spam.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
