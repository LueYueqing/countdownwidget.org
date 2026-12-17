import { redirect } from "next/navigation"

export const metadata = { title: "Change password" }

export default async function Page() {
  redirect("/dashboard/password")
}
