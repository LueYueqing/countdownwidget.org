import { redirect } from "next/navigation"

export const metadata = { title: "My counters" }

export default async function Page() {
  redirect("/dashboard/timers")
}
