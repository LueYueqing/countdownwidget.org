import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { parseDuration } from "@/lib/time"

const pages = new Set([
  "countup",
  "clock",
  "ticker",
  "stopwatch",
  "timer",
  "pricing",
  "faq",
  "help",
  "contact",
  "terms",
  "privacy",
  "accessibility",
  "my",
  "api",
  "billing-update",
  "admin",
  "dashboard",
  "embed",
  "countdown",
])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const parts = pathname.split("/").filter(Boolean)
  if (parts.length !== 1) return NextResponse.next()
  const segment = decodeURIComponent(parts[0])
  if (segment.includes(".") || pages.has(segment) || parseDuration(segment) != null) return NextResponse.next()
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Page not found · Countdown Widget</title>
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; font-family: system-ui, sans-serif; color: #18181b; background: #fff; }
  main { width: min(48rem, calc(100% - 3rem)); text-align: center; }
  #clock { margin: 0; color: #18181b; font-size: clamp(2.75rem, 12vw, 6.5rem); font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
  #date { margin: 1rem 0 0; color: #71717a; font-size: 0.875rem; }
  h1 { margin: 2.5rem 0 0; font-size: 1.5rem; font-weight: 600; }
  p { margin: 0.75rem 0 0; color: #71717a; font-size: 0.875rem; line-height: 1.5; }
  a { color: inherit; }
</style>
</head>
<body>
<main>
<p id="clock">00:00:00</p>
<p id="date"></p>
<h1>Page not found</h1>
<p>That address is not on this site.</p>
<p><a href="https://countdownwidget.org/">Back to the countdown</a></p>
</main>
<script>
  function tick() {
    var now = new Date()
    document.getElementById("clock").textContent = now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" })
    document.getElementById("date").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })
  }
  tick()
  setInterval(tick, 250)
</script>
</body>
</html>`
  return new NextResponse(html, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  })
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
