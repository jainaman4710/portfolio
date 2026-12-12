import type { Metadata } from "next"
import { PromptassistPage, promptassistMeta } from "@/components/project/promptassist"

export const metadata: Metadata = {
  title: `${promptassistMeta.title} | Aman Tater`,
  description: promptassistMeta.description,
  openGraph: { title: promptassistMeta.title, description: promptassistMeta.description, url: "/projects/promptassist" },
}

export default function Page() {
  return <PromptassistPage />
}
