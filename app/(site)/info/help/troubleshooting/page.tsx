import Link from "next/link"

export const metadata = {
  title: "Countdown widget troubleshooting",
  description: "What to check when a countdown embed is missing, shows the wrong time, or looks different on a phone.",
}

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <p className="text-sm">
        <Link href="/info/help" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Help
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">If the countdown does not look right</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        These checks cover a saved timer pasted as a script or an iframe. The email copy is only the fixed time and a link. It does not run the seconds.
      </p>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">The timer is missing</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>The site removed the script. Paste the iframe into the block that accepts HTML or an embed.</li>
          <li>The page is still a draft. Publish it and open the public URL.</li>
          <li>The frame is too short. It starts at 180 pixels and grows after it loads. If the host also removed the height script, raise the block height.</li>
          <li>The browser or the host is showing an old page. Reload without cache.</li>
          <li>
            Squarespace Code blocks usually drop script tags. If the timer disappears between pages, turn off Ajax loading under Design when that setting is still there. The{" "}
            <Link href="/info/help/squarespace" className="text-foreground underline underline-offset-4">
              Squarespace guide
            </Link>{" "}
            has the block name. WordPress and Wix have their own guides.
          </li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">The time looks wrong</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>Open the saved timer and check the date, the clock time, and the time zone. The zone is the one you chose, not the visitor&apos;s.</li>
          <li>A daylight-saving gap uses the next valid time. A clock time that happens twice uses the earlier one.</li>
          <li>Visitors in other countries reach zero together. Their own clocks showing a different hour is expected.</li>
          <li>A timer saved while logged out cannot be edited. Make a new one and replace the code.</li>
        </ul>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The longer explanation is on the{" "}
          <Link href="/info/help/time-zones" className="text-foreground underline underline-offset-4">
            time zone guide
          </Link>
          .
        </p>
      </section>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">The numbers are not changing</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>The digits move after the timer loads in the browser. A date or color change is saved on this site. You do not paste a new snippet for that change.</li>
          <li>Reload without cache. The embed script file can be cached for up to a day. The timer is loaded by its letter code.</li>
          <li>If you edited a draft and did not save, the embed still has the previous timer.</li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-lg font-semibold">It looks different on a phone</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The timer stays inside the column, and the type size follows the width. A button beside the timer wraps underneath. Hide a unit in More settings if the row feels tight. A top bar, bottom bar, or corner card can cover a menu or button. The visitor can close it until that tab closes.
        </p>
      </section>
      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        Email{" "}
        <a className="text-foreground underline underline-offset-4" href="mailto:hello@countdownwidget.org">
          hello@countdownwidget.org
        </a>{" "}
        with the public page URL, whether you pasted the script or the iframe, the timer code, and the time zone. More short answers are on the{" "}
        <Link href="/faq#troubleshooting" className="text-foreground underline underline-offset-4">
          FAQ
        </Link>
        .
      </p>
    </article>
  )
}
