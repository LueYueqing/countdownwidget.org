export function ToolFallback({ full = false }: { full?: boolean }) {
  if (full) {
    return <div className="min-h-[calc(100svh-4rem)] w-full bg-muted/40" aria-hidden="true" />
  }
  return (
    <div className="grid lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[minmax(17rem,24rem)_minmax(0,1fr)_minmax(17rem,24rem)]" aria-hidden="true">
      <div className="min-h-80 bg-muted lg:min-h-0" />
      <div className="min-h-[calc(100svh-7.5rem)] bg-muted/70" />
      <div className="min-h-80 bg-muted lg:min-h-0" />
    </div>
  )
}
