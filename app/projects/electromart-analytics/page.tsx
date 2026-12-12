import type { Metadata } from "next"
import { ElectromartPage, electromartMeta } from "@/components/project/electromart"

export const metadata: Metadata = {
  title: `${electromartMeta.title} | Aman Tater`,
  description: electromartMeta.description,
  openGraph: { title: electromartMeta.title, description: electromartMeta.description, url: "/projects/electromart-analytics" },
}

export default function Page() {
  return <ElectromartPage />
}
