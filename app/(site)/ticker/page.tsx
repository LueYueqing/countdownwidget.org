import { Suspense } from "react"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { SignedToolBuilder } from "@/components/signed-tool-builder"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Ticker", description: toolCopy.ticker.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.ticker
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <SignedToolBuilder kind="ticker" />
      </Suspense>
      <SeoBlurb tool="ticker" />
    </>
  )
}
