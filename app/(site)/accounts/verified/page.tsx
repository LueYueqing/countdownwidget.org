import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = { title: "Email confirmed" }

export default function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted-foreground">Checking the confirmation link.</p>}>
      <Result searchParams={searchParams} />
    </Suspense>
  )
}

async function Result({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  const failed = error === "1"
  return (
    <div className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">{failed ? "Link expired" : "Email confirmed"}</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        {failed
          ? "This confirmation link is invalid or expired. Sign up again and we will send a new one."
          : "Your account is ready. Log in with the email and password you chose."}
      </p>
      <Button className="rounded-full" render={<Link href={failed ? "/accounts/signup" : "/accounts/login"} />}>
        {failed ? "Sign up" : "Log in"}
      </Button>
    </div>
  )
}
