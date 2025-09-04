import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 })

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.RESEND_TO_EMAIL
    const from = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
    if (!apiKey || !to) return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })

    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from,
      to,
      subject: 'Newsletter signup',
      html: `<p><strong>User signed up to newsletter</strong></p><p>Email: <strong>${email}</strong></p>`,
      text: `User signed up to newsletter\nEmail: ${email}`,
    } as any)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ ok: true, id: data?.id })
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
} 