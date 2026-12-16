import type { Metadata } from "next"
import { HospitalityPage, hospitalityMeta } from "@/components/project/hospitality"

export const metadata: Metadata = {
  title: `${hospitalityMeta.title} | Aman Tater`,
  description: hospitalityMeta.description,
  openGraph: {
    title: hospitalityMeta.title,
    description: hospitalityMeta.description,
    url: "/projects/hospitality-revenue",
  },
}

export default function Page() {
  return <HospitalityPage />
}
