import { Suspense } from "react"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { HomeGuide } from "@/components/home-guide"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = {
  title: { absolute: "Countdown Widget for Your Website" },
  description: toolCopy.countdown.paragraphs[0],
  alternates: { canonical: "https://countdownwidget.org/" },
}

export default function Page({ searchParams }: { searchParams: Promise<{ edit?: string | string[] }> }) {
  return (
    <>
      <PageHeading title="Create a Countdown Widget for Your Website" lede="Set the date, time, and time zone in the builder, then copy a script or an iframe for your page." />
      <Suspense fallback={<ToolFallback />}>
        <BuilderSlot kind="countdown" searchParams={searchParams} />
      </Suspense>
      <HomeGuide />
    </>
  )
}
