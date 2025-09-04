import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact NeuralEdge Lab — AI-automation & research studio.',
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-heading text-3xl">Contact Us</h1>
      <p className="mt-2 text-textSecondary">We typically reply within 1–2 business days.</p>
      <ContactForm />
    </div>
  )
} 