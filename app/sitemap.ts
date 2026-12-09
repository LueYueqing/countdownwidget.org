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
  "/my",
  "/accounts/login",
  "/accounts/signup",
  "/info/help",
  ...helpGuides.map((guide) => `/info/help/${guide.id}`),
  "/info/contact",
  "/info/tos",
  "/info/privacy",
  "/info/accessibility",
  "/api",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `https://countdownwidget.org${path}`,
  }))
}
