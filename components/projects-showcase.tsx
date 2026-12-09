"use client"

import { useState } from "react"
import { CATEGORY_ORDER, type Project } from "@/lib/projects"

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const used = new Set(projects.flatMap((p) => p.categories))
  const categories = ["All", ...CATEGORY_ORDER.filter((c) => used.has(c))]
  const [active, setActive] = useState("All")

  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active))

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => {
          const isActive = cat === active
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={`t-ui rounded-[6px] px-4 py-2 transition-colors border ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card text-primary hover:border-primary hover:text-blue-hover"
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visible.map((p) => (
          <a
            key={p.id}
            href={p.href}
            className="relative block rounded-[10px] p-6 no-underline transition-colors bg-card border border-border hover:border-primary"
          >
            <svg
              className="absolute top-6 right-6 text-primary"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
            <div className="flex flex-wrap gap-2 mb-4 pr-8">
              {p.categories.map((c) => (
                <span
                  key={c}
                  className="t-tag inline-block rounded-[6px] px-2 text-primary border border-primary"
                >
                  {c}
                </span>
              ))}
            </div>
            <h3 className="t-card-title mb-2 text-foreground">{p.title}</h3>
            <p className="t-meta mb-4">{p.subtitle}</p>
            <p className="t-body mb-6 text-fore2">{p.description}</p>
            <div className="flex flex-wrap gap-x-6 gap-y-4">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <span className="t-stat tnum block text-foreground">{s.value}</span>
                  <span className="t-label">{s.label}</span>
                </div>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
