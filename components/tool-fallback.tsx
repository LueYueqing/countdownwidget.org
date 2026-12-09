export function ToolFallback() {
  return (
    <div className="grid gap-6" aria-hidden="true">
      <div className="min-h-[calc(100svh-9rem)] bg-muted" />
      <div className="grid gap-6 px-6 lg:grid-cols-2">
        <div className="h-80 rounded-xl bg-muted" />
        <div className="h-80 rounded-xl bg-muted" />
      </div>
    </div>
  )
}
