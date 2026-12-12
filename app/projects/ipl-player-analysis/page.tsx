import type { Metadata } from "next"
import { IplPage, iplMeta } from "@/components/project/ipl"

export const metadata: Metadata = {
  title: `${iplMeta.title} | Aman Tater`,
  description: iplMeta.description,
  openGraph: { title: iplMeta.title, description: iplMeta.description, url: "/projects/ipl-player-analysis" },
}

export default function Page() {
  return <IplPage />
}
