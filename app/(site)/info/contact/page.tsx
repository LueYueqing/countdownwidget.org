export const metadata = { title: "Contact" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Email{" "}
        <a className="text-foreground underline-offset-4 hover:underline" href="mailto:hello@countdownwidget.org">
          hello@countdownwidget.org
        </a>{" "}
        about the countdown timer, an embed, or billing. There is no contact form on this page, and the message is not stored here.
      </p>
    </article>
  )
}
