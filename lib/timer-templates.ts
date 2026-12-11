import type { BuilderKind, WidgetConfig } from "@/lib/widget"

export type ThemePreset = {
  id: string
  label: string
  kinds: Array<"countdown" | "countup">
  patch: Partial<WidgetConfig>
  stage?: string
}

const BOTH = ["countdown", "countup"] as const

export const THEMES: ThemePreset[] = [
  {
    id: "minimal",
    label: "Minimal",
    kinds: [...BOTH],
    patch: {
      skin: "classic",
      font: "system",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#e10600",
      borderColor: "#e5e5e5",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
  {
    id: "modern",
    label: "Modern",
    kinds: [...BOTH],
    patch: {
      skin: "tabs",
      font: "system",
      digitColor: "#18181b",
      nameColor: "#3f3f46",
      lastColor: "#4f46e5",
      borderColor: "#e4e4e7",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
  {
    id: "dark",
    label: "Dark",
    kinds: [...BOTH],
    stage: "stars",
    patch: {
      skin: "rings",
      font: "system",
      digitColor: "#fafafa",
      nameColor: "#d4d4d8",
      lastColor: "#fde68a",
      borderColor: "#3f3f46",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
  {
    id: "elegant",
    label: "Elegant",
    kinds: [...BOTH],
    patch: {
      skin: "outline",
      font: "serif",
      digitColor: "#3f2a1d",
      nameColor: "#7c5b4a",
      lastColor: "#9f1239",
      borderColor: "#e7e5e4",
      borderWidth: 0,
      radius: 8,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "Learn More",
      buttonPlace: "below",
      buttonColor: "#3f2a1d",
      buttonTextColor: "#ffffff",
    },
  },
  {
    id: "shop",
    label: "E-commerce",
    kinds: [...BOTH],
    patch: {
      skin: "cards",
      font: "system",
      digitColor: "#111827",
      nameColor: "#374151",
      lastColor: "#e10600",
      borderColor: "#e5e7eb",
      borderWidth: 1,
      radius: 12,
      finish: "stop",
      endMessage: "This offer has ended.",
      button: "Shop Now",
      buttonPlace: "below",
      buttonColor: "#e10600",
      buttonTextColor: "#ffffff",
    },
  },
  {
    id: "sale",
    label: "Sale",
    kinds: ["countdown"],
    patch: {
      skin: "cards",
      font: "system",
      digitColor: "#111827",
      nameColor: "#374151",
      lastColor: "#e10600",
      borderColor: "#e5e7eb",
      borderWidth: 1,
      radius: 12,
      finish: "stop",
      endMessage: "This sale has ended.",
      button: "Shop Now",
      buttonPlace: "below",
      buttonColor: "#e10600",
      buttonTextColor: "#ffffff",
    },
  },
  {
    id: "launch",
    label: "Product Launch",
    kinds: ["countdown"],
    stage: "launch",
    patch: {
      skin: "classic",
      font: "system",
      digitColor: "#f8fafc",
      nameColor: "#cbd5e1",
      lastColor: "#38bdf8",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "It is live.",
      button: "Get Started",
      buttonPlace: "below",
      buttonColor: "#38bdf8",
      buttonTextColor: "#0f172a",
    },
  },
  {
    id: "webinar",
    label: "Webinar",
    kinds: ["countdown"],
    patch: {
      skin: "horizontal",
      font: "system",
      digitColor: "#1e3a8a",
      nameColor: "#1d4ed8",
      lastColor: "#1d4ed8",
      borderWidth: 0,
      radius: 12,
      finish: "message",
      endMessage: "This webinar has started.",
      button: "Register Now",
      buttonPlace: "beside",
      buttonColor: "#1d4ed8",
      buttonTextColor: "#ffffff",
    },
  },
  {
    id: "event",
    label: "Event",
    kinds: ["countdown"],
    patch: {
      skin: "classic",
      font: "serif",
      digitColor: "#3f2a1d",
      nameColor: "#7c5b4a",
      lastColor: "#9f1239",
      borderWidth: 0,
      radius: 8,
      finish: "stop",
      endMessage: "This event has started.",
      button: "Learn More",
      buttonPlace: "below",
      buttonColor: "#3f2a1d",
      buttonTextColor: "#ffffff",
    },
  },
  {
    id: "holiday",
    label: "Holiday",
    kinds: ["countdown"],
    stage: "holidays",
    patch: {
      skin: "cards",
      font: "rounded",
      digitColor: "#f0fdf4",
      nameColor: "#bbf7d0",
      lastColor: "#fecaca",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "The holiday countdown has ended.",
      button: "",
      buttonPlace: "below",
    },
  },
  {
    id: "circles",
    label: "Circles",
    kinds: [...BOTH],
    patch: {
      skin: "circles",
      font: "system",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#e10600",
      borderColor: "#e5e5e5",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
  {
    id: "text",
    label: "Text",
    kinds: [...BOTH],
    patch: {
      skin: "text",
      font: "system",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#e10600",
      borderColor: "#e5e5e5",
      borderWidth: 0,
      radius: 16,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
  {
    id: "banner",
    label: "Banner",
    kinds: [...BOTH],
    stage: "stars",
    patch: {
      skin: "banner",
      font: "system",
      digitColor: "#ffffff",
      nameColor: "#e5e7eb",
      lastColor: "#fbbf24",
      borderColor: "#111827",
      borderWidth: 0,
      radius: 0,
      finish: "stop",
      endMessage: "This countdown has ended.",
      button: "",
      buttonPlace: "below",
      buttonColor: "",
      buttonTextColor: "",
    },
  },
]

const BACKGROUND_KEYS = ["background", "backgroundColor", "photo", "transparent"] as const

export const DEFAULT_STYLE_ID = "minimal"
export const DEFAULT_BACKGROUND_ID = "none"
export const DEFAULT_BACKGROUND_COLOR = "#ffffff"

export function stylePreset(patch: Partial<WidgetConfig>): Partial<WidgetConfig> {
  const next = { ...patch }
  for (const key of BACKGROUND_KEYS) delete next[key]
  return next
}

function channel(hex: string, shift: number): number {
  const value = Number.parseInt(hex.slice(1), 16)
  if (!Number.isFinite(value)) return 0
  const raw = (value >> shift) & 255
  const amount = raw / 255
  return amount <= 0.03928 ? amount / 12.92 : ((amount + 0.055) / 1.055) ** 2.4
}

export function readableInk(ink: string, paper: string): boolean {
  const left = 0.2126 * channel(ink, 16) + 0.7152 * channel(ink, 8) + 0.0722 * channel(ink, 0)
  const right = 0.2126 * channel(paper, 16) + 0.7152 * channel(paper, 8) + 0.0722 * channel(paper, 0)
  const lighter = Math.max(left, right)
  const darker = Math.min(left, right)
  return (lighter + 0.05) / (darker + 0.05) >= 3
}

export function styleForBackdrop(kind: BuilderKind, backgroundId: string, paper: string): ThemePreset | null {
  const readable = themesFor(kind).filter((theme) => {
    const ink = theme.patch.digitColor
    return Boolean(ink && readableInk(ink, paper))
  })
  if (readable.length === 0) return null
  return readable.find((theme) => theme.stage === backgroundId) ?? readable.find((theme) => !theme.stage) ?? readable[0]
}

export function styleSelection(theme: ThemePreset, paper: string, keepBackground: boolean): Partial<WidgetConfig> {
  const next = stylePreset(theme.patch)
  const ink = next.digitColor
  if (keepBackground || !ink || readableInk(ink, paper)) return next
  const stage = theme.stage ?? DEFAULT_BACKGROUND_ID
  return {
    ...next,
    background: stage,
    photo: null,
    transparent: false,
    ...(stage === DEFAULT_BACKGROUND_ID ? { backgroundColor: DEFAULT_BACKGROUND_COLOR } : {}),
  }
}

export function defaultAppearance(): Pick<
  WidgetConfig,
  | "font"
  | "skin"
  | "nameColor"
  | "digitColor"
  | "lastColor"
  | "borderColor"
  | "borderWidth"
  | "radius"
  | "finish"
  | "endMessage"
  | "button"
  | "buttonPlace"
  | "buttonColor"
  | "buttonTextColor"
  | "background"
  | "backgroundColor"
  | "transparent"
  | "photo"
> {
  const theme = THEMES.find((item) => item.id === DEFAULT_STYLE_ID)
  const patch = stylePreset(theme?.patch ?? {})
  return {
    font: patch.font ?? "system",
    skin: patch.skin ?? "classic",
    nameColor: patch.nameColor ?? "#525252",
    digitColor: patch.digitColor ?? "#171717",
    lastColor: patch.lastColor ?? "#e10600",
    borderColor: patch.borderColor ?? "#e5e5e5",
    borderWidth: patch.borderWidth ?? 0,
    radius: patch.radius ?? 16,
    finish: patch.finish ?? "stop",
    endMessage: patch.endMessage ?? "This countdown has ended.",
    button: patch.button ?? "",
    buttonPlace: patch.buttonPlace ?? "below",
    buttonColor: patch.buttonColor ?? "",
    buttonTextColor: patch.buttonTextColor ?? "",
    background: DEFAULT_BACKGROUND_ID,
    backgroundColor: DEFAULT_BACKGROUND_COLOR,
    transparent: false,
    photo: null,
  }
}

const SCENE_KEYS = [
  "skin",
  "font",
  "digitColor",
  "nameColor",
  "lastColor",
  "borderColor",
  "borderWidth",
  "radius",
  "finish",
  "endMessage",
  "button",
  "buttonPlace",
  "buttonColor",
  "buttonTextColor",
] as const

export function activeThemeId(config: WidgetConfig): string | null {
  const found = themesFor(config.kind).find((theme) =>
    SCENE_KEYS.every((key) => theme.patch[key] === undefined || theme.patch[key] === config[key]),
  )
  return found?.id ?? null
}

export function themesFor(kind: BuilderKind): ThemePreset[] {
  if (kind !== "countdown" && kind !== "countup") return []
  return THEMES.filter((theme) => theme.kinds.includes(kind))
}
