import { Suspense } from "react"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Clock", description: toolCopy.clock.paragraphs[0] }

export default function Page({ searchParams }: { searchParams: Promise<{ edit?: string | string[] }> }) {
  const copy = toolCopy.clock
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <BuilderSlot kind="clock" searchParams={searchParams} />
      </Suspense>
      <SeoBlurb tool="clock" />
    </>
  )
}
