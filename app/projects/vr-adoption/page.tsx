import type { Metadata } from "next"
import { VrPage, vrMeta } from "@/components/project/vr"

export const metadata: Metadata = {
  title: `${vrMeta.title} | Aman Tater`,
  description: vrMeta.description,
  openGraph: { title: vrMeta.title, description: vrMeta.description, url: "/projects/vr-adoption" },
}

export default function Page() {
  return <VrPage />
}
