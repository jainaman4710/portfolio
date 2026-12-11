import Image from "next/image"
import {
  BrainCircuit,
  ChartColumn,
  Database,
  FlaskConical,
  LayoutGrid,
  Target,
  Telescope,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import type { Project } from "@/lib/projects"

// One icon per filter label, shown in the badge at the thumbnail edge.
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Research: FlaskConical,
  "Product Management": LayoutGrid,
  "Business Analytics": ChartColumn,
  "Product Development": Wrench,
  "Market Research": Telescope,
  "ML/DL": BrainCircuit,
  "Business Strategy": Target,
  "SQL Analytics": Database,
}

export function ProjectCard({ project }: { project: Project }) {
  const { href, title, categories, categoryLabels, summary, impact, tools, thumbnail, thumbnailBg } = project

  return (
    <a
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[10px] border-2 border-border bg-card no-underline transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* Thumbnail: image sits inside a matted frame; spare room at the bottom keeps the badges clear of it */}
      <div
        className="flex aspect-[2/1] w-full flex-col border-b border-border bg-secondary pt-3 pb-5"
        style={thumbnailBg ? { backgroundColor: thumbnailBg } : undefined}
      >
        <div className="relative min-h-0 flex-1">
          {thumbnail && (
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(min-width: 1280px) 384px, (min-width: 640px) 50vw, 100vw"
              className="object-contain"
            />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6">
        {/* Category badges straddle the thumbnail edge (pulled up by 14px, not positioned over it) */}
        <ul className="relative z-10 -mt-[14px] mb-4 flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = CATEGORY_ICONS[category]
            return (
              <li
                key={category}
                title={category}
                className="t-tag inline-flex items-center gap-2 rounded-[6px] border border-primary bg-card px-2 py-1 text-primary ring-4 ring-card"
              >
                {Icon && <Icon size={14} strokeWidth={2} aria-hidden="true" />}
                {categoryLabels?.[category] ?? category}
              </li>
            )
          })}
        </ul>

        <h3 className="t-card-title mb-2 text-foreground">{title}</h3>
        <p className="t-ui text-fore2">{summary}</p>

        <div className="mt-auto pt-6">
          {impact.length > 0 && (
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-4">
              {impact.map((item) => (
                <div key={item.label} className="flex min-w-0 flex-col gap-1">
                  <span className="tnum text-[16px] font-semibold leading-[1.35] text-foreground">
                    {item.value}
                  </span>
                  <span className="t-label [overflow-wrap:anywhere]">{item.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex items-end justify-between gap-4">
            <ul className="flex flex-wrap gap-2">
              {tools.slice(0, 4).map((tool) => (
                <li key={tool} className="t-tag rounded-[6px] bg-secondary px-2 text-fore2">
                  {tool}
                </li>
              ))}
            </ul>
            <svg
              className="shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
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
          </div>
        </div>
      </div>
    </a>
  )
}
