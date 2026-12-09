"use client"

import { use, useEffect } from "react"
import { useRouter } from "next/navigation"
import { browser } from "react-dom"
import { clearSession } from "@/lib/account"

export function LogoutClient() {
  const router = useRouter()
  use(browser("Logging out clears the session in this browser."))
  useEffect(() => {
    clearSession()
    router.replace("/")
  }, [router])
  return <p className="px-6 py-8 text-sm text-muted-foreground">Signing out of this browser.</p>
}
