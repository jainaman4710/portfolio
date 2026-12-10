"use client"

import { useState } from "react"
import { CATEGORY_ORDER, type Project } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const usedCategories = new Set(projects.flatMap((p) => p.categories))
  const filters = ["All", ...CATEGORY_ORDER.filter((c) => usedCategories.has(c))]
  const [active, setActive] = useState("All")

  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active))

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map((filter) => {
          const isActive = filter === active
          return (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              aria-pressed={isActive}
              className={`t-ui rounded-[6px] px-4 py-2 transition-colors border ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card text-primary hover:border-primary hover:text-blue-hover"
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}
