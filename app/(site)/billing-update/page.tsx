import { redirect } from "next/navigation"

export const metadata = { title: "Billing" }

export default function Page({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  return <Redirect searchParams={searchParams} />
}

async function Redirect({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  const billing = (await searchParams).billing
  redirect(billing ? `/dashboard/billing?billing=${encodeURIComponent(billing)}` : "/dashboard/billing")
}
