import { Suspense } from "react"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = {
  title: { absolute: "Countdown Widget for Your Website" },
  description: toolCopy.countdown.paragraphs[0],
  alternates: { canonical: "https://countdownwidget.org/" },
}

export default function Page({ searchParams }: { searchParams: Promise<{ edit?: string | string[] }> }) {
  const copy = toolCopy.countdown
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <BuilderSlot kind="countdown" searchParams={searchParams} />
      </Suspense>
      <SeoBlurb tool="countdown" />
    </>
  )
}
