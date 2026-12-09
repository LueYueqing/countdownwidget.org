import { Suspense } from "react"
import { EmbedFrame } from "@/components/embed-frame"

export const metadata = {
  title: "Embed",
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <EmbedFrame />
    </Suspense>
  )
}
