import { redirect } from "next/navigation"

export const metadata = { title: "Change password" }

export default function Page() {
  redirect("/dashboard/password")
}
