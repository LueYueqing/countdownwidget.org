"use client"

import { useEffect } from "react"
import { logOut } from "@/lib/auth-actions"

export function LogoutClient() {
  useEffect(() => {
    void logOut()
  }, [])
  return <p className="px-6 py-8 text-sm text-muted-foreground">Signing out.</p>
}
