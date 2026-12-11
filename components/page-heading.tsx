export function PageHeading({ title, lede }: { title: string; lede: string }) {
  return (
    <div className="w-full px-4 pt-4 text-center sm:px-6 sm:pt-6">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{lede}</p>
    </div>
  )
}
