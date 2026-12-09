import { helpTopics } from "@/lib/content"

export const metadata = {
  title: "Help",
  description: "How to paste a countdown timer into WordPress, Shopify, Squarespace, Wix, and other site builders.",
}

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Help</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Copy the code from the countdown, count-up, clock, or ticker page. The script and the iframe show the same timer. Use the iframe when a site removes script tags. These notes are short original steps for each builder.
      </p>
      <div className="mt-8 space-y-8">
        {helpTopics.map((topic) => (
          <section key={topic.id} id={topic.id} className="scroll-mt-20">
            <h2 className="text-lg font-semibold text-foreground">{topic.title}</h2>
            {topic.body.map((paragraph) => (
              <p key={paragraph} className="mt-2 text-sm leading-6 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  )
}
