import { Suspense } from "react"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { SignedToolBuilder } from "@/components/signed-tool-builder"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Count-up Timer", description: toolCopy.countup.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.countup
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <SignedToolBuilder kind="countup" />
      </Suspense>
      <SeoBlurb tool="countup" />
    </>
  )
}
