'use client'

import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      className = '',
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-medium rounded-[var(--radius-sm)] transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none'

    const variants = {
      primary:
        'bg-[var(--cf-accent)] text-[var(--cf-black)] hover:bg-[var(--cf-accent-hover)] active:scale-[0.98]',
      outline:
        'border border-[var(--cf-accent)] text-[var(--cf-accent)] hover:bg-[var(--cf-accent-dim)] active:scale-[0.98]',
      ghost:
        'text-[var(--cf-muted)] hover:text-[var(--cf-text)] hover:bg-[var(--cf-surface)] active:scale-[0.98]',
    }

    const sizes = {
      sm: 'h-9 px-4 text-sm min-w-[44px]',
      md: 'h-11 px-6 text-sm min-w-[44px]',
      lg: 'h-12 px-8 text-base min-w-[44px]',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {loading && <Loader2 className="animate-spin" size={16} aria-hidden="true" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
