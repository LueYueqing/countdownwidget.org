import Link from "next/link"

export const metadata = { title: "Billing" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Update billing details</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Billing is not connected, so there is no card on file to update. The Lifetime plan on the pricing page describes the $49 one-time logo removal, and the button there does not take a payment.
      </p>
      <p className="mt-4 text-sm">
        <Link href="/pricing" className="underline-offset-4 hover:underline">
          Back to pricing
        </Link>
      </p>
    </article>
  )
}
