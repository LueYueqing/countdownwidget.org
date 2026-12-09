import Link from "next/link"

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        <Link href="/" className="underline-offset-4 hover:underline">
          Go to the countdown
        </Link>
      </p>
    </main>
  )
}
