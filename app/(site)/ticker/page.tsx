import { Suspense } from "react"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { ToolBuilder } from "@/components/tool-builder"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Ticker", description: toolCopy.ticker.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.ticker
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <ToolBuilder kind="ticker" />
      </Suspense>
      <SeoBlurb tool="ticker" />
    </>
  )
}
