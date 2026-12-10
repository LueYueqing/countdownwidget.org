import { randomUUID } from "crypto"
import sharp from "sharp"
import { PHOTO_WIDTHS, type BackgroundPhoto, type PhotoWidth } from "@/lib/background-photo"
import { putPublicObject } from "@/lib/r2"

export async function uploadBackground(input: Buffer, frameWidth: number, frameHeight: number): Promise<BackgroundPhoto> {
  const image = sharp(input, { failOn: "error", animated: false }).rotate()
  const meta = await image.metadata()
  const sourceWidth = meta.width || 0
  const sourceHeight = meta.height || 0
  if (sourceWidth < 2 || sourceHeight < 2) throw new Error("invalid")

  const safeWidth = Number.isFinite(frameWidth) ? Math.min(2000, Math.max(50, frameWidth)) : 640
  const safeHeight = Number.isFinite(frameHeight) ? Math.min(2000, Math.max(40, frameHeight)) : 180
  const aspect = Math.min(8, Math.max(0.2, safeWidth / safeHeight))
  const widths = PHOTO_WIDTHS.filter((width) => width <= sourceWidth)
  const targets: PhotoWidth[] = widths.length ? [...widths] : [PHOTO_WIDTHS[0]]
  const id = randomUUID()
  const photo: BackgroundPhoto = {}

  for (const width of targets) {
    const targetWidth = Math.min(width, sourceWidth)
    const targetHeight = Math.max(1, Math.round(targetWidth / aspect))
    const body = await sharp(input, { failOn: "error", animated: false })
      .rotate()
      .resize(targetWidth, targetHeight, { fit: "cover", position: "centre" })
      .webp({ quality: 80 })
      .toBuffer()
    const key = `countdownwidget/backgrounds/${id}/${width}.webp`
    photo[width] = await putPublicObject(key, body, "image/webp")
  }

  return photo
}
