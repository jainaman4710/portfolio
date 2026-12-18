import type { ReactNode } from "react"
import { Header } from "@/components/header"
import "../../app/projects/project.css"

/**
 * Shell for every project page: the site header, then the page body in the project-page theme.
 * All projects use the shared portfolio palette.
 */
export function ProjectPage({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className={className ? `pf-page pf-unified ${className}` : "pf-page pf-unified"}>
        {children}
      </main>
    </>
  )
}
