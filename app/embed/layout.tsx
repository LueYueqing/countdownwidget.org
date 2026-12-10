import type { ReactNode } from "react"

export default function EmbedLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{`html,body{background:transparent!important;margin:0!important;height:auto!important;min-height:0!important}`}</style>
      {children}
    </>
  )
}
