import Link from "next/link"
import { toolCopy, type ToolKey } from "@/lib/content"

export function SeoBlurb({ tool }: { tool: ToolKey }) {
  const copy = toolCopy[tool]
  const showHomeLink = tool === "timer" || tool === "clock" || tool === "countup" || tool === "ticker"
  return (
    <section className="mx-auto mt-12 w-full max-w-3xl px-6 pb-10 text-center max-lg:pb-24">
      {copy.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-3 text-sm leading-6 text-muted-foreground">
          {paragraph}
        </p>
      ))}
      <ol className="mt-4 list-decimal space-y-1 pl-5 text-left text-sm leading-6 text-muted-foreground">
        {copy.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      {showHomeLink ? (
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Need a date that reaches zero together for every visitor?{" "}
          <Link href="/" className="text-foreground underline underline-offset-4">
            Embed a countdown timer for your website
          </Link>
          .
        </p>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Step-by-step paste instructions for{" "}
        <Link href="/help" className="text-foreground underline underline-offset-4">
          WordPress, Shopify, Wix, Squarespace, and other builders
        </Link>
        .
      </p>
    </section>
  )
}
