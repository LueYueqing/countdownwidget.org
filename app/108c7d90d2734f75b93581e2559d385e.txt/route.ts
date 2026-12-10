const key = "108c7d90d2734f75b93581e2559d385e"

export function GET() {
  return new Response(key, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
