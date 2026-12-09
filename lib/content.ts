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
      "Paste the script or iframe into WordPress, Wix, or Squarespace. You can copy the code before you create an account.",
    ],
    steps: [
      "Choose the date, time, and time zone.",
      "Check the live preview.",
      "Copy the script, iframe, or email link.",
      "Paste it where the page should show the timer.",
    ],
  },
  countup: {
    title: "Count-up Timer for Your Website",
    lede: "Show how long it has been since a date you choose.",
    paragraphs: [
      "A count-up timer for your website starts at a past date and keeps the days, hours, minutes, and seconds moving. Use it for an anniversary, a launch, or how long a shop has been open.",
      "The embed works on WordPress, Wix, and Squarespace.",
    ],
    steps: [
      "Set the start date and time zone.",
      "Preview the elapsed time.",
      "Copy the embed code.",
      "Paste it on your page.",
    ],
  },
  clock: {
    title: "Clock for Your Website",
    lede: "Show one time zone on your page, in 12-hour or 24-hour time.",
    paragraphs: [
      "A clock for your website stays on the time zone you pick, so every visitor sees the same hours and minutes. Add the date when you want the day on the page too.",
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
      "Use the timer on this page, or open a link such as /5minutes to share a preset. The address is the length, so someone else can start the same timer.",
    ],
    steps: [
      "Set hours, minutes, and seconds.",
      "Press start.",
      "Share the timer link if you want the same length again.",
    ],
  },
}

export type HelpTopic = {
  id: string
  title: string
  body: string[]
}

export const helpTopics: HelpTopic[] = [
  {
    id: "html",
    title: "HTML",
    body: [
      "Copy the script embed and paste it where the timer should appear. The script finds each countdownwidget element and fills it.",
      "If a page strips script tags, use the iframe embed instead. Both show the same timer.",
    ],
  },
  {
    id: "wordpress",
    title: "WordPress",
    body: [
      "On a block theme, add a Custom HTML block and paste the iframe code. The iframe is the reliable choice when a security plugin removes script tags.",
      "For a script embed, use a block or plugin that allows JavaScript, then paste the script snippet into the page content.",
    ],
  },
  {
    id: "elementor",
    title: "Elementor",
    body: [
      "Add an HTML widget to the section. Paste the iframe embed if the widget saves markup only.",
      "Paste the script embed when the HTML widget is allowed to keep a script tag.",
    ],
  },
  {
    id: "divi",
    title: "Divi",
    body: [
      "Add a Code module and paste the iframe embed. Place the module in the row where the timer should sit.",
      "Use the script embed only if the module keeps the script tag after you save.",
    ],
  },
  {
    id: "shopify",
    title: "Shopify",
    body: [
      "On a product or page, open the HTML editor and paste the iframe embed. That keeps the timer on that page only.",
      "A theme file such as theme.liquid can hold the same snippet when the timer should appear across the shop. Edit the theme only if you are comfortable changing it.",
    ],
  },
  {
    id: "squarespace",
    title: "Squarespace",
    body: [
      "Add a Code block and paste the iframe embed. Code blocks on Squarespace often keep iframes and drop scripts.",
      "Put the block in the section where the timer should show, then save the page.",
    ],
  },
  {
    id: "wix",
    title: "Wix",
    body: [
      "Add an Embed HTML element, choose to embed code, and paste the iframe. Set the element height to match the timer height.",
      "Use the script embed in that element when Wix keeps the script tag in your editor.",
    ],
  },
  {
    id: "weebly",
    title: "Weebly",
    body: [
      "Add an Embed Code element and paste the iframe. Publish the site after you place it.",
    ],
  },
  {
    id: "webflow",
    title: "Webflow",
    body: [
      "Add an Embed element and paste the iframe or the script. Publish the site so the embed is on the live page.",
    ],
  },
  {
    id: "drupal",
    title: "Drupal",
    body: [
      "Use a text format that allows iframes, or a custom block with Full HTML, and paste the iframe embed.",
      "If the text format strips iframes, ask the site admin to allow the countdownwidget.org frame source.",
    ],
  },
  {
    id: "jimdo",
    title: "Jimdo",
    body: ["Add a Widget / HTML element and paste the iframe embed, then publish."],
  },
  {
    id: "tumblr",
    title: "Tumblr",
    body: ["In the post editor, choose HTML and paste the iframe embed. Preview the post before you publish."],
  },
  {
    id: "blogger",
    title: "Blogger",
    body: ["Edit the post in HTML view and paste the iframe embed. Switch back to compose view to confirm it is there."],
  },
  {
    id: "canva",
    title: "Canva",
    body: [
      "Canva websites can take an embed from the Embed element. Paste the iframe code.",
      "If the element asks for a URL only, use the embed URL from the iframe src.",
    ],
  },
  {
    id: "notion",
    title: "Notion",
    body: [
      "Type /embed and paste the embed URL, the address inside the iframe src. Notion shows the frame on the page.",
    ],
  },
  {
    id: "framer",
    title: "Framer",
    body: ["Add an Embed component and paste the iframe code. Publish the canvas when it looks right."],
  },
  {
    id: "carrd",
    title: "Carrd",
    body: ["Add an Embed element, choose code, and paste the iframe. Carrd keeps the frame on the published page."],
  },
  {
    id: "google-sites",
    title: "Google Sites",
    body: ["Insert an Embed, choose embed code, and paste the iframe. Publish the site after you place it."],
  },
]

export const builderPlatforms = [
  "canva",
  "wordpress",
  "shopify",
  "squarespace",
  "wix",
  "weebly",
  "drupal",
  "webflow",
  "jimdo",
  "tumblr",
  "blogger",
] as const

export const apiRows: { name: string; meaning: string }[] = [
  { name: "kind", meaning: "countdown, countup, clock, or ticker." },
  { name: "name", meaning: "Title shown above the timer when show name is on." },
  { name: "showname", meaning: "1 to show the title, 0 to hide it." },
  { name: "date", meaning: "Calendar date, YYYY-MM-DD, in the pinned time zone." },
  { name: "time", meaning: "Hours and minutes, HH:mm, in the pinned time zone." },
  { name: "tz", meaning: "IANA time zone, such as America/New_York." },
  { name: "finish", meaning: "On a countdown: stop, countup, or repeat." },
  { name: "every", meaning: "When finish is repeat: day, week, month, or year." },
  { name: "layout", meaning: "row or col." },
  { name: "lang", meaning: "Language code for the countdown unit names only, such as en, zh, zh-Hant, ar, or ru." },
  { name: "uy, umo, ud, uh, um, us", meaning: "Years and months are 1 when shown. Days, hours, minutes, and seconds are 0 when hidden." },
  { name: "ly, lmo, ld, lh, lm, ls", meaning: "Custom labels for years, months, days, hours, minutes, and seconds." },
  { name: "w, wu, h, hu, pad, pu", meaning: "Width, height, and padding, with px or %." },
  { name: "bg", meaning: "Background preset id, or none." },
  { name: "bc, nc, dc, lc, brc", meaning: "Background, name, digit, last unit, and border colors as #rrggbb." },
  { name: "bw", meaning: "Border width in pixels." },
  { name: "tr", meaning: "1 for a transparent background color." },
  { name: "href", meaning: "Optional http or https link when the timer is clicked." },
  { name: "h12, showdate", meaning: "Clock only. 1 or 0." },
  { name: "value, step, decimals", meaning: "Ticker start value, delay in milliseconds, and decimal places." },
  { name: "thou, dec, unit", meaning: "Ticker separators and the unit name." },
]
