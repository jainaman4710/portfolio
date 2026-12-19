import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"

export const metadata: Metadata = {
  title: "Page not found | Aman Tater",
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none flex-1 flex items-center px-6 md:px-12 pt-[60px]">
        <div className="py-12">
          <p className="t-label mb-2">Error 404</p>
          <h1 className="t-name mb-4 text-foreground">This page doesn&apos;t exist</h1>
          <p className="t-body measure mb-6 text-fore2">
            The link may be broken, or the page may have moved. You can head back to the
            portfolio or jump straight to the projects.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="t-btn inline-flex min-h-11 items-center rounded-[6px] px-6 no-underline text-white bg-primary hover:bg-blue-hover transition-colors"
            >
              Back to home
            </Link>
            <Link
              href="/#projects"
              className="t-btn inline-flex min-h-11 items-center rounded-[6px] px-6 no-underline text-primary border border-primary hover:text-blue-hover hover:border-blue-hover transition-colors"
            >
              View projects
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
