import { Suspense } from "react"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { HomeGuide } from "@/components/home-guide"
import { ToolFallback } from "@/components/tool-fallback"

const description =
  "A countdown timer and embeddable widget for your website. Use it for a sale, launch, or holiday. The time zone is pinned, so visitors reach zero together."

export const metadata = {
  title: { absolute: "Countdown Widget for Your Website" },
  description,
  alternates: { canonical: "https://countdownwidget.org/" },
  openGraph: {
    title: "Countdown Widget for Your Website",
    description,
    url: "https://countdownwidget.org/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Countdown Widget for your website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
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
