"use client"

export function DeleteCounter({
  id,
  name,
  action,
}: {
  id: string
  name: string
  action: (formData: FormData) => void | Promise<void>
}) {
  return (
    <form
      action={action}
      className="inline"
      onSubmit={(event) => {
        const label = name.trim() || "this timer"
        if (!window.confirm(`Delete “${label}”? This cannot be undone.`)) event.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="hover:underline">
        Delete
      </button>
    </form>
  )
}
