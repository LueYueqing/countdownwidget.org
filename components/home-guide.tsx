import Link from "next/link"

const types = [
  ["Countdown to a date on your site", "/"],
  ["Count up since a date", "/countup"],
  ["Show one time zone on a page", "/clock"],
  ["Number that ticks up on a delay", "/ticker"],
  ["Stopwatch with laps in the browser", "/stopwatch"],
  ["Set hours, minutes, and seconds, then start", "/timer"],
]

export function HomeGuide() {
  return (
    <div className="mx-auto mt-12 w-full max-w-3xl space-y-8 px-6 pb-10 text-sm leading-6 text-muted-foreground max-lg:pb-24">
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Choose a timer type</h2>
        <p className="mt-2">
          The builder above is a free countdown widget for your website, and the same tool people look for as a countdown timer widget. Set one pinned date, then embed it. The other tools are separate pages, each for a different job.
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
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Customize the countdown</h2>
        <p className="mt-2">
          The page opens on Minimal with the white background. Choose that style and None again to get the same colors. Minimal, Modern, Dark, Elegant, E-commerce, Circles, Text, and Banner are on both countdown and count up. A countdown also offers Sale, Product Launch, Webinar, Event, and Holiday. Each style sets the type and the digit colors, including the last unit. On a countdown it also sets the ending and the button. The date, time, and time zone stay. The background stays too, unless the digits would be hard to see. Dark, Product Launch, Holiday, and Banner then select a background that keeps them readable. Choosing a background before a style selects a readable style instead. After a style is chosen, a later background choice stays, and you can change that background afterward.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Use it for</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Sales and promotions, with a button such as Shop Now.</li>
          <li>Product launches that reach zero at one pinned moment.</li>
          <li>Events and webinars, including a repeat on selected weekdays.</li>
          <li>Holidays and other dates you type in yourself.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">How to embed</h2>
        <p className="mt-2">
          Use this page when you need a countdown timer for a website. Copy the code once, then paste it where the page should show the numbers.
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Set the date, time, and time zone, then save.</li>
          <li>Copy the script, the iframe, or the email link from Share and embed.</li>
          <li>Paste the script where the timer should appear. It fills that block. The full steps are on the <Link href="/help" className="text-foreground underline underline-offset-4">help page</Link>.</li>
          <li>Paste the iframe when the site removes script tags. The email link is the fixed time plus a link. Mail does not run the live seconds.</li>
        </ol>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Site builders</h2>
        <p className="mt-2">
          <Link href="/help/wordpress" className="text-foreground underline underline-offset-4">WordPress</Link> takes the iframe in a Custom HTML block. Use the script only if the site keeps script tags.{" "}
          <Link href="/help/wix" className="text-foreground underline underline-offset-4">Wix</Link> uses Embed Code, then HTML iframe.{" "}
          <Link href="/help/squarespace" className="text-foreground underline underline-offset-4">Squarespace</Link> Code blocks usually drop script tags, so paste the iframe. More builders are on the{" "}
          <Link href="/help" className="text-foreground underline underline-offset-4">help page</Link>. These are paste instructions, not a test of every theme or paid plan.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">What it does and what it does not</h2>
        <p className="mt-2">
          The time zone you pick is one fixed moment. Visitors reach zero together. Their own clocks show a different local time. After zero, a countdown can stay at zero, show a message, hide, count up, or repeat. The preview can be checked at desktop, tablet, and phone widths. Saving updates embeds that already use the code. You can create and copy without an account. Editing later needs that account.{" "}
          <Link href="/pricing" className="text-foreground underline underline-offset-4">Pricing</Link> lists the free link and the $19 Lifetime payment.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Questions</h2>
        <dl className="mt-2 space-y-3">
          <div>
            <dt className="font-medium text-foreground">Do I need an account to start?</dt>
            <dd>No. Save and copy the embed first. Log in when you want to edit that timer later or buy Lifetime.</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Is this a free countdown widget?</dt>
            <dd>
              Yes. Making a countdown timer widget, previewing it, and copying the script or iframe are free. The free embed keeps a small countdownwidget.org link. Lifetime removes that link on timers saved to your account.
            </dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Does a later edit change a site that already has the code?</dt>
            <dd>Yes. The script and iframe load the saved timer. You do not paste a new snippet for a color or date change.</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Can the email show a live countdown?</dt>
            <dd>No. The email shows the fixed time and a link to the live timer. More answers are on the <Link href="/faq" className="text-foreground underline underline-offset-4">FAQ</Link>.</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
