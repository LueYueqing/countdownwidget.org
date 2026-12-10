# Countdown Widget

A countdown timer for your website. The homepage is the builder: set a date, preview the timer, and choose Make countdown. That activity stores the settings from both sides as JSON. The share link and embed then use that timer's number.

Also on the site: count-up, clock, ticker, stopwatch, and timer. A made timer opens at `/countdown/{number}` and embeds from `/embed/{number}`. The script at `/embed.js` turns a `countdownwidget` element into that frame.

Accounts use email and a password. Sign-up sends a confirmation link through Resend, and the account is ready after that link is opened. Timers made while logged in are listed under My counters. Lifetime is a one-time $19 Stripe payment that removes the countdownwidget.org link from that account's embeds.

```bash
npm run build
```
