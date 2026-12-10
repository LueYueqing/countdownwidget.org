import type { BuilderKind, WidgetConfig } from "@/lib/widget"

export type SavedLook = {
  id: string
  name: string
  patch: Partial<WidgetConfig>
}

const KEPT = [
  "date",
  "time",
  "timezone",
  "name",
  "href",
  "photo",
] as const

export function stylePatch(config: WidgetConfig): Partial<WidgetConfig> {
  const patch = structuredClone(config) as Partial<WidgetConfig>
  delete patch.kind
  for (const key of KEPT) delete patch[key]
  return patch
}

export type ThemePreset = {
  id: string
  label: string
  kinds: Array<"countdown" | "countup">
  patch: Partial<WidgetConfig>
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#ffffff",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#171717",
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#f4f4f5",
      digitColor: "#18181b",
      nameColor: "#3f3f46",
      lastColor: "#18181b",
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
    patch: {
      skin: "rings",
      font: "system",
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#18181b",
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#faf7f2",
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#ffffff",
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
      background: "none",
      transparent: false,
      backgroundColor: "#ffffff",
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
    patch: {
      skin: "classic",
      font: "system",
      background: "none",
      transparent: false,
      backgroundColor: "#0f172a",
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
      background: "none",
      transparent: false,
      backgroundColor: "#eff6ff",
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
      background: "none",
      transparent: false,
      backgroundColor: "#faf7f2",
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
    patch: {
      skin: "cards",
      font: "rounded",
      background: "none",
      transparent: false,
      backgroundColor: "#14532d",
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#ffffff",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#171717",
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
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#ffffff",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#171717",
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
    patch: {
      skin: "banner",
      font: "system",
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: "#111827",
      digitColor: "#ffffff",
      nameColor: "#e5e7eb",
      lastColor: "#ffffff",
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

export function stylePreset(patch: Partial<WidgetConfig>): Partial<WidgetConfig> {
  const next = { ...patch }
  for (const key of BACKGROUND_KEYS) delete next[key]
  return next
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
