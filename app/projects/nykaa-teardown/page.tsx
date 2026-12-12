import type { Metadata } from "next"
import { NykaaPage, nykaaMeta } from "@/components/project/nykaa"

export const metadata: Metadata = {
  title: `${nykaaMeta.title} | Aman Tater`,
  description: nykaaMeta.description,
  openGraph: { title: nykaaMeta.title, description: nykaaMeta.description, url: "/projects/nykaa-teardown" },
}

export default function Page() {
  return <NykaaPage />
}
