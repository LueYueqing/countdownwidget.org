import { NextResponse } from "next/server"
import { confirmEmail } from "@/lib/users"

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || ""
  const ok = token ? await confirmEmail(token) : false
  const dest = new URL(ok ? "/accounts/verified" : "/accounts/verified?error=1", request.url)
  return NextResponse.redirect(dest)
}
