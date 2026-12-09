import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main id="main" tabIndex={-1} className="outline-none flex-1 flex items-center px-6 sm:px-12 md:px-16 lg:px-20 pt-[60px]">
        <div className="max-w-[520px] py-24">
          <p className="font-mono mb-2 text-fore2" style={{ fontSize: "12px" }}>
            Error 404
          </p>
          <h1 className="font-serif font-normal mb-4 text-foreground" style={{ fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.2 }}>
            This page doesn&apos;t exist
          </h1>
          <p className="mb-8 leading-[1.7] text-fore2" style={{ fontSize: "15px" }}>
            The link may be broken, or the page may have moved. You can head back to the
            portfolio or jump straight to the projects.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-full no-underline font-medium text-white bg-primary hover:bg-blue-hover transition-colors"
              style={{ fontSize: "13px", padding: "11px 26px" }}
            >
              Back to home
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center rounded-full no-underline text-primary border border-primary hover:text-blue-hover hover:border-blue-hover transition-colors"
              style={{ fontSize: "13px", padding: "11px 26px" }}
            >
              View projects
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
