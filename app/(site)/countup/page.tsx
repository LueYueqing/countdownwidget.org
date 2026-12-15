import { Suspense } from "react"
import Link from "next/link"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { SeoBlurb } from "@/components/seo-blurb"
import { ToolFallback } from "@/components/tool-fallback"
import { toolCopy } from "@/lib/content"

export const metadata = {
  title: "Count Up Since a Date",
  description: toolCopy.countup.paragraphs[0],
  alternates: { canonical: "https://countdownwidget.org/countup" },
}

export default function Page({ searchParams }: { searchParams: Promise<{ edit?: string | string[] }> }) {
  const copy = toolCopy.countup
  return (
    <>
      <PageHeading title={copy.title} lede={copy.lede} />
      <Suspense fallback={<ToolFallback />}>
        <BuilderSlot kind="countup" searchParams={searchParams} />
      </Suspense>
      <SeoBlurb tool="countup" />
      <p className="mx-auto -mt-6 mb-10 w-full max-w-3xl px-6 text-center text-sm leading-6 text-muted-foreground">
        Need a length you start by hand instead of days since a date? Use the{" "}
        <Link href="/timer" className="text-foreground underline underline-offset-4">
          on-page timer
        </Link>
        .
      </p>
    </>
  )
}
