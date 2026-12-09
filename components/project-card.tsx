import Image from "next/image"
import type { Project } from "@/lib/projects"

export function ProjectCard({ project }: { project: Project }) {
  const { href, title, primaryType, summary, impact, tools, thumbnail } = project

  return (
    <a
      href={href}
      className="group flex flex-col overflow-hidden rounded-[10px] border border-border bg-card shadow-md no-underline transition-[border-color,box-shadow] hover:border-primary hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full bg-secondary">
        {thumbnail && (
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
        <span className="t-tag absolute top-4 left-4 rounded-[6px] border border-primary bg-card px-3 py-1 text-primary">
          {primaryType}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="t-card-title mb-2 text-foreground">{title}</h3>
        <p className="t-body mb-6 text-fore2">{summary}</p>

        {impact.length > 0 && (
          <div className="grid grid-cols-3 gap-4 border-y border-border py-4">
            {impact.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="t-stat tnum text-foreground">{item.value}</span>
                <span className="t-label">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <li key={tool} className="t-tag rounded-[6px] bg-secondary px-3 py-1 text-fore2">
                {tool}
              </li>
            ))}
          </ul>
          <svg
            className="shrink-0 text-primary"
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
    </a>
  )
}
