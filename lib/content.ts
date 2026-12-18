export type ToolKey = "countdown" | "countup" | "clock" | "ticker" | "stopwatch" | "timer"

export const toolCopy: Record<
  ToolKey,
  { title: string; lede: string; paragraphs: string[]; steps: string[] }
> = {
  countdown: {
    title: "Countdown Widget for Your Website",
    lede: "Set a date, preview the days, hours, minutes, and seconds, then copy the code.",
    paragraphs: [
      "This is a countdown timer for your website, and a countdown widget you embed on a page. Use it for a sale, a launch, or a holiday. The time zone is pinned, so visitors reach zero together.",
      "Paste the script or iframe into WordPress, Wix, or Squarespace. You can save and copy the code without an account. Editing that saved timer later requires the account that created it.",
    ],
    steps: [
      "Choose the date, time, and time zone.",
      "Check the live preview.",
      "Copy the script, iframe, or email link.",
      "Paste it where the page should show the timer.",
    ],
  },
  countup: {
    title: "Count Up Since a Date",
    lede: "Show how many days, hours, and minutes have passed since a date you choose.",
    paragraphs: [
      "A days-since counter for your website starts at a past date and keeps the elapsed time moving. Use it for an anniversary, how long a shop has been open, or days since a launch. It is not a kitchen-style timer, and it is not a countdown to a future date; that countdown widget lives on the home builder.",
      "Embed it with a script or iframe on WordPress, Wix, or Squarespace. The start date and time zone stay fixed, so every visitor sees the same elapsed time.",
    ],
    steps: [
      "Set the start date and time zone.",
      "Preview the days since that date.",
      "Copy the embed code.",
      "Paste it on your page.",
    ],
  },
  clock: {
    title: "Clock for Your Website",
    lede: "Show one time zone on your page, in 12-hour or 24-hour time.",
    paragraphs: [
      "A clock for your website stays on the time zone you pick, so every visitor sees the same hours and minutes. Add the date when you want the day on the page too. For a sale or launch that reaches zero, use the countdown widget instead of a clock.",
      "Copy a script or iframe for WordPress, Wix, or Squarespace.",
    ],
    steps: [
      "Pick the time zone and 12-hour or 24-hour time.",
      "Preview the clock.",
      "Copy the embed code.",
      "Paste it on your page.",
    ],
  },
  ticker: {
    title: "Number Ticker for Your Website",
    lede: "Count a number up from a start time, with your own separators.",
    paragraphs: [
      "A ticker for your website starts at a value and steps forward on a delay you set. Use it for a running total, a goal, or a figure that should keep moving after the page loads.",
      "Embed it on WordPress, Wix, or Squarespace.",
    ],
    steps: [
      "Set the value, the step delay, and the start time.",
      "Preview the number.",
      "Copy the embed code.",
      "Paste it on your page.",
    ],
  },
  stopwatch: {
    title: "Stopwatch",
    lede: "Start, lap, and reset a stopwatch in the browser.",
    paragraphs: [
      "This stopwatch runs on this page. Laps keep the lap time and the total. It is a page tool, so there is no embed code.",
    ],
    steps: ["Press start.", "Press lap when you want a split.", "Press reset to clear the time and the laps."],
  },
  timer: {
    title: "Timer",
    lede: "Set hours, minutes, and seconds, then start. It chimes at zero.",
    paragraphs: [
      "This is the on-page timer: pick a length, press start, and it counts down to zero on this site. Open a link such as /5minutes to share a preset. It is not an embed for your website. When you need a countdown that reaches zero on a pinned date for every visitor, use the countdown widget builder instead.",
    ],
    steps: [
      "Set hours, minutes, and seconds.",
      "Press start.",
      "Share the timer link if you want the same length again.",
    ],
  },
}

export const apiRows: { name: string; meaning: string }[] = [
  { name: "kind", meaning: "countdown, countup, clock, or ticker." },
  { name: "name", meaning: "Title shown above the timer when show name is on." },
  { name: "showname", meaning: "1 to show the title, 0 to hide it." },
  { name: "date", meaning: "Calendar date, YYYY-MM-DD, in the pinned time zone." },
  { name: "time", meaning: "Hours and minutes, HH:mm, in the pinned time zone." },
  { name: "tz", meaning: "IANA time zone, such as America/New_York." },
  { name: "finish", meaning: "On a countdown: stop, message, hide, countup, or repeat." },
  { name: "end", meaning: "Message shown after a countdown ends when finish is message." },
  { name: "every", meaning: "When finish is repeat: day, week, month, or year. The reset uses the pinned time zone." },
  { name: "rdays", meaning: "When every is week: weekday numbers 0 (Sunday) through 6, comma-separated. Empty repeats the start date's weekday." },
  { name: "layout", meaning: "row or col." },
  { name: "lang", meaning: "Language code for the countdown unit names only, such as en, zh, zh-Hant, ar, or ru." },
  { name: "uy, umo, ud, uh, um, us", meaning: "Years and months are 1 when shown. Days, hours, minutes, and seconds are 0 when hidden." },
  { name: "ly, lmo, ld, lh, lm, ls", meaning: "Custom labels for years, months, days, hours, minutes, and seconds." },
  { name: "w, wu, h, hu, pad, pu", meaning: "Width, height, and padding, with px or %." },
  { name: "bg", meaning: "Background preset id, or none." },
  { name: "bc, nc, dc, lc, brc", meaning: "Background, name, digit, last unit, and border colors as #rrggbb." },
  { name: "bw", meaning: "Border width in pixels." },
  { name: "rad", meaning: "Corner radius in pixels. 0 is square." },
  { name: "tr", meaning: "1 for a transparent background color." },
  { name: "href", meaning: "Optional http or https link when the timer is clicked." },
  { name: "btn", meaning: "Button label. It opens the href link in a new tab. Empty hides the button." },
  { name: "bplace", meaning: "Button position: below, above, or beside the timer." },
  { name: "h12, showdate", meaning: "Clock only. 1 or 0." },
  { name: "value, step, decimals", meaning: "Ticker start value, delay in milliseconds, and decimal places." },
  { name: "thou, dec, unit", meaning: "Ticker separators and the unit name." },
]
