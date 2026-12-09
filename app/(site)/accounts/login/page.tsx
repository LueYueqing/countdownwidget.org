import { Suspense } from "react"
import { AccountForm } from "@/components/account-form"

export const metadata = { title: "Log in" }

export default function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted-foreground">Loading the login form.</p>}>
      <LoginForm searchParams={searchParams} />
    </Suspense>
  )
}

async function LoginForm({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  return <AccountForm mode="login" next={next ?? ""} />
}
