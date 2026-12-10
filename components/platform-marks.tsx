import Link from "next/link"
import { platformIcon } from "@/lib/help-guides"

export function PlatformMarks({
  items,
  align = "center",
  blank = false,
}: {
  items: { id: string; title: string }[]
  align?: "center" | "start"
  blank?: boolean
}) {
  return (
    <div className={align === "center" ? "flex flex-wrap justify-center gap-x-1 gap-y-3" : "flex flex-wrap justify-start gap-x-1 gap-y-3"}>
      {items.map((item) => {
        const icon = platformIcon(item.id)
        return (
          <Link
            key={item.id}
            href={`/info/help/${item.id}`}
            target={blank ? "_blank" : undefined}
            rel={blank ? "noopener noreferrer" : undefined}
            className="flex w-[4.75rem] flex-col items-center gap-1 rounded-md px-1 py-1 text-center text-[11px] leading-4 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {icon ? <img src={icon} alt="" width={40} height={40} className="size-10 object-contain" /> : <span className="size-10" />}
            {item.title}
          </Link>
        )
      })}
    </div>
  )
}
