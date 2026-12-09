import { notFound, redirect } from "next/navigation"
import { projects } from "@/lib/projects"

// Project pages are standalone HTML files in /public/projects. This route only keeps
// older /projects/<id> links working by sending them to the project page itself.
export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }))
}

export default async function ProjectRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()
  redirect(project.href)
}
