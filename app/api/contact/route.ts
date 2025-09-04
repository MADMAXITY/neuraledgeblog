import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json()
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.RESEND_TO_EMAIL
    const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
    if (!apiKey || !to) {
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })
    }

    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from,
      to,
      subject: `Contact — ${name}`,
      replyTo: email,
      html: `<p><strong>From:</strong> ${name} &lt;${email}&gt;</p><pre style="font-family:Inter, ui-sans-serif, system-ui, -apple-system; white-space:pre-wrap;">${escapeHtml(
        message
      )}</pre>`,
      text: `From: ${name} <${email}>\n\n${message}`,
    } as any)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ ok: true, id: data?.id })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
} 