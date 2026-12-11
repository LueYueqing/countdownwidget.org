import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const root = path.resolve(import.meta.dirname, "..")
const blue = "#2b7fff"
const ink = "#18181b"
const muted = "#71717a"
const line = "#e4e4e7"
const panel = "#fafafa"
const code = `<iframe src="https://countdownwidget.org/embed/kmnqw" title="Countdown" style="border:0; width:100%; height:180px"></iframe>`

function esc(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
}

function wrap(value, size) {
  const words = value.split(" ")
  const lines = []
  let current = ""
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length > size && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

function chrome(title, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="640" viewBox="0 0 1040 640">
  <rect width="1040" height="640" fill="#f4f4f5"/>
  <rect x="32" y="28" width="976" height="584" rx="18" fill="#ffffff" stroke="${line}"/>
  <rect x="32" y="28" width="976" height="52" rx="18" fill="${panel}"/>
  <rect x="32" y="62" width="976" height="18" fill="${panel}"/>
  <circle cx="60" cy="54" r="6" fill="#d4d4d8"/>
  <circle cx="80" cy="54" r="6" fill="#d4d4d8"/>
  <circle cx="100" cy="54" r="6" fill="#d4d4d8"/>
  <text x="520" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="${ink}">${esc(title)}</text>
  <line x1="32" y1="80" x2="1008" y2="80" stroke="${line}"/>
  ${body}
</svg>`
}

function codePanel(x, y, width, text, size) {
  const lines = wrap(text, Math.max(20, Math.floor((width - 72) / (size * 0.62))))
  const lineH = Math.round(size * 1.6)
  const height = 20 + lines.length * lineH
  const rows = lines
    .map(
      (row, index) =>
        `<text x="${x + 16}" y="${y + 24 + index * lineH}" font-family="Consolas, Courier New, monospace" font-size="${size}" fill="${ink}">${esc(row)}</text>`,
    )
    .join("")
  const iconX = x + width - 30
  const iconY = y + 8
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="8" fill="#ffffff" stroke="${line}"/>
    <rect x="${iconX}" y="${iconY}" width="18" height="18" rx="4" fill="#ffffff" stroke="${line}"/>
    <rect x="${iconX + 5}" y="${iconY + 6}" width="7" height="7" fill="none" stroke="${muted}" stroke-width="1.2"/>
    <rect x="${iconX + 8}" y="${iconY + 4}" width="7" height="7" fill="#ffffff" stroke="${muted}" stroke-width="1.2"/>
    ${rows}`
}

function editor({ title, nav, active, kicker, control, pasted, button }) {
  const items = nav
    .map((label, index) => {
      const y = 112 + index * 48
      const on = label === active
      return `<rect x="56" y="${y}" width="220" height="40" rx="8" fill="${on ? ink : "transparent"}"/>
        <text x="72" y="${y + 26}" font-family="Arial, sans-serif" font-size="16" fill="${on ? "#ffffff" : "#3f3f46"}">${esc(label)}</text>`
    })
    .join("")
  const pickWidth = Math.min(656, Math.max(420, control.length * 13 + 48))
  const snippet = pasted || String(control).startsWith("http")
  const field = snippet
    ? `<text x="312" y="132" font-family="Arial, sans-serif" font-size="14" fill="${blue}">${esc(kicker)}</text>
      ${codePanel(312, 148, 656, pasted ? code : control, 16)}`
    : `<text x="312" y="148" font-family="Arial, sans-serif" font-size="14" fill="${blue}">${esc(kicker)}</text>
      <rect x="312" y="168" width="${pickWidth}" height="64" rx="12" fill="#ffffff" stroke="${blue}" stroke-width="3"/>
      <text x="332" y="208" font-family="Arial, sans-serif" font-size="22" fill="${ink}">${esc(control)}</text>`
  const action = button
    ? `<rect x="808" y="520" width="160" height="44" rx="8" fill="${ink}"/>
      <text x="888" y="548" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#ffffff">${esc(button)}</text>`
    : ""
  return chrome(title, `${items}${field}${action}`)
}

function share() {
  return chrome(
    "Share and embed",
    `<rect x="64" y="120" width="120" height="40" rx="8" fill="#ffffff" stroke="${line}"/>
    <text x="124" y="146" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="${muted}">Script</text>
    <rect x="196" y="120" width="120" height="40" rx="8" fill="${ink}"/>
    <text x="256" y="146" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#ffffff">iframe</text>
    <text x="64" y="204" font-family="Arial, sans-serif" font-size="15" fill="${blue}">Copy this iframe. Replace kmnqw with your timer code.</text>
    ${codePanel(64, 220, 912, code, 18)}`,
  )
}

function result() {
  const units = [
    ["14", "DAYS"],
    ["06", "HOURS"],
    ["23", "MINUTES"],
    ["41", "SECONDS"],
  ]
  const cells = units
    .map(([value, label], index) => {
      const x = 96 + index * 230
      return `<text x="${x}" y="360" font-family="Arial, sans-serif" font-size="54" font-weight="700" fill="${ink}">${value}</text>
        <text x="${x}" y="400" font-family="Arial, sans-serif" font-size="14" letter-spacing="1.5" fill="${muted}">${label}</text>`
    })
    .join("")
  return chrome(
    "Published page",
    `<text x="80" y="150" font-family="Arial, sans-serif" font-size="28" fill="${ink}">Sale ends Friday</text>
    <text x="80" y="188" font-family="Arial, sans-serif" font-size="16" fill="${muted}">The timer sits in the column where you pasted the iframe.</text>
    <rect x="64" y="230" width="912" height="220" rx="16" fill="#f8fafc" stroke="${line}"/>
    ${cells}
    <text x="80" y="500" font-family="Arial, sans-serif" font-size="14" fill="${muted}">countdownwidget.org</text>`,
  )
}

const editors = [
  ["canva/embed.png", "Canva website", ["Website", "Apps", "Embed"], "Embed", "Paste the embed URL", "https://countdownwidget.org/embed/kmnqw", false, "Add"],
  ["wordpress/block.png", "WordPress editor", ["Pages", "Posts", "Appearance"], "Pages", "Add a block", "Custom HTML", false, ""],
  ["wordpress/paste.png", "WordPress editor", ["Pages", "Posts", "Appearance"], "Pages", "Paste into Custom HTML", "", true, "Update"],
  ["wordpress/widgets.png", "WordPress widgets", ["Appearance", "Widgets", "Custom HTML"], "Widgets", "Sidebar widget", "", true, "Update"],
  ["shopify/product.png", "Shopify admin", ["Products", "Pages", "Blog posts"], "Products", "Description, then Show HTML", "", true, "Save"],
  ["shopify/theme.png", "Shopify theme editor", ["Online Store", "Themes", "Customize"], "Customize", "Custom Liquid block", "", true, "Save"],
  ["squarespace/code.png", "Squarespace editor", ["Pages", "Edit", "Code"], "Edit", "Code block", "", true, "Save"],
  ["wix/iframe.png", "Wix editor", ["Edit Site", "Add", "Embed Code"], "Embed Code", "HTML iframe", "", true, "Publish"],
  ["weebly/embed.png", "Weebly editor", ["Edit Site", "Add", "Embed Code"], "Embed Code", "Embed Code element", "", true, "Publish"],
  ["drupal/source.png", "Drupal editor", ["Content", "Add content", "Source"], "Source", "Text format: Full HTML", "", true, "Save"],
  ["webflow/embed.png", "Webflow Designer", ["Designer", "Add", "Embed"], "Embed", "Embed element", "", true, "Publish"],
  ["jimdo/html.png", "Jimdo editor", ["Edit website", "Add element", "Widget / HTML"], "Widget / HTML", "Widget / HTML", "", true, "Save"],
  ["blogger/post.png", "Blogger post", ["Posts", "Edit", "HTML view"], "HTML view", "HTML view of the post", "", true, "Update"],
  ["blogger/gadget.png", "Blogger layout", ["Layout", "Add a Gadget", "HTML/JavaScript"], "Add a Gadget", "HTML/JavaScript gadget", "", true, "Save"],
  ["tumblr/post.png", "Tumblr post", ["Text", "HTML", "Preview"], "HTML", "HTML view of the text post", "", true, "Post"],
  ["html/page.png", "HTML file", ["index.html", "body", "timer"], "timer", "Paste where the timer should appear", "", true, ""],
  ["elementor/html.png", "Elementor", ["Edit with Elementor", "HTML widget", "Update"], "HTML widget", "HTML widget", "", true, "Update"],
  ["divi/code.png", "Divi builder", ["Divi builder", "Row", "Code"], "Code", "Code module", "", true, "Save"],
  ["notion/embed.png", "Notion", ["Page", "/embed", "Paste URL"], "Paste URL", "Embed the timer address", "https://countdownwidget.org/embed/kmnqw", false, "Embed"],
  ["framer/embed.png", "Framer", ["Canvas", "Embed", "Publish"], "Embed", "Embed component", "", true, "Publish"],
  ["carrd/embed.png", "Carrd", ["Add", "Embed", "Code"], "Embed", "Embed element, code", "", true, "Publish"],
  ["google-sites/embed.png", "Google Sites", ["Insert", "Embed", "Embed code"], "Embed", "Embed code", "", true, "Publish"],
]

const files = [
  ["share.png", share()],
  ["result.png", result()],
  ...editors.map(([file, title, nav, active, kicker, control, pasted, button]) => [
    file,
    editor({ title, nav, active, kicker, control, pasted, button }),
  ]),
]

for (const [file, svg] of files) {
  const target = path.join(root, "public", "help", file)
  await mkdir(path.dirname(target), { recursive: true })
  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  await writeFile(target, png)
  console.log(file, png.length)
}
