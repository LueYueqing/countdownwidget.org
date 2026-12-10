import { NextResponse } from "next/server"
import { uploadBackground } from "@/lib/background-upload"
import { userHasLifetime } from "@/lib/billing"
import { currentSession } from "@/lib/session"

const MAX_BYTES = 4 * 1024 * 1024
const TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"])

export async function POST(request: Request) {
  const session = await currentSession()
  if (!session) return NextResponse.json({ error: "Log in to upload a background image." }, { status: 401 })
  if (!(await userHasLifetime(session.id))) {
    return NextResponse.json({ error: "A custom background image is included with Lifetime." }, { status: 402 })
  }

  const form = await request.formData()
  const file = form.get("file")
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose an image file." }, { status: 400 })
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Use an image under 4 MB." }, { status: 400 })
  if (!TYPES.has(file.type)) return NextResponse.json({ error: "Use a JPEG, PNG, or WebP image." }, { status: 400 })

  const width = Number(form.get("width"))
  const height = Number(form.get("height"))
  try {
    const photo = await uploadBackground(Buffer.from(await file.arrayBuffer()), width, height)
    return NextResponse.json({ photo })
  } catch (error) {
    const unconfigured = error instanceof Error && error.message === "unconfigured"
    if (!unconfigured) console.error("[background] upload failed")
    return NextResponse.json(
      { error: unconfigured ? "Image upload is not configured." : "Could not upload this image." },
      { status: unconfigured ? 503 : 400 },
    )
  }
}
