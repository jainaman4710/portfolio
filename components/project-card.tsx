import Image from "next/image"
import type { Project } from "@/lib/projects"

export function ProjectCard({ project }: { project: Project }) {
  const { href, title, categories, summary, impact, tools, thumbnail, thumbnailBg } = project

  return (
    <a
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-border bg-card no-underline transition-colors hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* Thumbnail frame: tag row on top, image fitted below it so nothing is covered */}
      <div
        className="flex aspect-[16/10] w-full flex-col bg-secondary"
        style={thumbnailBg ? { backgroundColor: thumbnailBg } : undefined}
      >
        <div className="flex flex-wrap gap-1 p-2">
          {categories.map((category) => (
            <span
              key={category}
              className="t-tag rounded-[6px] border border-primary bg-card px-2 text-primary"
            >
              {category}
            </span>
          ))}
        </div>
        <div className="relative min-h-0 flex-1">
          {thumbnail && (
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-contain"
            />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="t-card-title mb-2 text-foreground">{title}</h3>
        <p className="t-ui mb-4 text-fore2">{summary}</p>

        {impact.length > 0 && (
          <div className="grid grid-cols-3 gap-3 border-y border-border py-4">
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

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <ul className="flex flex-wrap gap-2">
            {tools.slice(0, 4).map((tool) => (
              <li key={tool} className="t-tag rounded-[6px] bg-secondary px-2 text-fore2">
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
