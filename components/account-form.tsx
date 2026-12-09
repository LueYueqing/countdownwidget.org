"use client"

import { use, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { browser } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { writeSession } from "@/lib/account"

export function AccountForm({ mode }: { mode: "login" | "signup" }) {
  use(browser("The account is stored in this browser."))
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter an email address.")
      return
    }
    const display = name.trim() || email.split("@")[0]
    writeSession({ email: email.trim(), name: display })
    if (mode === "signup") {
      router.push("/pricing")
      return
    }
    const next = new URLSearchParams(window.location.search).get("next")
    router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/my")
  }

  return (
    <form onSubmit={submit} className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">{mode === "signup" ? "Sign up" : "Log in"}</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        This account stays in this browser. There is no password, and saving a counter does not send it to a server.
      </p>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <Input className="border-transparent bg-muted" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Display name
        <Input className="border-transparent bg-muted" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <Button type="submit" className="rounded-full">
        {mode === "signup" ? "Create account" : "Log in"}
      </Button>
    </form>
  )
}
