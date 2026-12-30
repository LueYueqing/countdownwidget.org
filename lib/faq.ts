export type FaqLink = { href: string; label: string }

export type FaqItem = {
  id: string
  question: string
  lead: string
  body?: string
  steps?: string[]
  points?: string[]
  limit?: string
  links?: FaqLink[]
  search: string
}

export type FaqCategory = {
  id: string
  title: string
  summary: string
  items: FaqItem[]
}

export const faqUpdated = "10 December 2026"
export const faqUpdatedIso = "2026-12-10"

const categories: (Omit<FaqCategory, "items"> & { items: Omit<FaqItem, "search">[] })[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    summary: "What the widget is, and how the tools on this site differ.",
    items: [
      {
        id: "what-is-a-countdown-widget",
        question: "What is a countdown widget?",
        lead: "A countdown widget is a timer you put on your own website. You set a date, a time, and a time zone here, then paste a script or an iframe.",
        body: "Visitors see the days, hours, minutes, and seconds left until that moment. People use it for a sale, a product launch, an event, a holiday, or a deadline. It does not create the event. It shows the time remaining.",
        links: [{ href: "/", label: "Create a countdown" }],
      },
      {
        id: "how-to-create",
        question: "How do I create a countdown timer?",
        lead: "Set the date, time, and time zone on the countdown page, check the preview, then choose Make countdown and copy the code.",
        steps: [
          "Open the countdown page and set the date, time, and time zone.",
          "Check the preview. You can switch desktop, tablet, and phone widths.",
          "Choose Make countdown. Nothing is stored before that.",
          "Copy the script or iframe from Share and embed.",
          "Paste it into the HTML or embed block on your site, then publish the page.",
        ],
        limit: "You can create and copy without an account. An account is required to edit that timer later. If you are logged out, copy the code before you close the page.",
        links: [
          { href: "/", label: "Countdown page" },
          { href: "/help", label: "How to embed" },
        ],
      },
      {
        id: "what-can-i-use-it-for",
        question: "What can I use a countdown widget for?",
        lead: "Use it whenever you want a page to count down to a date you type in.",
        points: [
          "Sales and promotions, including a button such as Shop Now.",
          "Product launches that reach zero at one pinned moment.",
          "Events and webinars, including a repeat on selected weekdays.",
          "Holidays and signup deadlines.",
        ],
        limit: "Style names such as Sale, Product Launch, Webinar, Event, and Holiday only change the look, the ending, and the button. They do not connect to a store or a calendar.",
      },
      {
        id: "timer-or-clock",
        question: "Is this a countdown timer or a countdown clock?",
        lead: "The countdown is a timer. It counts down to a date and time you set.",
        body: "Clock is a different tool. It shows the current time in one time zone, in 12-hour or 24-hour time, and it does not count down to a deadline. Both can be embedded. They are not two names for the same thing.",
        links: [
          { href: "/", label: "Countdown" },
          { href: "/clock", label: "Clock" },
        ],
      },
      {
        id: "countdown-countup-timer-stopwatch",
        question: "What's the difference between Countdown, Count Up, Timer, and Stopwatch?",
        lead: "Countdown and Count up are embeds. Timer and Stopwatch run on this site and do not produce embed code.",
        points: [
          "Countdown counts down to a date and time in the time zone you pick.",
          "Count up shows how long it has been since a start date.",
          "Timer sets hours, minutes, and seconds on this page and chimes at zero. A link such as /5minutes opens that length.",
          "Stopwatch starts, laps, and resets in the browser on this page.",
        ],
        body: "Clock and Ticker are separate embeddable tools. Clock shows one time zone. Ticker steps a number forward.",
        links: [
          { href: "/countup", label: "Count up" },
          { href: "/timer", label: "Timer" },
          { href: "/stopwatch", label: "Stopwatch" },
        ],
      },
    ],
  },
  {
    id: "embedding",
    title: "Embedding & Installation",
    summary: "Where to paste the code, and which embed to use.",
    items: [
      {
        id: "how-to-embed",
        question: "How do I embed a countdown widget on my website?",
        lead: "Paste the script or the iframe into the block on your site that accepts HTML or an embed. Copying the code is not the whole step. The code has to land in that block, and the page has to be published.",
        steps: [
          "Set the date, time, and time zone, then choose Make countdown.",
          "Open Share and embed and copy Script or iframe.",
          "Open your website editor and the page where the timer should appear.",
          "Paste the script or iframe where the timer should appear. It fills that block, and the width follows the block.",
          "If the editor removes script tags, paste the iframe into the same kind of HTML or embed block.",
          "Save, publish, and open the public page, including a phone width.",
        ],
        limit: "WordPress, Wix, and Squarespace each have a short guide with the block name. Those guides are paste instructions. They are not a test of every theme or paid plan on those sites.",
        links: [
          { href: "/help", label: "How to embed" },
          { href: "/help/wordpress", label: "WordPress" },
          { href: "/help/wix", label: "Wix" },
          { href: "/help/squarespace", label: "Squarespace" },
        ],
      },
      {
        id: "wordpress",
        question: "How do I add a countdown timer to WordPress?",
        lead: "Paste the iframe into a Custom HTML block on the page or post. Use the script only when that WordPress site keeps script tags.",
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Edit the page or post and add a Custom HTML block.",
          "Paste the iframe into that block and update the page.",
          "For a sidebar, open Appearance, then Widgets, add a Custom HTML widget, and paste the same iframe.",
        ],
        limit: "If the timer is missing after you publish, the theme or a security plugin may be removing the code. Paste the iframe, not the script, and open the public URL rather than the editor preview.",
        links: [{ href: "/help/wordpress", label: "WordPress embedding guide" }],
      },
      {
        id: "wix",
        question: "How do I add a countdown timer to Wix?",
        lead: "Paste the iframe into Wix's HTML iframe element, set the height, and publish the site.",
        steps: [
          "Make the timer and copy the iframe from Share and embed.",
          "Open the Wix editor and choose Edit Site.",
          "Click Add, then Embed Code, and choose HTML iframe.",
          "Paste the iframe, drag the element so the numbers are not cut off, and publish.",
        ],
        links: [{ href: "/help/wix", label: "Wix embedding guide" }],
      },
      {
        id: "squarespace",
        question: "How do I add a countdown timer to Squarespace?",
        lead: "Paste the iframe into a Code block. Squarespace Code blocks usually drop script tags, so do not rely on the script there.",
        steps: [
          "Make the timer and copy the iframe.",
          "Edit the page and add a Code block where the timer should sit.",
          "Paste the iframe, apply the block, and save.",
          "Open the published page.",
        ],
        limit: "If the timer vanishes when you move between pages, and the site still has Enable Ajax Loading under Design, turn that off. The iframe is 180 pixels tall. Raise the block height if the numbers are cut off.",
        links: [{ href: "/help/squarespace", label: "Squarespace embedding guide" }],
      },
      {
        id: "script-or-iframe",
        question: "What's the difference between Script and iframe embed codes?",
        lead: "Both load the same saved timer. Paste either one where the timer should appear. The width follows that block, and the height follows the timer.",
        points: [
          "Script: paste it in the block. It uses the container width, and the height follows the timer.",
          "iframe: paste it when the site removes script tags. It is 180 pixels tall and fills the block width. Raise the block height if the numbers are cut off.",
        ],
        limit: "Neither embed is a live timer inside an email. Email is a separate copy.",
        links: [{ href: "/help", label: "Embed example" }],
      },
      {
        id: "multiple-pages",
        question: "Can I embed the same countdown on multiple pages?",
        lead: "Yes. Paste the same script or iframe on each page. They all load the one saved timer.",
        body: "There is no view cap and no list of allowed websites. A later edit on this site updates every page that already has that code, if you can still edit the timer.",
        limit: "A timer saved while logged out cannot be edited later, so a change would mean making a new timer and replacing the code.",
      },
      {
        id: "update-after-embed",
        question: "How do I update a countdown after embedding it?",
        lead: "Edit the saved timer and save. Pages that already have the script or iframe show the saved version. You do not paste a new snippet for a date or color change.",
        steps: [
          "Log in with the account that saved the timer.",
          "Open it from My counters.",
          "Change the date, time zone, colors, or ending, then save.",
          "Reload the page that embeds it.",
        ],
        limit: "This works only when the timer belongs to an account. A timer saved while logged out is stored, but you cannot edit it. Make a new one and replace the code. Deleting a timer stops those pages from showing it. This site cannot list the outside pages that embedded it.",
        links: [{ href: "/dashboard/timers", label: "My counters" }],
      },
      {
        id: "email-link",
        question: "Can I use a countdown in an email?",
        lead: "Not as a live timer. The email copy is the fixed time and a link that opens the live timer.",
        body: "Mail apps do not run the seconds. This site does not provide an animated countdown GIF, and the email link is not that GIF. Use the script or iframe on a web page when the seconds need to move.",
        links: [{ href: "/help", label: "How to embed" }],
      },
    ],
  },
  {
    id: "customization",
    title: "Customization & Display",
    summary: "Colors, layout, units, and where the timer can sit.",
    items: [
      {
        id: "customize-appearance",
        question: "Can I customize the appearance of my countdown?",
        lead: "Yes. You can set colors, a font, the size, the corners, and the background before you save.",
        points: [
          "Colors: background, name, digits, last unit, border, and button.",
          "Fonts: System, Serif, Mono, or Rounded. You cannot upload a font file.",
          "Size: width, height, and padding in pixels or percent.",
          "Corners: square, small, medium, or large.",
          "Background presets are included. Your own image requires Lifetime.",
        ],
        limit: "A background image must be a JPEG, PNG, WebP, or GIF under 4 MB. It is stored as a still image. Lifetime is a one-time $19 payment on the account.",
        links: [{ href: "/pricing", label: "Pricing" }],
      },
      {
        id: "change-layout",
        question: "Can I change the countdown layout?",
        lead: "Yes. Layout is Horizontal or Vertical.",
        body: "The countdown opens on Minimal with the white background. Choose that style and None again to get the same colors. Minimal, Modern, Dark, Elegant, E-commerce, Circles, Text, and Banner are on countdown and count up. A countdown also offers Sale, Product Launch, Webinar, Event, and Holiday. A preset sets the type and the digit colors, including the last unit. On a countdown it can also set the ending and the button. The date, time, and time zone stay. The background stays too, unless the digits would be hard to see. Dark, Product Launch, Holiday, and Banner then select a background that keeps them readable. Choosing a background before a style selects a readable style instead. After a style is chosen, a later background choice stays, and you can change that background afterward.",
      },
      {
        id: "transparent-background",
        question: "Can I make my countdown background transparent?",
        lead: "Yes. Turn on Transparent background color in Appearance. That makes the background color transparent.",
        limit: "A selected background preset or an uploaded image can still paint behind the digits. Choose a plain background, and turn the preset off, if the page behind the timer should show through. Check the preview on a colored section before you publish.",
      },
      {
        id: "hide-units",
        question: "Can I hide days, hours, minutes, or seconds?",
        lead: "Yes. More settings has a checkbox for years, months, days, hours, minutes, and seconds.",
        body: "Time from a hidden unit is carried into the next smaller unit that is still on. You can also change the language of the unit names, or edit the words themselves.",
        limit: "Leave at least one unit on. If every unit is off, the timer has no numbers to show.",
      },
      {
        id: "mobile",
        question: "Does the countdown widget work on mobile devices?",
        lead: "Yes. It stays inside its column, and the type size follows the width.",
        body: "The builder can preview desktop, tablet, and phone widths, or a custom width. A button placed beside the timer wraps under it on a narrow column. On the published page, the timer uses the width of the block you pasted it into.",
        limit: "The numbers are not in a live region, so a screen reader is not asked to read them again every second.",
        links: [{ href: "/accessibility", label: "Accessibility" }],
      },
      {
        id: "website-banner",
        question: "Can I add a countdown to a website banner?",
        lead: "Yes. Banner is a wide style. Paste the same script or iframe into the banner block. It fills that block.",
        points: [
          "The Banner style is a wide look in the page. It is not a separate embed.",
          "The same script or iframe is used in a banner, a column, or a full-width section. The width follows the block.",
          "The iframe stays in the page. Raise the block height if the numbers are cut off.",
        ],
        limit: "A narrow banner shows smaller numbers. Check the phone preview before you publish.",
        links: [{ href: "#script-or-iframe", label: "Script and iframe" }],
      },
    ],
  },
  {
    id: "time-zones",
    title: "Time Zones & Countdown Behavior",
    summary: "One pinned moment, daylight saving, and what happens at zero.",
    items: [
      {
        id: "how-time-zone-works",
        question: "How does the countdown time zone work?",
        lead: "You pick one time zone, such as America/New_York. The date and time are read in that zone, then stored as one instant.",
        body: "The widget counts the gap between now and that instant. It does not read the visitor's device zone. A countdown set to 9:00 on 1 January 2027 in America/New_York is 9:00 in New York, not 9:00 in every city. London, Tokyo, and Sydney reach zero at that same instant. Their own clocks show different local times for it. The remaining time matches, because there is only one target.",
        links: [{ href: "/help/time-zones", label: "Time zone guide" }],
      },
      {
        id: "same-zero-moment",
        question: "Will visitors in different countries reach zero at the same time?",
        lead: "Yes. One saved time zone means one instant, so the countdown reaches zero together.",
        body: "Visitors still see different clock times on their own phones. The widget does not run a separate deadline of “9:00 in the visitor's city.” If two people look at the same moment, they see the same time remaining.",
        links: [{ href: "/help/time-zones", label: "Time zone guide" }],
      },
      {
        id: "local-vs-fixed",
        question: "What's the difference between local time and a fixed time zone?",
        lead: "This widget only uses the fixed time zone you choose. It does not offer a local-time mode.",
        body: "Fixed means every visitor counts toward the same instant. A local mode would count toward the same clock time on each visitor's own device, so New York and Tokyo would reach zero hours apart. That mode is not available. The note under the time zone says the zone is the one you chose, not the visitor's device zone.",
      },
      {
        id: "daylight-saving",
        question: "Does the countdown automatically adjust for daylight saving time?",
        lead: "Yes. The time zone is an IANA zone, so the offset includes daylight saving when that region uses it. You do not turn daylight saving on or off yourself.",
        points: [
          "If you pick a clock time that is skipped when daylight saving starts, the timer uses the next valid time.",
          "If you pick a clock time that happens twice when daylight saving ends, the timer uses the earlier one.",
          "A daily repeat uses that clock time in the zone you selected, including when daylight saving changes the length of the day.",
        ],
        links: [{ href: "/help/time-zones", label: "Time zone guide" }],
      },
      {
        id: "reaches-zero",
        question: "What happens when the countdown reaches zero?",
        lead: "You choose one ending: stay at zero, show a message, hide the timer, count up from that moment, or repeat.",
        body: "Refreshing the page keeps that result. A message can be up to 160 characters. There is no automatic jump to another website. A click-through link is separate: the timer and the button open it in a new tab only when someone clicks.",
        links: [{ href: "#recurring", label: "Repeating countdowns" }],
      },
      {
        id: "recurring",
        question: "Can I set a countdown for a recurring event?",
        lead: "Yes. Set On finish to Repeat, then choose every day, week, month, or year in the time zone you selected.",
        points: [
          "Week can use selected weekdays. If none are selected, it repeats every 7 days from the start date.",
          "A shorter month uses its last day. 29 February uses 28 February in a year that has no 29th.",
          "There is no pause between cycles.",
        ],
        limit: "Repeat is a cycle of one countdown. It is not a list of unrelated events, and it does not require Lifetime.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing, Accounts & Privacy",
    summary: "What is free, what an account is for, and what is counted.",
    items: [
      {
        id: "is-it-free",
        question: "Is the countdown widget free to use?",
        lead: "Making a timer, previewing it, and copying the script, iframe, or email link are free. The free embed shows a small countdownwidget.org link.",
        body: "Lifetime is one payment of $19, not a subscription. It removes that link on timers saved to the account, and it allows a background image upload. There is no monthly or yearly plan. Repeat, buttons, layouts, and the view and click totals stay available without Lifetime.",
        links: [{ href: "/pricing", label: "Pricing" }],
      },
      {
        id: "need-an-account",
        question: "Do I need to create an account?",
        lead: "No account is required to create a timer or to copy its embed. An account is required for other jobs, and those jobs are not the same thing.",
        points: [
          "Creating a timer and copying the script, iframe, or email link does not require an account.",
          "Editing that timer later, and seeing it under My counters, requires a free account. A timer saved while logged out cannot be edited afterward.",
          "A visitor who only sees the timer does not need an account.",
          "Buying Lifetime, removing the site link, and uploading a background image require an account. The image also requires Lifetime.",
        ],
        links: [
          { href: "/accounts/signup", label: "Create an account" },
          { href: "/pricing", label: "Pricing" },
        ],
      },
      {
        id: "without-signing-up",
        question: "Can I create a countdown without signing up?",
        lead: "Yes. Set the timer, choose Make countdown, and copy the code. You do not have to create an account first.",
        limit: "Copy the code before you close the page. A timer saved while logged out is stored under its letter code, but you cannot open it later to change the date or the colors.",
      },
      {
        id: "widget-limits",
        question: "Are there any limits on the number of countdown widgets?",
        lead: "You can make and embed as many timers as you want. There is no list of allowed websites.",
        body: "My counters shows the 100 most recently updated timers on the account. That is how many the list displays. Older timers can still be embedded. They are not deleted when they drop out of the list.",
      },
      {
        id: "traffic-limits",
        question: "Are there any limits on website traffic or views?",
        lead: "There is no view cap.",
        body: "Each timer keeps a view total and a button-click total. A view is counted at most once an hour in that browser when the timer page or embed loads. It is not a count of people who saw the timer on screen, and the same person can add more than one click.",
        links: [{ href: "/privacy", label: "Privacy" }],
      },
      {
        id: "visitor-data",
        question: "Does the countdown widget collect visitor data?",
        lead: "The timer keeps two running totals: views and button clicks. Those totals do not include the page address, an IP address, or a device id.",
        body: "The site that embeds the timer stores the last view time in that browser, and a closed top, bottom, or corner bar for that tab. Those keys are not sent here except the timer code on a view or a click. Timer view and click totals stay on this site. Pages on countdownwidget.org also load Microsoft Clarity for heatmaps and session replay. An account stores the email and a hash of the password, and the browser keeps a session cookie after login. A Lifetime purchase is taken by Stripe. This site stores the plan, the payment time, the amount, and the Stripe checkout id. It does not store the card number.",
        limit: "This page does not claim compliance with a particular privacy law.",
        links: [{ href: "/privacy", label: "Privacy" }],
      },
      {
        id: "remove-branding",
        question: "Can I remove the CountdownWidget branding?",
        lead: "The free embed shows a small countdownwidget.org link. Lifetime removes that link on timers saved to the account.",
        body: "Lifetime is one payment of $19. It is not a subscription. A Stripe refund removes Lifetime, the timers remain, and the link returns on embeds for that account. Lifetime does not apply to a timer that was saved while logged out.",
        links: [{ href: "/pricing", label: "Pricing" }],
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    summary: "When the timer is missing, late, or a different size.",
    items: [
      {
        id: "not-showing",
        question: "Why is my countdown widget not showing?",
        lead: "The usual cause is that the site removed the code, or the page is not published yet.",
        points: [
          "The host stripped the script. Paste the iframe into the HTML or embed block.",
          "The block is still a draft. Publish and open the public URL, not only the editor.",
          "The frame is too short. The iframe is 180 pixels tall. Raise the block height if the numbers are cut off.",
          "An old copy of the page is cached. Reload without cache.",
          "On Squarespace, Code blocks usually drop script tags. If the timer disappears between pages, turn off Ajax loading under Design when that setting is still there.",
        ],
        links: [{ href: "/help/troubleshooting", label: "Troubleshooting guide" }],
      },
      {
        id: "wrong-time",
        question: "Why is my countdown showing the wrong time?",
        lead: "Check the date, the clock time, and the time zone on the saved timer. The zone is the one you picked, not the visitor's.",
        body: "A daylight-saving gap uses the next valid time. A clock time that happens twice uses the earlier one. Visitors in other countries should still reach zero together. If their own wall clocks show a different hour, that is expected. Editing the saved timer updates embeds that already have the code. A timer you cannot edit was saved while logged out.",
        links: [{ href: "/help/time-zones", label: "Time zone guide" }],
      },
      {
        id: "not-updating",
        question: "Why is my countdown not updating?",
        lead: "The digits move in the browser after the timer loads. A date or color change is saved on this site. You do not paste a new snippet for that change.",
        points: [
          "The page may be showing a cached copy. Reload without cache.",
          "The embed script file can be cached for up to a day. The saved timer itself is loaded by its letter code.",
          "If you changed a draft and did not choose Make countdown or Save countdown, the embed still has the previous timer.",
          "The email copy does not run the seconds. It is the fixed time and a link.",
        ],
      },
      {
        id: "mobile-look",
        question: "Why does my countdown look different on mobile?",
        lead: "The timer stays inside the column, and the type size follows that width, so a narrow column shows smaller numbers.",
        body: "A button beside the timer wraps underneath on a narrow column. Hide a unit in More settings if the row feels tight. Check the phone preview in the builder before you publish. On the site, the timer uses the width of the block it sits in.",
      },
      {
        id: "website-builder",
        question: "Can I use the countdown widget with a website builder?",
        lead: "Yes, when the builder has a block that accepts an iframe or HTML. Paste the iframe if the builder removes script tags.",
        body: "Written steps exist for WordPress, Wix, Squarespace, Shopify, Webflow, and other builders on the help page. Count up, clock, and ticker use the same paste. Stopwatch and the on-page timer are not embeds.",
        limit: "The steps are paste instructions. They are not a test of every plan, theme, or version, and no live account on those builders was used to certify them.",
        links: [{ href: "/help", label: "Help" }],
      },
      {
        id: "contact-support",
        question: "How can I contact support?",
        lead: "Email hello@countdownwidget.org. There is no contact form, and the message is not stored on this site.",
        body: "Include the public page URL, whether you pasted the script or the iframe, the timer's letter code, the time zone, and what you see instead of the timer.",
        links: [
          { href: "/contact", label: "Contact" },
          { href: "mailto:hello@countdownwidget.org", label: "hello@countdownwidget.org" },
        ],
      },
    ],
  },
]

function searchable(item: Omit<FaqItem, "search">): string {
  return [item.question, item.lead, item.body, ...(item.steps ?? []), ...(item.points ?? []), item.limit, ...(item.links ?? []).map((link) => link.label)]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
}

export const faqCategories: FaqCategory[] = categories.map((category) => ({
  ...category,
  items: category.items.map((item) => ({ ...item, search: searchable(item) })),
}))

export function faqPlain(item: FaqItem): string {
  const parts = [item.lead]
  if (item.body) parts.push(item.body)
  if (item.steps?.length) parts.push(`Follow these steps: ${item.steps.map((step, index) => `${index + 1}. ${step}`).join(" ")}`)
  if (item.points?.length) parts.push(item.points.join(" "))
  if (item.limit) parts.push(item.limit)
  if (item.links?.length) parts.push(`Related: ${item.links.map((link) => link.label).join(", ")}.`)
  return parts.join(" ")
}

export const faqItems = faqCategories.flatMap((category) => category.items)

/** Questions shown on the homepage and mirrored in its FAQPage JSON-LD. */
export const homeFaq: { question: string; answer: string }[] = [
  {
    question: "What is a countdown timer for a website?",
    answer:
      "A countdown timer for a website shows the days, hours, minutes, and seconds remaining until one fixed moment. Set the date, clock time, and time zone in the builder above, then paste a script or an iframe into your page. Every visitor reaches zero together, because the timer counts toward one instant rather than each device's local clock.",
  },
  {
    question: "How do I embed a countdown timer in HTML?",
    answer:
      "Build the timer, choose Make countdown, and copy the script or iframe from Share and embed. Paste the script where the timer should appear in the body of your HTML page, or paste the iframe when the host removes script tags. The script loads /embed.js into a countdownwidget element; the iframe is 180 pixels tall and fills its column. Both load the saved timer, so a later edit updates the page without a new paste.",
  },
  {
    question: "Is this countdown widget free to use?",
    answer:
      "Yes. Making a countdown widget, previewing it, and copying the script, iframe, or email link are free, with no account and no view cap. The free embed keeps a small countdownwidget.org link. Lifetime is a one-time $19 payment (not a subscription) that removes that link from timers on your account and allows a background image upload.",
  },
  {
    question: "Do visitors in different countries reach zero at the same time?",
    answer:
      "Yes. The time zone you pick is pinned to one instant, so every visitor reaches zero together. A visitor in London, New York, or Tokyo may see a different clock time on their own device, but the remaining days, hours, minutes, and seconds match. This widget does not offer a local-time mode that gives each visitor a different deadline.",
  },
  {
    question: "Do I need an account to create a countdown timer?",
    answer:
      "No. You can set a date, preview the timer, save it, and copy the embed code without signing up. An account is needed to edit that timer later, see it under My counters, upload a background image, or buy Lifetime. Copy the code before you close the page if you saved a timer while logged out.",
  },
  {
    question: "Can I change a countdown after it is embedded on my site?",
    answer:
      "Yes, when the timer was saved to your account. Open it from My counters, change the date, time zone, colors, or ending, and save. Pages that already have the script or iframe load that saved timer, so no new snippet is needed. A timer saved while logged out cannot be edited afterward.",
  },
  {
    question: "Which website builders can use this countdown timer widget?",
    answer:
      "Any builder with a block that accepts an iframe or HTML can show the widget. Step-by-step guides cover WordPress, Shopify, Wix, Squarespace, Webflow, Elementor, Divi, Canva, Notion, Framer, Carrd, and Google Sites. Use the iframe when the editor removes script tags, then check the published page.",
  },
  {
    question: "Can an email show a live countdown?",
    answer:
      "No. Mail apps do not run the seconds, so the email copy is the fixed end time plus a link to the live timer on the web. This site does not provide an animated countdown GIF. Use the script or iframe on a web page when you need the numbers to move.",
  },
]

export const capabilities: { feature: string; status: string; note: string }[] = [
  { feature: "Script embed", status: "Supported", note: "Fills the block you paste it into. The width follows that block." },
  { feature: "iframe embed", status: "Supported", note: "Stays in the page. Use it when the site removes script tags." },
  { feature: "WordPress, Wix, Squarespace", status: "Paste steps", note: "Block names are on the help pages. Not a test of every theme or paid plan." },
  { feature: "Other site builders", status: "Paste steps", note: "Shopify, Webflow, and others are on the help page. Stopwatch and the on-page timer are not embeds." },
  { feature: "Fixed time zone", status: "Supported", note: "One zone you choose. Visitors reach zero at the same instant." },
  { feature: "Visitor's local time zone", status: "Not supported", note: "There is no mode that uses each visitor's device zone." },
  { feature: "Transparent background color", status: "Supported", note: "A preset or uploaded image can still show behind the digits." },
  { feature: "Layouts", status: "Supported", note: "Horizontal or vertical, plus style presets including Banner." },
  { feature: "Hide units", status: "Supported", note: "Years, months, days, hours, minutes, and seconds." },
  { feature: "Button", status: "Supported", note: "Needs button text and an http or https link. Not part of Lifetime." },
  { feature: "Repeat", status: "Supported", note: "Day, week, month, or year in the time zone you chose." },
  { feature: "When it reaches zero", status: "Supported", note: "Stay at zero, message, hide, count up, or repeat. No automatic redirect." },
  { feature: "Email", status: "Link only", note: "Fixed time and a link. Not a live timer and not an animated GIF." },
  { feature: "Visitor totals", status: "Views and clicks", note: "No page address, IP, or device id. Site pages also use Microsoft Clarity." },
  { feature: "countdownwidget.org link", status: "On the free embed", note: "Lifetime, one payment of $19, removes it on timers saved to that account." },
  { feature: "Account to create or copy", status: "Not required", note: "Editing later requires the account that saved the timer." },
]
