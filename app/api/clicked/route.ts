import { noteTimerClicked } from "@/lib/counters"

export async function POST(request: Request) {
  let id = ""
  try {
    const text = await request.text()
    const body = JSON.parse(text) as { id?: unknown }
    id = typeof body.id === "string" ? body.id : ""
  } catch {
    return new Response(null, { status: 400 })
  }
  if (!/^[a-z]{5,7}$/.test(id) && !/^\d{1,18}$/.test(id)) return new Response(null, { status: 400 })
  try {
    await noteTimerClicked(id)
  } catch {
    return new Response(null, { status: 204 })
  }
  return new Response(null, { status: 204 })
}
