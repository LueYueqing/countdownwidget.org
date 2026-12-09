export const metadata = { title: "Change password" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Change password</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        This site does not store a password. The login is an email and a display name kept in this browser, so there is nothing to change here. Log out from the menu when you want to clear that session.
      </p>
    </article>
  )
}
