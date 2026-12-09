import type { ReactNode } from "react"

export default function WatchLayout({ children }: { children: ReactNode }) {
  return (
    <main id="content" className="flex min-h-svh w-full flex-1 flex-col">
      {children}
    </main>
  )
}
