import { Suspense } from "react"
import { SeoBlurb } from "@/components/seo-blurb"
import { StopwatchTool } from "@/components/stopwatch-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = { title: "Stopwatch", description: toolCopy.stopwatch.paragraphs[0] }

export default function Page() {
  const copy = toolCopy.stopwatch
  return (
    <>
      <Suspense fallback={<ToolFallback full />}>
        <StopwatchTool title={copy.title} />
      </Suspense>
      <SeoBlurb tool="stopwatch" />
    </>
  )
}
