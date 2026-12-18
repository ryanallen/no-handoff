const origin = "https://ryanallen.com"
const headers = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store"
}

export default {
  async fetch(request, env) {
    const reply = status => new Response(null, { status, headers })
    if (new URL(request.url).pathname !== "/signup") return reply(404)
    if (request.headers.get("Origin") !== origin) return reply(403)
    if (request.method === "OPTIONS") return reply(204)
    if (request.method !== "POST") return reply(405)
    if (request.headers.get("Content-Type") !== "application/json") return reply(415)
    if (!(Number(request.headers.get("Content-Length")) > 0 &&
          Number(request.headers.get("Content-Length")) <= 2048)) return reply(413)

    const { success } = await env.SIGNUPS.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" })
    if (!success) return reply(429)
    const body = await request.json().catch(() => null)
    const email = typeof body?.email === "string" ? body.email.trim() : ""
    if (body?.website || email.length > 254 ||
        !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) return reply(400)

    await env.DB.prepare("INSERT INTO signups(email) VALUES (?) ON CONFLICT(email) DO NOTHING")
      .bind(email).run()
    return reply(204)
  }
}
