import type { Metadata } from "next"
import { GnnPage, gnnMeta } from "@/components/project/gnn"

export const metadata: Metadata = {
  title: `${gnnMeta.title} | Aman Tater`,
  description: gnnMeta.description,
  openGraph: { title: gnnMeta.title, description: gnnMeta.description, url: "/projects/gnn-eta-prediction" },
}

export default function Page() {
  return <GnnPage />
}
