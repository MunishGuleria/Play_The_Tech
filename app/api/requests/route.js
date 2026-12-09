import { rateLimit, clientIp } from '../../../lib/ratelimit.js'
import { validateRequest } from '../../../lib/validate.js'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Public. A form with no rate limit fills with spam inside a week. R7.4. */
export async function POST(req) {
  const ip = clientIp(req)
  const limit = rateLimit(`request:${ip}`, 5, 10 * 60_000)
  if (!limit.ok) {
    return Response.json(
      { errors: ['That is several requests in a row from one address. Try again later.'] },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    )
  }

  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ errors: ['Could not read the submitted form.'] }, { status: 400 })
  }

  // Bots fill every field they find, including one nobody can see.
  if (String(body?.company || '').trim()) return Response.json({ ok: true })

  const { errors } = validateRequest(body)
  if (errors.length) return Response.json({ errors }, { status: 400 })

  return Response.json({ ok: true })
}
