import Link from "next/link"

const updated = "10 December 2026"

const answers: { question: string; answer: string }[] = [
  {
    question: "What is a countdown widget?",
    answer:
      "It is a timer for your own page. You set a date, time, and time zone on countdownwidget.org, then paste a script or an iframe. Visitors see the remaining days, hours, minutes, and seconds.",
  },
  {
    question: "How do I add a countdown timer to my website?",
    answer:
      "Set the date, time, and time zone, check the preview, save, and copy the script or iframe. Paste it into the block that accepts HTML or an embed, then publish. The steps and an example are on the help page.",
  },
  {
    question: "Is the countdown widget free?",
    answer:
      "Making a timer and copying the embed are free. The free embed shows a countdownwidget.org link. Lifetime is one $19 payment, not a subscription. It removes that link on timers saved to the account and allows a background image upload.",
  },
  {
    question: "Do I need an account to create or embed a countdown?",
    answer:
      "No. You can save a timer and copy the script, iframe, or email link without an account. An account is required to edit that timer later, to see it under My counters, to buy Lifetime, and to upload your own background image. A timer saved while logged out cannot be edited later.",
  },
  {
    question: "Does it work with WordPress, Wix, and Squarespace?",
    answer:
      "Yes, by pasting the iframe. WordPress uses a Custom HTML block and can use the script only if the site keeps script tags. Wix uses Embed Code, then HTML iframe. Squarespace Code blocks usually drop script tags, so use the iframe. Paid-plan differences on those sites were not rechecked. Use the help pages for the block names.",
  },
  {
    question: "What is the difference between Script and iframe embed codes?",
    answer:
      "Both load the saved timer. The script can sit in the page, or as a top bar, bottom bar, or corner card with a close button. The iframe stays in the page flow and is the code to use when the site removes script tags.",
  },
  {
    question: "Do visitors in different time zones reach zero at the same moment?",
    answer:
      "Yes. The time zone you pick is one fixed moment, so remaining time hits zero together. Visitors still see different clock times on their own devices. The widget does not run a separate local deadline for each visitor.",
  },
  {
    question: "Can I change the countdown after embedding it?",
    answer:
      "Yes. Edit the timer on this site and save. Pages that already have the script or iframe show the saved version. You do not paste a new snippet for a date or color change. Deleting the timer stops those pages from showing it. This site cannot list the outside pages that embedded it.",
  },
  {
    question: "What happens when the countdown reaches zero?",
    answer:
      "You choose one: stay at zero, show your message, hide the timer, count up from that moment, or repeat. There is no automatic jump to another website.",
  },
  {
    question: "Does the countdown work on mobile devices?",
    answer:
      "Yes. It stays inside the column, and the type size follows the width. The builder can preview desktop, tablet, and phone widths. A top bar, bottom bar, or corner card can cover a menu or button. The visitor can close it until that browser tab closes. The countdown does not use a flipping animation. The numbers are not in a live region, so a screen reader is not asked to read them again every second.",
  },
  {
    question: "Can I use a countdown in email campaigns?",
    answer:
      "Not as a live timer. The email copy is the fixed time and a link to the live timer. Mail apps do not run the seconds, and this site does not provide an animated countdown image.",
  },
  {
    question: "Does the widget collect visitor data?",
    answer:
      "Each timer keeps two running totals: views and button clicks. A view is counted at most once an hour in that browser. It is not a log of every request and not a count of people who saw the timer on screen. Clicks are button presses. Those totals do not include the page address, an IP address, or a device id. The site that embeds the timer stores the last view time in that browser. There is no third-party analytics service. The privacy page has the same description.",
  },
  {
    question: "Are there limits on the number of widgets or views?",
    answer:
      "There is no view cap and no list of allowed websites. My counters shows the 100 most recently updated timers on the account. A background image must be a JPEG, PNG, or WebP under 4 MB, and it requires Lifetime.",
  },
]

export const metadata = {
  title: "FAQ",
  description: "Answers about creating a countdown, embedding it, accounts, time zones, email, and what the free plan includes.",
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: "2026-12-10",
    mainEntity: answers.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-2xl font-semibold tracking-tight">FAQ</h1>
      <p className="mt-3 text-sm text-muted-foreground">Updated {updated}.</p>
      <div className="mt-8 space-y-6">
        {answers.map((item) => (
          <section key={item.question}>
            <h2 className="text-base font-semibold tracking-tight">{item.question}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</p>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm leading-6 text-muted-foreground">
        <Link href="/info/help" className="text-foreground underline underline-offset-4">Help</Link>
        {" · "}
        <Link href="/pricing" className="text-foreground underline underline-offset-4">Pricing</Link>
        {" · "}
        <Link href="/info/privacy" className="text-foreground underline underline-offset-4">Privacy</Link>
      </p>
    </article>
  )
}
