import { redirect } from "next/navigation"

export const metadata = { title: "My counters" }

export default function Page() {
  redirect("/dashboard/timers")
}
