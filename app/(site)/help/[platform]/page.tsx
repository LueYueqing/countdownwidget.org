import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton } from "@/components/ui/code-block"
import { helpGuide, helpGuides, platformIcon, type HelpExample, type HelpGuide } from "@/lib/help-guides"
import { activityIframe, activityScript } from "@/lib/widget"

const exampleOrigin = "https://countdownwidget.org"
const exampleId = "kmnqw"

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
    <article className="mx-auto w-full max-w-3xl px-6 py-8">
      <p className="text-sm">
        <Link href="/help" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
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
        This guide shows how to add a <strong className="font-medium text-foreground">{`countdown timer for ${guide.title}`}</strong> using the countdown widget embed. First{" "}
        <Link href="/" className="text-foreground underline underline-offset-4 hover:text-foreground">
          make a countdown timer for your website
        </Link>{" "}
        and copy the code if you do not have one yet. Count-up, clock, and ticker use the same paste.
      </p>
      {guide.intro.map((paragraph) => (
        <p key={paragraph} className="mt-3 text-sm leading-6 text-muted-foreground">
          {paragraph}
        </p>
      ))}
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The pictures mark the control named in that step. They are diagrams, not a capture of a live account. A theme or a newer editor can move the same control.
      </p>
      <ExampleCode example={guide.example} />
      <h2 className="mt-8 text-lg font-semibold">Embed a countdown timer for {guide.title}</h2>
      {guide.sections.map((section) => (
        <section key={section.title ?? section.steps[0].text} className="mt-8">
          {section.title ? <h2 className="text-lg font-semibold">{section.title}</h2> : null}
          <ol className={section.title ? "mt-3 list-decimal space-y-6 pl-5 text-sm leading-6 text-muted-foreground" : "list-decimal space-y-6 pl-5 text-sm leading-6 text-muted-foreground"}>
            {section.steps.map((step) => (
              <li key={step.text}>
                {step.text}
                {step.figure ? (
                  <figure className="mt-3">
                    <img
                      src={step.figure.src}
                      alt={step.figure.alt}
                      width={1040}
                      height={640}
                      className="h-auto w-full rounded-lg ring-1 ring-foreground/10"
                    />
                    <figcaption className="mt-2 text-xs leading-5 text-muted-foreground">{step.figure.caption}</figcaption>
                  </figure>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ))}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Other countdown timer guides</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The same paste works for count up, clock, and ticker. Start from the{" "}
          <Link href="/" className="text-foreground underline-offset-4 hover:underline">countdown timer for website builder</Link>, or open another platform guide:
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {[["/", "Countdown timer for your website"], ["/countup", "Count up since a date"], ["/clock", "Clock for your website"], ["/ticker", "Number ticker for your website"]].map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="text-foreground underline underline-offset-4 hover:underline">{label}</Link>
            </li>
          ))}
        </ul>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {helpGuides
            .filter((item) => item.id !== guide.id)
            .filter((item) => ["squarespace", "wordpress", "notion", "html", "shopify", "wix", "canva", "webflow", "elementor"].includes(item.id))
            .map((item) => (
              <li key={item.id}>
                <Link href={`/help/${item.id}`} className="text-foreground underline underline-offset-4 hover:underline">
                  {`Countdown timer for ${item.title}`}
                </Link>
              </li>
            ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          See the{" "}
          <Link href="/help" className="text-foreground underline underline-offset-4 hover:underline">
            full list of countdown timer embed guides
          </Link>
          .
        </p>
      </section>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">If it does not show</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          {guide.checks.map((check) => (
            <li key={check}>{check}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          More checks are on the{" "}
          <Link href="/help/troubleshooting" className="text-foreground underline-offset-4 hover:underline">
            troubleshooting page
          </Link>
          . The pinned time zone is on the{" "}
          <Link href="/help/time-zones" className="text-foreground underline-offset-4 hover:underline">
            time zone page
          </Link>
          .
        </p>
      </section>
      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        Back to the builder to{" "}
        <Link href="/" className="text-foreground underline underline-offset-4 hover:text-foreground">
          embed a countdown widget on your site
        </Link>
        . The embed keeps a small countdownwidget.org link.{" "}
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

function Snippet({ code }: { code: string }) {
  return (
    <CodeBlock className="mt-3">
      <CodeBlockActions>
        <CodeBlockCopyButton value={code} />
      </CodeBlockActions>
      <CodeBlockContent wrap>{code}</CodeBlockContent>
    </CodeBlock>
  )
}

function ExampleCode({ example }: { example: HelpExample }) {
  const iframe = activityIframe(exampleOrigin, exampleId)
  const script = activityScript(exampleOrigin, exampleId)
  const url = `${exampleOrigin}/embed/${exampleId}`
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">Example</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Replace <code className="text-foreground">{exampleId}</code> with the code from your saved timer. The same snippet can be pasted on more than one page. Those pages show the one saved timer.
      </p>
      {example === "url" ? <Snippet code={url} /> : null}
      {example === "iframe" || example === "both" ? <Snippet code={iframe} /> : null}
      {example === "script" || example === "both" ? <Snippet code={script} /> : null}
    </section>
  )
}
