export const PHOTO_WIDTHS = [480, 960, 1440] as const

export type PhotoWidth = (typeof PHOTO_WIDTHS)[number]

export type BackgroundPhoto = Partial<Record<PhotoWidth, string>>

export function cdnBase(): string {
  return (process.env.CDN_BASE_URL || "").replace(/\/$/, "")
}

export function sanitizePhoto(input: unknown): BackgroundPhoto | null {
  const base = cdnBase()
  if (!base || !input || typeof input !== "object" || Array.isArray(input)) return null
  const raw = input as Record<string, unknown>
  const photo: BackgroundPhoto = {}
  for (const width of PHOTO_WIDTHS) {
    const value = raw[String(width)]
    if (typeof value === "string" && ownPhotoUrl(value, base)) photo[width] = value
  }
  return Object.keys(photo).length ? photo : null
}

export function photoSources(photo: BackgroundPhoto | null): { src: string; srcSet: string } | null {
  if (!photo) return null
  const entries = PHOTO_WIDTHS.flatMap((width) => {
    const url = photo[width]
    return url ? [[url, width] as const] : []
  })
  if (!entries.length) return null
  return {
    src: entries[Math.min(1, entries.length - 1)][0],
    srcSet: entries.map(([url, width]) => `${url} ${width}w`).join(", "),
  }
}

function ownPhotoUrl(value: string, base: string): boolean {
  try {
    const url = new URL(value)
    if (url.search || url.hash) return false
    if (url.href !== value) return false
    return value.startsWith(`${base}/countdownwidget/backgrounds/`) && url.pathname.endsWith(".webp")
  } catch {
    return false
  }
}
