import type { Metadata } from "next"
import { MiragePage, mirageMeta } from "@/components/project/mirage"

export const metadata: Metadata = {
  title: `${mirageMeta.title} | Aman Tater`,
  description: mirageMeta.description,
  openGraph: { title: mirageMeta.title, description: mirageMeta.description, url: "/projects/mirage-boredom" },
}

export default function Page() {
  return <MiragePage />
}
