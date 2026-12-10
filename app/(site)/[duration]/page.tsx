import { Suspense } from "react"
import { notFound } from "next/navigation"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { TimerTool } from "@/components/timer-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"
import { parseDuration } from "@/lib/time"

export const metadata = {
  title: "Timer",
  robots: { index: false, follow: true },
}

export default function Page({ params }: { params: Promise<{ duration: string }> }) {
  const copy = toolCopy.timer
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback full />}>
        <Duration params={params} />
      </Suspense>
      <SeoBlurb tool="timer" />
    </>
  )
}

async function Duration({ params }: { params: Promise<{ duration: string }> }) {
  const { duration } = await params
  const seconds = parseDuration(duration)
  if (seconds == null) notFound()
  return <TimerTool key={seconds} initialSeconds={seconds} />
}
