"use client"
import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (e) {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <div>
        <label className="block text-sm text-textSecondary">Name</label>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="mt-1 w-full rounded-2xl border border-token-muted bg-token-surface px-4 py-2 text-sm text-token-primary focus:outline-none focus:ring-2 focus:ring-accentCyan/50"
        />
      </div>
      <div>
        <label className="block text-sm text-textSecondary">Email</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mt-1 w-full rounded-2xl border border-token-muted bg-token-surface px-4 py-2 text-sm text-token-primary focus:outline-none focus:ring-2 focus:ring-accentCyan/50"
        />
      </div>
      <div>
        <label className="block text-sm text-textSecondary">Message</label>
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1 w-full rounded-2xl border border-token-muted bg-token-surface px-4 py-2 text-sm text-token-primary focus:outline-none focus:ring-2 focus:ring-accentCyan/50"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          disabled={status === 'loading'}
          className="rounded-2xl border border-token-muted bg-token-surface px-4 py-2 text-sm text-token-primary hover:opacity-90 disabled:opacity-60"
        >
          {status === 'loading' ? 'Sending…' : 'Send'}
        </button>
        {status === 'success' && <span className="text-xs text-emerald-400">Sent! We’ll be in touch.</span>}
        {status === 'error' && <span className="text-xs text-amber-400">Something went wrong. Try again.</span>}
      </div>
    </form>
  )
} 
