import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { helpGuide, helpGuides, platformIcon, type HelpGuide } from "@/lib/help-guides"

export function generateStaticParams() {
  return helpGuides.map((guide) => ({ platform: guide.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const guide = helpGuide(platform)
  if (!guide) return { title: "Help" }
  return { title: guide.heading, description: guide.description }
}

export default function Page({ params }: { params: Promise<{ platform: string }> }) {
  return (
    <Suspense fallback={<GuideFallback />}>
      <Guide params={params} />
    </Suspense>
  )
}

async function Guide({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const guide = helpGuide(platform)
  if (!guide) notFound()
  return <GuideArticle guide={guide} />
}

function GuideFallback() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <p className="text-sm text-muted-foreground">Loading the guide.</p>
    </article>
  )
}

function GuideArticle({ guide }: { guide: HelpGuide }) {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <p className="text-sm">
        <Link href="/info/help" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Help
        </Link>
      </p>
      <div className="mt-4 flex items-center gap-3">
        {platformIcon(guide.id) ? (
          <img src={platformIcon(guide.id) ?? ""} alt="" width={40} height={40} className="size-10 shrink-0 object-contain" />
        ) : null}
        <h1 className="text-2xl font-semibold tracking-tight">{guide.heading}</h1>
      </div>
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
        is a one-time $19 payment that removes it from timers saved on that account.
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
