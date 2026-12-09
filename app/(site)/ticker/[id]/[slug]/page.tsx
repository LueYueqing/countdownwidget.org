import { PublicTimer, timerMetadata } from "@/components/public-timer"

export async function generateMetadata({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id } = await params
  return timerMetadata("ticker", id)
}

export default async function Page({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id, slug } = await params
  return <PublicTimer kind="ticker" id={id} slug={slug} />
}
