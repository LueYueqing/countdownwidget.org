import Link from "next/link"
import { FaqBrowser } from "@/components/faq-browser"
import { capabilities, faqCategories, faqItems, faqPlain, faqUpdated, faqUpdatedIso } from "@/lib/faq"

export const metadata = {
  title: { absolute: "Countdown Widget FAQ – Setup, Embedding, Time Zones & Pricing" },
  description:
    "Find answers about creating countdown widgets, embedding timers on your website, time zones, customization, pricing, and troubleshooting.",
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: faqUpdatedIso,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: faqPlain(item) },
    })),
  }
  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">FAQ</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Frequently Asked Questions</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
        Find answers about creating, customizing, and embedding countdown widgets on your website.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">Updated {faqUpdated}.</p>
      <FaqBrowser categories={faqCategories} />
      <section className="mt-14" aria-labelledby="capabilities">
        <h2 id="capabilities" className="text-lg font-semibold tracking-tight">
          What the widget supports
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This list matches the builder and the embed. A row that says “Not supported” is not a planned feature.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium">Feature</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody>
              {capabilities.map((row) => (
                <tr key={row.feature} className="border-b align-top">
                  <th className="py-2 pr-4 font-medium text-foreground">{row.feature}</th>
                  <td className="py-2 pr-4 text-muted-foreground">{row.status}</td>
                  <td className="py-2 text-muted-foreground">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-14" aria-labelledby="more-help">
        <h2 id="more-help" className="text-lg font-semibold tracking-tight">
          Still have questions?
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Email{" "}
          <a className="text-foreground underline underline-offset-4" href="mailto:hello@countdownwidget.org">
            hello@countdownwidget.org
          </a>{" "}
          or use the contact page. Include the public page URL, the script or iframe, the timer code, and the time zone.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li>
            <Link href="/info/contact" className="text-foreground underline underline-offset-4">
              Contact support
            </Link>
          </li>
          <li>
            <Link href="/info/help" className="text-foreground underline underline-offset-4">
              How to embed a countdown widget
            </Link>
          </li>
          <li>
            <Link href="/" className="text-foreground underline underline-offset-4">
              Create your countdown
            </Link>
          </li>
        </ul>
      </section>
    </article>
  )
}
