# Countdown Widget

A countdown you can put on your own website. Set the date, watch the preview, and copy the embed. No account is required to make a timer or paste it into a page.

**[countdownwidget.org](https://countdownwidget.org)**

The time zone is pinned, so every visitor reaches zero together. Use it for a launch, a sale, a holiday, or any date you want on the page.

## Tools

| Tool | Page | What it does |
| --- | --- | --- |
| Countdown | [countdownwidget.org](https://countdownwidget.org/) | Days, hours, minutes, and seconds until a date |
| Count up | [/countup](https://countdownwidget.org/countup) | How long it has been since a date |
| Clock | [/clock](https://countdownwidget.org/clock) | One time zone, in 12-hour or 24-hour time |
| Ticker | [/ticker](https://countdownwidget.org/ticker) | A number that keeps stepping forward |
| Stopwatch | [/stopwatch](https://countdownwidget.org/stopwatch) | Start, lap, and reset in the browser |
| Timer | [/timer](https://countdownwidget.org/timer) | Set a length and start. `/5minutes` opens that preset |

Countdown, count-up, clock, and ticker can be embedded. The stopwatch and the on-page timer stay on this site.

## Add it to your site

1. Make the timer and copy the script or the iframe.
2. Paste it into your page. The same embed works on [WordPress, Shopify, Wix, Squarespace, Webflow, and other builders](https://countdownwidget.org/help).
3. Publish. The timer keeps the date, colors, and time zone you chose.

A saved timer is shared by a letter code. The public page is `https://countdownwidget.org/countdown/kmnqw`. The embed is a script from `https://countdownwidget.org/embed.js`, or an iframe at `https://countdownwidget.org/embed/kmnqw`. There is no API key. The [attribute list](https://countdownwidget.org/api) matches the share link.

You can also copy an email link, or describe a timer directly with `data-*` attributes on a `countdownwidget` element.

## Pricing

Making and embedding timers is free. A free embed keeps a small countdownwidget.org link.

[Lifetime](https://countdownwidget.org/pricing) is a one-time $19 payment. It removes that link from timers saved on the account. It is not a subscription.

An account is optional. Sign up with email and a password, confirm the message, and timers you make while logged in are listed under My counters.

## Stripe checkout setup

The $19 Lifetime checkout is implemented in `lib/billing.ts` and `app/api/billing/webhook/route.ts`, but it stays disabled until Stripe is connected in the deployment environment:

- `STRIPE_SECRET_KEY` — enables the checkout button and the billing portal.
- `STRIPE_WEBHOOK_SECRET` — verifies webhook signatures for `POST /api/billing/webhook`.

In Stripe, point the webhook at `https://countdownwidget.org/api/billing/webhook` and subscribe to `checkout.session.completed` (grants Lifetime) and `charge.refunded` (revokes Lifetime on a full refund). Without these variables the pricing page shows a contact link instead of a dead-end disabled checkout button; free embeds are unaffected.

## This repository

This is the source for [countdownwidget.org](https://countdownwidget.org). Questions about a timer on your page: [hello@countdownwidget.org](mailto:hello@countdownwidget.org).

```bash
npm run build
```
