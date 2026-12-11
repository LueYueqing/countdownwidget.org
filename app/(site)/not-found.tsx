import type { Metadata } from "next"
import { MissingPage } from "@/components/missing-page"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <>
      <meta name="robots" content="noindex" />
      <MissingPage />
    </>
  )
}
