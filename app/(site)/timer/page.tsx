import { Suspense } from "react"
import Link from "next/link"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { TimerTool } from "@/components/timer-tool"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = {
  title: "Timer",
  description: toolCopy.timer.paragraphs[0],
  alternates: { canonical: "https://countdownwidget.org/timer" },
}

export default function Page() {
  const copy = toolCopy.timer
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback full />}>
        <TimerTool initialSeconds={300} />
      </Suspense>
      <SeoBlurb tool="timer" />
      <p className="mx-auto -mt-6 mb-10 w-full max-w-3xl px-6 text-center text-sm leading-6 text-muted-foreground">
        Showing elapsed time from a past date? Use{" "}
        <Link href="/countup" className="text-foreground underline underline-offset-4">
          count up since a date
        </Link>
        .
      </p>
    </>
  )
}
