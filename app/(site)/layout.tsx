import { Suspense, type ReactNode } from "react"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeaderFallback } from "@/components/site-header"
import { SiteHeaderSession } from "@/components/site-header-session"

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Suspense fallback={<SiteHeaderFallback />}>
        <SiteHeaderSession />
      </Suspense>
      <main id="content" className="w-full min-w-0 flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
