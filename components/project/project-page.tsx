import type { CSSProperties, ReactNode } from "react"
import { Header } from "@/components/header"
import "../../app/projects/project.css"

/**
 * Shell for every project page: the site header, then the page body in the project-page theme.
 * `accent` is the project's brand colour. It is used only for the short rule above the title and the one key stat.
 */
export function ProjectPage({ accent, className, children }: { accent: string; className?: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className={className ? `pf-page ${className}` : "pf-page"} style={{ "--pf-accent": accent } as CSSProperties}>
        {children}
      </main>
    </>
  )
}
