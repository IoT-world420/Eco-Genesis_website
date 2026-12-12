import type { Handler } from '@netlify/functions'
import { z } from 'zod'

declare const process: { env: Record<string, string | undefined> }

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  organization: z.string().trim().max(120).optional(),
  inquiry: z.string().trim().min(1).max(80),
  subject: z.string().trim().min(3).max(140),
  message: z.string().trim().min(20).max(4000),
  website: z.string().max(0).optional(),
})

const attempts = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 60_000
const MAX_ATTEMPTS = 5
const PROVIDER_TIMEOUT_MS = 8_000

const json = (statusCode: number, body: object) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) })

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' })
  const ip = event.headers['x-nf-client-connection-ip'] ?? 'unknown'
  const now = Date.now()
  const prior = attempts.get(ip)
  if (prior && prior.resetAt > now && prior.count >= MAX_ATTEMPTS) return json(429, { error: 'Too many requests' })
  attempts.set(ip, prior && prior.resetAt > now ? { count: prior.count + 1, resetAt: prior.resetAt } : { count: 1, resetAt: now + WINDOW_MS })
  const contentLength = Number(event.headers['content-length'] ?? 0)
  if (Number.isFinite(contentLength) && contentLength > 12000) return json(413, { error: 'Request too large' })
  if ((event.body?.length ?? 0) > 12000) return json(413, { error: 'Request too large' })
  let raw: unknown
  try { raw = JSON.parse(event.body ?? '{}') } catch { return json(400, { error: 'Invalid request' }) }
  const parsed = schema.safeParse(raw)
  if (!parsed.success) return json(400, { error: 'Please check the submitted fields' })
  if (parsed.data.website) return json(200, { ok: true })
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()
  if (!apiKey || !to || !from) return json(503, { error: 'Contact service is not configured' })
  const { name, email, organization, inquiry, subject, message } = parsed.data
  const safe = (value: string) => value.replace(/[\r\n]/g, ' ').trim()
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS)
  try {
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', signal: controller.signal, headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [to], reply_to: email, subject: `[EcoGenesis] ${safe(subject)}`, text: `Name: ${safe(name)}\nEmail: ${safe(email)}\nOrganization: ${safe(organization ?? '')}\nInquiry: ${safe(inquiry)}\n\n${message}` }) })
    if (!response.ok) return json(502, { error: 'Unable to deliver message' })
    return json(200, { ok: true })
  } catch { return json(504, { error: 'The email service took too long to respond' })
  } finally { clearTimeout(timeout) }
}
