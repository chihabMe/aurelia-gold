'use client'

import { useState, useTransition } from 'react'
import { signIn } from 'next-auth/react'
import { Link } from '@/i18n/routing'
import { useRouter } from 'next/navigation'
import { registerUser } from '@/actions/user'
import { toast } from 'sonner'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    startTransition(async () => {
      const res = await signIn('credentials', {
        email: fd.get('email'),
        password: fd.get('password'),
        redirect: false,
      })
      if (res?.error) {
        setError('Invalid email or password.')
        toast.error('Invalid email or password.')
      } else {
        toast.success('Successfully logged in!')
        router.push('/dashboard')
      }
    })
  }

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const fd = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await registerUser({
        name: fd.get('name') as string,
        email: fd.get('email') as string,
        password: fd.get('password') as string,
      })
      if (!result.success) {
        setError(result.error || 'Registration failed.')
        toast.error(result.error || 'Registration failed.')
      } else {
        toast.success('Account created successfully!')
        const res = await signIn('credentials', {
          email: fd.get('email'),
          password: fd.get('password'),
          redirect: false,
        })
        if (res?.ok) router.push('/dashboard')
      }
    })
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-margin-mobile py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link href="/" className="font-display-lg text-display-lg-mobile text-primary tracking-tighter block mb-2">
            AURELIA GOLD
          </Link>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        {/* Toggle */}
        <div className="flex border border-outline-variant rounded-sm mb-8">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-3 font-label-sm text-label-sm uppercase tracking-widest transition-colors ${mode === 'login' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-3 font-label-sm text-label-sm uppercase tracking-widest transition-colors ${mode === 'register' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="space-y-5">
          {mode === 'register' && (
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Full Name</label>
              <input name="name" type="text" required placeholder="Your name" className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
            </div>
          )}
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Email Address</label>
            <input name="email" type="email" required placeholder="your@email.com" className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-2">Password</label>
            <input name="password" type="password" required placeholder="••••••••" className="w-full border-b border-outline-variant bg-transparent py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors" />
          </div>

          {error && (
            <p className="text-error font-body-md text-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">error</span>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-primary text-on-primary py-4 font-label-sm text-label-sm uppercase tracking-widest hover:opacity-90 transition-opacity disabled:opacity-50 rounded-sm"
          >
            {isPending ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </main>
  )
}
