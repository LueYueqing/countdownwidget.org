import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

function required(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error("unconfigured")
  return value
}

function client() {
  return new S3Client({
    region: "auto",
    endpoint: `https://${required("CLOUDFLARE_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: required("CLOUDFLARE_R2_ACCESS_KEY_ID"),
      secretAccessKey: required("CLOUDFLARE_R2_SECRET_ACCESS_KEY"),
    },
  })
}

export async function putPublicObject(key: string, body: Buffer, contentType: string): Promise<string> {
  const base = required("CDN_BASE_URL").replace(/\/$/, "")
  await client().send(
    new PutObjectCommand({
      Bucket: required("CLOUDFLARE_R2_BUCKET_NAME"),
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  )
  return `${base}/${key}`
}
