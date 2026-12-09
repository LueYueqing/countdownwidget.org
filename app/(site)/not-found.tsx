import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">That address is not a tool or a timer length such as /5minutes.</p>
      <p className="mt-4 text-sm">
        <Link href="/" className="underline-offset-4 hover:underline">
          Back to the countdown
        </Link>
      </p>
    </div>
  )
}
