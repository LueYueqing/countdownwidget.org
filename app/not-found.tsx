import { Suspense } from "react"
import type { Metadata } from "next"
import { MissingPage } from "@/components/missing-page"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeaderFallback } from "@/components/site-header"
import { SiteHeaderSession } from "@/components/site-header-session"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <meta name="robots" content="noindex" />
      <Suspense fallback={<SiteHeaderFallback />}>
        <SiteHeaderSession />
      </Suspense>
      <main className="w-full flex-1">
        <MissingPage />
      </main>
      <SiteFooter />
    </>
  )
}
