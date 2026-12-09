import { Suspense } from "react"
import Link from "next/link"
import { ResetPasswordForm } from "@/components/password-reset-form"

export const metadata = { title: "Reset password" }

export default function Page({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted-foreground">Loading the reset form.</p>}>
      <Reset searchParams={searchParams} />
    </Suspense>
  )
}

async function Reset({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams
  if (!token) {
    return (
      <div className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Link expired</h1>
        <p className="text-sm leading-6 text-muted-foreground">This reset link is invalid. Ask for a new one.</p>
        <Link href="/accounts/password/forgot" className="text-sm text-foreground underline-offset-4 hover:underline">
          Forgot password
        </Link>
      </div>
    )
  }
  return <ResetPasswordForm token={token} />
}
