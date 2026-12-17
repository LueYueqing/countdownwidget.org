export const metadata = { title: "Privacy" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl space-y-4 px-6 py-8 text-sm leading-6 text-muted-foreground">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Privacy</h1>
      <p>When you choose Make countdown, the timer is stored under a letter code. The share link and the embed use that code. The settings from both sides of the builder, including the date, colors, and time zone, stay with that code.</p>
      <p>An account stores your email and a hash of your password. Sign-up sends a confirmation email through Resend. After you log in, the browser keeps a session cookie. Timers you make while logged in are listed under My counters.</p>
      <p>A Lifetime purchase is taken by Stripe. This site stores the plan, the time it was paid, the amount, and the Stripe checkout id. It does not store the card number.</p>
      <p>The embed script file is 5,243 bytes. The copied snippet loads it with async so it does not block the rest of the page, and caches may keep that file for one day. No timed test in a browser lab was run. If the script does not run, the paste still leaves a link named Countdown instead of an empty script error. The timer frame is loaded from countdownwidget.org and does not add another analytics host.</p>
      <p>Each timer keeps two running totals: views and button clicks. A view is recorded at most once an hour in that browser when the timer page or embed loads. It is not a log of every request, and it is not a measurement of whether the timer was visible on screen. A click is recorded when the button is pressed. The same person can add more than one click. The totals do not include the page address, an IP address, or a device id. The browser on the site that embeds the timer stores the last view time in local storage, and a closed top, bottom, or corner bar in session storage for that tab. Those keys are not sent to this site except the timer code on a view or a click. The totals stay until the timer is deleted. If a report fails, the timer still shows. There is no date-range report for those totals. Pages on countdownwidget.org also load Microsoft Clarity, which may set cookies and record how you use the site for heatmaps and session replay. The embed script and the timer frame are loaded from countdownwidget.org. This page does not claim compliance with a particular privacy law.</p>
    </article>
  )
}
