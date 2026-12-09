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
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const isActive = cat === active
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={isActive}
              className={`font-mono uppercase rounded-full transition-colors border ${
                isActive
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card text-primary hover:border-primary hover:text-blue-hover"
              }`}
              style={{ fontSize: "10px", letterSpacing: "0.06em", padding: "6px 14px" }}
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
            className="relative block rounded-2xl no-underline transition-colors bg-card border border-border hover:border-primary"
            style={{ padding: "2rem" }}
          >
            <span className="absolute top-6 right-6 text-primary" aria-hidden="true">
              &#x2197;
            </span>
            <div className="flex flex-wrap gap-2 mb-4 pr-8">
              {p.categories.map((c) => (
                <span
                  key={c}
                  className="font-mono uppercase inline-block rounded-full text-primary border border-primary"
                  style={{ fontSize: "10px", padding: "3px 10px", letterSpacing: "0.06em" }}
                >
                  {c}
                </span>
              ))}
            </div>
            <h3 className="font-serif font-normal mb-1 leading-snug text-foreground" style={{ fontSize: "1.2rem" }}>
              {p.title}
            </h3>
            <p className="font-mono mb-3 text-fore2" style={{ fontSize: "11px" }}>
              {p.subtitle}
            </p>
            <p className="leading-[1.75] mb-6 text-fore2" style={{ fontSize: "13px" }}>
              {p.description}
            </p>
            <div className="flex flex-wrap gap-5">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <span className="font-mono font-medium block text-foreground" style={{ fontSize: "15px" }}>
                    {s.value}
                  </span>
                  <span className="uppercase text-fore2" style={{ fontSize: "10px", letterSpacing: "0.05em" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
