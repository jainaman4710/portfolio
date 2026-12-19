import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"

const SITE_URL = "https://aman-tater-portfolio.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${SITE_URL}${project.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
