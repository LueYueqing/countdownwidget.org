import type { ReactNode } from "react"
import { AdminNav } from "@/components/admin-nav"
import { requireAdmin } from "@/lib/admin"

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
}

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin()
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <AdminNav email={admin.email} />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl px-6 py-6">{children}</div>
      </div>
    </div>
  )
}
