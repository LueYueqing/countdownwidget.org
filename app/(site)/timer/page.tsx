import { Suspense } from "react"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { TimerTool } from "@/components/timer-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Timer", description: toolCopy.timer.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.timer
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback full />}>
        <TimerTool initialSeconds={300} />
      </Suspense>
      <SeoBlurb tool="timer" />
    </>
  )
}
