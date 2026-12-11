import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { TimerTool } from "@/components/timer-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"
import { durationPhrase, parseDuration } from "@/lib/time"

export async function generateMetadata({ params }: { params: Promise<{ duration: string }> }): Promise<Metadata> {
  const seconds = parseDuration((await params).duration)
  if (seconds == null) return {}
  const phrase = durationPhrase(seconds)
  const title = `${phrase} Timer`
  const description = `A ${phrase.toLowerCase()} timer you can start in the browser. It chimes at zero. Set hours, minutes, and seconds on the timer page when you need a different length.`
  return {
    title,
    description,
    alternates: { canonical: "https://countdownwidget.org/timer" },
    robots: { index: false, follow: true },
  }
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
