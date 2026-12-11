import type { Metadata } from "next"
import type { ComponentType } from "react"
import { notFound, redirect } from "next/navigation"
import { projects } from "@/lib/projects"
import { HospitalityPage, hospitalityMeta } from "@/components/project/hospitality"

// Project pages that have been rebuilt as part of the site. Any project not listed here still uses its
// standalone HTML file in /public/projects, and this route only redirects to it so older links keep working.
// To migrate a project: add its page component and meta here, then point its `href` in lib/projects.ts to /projects/<id>.
const ported: Record<string, { Page: ComponentType; meta: { title: string; description: string } }> = {
  "hospitality-revenue": { Page: HospitalityPage, meta: hospitalityMeta },
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const entry = ported[id]
  if (!entry) return {}
  return {
    title: `${entry.meta.title} | Aman Tater`,
    description: entry.meta.description,
    openGraph: { title: entry.meta.title, description: entry.meta.description, url: `/projects/${id}` },
  }
}

export default async function ProjectRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()
  const entry = ported[id]
  if (entry) return <entry.Page />
  redirect(project.href)
}
