import type { Metadata } from "next"
import { EthicalPage, ethicalMeta } from "@/components/project/ethical"

export const metadata: Metadata = {
  title: `${ethicalMeta.title} | Aman Tater`,
  description: ethicalMeta.description,
  openGraph: { title: ethicalMeta.title, description: ethicalMeta.description, url: "/projects/ethical-supply-chain" },
}

export default function Page() {
  return <EthicalPage />
}
