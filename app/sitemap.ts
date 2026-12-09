import type { MetadataRoute } from "next"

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
