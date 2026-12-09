import { Suspense } from "react"
import { SeoBlurb } from "@/components/seo-blurb"
import { TimerTool } from "@/components/timer-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Timer", description: toolCopy.timer.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.timer
  return (
    <>
      <Suspense fallback={<ToolFallback full />}>
        <TimerTool initialSeconds={300} title={copy.title} />
      </Suspense>
      <SeoBlurb tool="timer" />
    </>
  )
}
