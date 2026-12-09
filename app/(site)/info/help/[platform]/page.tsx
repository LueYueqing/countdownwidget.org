import Link from "next/link"
import { notFound } from "next/navigation"
import { helpGuide, helpGuides, type HelpGuide } from "@/lib/help-guides"

export function generateStaticParams() {
  return helpGuides.map((guide) => ({ platform: guide.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const guide = helpGuide(platform)
  if (!guide) return { title: "Help" }
  return { title: guide.heading, description: guide.description }
}

export default async function Page({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const guide = helpGuide(platform)
  if (!guide) notFound()
  return <GuideArticle guide={guide} />
}

function GuideArticle({ guide }: { guide: HelpGuide }) {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <p className="text-sm">
        <Link href="/info/help" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Help
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">{guide.heading}</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Make the timer on the{" "}
        <Link href="/" className="text-foreground underline-offset-4 hover:underline">
          countdown page
        </Link>{" "}
        if you do not have one yet. Count-up, clock, and ticker use the same paste.
      </p>
      {guide.sections.map((section) => (
        <section key={section.title ?? section.steps[0]} className="mt-8">
          {section.title ? <h2 className="text-lg font-semibold">{section.title}</h2> : null}
          <ol className={section.title ? "mt-3 list-decimal space-y-3 pl-5 text-sm leading-6 text-muted-foreground" : "list-decimal space-y-3 pl-5 text-sm leading-6 text-muted-foreground"}>
            {section.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ))}
      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        The embed keeps a small countdownwidget.org link.{" "}
        <Link href="/pricing" className="text-foreground underline-offset-4 hover:underline">
          Lifetime
        </Link>{" "}
        is the plan that removes it. Billing is not connected yet, so the link stays on every timer.
      </p>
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
