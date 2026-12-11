"use client"

import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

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
        if (!window.confirm(`Delete “${label}”? Pages that already embedded it are not listed here. They will stop showing this timer. This cannot be undone.`)) event.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" className="h-10 w-full justify-center sm:h-7 sm:w-auto sm:justify-start">
        <Trash2 data-icon="inline-start" />
        Delete
      </Button>
    </form>
  )
}
