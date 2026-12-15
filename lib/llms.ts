import { helpGuides } from "@/lib/help-guides"

const origin = "https://countdownwidget.org"

const intro = `# Countdown Widget

> Make a countdown timer for your website. Set the date, preview the days, hours, minutes, and seconds, then copy a script or an iframe. Saving and copying the embed do not require an account. Editing that timer later, listing it under My counters, and buying Lifetime do.

Countdown Widget is a countdown, count-up, clock, and ticker you embed on a page. The time zone is pinned, so visitors reach zero together. A made timer is shared by a letter code.`

const tools = `## Tools

- [Countdown](${origin}/): Build a countdown, then copy the share link or embed code.
- [Count up since a date](${origin}/countup): Days, hours, and minutes since a start date you choose.
- [Clock](${origin}/clock): Show one time zone, in 12-hour or 24-hour time.
- [Ticker](${origin}/ticker): Step a number forward on a delay you set.
- [Stopwatch](${origin}/stopwatch): Start, lap, and reset a stopwatch in the browser.
- [Timer](${origin}/timer): Set hours, minutes, and seconds, then start. A link such as ${origin}/5minutes opens that length.`

const site = `## Site

- [Help](${origin}/help): How to add the widget to Canva, WordPress, Shopify, Squarespace, Wix, and other builders.
- [FAQ](${origin}/faq): Setup, embedding, time zones, customization, pricing, and troubleshooting.
- [Time zones](${origin}/help/time-zones): The countdown uses one time zone, so visitors reach zero together.
- [Troubleshooting](${origin}/help/troubleshooting): What to check when an embed is missing or the time looks wrong.
- [API](${origin}/api): Attributes for a countdown, count-up, clock, or ticker embed.
- [Pricing](${origin}/pricing): Free embeds keep a small countdownwidget.org link. Lifetime is a one-time $19 payment that removes it.
- [Contact](${origin}/contact): Email hello@countdownwidget.org.
- [Terms](${origin}/terms): Terms of service.
- [Privacy](${origin}/privacy): What a made timer stores.
- [Accessibility](${origin}/accessibility): Accessibility notes.`

export const llmsTxt = `${intro}

${tools}

${site}
`

export const llmsFullTxt = `${intro}

${tools}

${site}

## Install guides

${helpGuides
  .map((guide) => `- [${guide.heading}](${origin}/help/${guide.id}): ${guide.description}`)
  .join("\n")}

## Embed

A made timer uses a letter code. The share link is ${origin}/countdown/{code}. The embed is a script from ${origin}/embed.js plus an anchor with data-id, or an iframe at ${origin}/embed/{code}. Stopwatch and the on-page timer are not embeds.
`

export function plainText(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
