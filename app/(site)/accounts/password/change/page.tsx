import Link from "next/link"

export const metadata = { title: "Change password" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Change password</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Passwords are stored as a hash. If you forgot the password,{" "}
        <Link href="/accounts/password/forgot" className="text-foreground underline-offset-4 hover:underline">
          request a reset link
        </Link>
        .
      </p>
    </article>
  )
}
