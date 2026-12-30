import type { MetadataRoute } from "next"
import { helpGuides } from "@/lib/help-guides"

const paths = [
  "/",
  "/countup",
  "/clock",
  "/ticker",
  "/stopwatch",
  "/timer",
  "/pricing",
  "/help",
  "/help/time-zones",
  "/help/troubleshooting",
  "/faq",
  ...helpGuides.map((guide) => `/help/${guide.id}`),
  "/contact",
  "/terms",
  "/privacy",
  "/accessibility",
  "/api",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return paths.map((path) => ({
    url: `https://countdownwidget.org${path}`,
    lastModified,
  }))
}
