import type { Metadata } from "next"
import { LinguaflyPage, linguaflyMeta } from "@/components/project/linguafly"

export const metadata: Metadata = {
  title: `${linguaflyMeta.title} | Aman Tater`,
  description: linguaflyMeta.description,
  openGraph: { title: linguaflyMeta.title, description: linguaflyMeta.description, url: "/projects/linguafly-roadmap" },
}

export default function Page() {
  return <LinguaflyPage />
}
