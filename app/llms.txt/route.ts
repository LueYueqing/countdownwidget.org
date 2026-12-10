import { llmsTxt, plainText } from "@/lib/llms"

export function GET() {
  return plainText(llmsTxt)
}
