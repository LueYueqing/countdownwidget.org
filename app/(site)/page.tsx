import { Suspense } from "react"
import { BuilderSlot } from "@/components/builder-slot"
import { PageHeading } from "@/components/page-heading"
import { HomeGuide } from "@/components/home-guide"
import { ToolFallback } from "@/components/tool-fallback"
import { homeFaq } from "@/lib/faq"

const description =
  "Free countdown widget for website pages. Set the date, time, and time zone, then copy the countdown timer HTML script or iframe. No account needed to embed."

const title = "Countdown Widget for Website"

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Countdown Widget",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      url: "https://countdownwidget.org/",
      description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Countdown timer for a website with a pinned time zone",
        "Copy a script or iframe embed into HTML or a site builder",
        "Custom colors, layouts, styles, units, button, and ending",
        "Count up, clock, and ticker embeds",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
}

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://countdownwidget.org/" },
  openGraph: {
    title,
    description,
    url: "https://countdownwidget.org/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Countdown timer for website",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeading
        title="Countdown Widget for Website"
        lede="Set the date, time, and time zone in the builder, then copy a script or iframe to embed a countdown timer for your website."
      />
      <Suspense fallback={<ToolFallback />}>
        <BuilderSlot kind="countdown" searchParams={searchParams} />
      </Suspense>
      <HomeGuide />
    </>
  )
}
