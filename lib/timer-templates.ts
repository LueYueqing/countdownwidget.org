import type { WidgetConfig } from "@/lib/widget"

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

export const OFFICIAL_LOOKS: SavedLook[] = [
  {
    id: "sale",
    name: "Sale",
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
    name: "Product Launch",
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
    name: "Webinar",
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
    name: "Event",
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
    name: "Holiday",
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
    id: "minimal",
    name: "Minimal",
    patch: {
      skin: "classic",
      font: "system",
      background: "none",
      transparent: false,
      backgroundColor: "#ffffff",
      digitColor: "#171717",
      nameColor: "#525252",
      lastColor: "#171717",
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
]
