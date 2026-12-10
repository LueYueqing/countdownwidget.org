"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import Link from "next/link"
import type { FaqCategory, FaqLink } from "@/lib/faq"

export function FaqBrowser({ categories }: { categories: FaqCategory[] }) {
  const [query, setQuery] = useState("")
  const queryRef = useRef("")
  const pendingHash = useRef<string | null>(null)
  const searchId = useId()
  queryRef.current = query
  const terms = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query])
  const visible = useMemo(
    () =>
      categories
        .map((category) => ({
          ...category,
          items: category.items.filter((item) => terms.every((term) => item.search.includes(term))),
        }))
        .filter((category) => category.items.length > 0),
    [categories, terms],
  )
  const count = visible.reduce((sum, category) => sum + category.items.length, 0)

  useEffect(() => {
    function reveal(id: string) {
      const el = document.getElementById(id)
      if (!el) return false
      const details = el instanceof HTMLDetailsElement ? el : el.closest("details")
      if (details instanceof HTMLDetailsElement) details.open = true
      el.scrollIntoView({ block: "start" })
      return true
    }
    function openFromHash() {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""))
      if (!id) return
      if (queryRef.current === "" && reveal(id)) return
      pendingHash.current = id
      setQuery("")
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    return () => window.removeEventListener("hashchange", openFromHash)
  }, [])

  useEffect(() => {
    const id = pendingHash.current
    if (!id || query !== "") return
    const el = document.getElementById(id)
    if (!el) return
    pendingHash.current = null
    const details = el instanceof HTMLDetailsElement ? el : el.closest("details")
    if (details instanceof HTMLDetailsElement) details.open = true
    el.scrollIntoView({ block: "start" })
  }, [query])

  return (
    <div className="mt-8">
      <label htmlFor={searchId} className="text-sm font-medium">
        Search questions
      </label>
      <input
        id={searchId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search questions"
        className="mt-2 h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
        {terms.length ? `${count} matching ${count === 1 ? "question" : "questions"}` : `${count} questions`}
      </p>
      <nav aria-label="FAQ categories" className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="shrink-0 rounded-full border px-3 py-2 text-sm hover:bg-muted"
          >
            <span className="block font-medium text-foreground">{category.title}</span>
            <span className="text-muted-foreground">{category.items.length} questions</span>
          </a>
        ))}
      </nav>
      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground" role="status">
          No questions match that search.
        </p>
      ) : (
        visible.map((category) => (
          <section key={category.id} id={category.id} className="mt-10 scroll-mt-24">
            <h2 className="text-lg font-semibold tracking-tight">{category.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{category.summary}</p>
            <div className="mt-4 divide-y border-y">
              {category.items.map((item) => (
                <details key={item.id} id={item.id} className="scroll-mt-24 py-1">
                  <summary className="cursor-pointer rounded-md py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <h3 className="inline text-base font-semibold tracking-tight">{item.question}</h3>
                  </summary>
                  <div className="grid gap-3 pb-4 text-sm leading-6 text-muted-foreground">
                    <p>{item.lead}</p>
                    {item.body ? <p>{item.body}</p> : null}
                    {item.steps?.length ? (
                      <div>
                        <p className="font-medium text-foreground">Follow these steps:</p>
                        <ol className="mt-2 list-decimal space-y-1 pl-5">
                          {item.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    ) : null}
                    {item.points?.length ? (
                      <ul className="list-disc space-y-1 pl-5">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                    {item.limit ? <p>{item.limit}</p> : null}
                    {item.links?.length ? (
                      <p>
                        Related:{" "}
                        {item.links.map((link, index) => (
                          <span key={link.href}>
                            {index > 0 ? ", " : null}
                            <FaqAnchor link={link} />
                          </span>
                        ))}
                        .
                      </p>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}

function FaqAnchor({ link }: { link: FaqLink }) {
  const className = "text-foreground underline underline-offset-4"
  if (link.href.startsWith("/") && !link.href.startsWith("//")) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
      </Link>
    )
  }
  return (
    <a href={link.href} className={className}>
      {link.label}
    </a>
  )
}
