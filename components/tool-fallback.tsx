export function ToolFallback({ full = false }: { full?: boolean }) {
  if (full) {
    return <div className="min-h-[calc(100svh-4rem)] w-full bg-muted/40" aria-hidden="true" />
  }
  return (
    <div className="grid lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[minmax(17rem,24rem)_minmax(0,1fr)_minmax(17rem,24rem)]" aria-hidden="true">
      <div className="order-1 min-h-80 bg-muted lg:min-h-0" />
      <div className="order-3 min-h-64 bg-muted/70 lg:order-2 lg:min-h-[calc(100svh-7.5rem)]" />
      <div className="order-2 min-h-80 bg-muted lg:order-3 lg:min-h-0" />
    </div>
  )
}
