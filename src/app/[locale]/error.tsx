'use client'

import { Link } from '@/i18n/routing'

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-margin-mobile">
      <div className="text-center max-w-md">
        <span className="material-symbols-outlined text-[64px] text-on-surface-variant block mb-4">error_outline</span>
        <h1 className="font-headline-md text-[32px] text-on-surface mb-2">Something went wrong</h1>
        <p className="font-body-md text-body-md text-on-surface-variant mb-8">{error.message || 'An unexpected error occurred. Please try again.'}</p>
        <div className="flex gap-4 justify-center">
          <button onClick={reset} className="bg-primary text-on-primary px-6 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 rounded-sm">
            Try Again
          </button>
          <Link href="/" className="border border-outline-variant text-on-surface px-6 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors rounded-sm">
            Go Home
          </Link>
        </div>
      </div>
    </main>
  )
}
