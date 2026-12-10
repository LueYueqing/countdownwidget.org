import { Suspense } from "react"
import { AccountForm } from "@/components/account-form"

export const metadata = { title: "Log in" }

export default function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-[calc(100svh-8rem)] w-full items-center justify-center px-6 py-10">
          <h1 className="text-xl font-semibold tracking-tight">Login to your account</h1>
        </div>
      }
    >
      <LoginForm searchParams={searchParams} />
    </Suspense>
  )
}

async function LoginForm({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams
  return <AccountForm mode="login" next={next ?? ""} />
}
