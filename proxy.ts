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
  "my",
  "api",
  "billing-update",
  "admin",
  "embed",
  "countdown",
])

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const parts = pathname.split("/").filter(Boolean)
  if (parts.length !== 1) return NextResponse.next()
  const segment = decodeURIComponent(parts[0])
  if (segment.includes(".") || pages.has(segment) || parseDuration(segment) != null) return NextResponse.next()
  const canonical = `https://countdownwidget.org${pathname}`
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Page not found · Countdown Widget</title>
<link rel="canonical" href="${canonical}">
<meta name="robots" content="noindex">
<meta name="description" content="That address is not a tool or a timer length.">
</head>
<body>
<main>
<h1>Page not found</h1>
<p>That address is not a tool or a timer length such as /5minutes.</p>
<p><a href="https://countdownwidget.org/">Back to the countdown</a></p>
</main>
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
