export function PageHeading({ title, lede }: { title: string; lede: string }) {
  return (
    <div className="mb-6 max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{lede}</p>
    </div>
  )
}
