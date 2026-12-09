import Link from "next/link"
import { helpGuides } from "@/lib/help-guides"

export const metadata = {
  title: "Help",
  description: "How to add a countdown widget to Canva, WordPress, Shopify, Squarespace, Wix, and other site builders.",
}

export default function Page() {
  const builders = helpGuides.filter((guide) => guide.group === "builder")
  const others = helpGuides.filter((guide) => guide.group === "other")
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Help</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Instructions for adding a countdown widget to common site builders. Count-up, clock, and ticker use the same paste. Make the timer first, then copy Script or iframe from Share and embed.
      </p>
      <ul className="mt-8 space-y-3">
        {builders.map((guide) => (
          <li key={guide.id}>
            <Link href={`/info/help/${guide.id}`} className="text-sm text-foreground underline-offset-4 hover:underline">
              Adding a widget to {guide.title}
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-lg font-semibold">Other places</h2>
      <ul className="mt-4 space-y-3">
        {others.map((guide) => (
          <li key={guide.id}>
            <Link href={`/info/help/${guide.id}`} className="text-sm text-foreground underline-offset-4 hover:underline">
              Adding a widget to {guide.title}
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-lg font-semibold">Contact</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Email{" "}
        <a className="text-foreground underline-offset-4 hover:underline" href="mailto:hello@countdownwidget.org">
          hello@countdownwidget.org
        </a>{" "}
        if the timer does not show after you publish.
      </p>
    </article>
  )
}
