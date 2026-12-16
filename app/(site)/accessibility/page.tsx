export const metadata = {
  title: "Accessibility",
  description:
    "How Countdown Widget works with keyboards, screen readers, and contrast, and how to report a barrier.",
}

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8 pb-16">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Accessibility</h1>
      <p className="mt-4 text-base leading-7 text-foreground/90">
        This page explains what the site already does for keyboard use, screen readers, and contrast, and how to tell us when something blocks you.
      </p>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Keyboard</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90">
          <li>A skip link at the top of every page moves focus to the main content.</li>
          <li>Forms, buttons, and builder controls can be reached with Tab and activated with Enter or Space.</li>
          <li>The stopwatch and the on-page timer can be started, paused, and reset from the keyboard.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Screen readers</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90">
          <li>The timer digits are text, so a screen reader can read the current value.</li>
          <li>Controls use labels so the purpose of a field or button is announced.</li>
          <li>
            The live countdown does not push a new announcement every second. That keeps the page usable while the numbers move; focus on the timer when you need the current reading.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Contrast and color</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-foreground/90">
          <li>The default timer uses dark text on a white background.</li>
          <li>
            If you pick other colors in the builder, the contrast of that embed is the combination you chose. Prefer a dark digit color on a light background when the page must stay readable.
          </li>
          <li>Site chrome (navigation, forms, and this page) keeps dark text on a light background in the default theme.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Report a barrier</h2>
        <p className="mt-3 text-base leading-7 text-foreground/90">
          If something on the site blocks you, email{" "}
          <a className="font-medium text-foreground underline underline-offset-4" href="mailto:hello@countdownwidget.org">
            hello@countdownwidget.org
          </a>
          . Name the page and the barrier so we can fix it.
        </p>
      </section>
    </article>
  )
}
