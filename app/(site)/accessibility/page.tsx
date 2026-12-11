export const metadata = { title: "Accessibility" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl space-y-4 px-6 py-8 text-sm leading-6 text-muted-foreground">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Accessibility</h1>
      <p>The site uses text, labels, and keyboard-reachable controls. The default timer is dark text on a white background. If you pick other colors, the contrast of that timer is the combination you chose.</p>
      <p>The numbers are text, so a screen reader can read them. A skip link moves to the main content. The stopwatch and timer can be started from the keyboard.</p>
      <p>If something blocks you, email hello@countdownwidget.org and name the page and the barrier.</p>
    </article>
  )
}
