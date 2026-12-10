import Link from "next/link"
import { Copy, ExternalLink, Pencil } from "lucide-react"
import { DeleteCounter } from "@/components/delete-counter"
import { LastShown } from "@/components/last-shown"
import { Button } from "@/components/ui/button"
import { cloneCounter, removeCounter } from "@/lib/counter-actions"
import type { MadeTimer } from "@/lib/counters"
import { toolPath } from "@/lib/widget"

export function MyCounters({ session, counters }: { session: { email: string } | null; counters: MadeTimer[] }) {
  if (!session) {
    return (
      <div className="mx-auto w-full max-w-xl px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Log in to see the timers you made.</p>
        <Button className="mt-4" render={<Link href="/accounts/login?next=/my" />}>
          Log in
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
      <p className="mt-2 text-sm text-muted-foreground">Timers made while you were logged in as {session.email}.</p>
      {counters.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No timers yet. Open a tool and choose Make countdown.</p>
      ) : (
        <ul className="mt-6 divide-y">
          {counters.map((counter) => (
            <li key={counter.publicId} className="py-3">
              <Link href={counter.path} className="font-medium hover:underline">
                {counter.name}
              </Link>
              <p className="text-xs text-muted-foreground">{counter.kind}</p>
              <LastShown at={counter.lastShownAt ?? null} count={counter.shownCount ?? 0} />
              <div className="mt-2 flex flex-wrap items-center gap-1">
                <Button variant="ghost" size="sm" render={<Link href={`${toolPath(counter.kind)}?edit=${counter.publicId}`} />}>
                  <Pencil data-icon="inline-start" />
                  Edit
                </Button>
                <form action={cloneCounter}>
                  <input type="hidden" name="id" value={counter.publicId} />
                  <Button type="submit" variant="ghost" size="sm">
                    <Copy data-icon="inline-start" />
                    Clone
                  </Button>
                </form>
                <DeleteCounter id={counter.publicId} name={counter.name} action={removeCounter} />
                <Button variant="ghost" size="sm" render={<Link href={counter.path} target="_blank" rel="noreferrer" />}>
                  <ExternalLink data-icon="inline-start" />
                  Open link
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
