import Link from "next/link"
import { homeFaq } from "@/lib/faq"
import { activityIframe, activityScript } from "@/lib/widget"

const types = [
  ["Countdown to a date on your site", "/"],
  ["Count up since a date", "/countup"],
  ["Show one time zone on a page", "/clock"],
  ["Number that ticks up on a delay", "/ticker"],
  ["Stopwatch with laps in the browser", "/stopwatch"],
  ["Set hours, minutes, and seconds, then start", "/timer"],
]

const exampleOrigin = "https://countdownwidget.org"
const exampleId = "kmnqw"
const scriptExample = activityScript(exampleOrigin, exampleId)
const iframeExample = activityIframe(exampleOrigin, exampleId)

export function HomeGuide() {
  return (
    <div className="mx-auto mt-12 w-full max-w-3xl space-y-8 px-6 pb-10 text-sm leading-6 text-muted-foreground max-lg:pb-24">
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Choose a timer type</h2>
        <p className="mt-2">
          The builder above is a free countdown timer for your website, and the same tool people look for as a countdown widget for website pages or an embed countdown timer. Set one pinned date, check the preview, then embed it. The other tools are separate pages, each for a different job, and four of them produce the same kind of embed code.
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {types.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="text-foreground underline underline-offset-4">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2">
          Stopwatch and the on-page timer run in the browser on this site and do not produce embed code. Use the countdown when a date must reach zero at the same moment for every visitor, or the{" "}
          <Link href="/countup" className="text-foreground underline underline-offset-4">count up</Link> when you want to show how long it has been since a past date. A{" "}
          <Link href="/clock" className="text-foreground underline underline-offset-4">clock</Link> shows the current time in one time zone, and a{" "}
          <Link href="/ticker" className="text-foreground underline underline-offset-4">ticker</Link> steps a number forward on a delay you set.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">What the countdown generator sets</h2>
        <p className="mt-2">
          The form above is the whole generator. Start with the calendar date, the clock time, and an IANA time zone such as America/New_York or Europe/London. Those three fields are read together as one fixed instant. The widget does not read each visitor&apos;s device clock to invent a different deadline, so a sale or launch ends at the same moment for everyone who opens the page.
        </p>
        <p className="mt-2">
          Add a name above the numbers, choose which units appear (years through seconds), and translate or edit the unit labels. Time from a hidden unit carries into the next smaller unit, so hiding days folds them into hours. You can also add a button with an http or https link.
        </p>
        <p className="mt-2">
          Colors, font, corners, padding, border, width, and height control how the numbers sit on your page, in a horizontal or vertical layout. Style presets such as Minimal, Modern, Dark, Elegant, Circles, Text, and Banner set a coordinated look; Sale, Product Launch, Webinar, Event, and Holiday also set an ending and button. A transparent background color lets the page show through when no preset or image is painted behind the digits. Check the preview at desktop, tablet, and phone widths before you save.
        </p>
        <p className="mt-2">
          After you choose Make countdown, the timer receives a short letter code. That code is the key to the saved timer: the share link, the script, the iframe, and the email copy all point to it. You can create and copy the code without an account. An account is required to edit that timer later, see it in My counters, upload your own background image, or remove the small site link with Lifetime. Full attribute names are listed on the{" "}
          <Link href="/api" className="text-foreground underline underline-offset-4">API reference page</Link>.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Use it for</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Sales and promotions, with a button such as Shop Now or a message when the offer ends.</li>
          <li>Product launches that reach zero at one pinned moment across every time zone.</li>
          <li>Events and webinars, including a daily or weekly repeat in the time zone you selected.</li>
          <li>Holidays, signup deadlines, and any other date you type in yourself.</li>
        </ul>
        <p className="mt-2">
          A style named Sale or Holiday only changes the look, the ending, and the button. It does not connect to a store or calendar.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">How to embed a countdown timer in HTML</h2>
        <p className="mt-2">
          Use this page when you need a countdown timer for a website, an HTML page, or a site builder. Copy the code once, then paste it where the page should show the numbers. The script finds the countdownwidget element and fills it, so the width follows the block you pasted into and the height follows the timer. The iframe is a fixed 180-pixel frame that also fills its column; raise the block height if the labels are clipped.
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Set the date, time, and time zone, then check the preview at desktop and phone widths.</li>
          <li>Choose Make countdown or Save countdown, then open Share and embed.</li>
          <li>Copy the script, the iframe, or the email link.</li>
          <li>Paste the script where the timer should appear. If the host removes script tags, paste the iframe in that same spot. Full steps are on the <Link href="/help" className="text-foreground underline underline-offset-4">help page</Link>.</li>
          <li>Save and publish the page, then open the public URL rather than judging the editor preview alone.</li>
        </ol>
        <p className="mt-2">
          The email link is not a live countdown: it shows the fixed end time and a link back to the timer. Mail apps do not run the seconds. Use the script or iframe on a web page whenever the numbers need to move.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Countdown timer HTML example</h2>
        <p className="mt-2">
          These are the same two embed shapes the builder gives you. They use the sample code <code className="text-foreground">{exampleId}</code>; replace it with the code from your saved timer. Paste the script inside the body of an HTML page, not the head. Keep the anchor or div and the script line together, because the script looks for the countdownwidget element on the page.
        </p>
        <p className="mt-2 text-xs font-medium uppercase tracking-wide text-foreground">Script embed</p>
        <pre className="mt-2 overflow-x-auto rounded-lg border p-3 font-mono text-xs leading-5 text-foreground">
          <code>{scriptExample}</code>
        </pre>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-foreground">iframe embed</p>
        <pre className="mt-2 overflow-x-auto rounded-lg border p-3 font-mono text-xs leading-5 text-foreground">
          <code>{iframeExample}</code>
        </pre>
        <p className="mt-2">
          The iframe is the safer paste for editors that strip scripts. Both snippets point to the one saved timer, so a later date or color change on this site appears on every page that already has the code, as long as you can still edit the timer. You can also describe a timer directly with{" "}
          <code className="text-foreground">data-*</code> attributes on a countdownwidget element, which is documented on the{" "}
          <Link href="/api" className="text-foreground underline underline-offset-4">API page</Link>.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Countdown timer for Squarespace and other site builders</h2>
        <p className="mt-2">
          A <Link href="/help/squarespace" className="text-foreground underline underline-offset-4">countdown timer for Squarespace</Link> uses a Code block with the iframe, because Code blocks usually drop script tags. Apply the block, save the page, and turn off Ajax loading if the timer vanishes between pages.{" "}
          <Link href="/help/wordpress" className="text-foreground underline underline-offset-4">WordPress</Link> takes the iframe in a Custom HTML block, or in Appearance then Widgets for a sidebar. Use the script only when the site keeps script tags.{" "}
          <Link href="/help/wix" className="text-foreground underline underline-offset-4">Wix</Link> uses Add, Embed Code, then HTML iframe, and asks you to set the element height before you publish.
        </p>
        <p className="mt-2">
          More high-frequency platforms have their own paste guides:{" "}
          <Link href="/help/shopify" className="text-foreground underline underline-offset-4">Shopify</Link> (product description in HTML view, or a Custom Liquid block),{" "}
          <Link href="/help/webflow" className="text-foreground underline underline-offset-4">Webflow</Link> (Embed element, then publish),{" "}
          <Link href="/help/elementor" className="text-foreground underline underline-offset-4">Elementor</Link> (HTML widget),{" "}
          <Link href="/help/divi" className="text-foreground underline underline-offset-4">Divi</Link> (Code module),{" "}
          <Link href="/help/canva" className="text-foreground underline underline-offset-4">Canva</Link> (Embed app on a Canva website), and{" "}
          <Link href="/help/google-sites" className="text-foreground underline underline-offset-4">Google Sites</Link> (Insert, Embed, Embed code). The{" "}
          <Link href="/help" className="text-foreground underline underline-offset-4">help page</Link> also covers Notion, Framer, Carrd, Blogger, Drupal, and other builders. These are paste instructions, not a test of every theme or paid plan.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Time zones, endings, and accessibility</h2>
        <p className="mt-2">
          The time zone you pick is one fixed moment, so visitors reach zero together though their own clocks differ. After zero, a countdown can stay at zero, show a message, hide, count up, or repeat daily, weekly, monthly, or yearly in the selected zone. IANA zones handle daylight saving automatically. Saving a change updates embeds that already use the code.{" "}
          <Link href="/help/time-zones" className="text-foreground underline underline-offset-4">Time zone guide</Link>.
        </p>
        <p className="mt-2">
          The numbers are not in a live region, so a screen reader is not asked to read them every second. The timer stays inside its column on a phone with type sized to the width. Check the phone preview before you publish.{" "}
          <Link href="/accessibility" className="text-foreground underline underline-offset-4">Accessibility notes</Link>.{" "}
          <Link href="/pricing" className="text-foreground underline underline-offset-4">Pricing</Link> lists the free site link and the one-time $19 Lifetime payment.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Frequently asked questions</h2>
        <dl className="mt-2 space-y-3">
          {homeFaq.map((item) => (
            <div key={item.question}>
              <dt className="font-medium text-foreground">{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3">
          More answers, including troubleshooting and limits, are on the{" "}
          <Link href="/faq" className="text-foreground underline underline-offset-4">FAQ page</Link>.
        </p>
      </section>
    </div>
  )
}
