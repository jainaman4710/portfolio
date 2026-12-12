import type { Metadata } from "next"
import { AmoristPage, amoristMeta } from "@/components/project/amorist"

export const metadata: Metadata = {
  title: `${amoristMeta.title} | Aman Tater`,
  description: amoristMeta.description,
  openGraph: { title: amoristMeta.title, description: amoristMeta.description, url: "/projects/amorist-perfumes" },
}

export default function Page() {
  return <AmoristPage />
}
