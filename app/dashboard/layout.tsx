import { Suspense, type ReactNode } from "react"
import { DashboardNav } from "@/components/dashboard-nav"
import { requireUser } from "@/lib/dashboard"

export const metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background">
      <Suspense fallback={<DashboardFrameFallback />}>
        <DashboardFrame>{children}</DashboardFrame>
      </Suspense>
    </div>
  )
}

function DashboardFrameFallback() {
  return (
    <>
      <aside className="w-52 shrink-0 border-r bg-muted/40" />
      <div className="min-w-0 flex-1 px-6 py-6 text-sm text-muted-foreground">Loading.</div>
    </>
  )
}

async function DashboardFrame({ children }: { children: ReactNode }) {
  const user = await requireUser()
  return (
    <>
      <DashboardNav email={user.email} />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="w-full px-6 py-6">{children}</div>
      </div>
    </>
  )
}
