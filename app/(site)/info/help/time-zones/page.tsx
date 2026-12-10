import Link from "next/link"

export const metadata = {
  title: "How countdown time zones work",
  description: "A countdown uses one time zone you choose, so visitors reach zero at the same instant.",
}

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <p className="text-sm">
        <Link href="/info/help" className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          Help
        </Link>
      </p>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight">How countdown time zones work</h1>
      <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
        <p>You pick one time zone, such as America/New_York. The date and the clock time are read in that zone. The widget stores that wall time as one instant and counts the gap between now and that instant.</p>
        <p>It does not read the visitor&apos;s device zone. There is no setting for “9:00 in each visitor&apos;s own city.”</p>
        <h2 className="pt-4 text-lg font-semibold tracking-tight text-foreground">One instant, different clocks</h2>
        <p>A countdown set to 9:00 on 1 January 2027 in America/New_York reaches zero at 9:00 in New York. A visitor in London, Tokyo, or Sydney reaches zero at that same instant. Their phones still show different local clock times for it. If two people look at the same moment, the time remaining matches, because there is only one target.</p>
        <h2 className="pt-4 text-lg font-semibold tracking-tight text-foreground">Daylight saving</h2>
        <p>The zone is an IANA time zone, so the offset includes daylight saving when that region uses it. You do not switch daylight saving on or off.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>A clock time that is skipped when daylight saving starts uses the next valid time.</li>
          <li>A clock time that happens twice when daylight saving ends uses the earlier one.</li>
          <li>A daily repeat uses that clock time in the zone you selected, including when daylight saving changes the length of the day.</li>
        </ul>
        <h2 className="pt-4 text-lg font-semibold tracking-tight text-foreground">Repeat</h2>
        <p>On finish can be set to Repeat: every day, week, month, or year, still in the zone you selected. Week can use selected weekdays. A shorter month uses its last day. There is no pause between cycles.</p>
        <p>
          Shorter answers are on the{" "}
          <Link href="/faq#time-zones" className="text-foreground underline underline-offset-4">
            FAQ
          </Link>
          .
        </p>
      </div>
    </article>
  )
}
