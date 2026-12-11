import { Suspense, type ReactNode } from "react"
import { AdminNav } from "@/components/admin-nav"
import { requireAdmin } from "@/lib/admin"

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <Suspense fallback={<AdminFrameFallback />}>
        <AdminFrame>{children}</AdminFrame>
      </Suspense>
    </div>
  )
}

function AdminFrameFallback() {
  return (
    <>
      <aside className="w-52 shrink-0 border-r bg-muted/40" />
      <div className="min-w-0 flex-1 px-6 py-6 text-sm text-muted-foreground">正在读取。</div>
    </>
  )
}

async function AdminFrame({ children }: { children: ReactNode }) {
  const admin = await requireAdmin()
  return (
    <>
      <AdminNav email={admin.email} />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl px-6 py-6">{children}</div>
      </div>
    </>
  )
}
