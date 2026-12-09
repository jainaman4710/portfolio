import { GithubIcon, LinkedinIcon } from "./icons"

export function Footer() {
  return (
    <footer className="px-6 sm:px-12 md:px-16 lg:px-20 py-3 flex flex-wrap items-center gap-2 border-t border-border bg-background">
      <span className="font-mono text-fore2" style={{ fontSize: "11px" }}>
        &copy; {new Date().getFullYear()} Aman Tater
      </span>
      <a
        href="https://www.linkedin.com/in/aman-tater"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="inline-flex h-11 w-11 items-center justify-center text-primary hover:text-blue-hover transition-colors"
      >
        <LinkedinIcon className="h-3.5 w-3.5" />
      </a>
      <a
        href="https://github.com/jainaman4710"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="inline-flex h-11 w-11 items-center justify-center text-primary hover:text-blue-hover transition-colors"
      >
        <GithubIcon className="h-3.5 w-3.5" />
      </a>
    </footer>
  )
}
