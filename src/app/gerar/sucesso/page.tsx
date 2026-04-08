import { Suspense } from 'react'
import { Loader2 } from 'lucide-react'
import { SucessoContent } from './SucessoContent'

export const metadata = {
  title: 'Pagamento confirmado — ContratoFácil',
}

export default function SucessoPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <Suspense
        fallback={
          <div className="text-center">
            <Loader2
              size={32}
              className="mx-auto animate-spin text-[var(--cf-accent)]"
              aria-hidden="true"
            />
          </div>
        }
      >
        <SucessoContent />
      </Suspense>
    </main>
  )
}
