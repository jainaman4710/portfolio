import type { ReactNode } from "react"
import { Header } from "@/components/header"
import "../../app/projects/project.css"

/**
 * Shell for every project page: the site header, then the page body in the project-page theme.
 * All projects use the shared portfolio palette. The legacy accent prop is accepted
 * for compatibility with existing project components, but no longer overrides the theme.
 */
export function ProjectPage({ className, children }: { accent: string; className?: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className={className ? `pf-page pf-unified ${className}` : "pf-page pf-unified"}>
        {children}
      </main>
    </>
  )
}
