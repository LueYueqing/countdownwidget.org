import Link from "next/link"
import { PlatformMarks } from "@/components/platform-marks"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton } from "@/components/ui/code-block"
import { helpGuides } from "@/lib/help-guides"
import { activityIframe, activityScript } from "@/lib/widget"

const exampleOrigin = "https://countdownwidget.org"
const exampleId = "kmnqw"

export const metadata = {
  title: "Help",
  description: "How to embed a countdown timer for your website: copy the script or iframe and paste it into WordPress, Shopify, Wix, Squarespace, Webflow, and other builders.",
}

export default function Page() {
  const builders = helpGuides.filter((guide) => guide.group === "builder")
  const others = helpGuides.filter((guide) => guide.group === "other")
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Help</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Make the timer first, then copy Script or iframe from Share and embed. Count-up, clock, and ticker use the same paste. Each platform page has the paste steps, a diagram of the control, and an example snippet.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Updated 10 December 2026. These are paste instructions. They are not a test of every plan, theme, or version, and no live WordPress, Wix, or Squarespace account was opened on this date. A page is listed here because it has written steps, not because it was certified.
      </p>
      <h2 className="mt-8 text-lg font-semibold">Embed a countdown</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
        <li>On the countdown page, set the date, time, and time zone.</li>
        <li>Choose a layout and colors. The preview is the same timer the embed will show.</li>
        <li>Save, then copy Script or iframe. Use iframe when the site removes script tags. Email is a fixed time and a link, not a live countdown.</li>
        <li>Open your site editor and the page or block where the timer should appear.</li>
        <li>Paste the code into the block that accepts HTML or an embed.</li>
        <li>Save and publish the page.</li>
        <li>Open the public page, including a phone width, and check that the zero moment matches the time zone you saved.</li>
      </ol>
      <h2 className="mt-8 text-lg font-semibold">Example code</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        This is the same generator the builder uses. Replace <code className="text-foreground">{exampleId}</code> with the code from your saved timer. Paste it into the block where the timer should appear. The script follows the timer height. The iframe is 180 pixels tall. A later edit on this site updates embeds that already have the code. You do not paste a new snippet for a color or date change.
      </p>
      <CodeBlock className="mt-3">
        <CodeBlockActions>
          <CodeBlockCopyButton value={activityScript(exampleOrigin, exampleId)} />
        </CodeBlockActions>
        <CodeBlockContent wrap>{activityScript(exampleOrigin, exampleId)}</CodeBlockContent>
      </CodeBlock>
      <CodeBlock className="mt-3">
        <CodeBlockActions>
          <CodeBlockCopyButton value={activityIframe(exampleOrigin, exampleId)} />
        </CodeBlockActions>
        <CodeBlockContent wrap>{activityIframe(exampleOrigin, exampleId)}</CodeBlockContent>
      </CodeBlock>
      <h2 className="mt-8 text-lg font-semibold">Popular website builders</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
        <li>
          <Link href="/help/wordpress" className="text-foreground underline underline-offset-4">WordPress</Link>: Custom HTML block for the iframe. Use the script only if the site keeps script tags. A sidebar uses Appearance, then Widgets, then Custom HTML.
        </li>
        <li>
          <Link href="/help/wix" className="text-foreground underline underline-offset-4">Wix</Link>: Add, Embed Code, HTML iframe. Publish after you set the height.
        </li>
        <li>
          <Link href="/help/squarespace" className="text-foreground underline underline-offset-4">Squarespace</Link>: Code block, and paste the iframe. Code blocks usually drop script tags. If the timer disappears between pages, turn off Ajax loading under Design.
        </li>
        <li>
          <Link href="/help/shopify" className="text-foreground underline underline-offset-4">Shopify</Link>: Switch the product description to HTML, or use a Custom Liquid block in the theme editor.
        </li>
        <li>
          <Link href="/help/webflow" className="text-foreground underline underline-offset-4">Webflow</Link>: Paste the iframe or script into an Embed element, then publish. The Designer canvas does not run the timer.
        </li>
        <li>
          <Link href="/help/elementor" className="text-foreground underline underline-offset-4">Elementor</Link> and{" "}
          <Link href="/help/divi" className="text-foreground underline underline-offset-4">Divi</Link>: Paste the iframe into an HTML widget or a Code module and check the front end.
        </li>
        <li>
          <Link href="/help/canva" className="text-foreground underline underline-offset-4">Canva</Link>: Use the Embed app on a published Canva website and paste the timer URL, not the whole iframe tag.
        </li>
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Those names are the blocks documented on this site. If the editor has renamed a menu, use the block that accepts an iframe. Free and paid plans on those sites were not rechecked here. This product&apos;s own free embed keeps the countdownwidget.org link until the account buys Lifetime.
      </p>
      <h2 className="mt-8 text-lg font-semibold">If it does not show</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
        <li>The site stripped the code. Paste the iframe instead of the script.</li>
        <li>The block is still a draft. Publish the page and open the public URL.</li>
        <li>The frame is too short. The iframe is 180 pixels tall. If the numbers are cut off, raise the block height.</li>
        <li>An old page is cached. Reload without cache, or wait for the host cache to expire.</li>
        <li>On a phone, the timer stays inside the column. Hide a unit in More settings if the numbers feel tight.</li>
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Longer checks are on the{" "}
        <Link href="/help/troubleshooting" className="text-foreground underline underline-offset-4">troubleshooting page</Link>.
        The pinned time zone is explained on the{" "}
        <Link href="/help/time-zones" className="text-foreground underline underline-offset-4">time zone page</Link>.
      </p>
      <div className="mt-8">
        <PlatformMarks align="start" items={builders.map((guide) => ({ id: guide.id, title: guide.title }))} />
      </div>
      <h2 className="mt-10 text-lg font-semibold">Other places</h2>
      <ul className="mt-4 space-y-3">
        {others.map((guide) => (
          <li key={guide.id}>
            <Link href={`/help/${guide.id}`} className="text-sm text-foreground underline-offset-4 hover:underline">
              {`Countdown timer for ${guide.title}`}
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
