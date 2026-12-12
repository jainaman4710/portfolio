import type { Metadata } from "next"
import { AutoencoderPage, autoencoderMeta } from "@/components/project/autoencoder"

export const metadata: Metadata = {
  title: `${autoencoderMeta.title} | Aman Tater`,
  description: autoencoderMeta.description,
  openGraph: { title: autoencoderMeta.title, description: autoencoderMeta.description, url: "/projects/autoencoder" },
}

export default function Page() {
  return <AutoencoderPage />
}
