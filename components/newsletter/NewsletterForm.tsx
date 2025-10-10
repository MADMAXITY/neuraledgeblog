"use client"
import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="flex-1 rounded-2xl border border-token-muted bg-token-surface px-4 py-2 text-sm text-token-primary focus:outline-none focus:ring-2 focus:ring-accentCyan/50"
      />
      <button
        disabled={status === 'loading'}
        className="rounded-2xl border border-token-muted bg-token-surface px-3 py-2 text-sm text-token-primary hover:opacity-90 disabled:opacity-60"
      >
        {status === 'success' ? 'Subscribed' : status === 'loading' ? 'Joining…' : 'Join'}
      </button>
    </form>
  )
} 
