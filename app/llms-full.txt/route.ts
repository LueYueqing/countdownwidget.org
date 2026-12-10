import { llmsFullTxt, plainText } from "@/lib/llms"

export function GET() {
  return plainText(llmsFullTxt)
}
