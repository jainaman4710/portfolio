import Image from "next/image"
import { Header } from "@/components/header"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { InternshipCard, type Internship } from "@/components/internship-card"
import { ProjectsShowcase } from "@/components/projects-showcase"
import { projects } from "@/lib/projects"

// Degree work shown in Education. Every row links to its report PDF (opens in a new tab).
const degreeWork: { title: string; subtitle: string; href?: string }[] = [
  {
    title: "Bachelor's Thesis Project (BTP)",
    subtitle: "Exploring VR Adoption Divergence Between B2B and B2C Markets",
    href: "/documents/bachelors-thesis-btp-report.pdf",
  },
  {
    title: "Master's Thesis Project (MTP)",
    subtitle: "Defect-Aware Representations of Planar Four-Bar Coupler Curves",
    href: "/documents/masters-thesis-mtp-report.pdf",
  },
]

// Internships shown in their own section, newest first (from the CV).
// Omit `impact` for an internship without numbers.
const internships: Internship[] = [
  {
    role: "Business Analyst Intern",
    company: "Jeevan Polymers",
    period: "May 2026 \u2013 Jul 2026",
    summary:
      "Built a bottom-up cost model in Pandas to find which uPVC pipe SKUs are mispriced, then re-ranked them on demand-weighted profit pools and stress-tested the ranking against resin price swings.",
    impact: [
      { value: "47%", label: "of contribution from the thinnest-margin SKU" },
      { value: "3", label: "resin price scenarios tested" },
      { value: "2", label: "SKUs flip from cushion to erosion" },
    ],
  },
  {
    role: "Data Science Intern",
    company: "Drippit",
    period: "Dec 2025 \u2013 Jan 2026",
    summary:
      "Turned raw swipe logs into per-user style personas that an LLM can narrate without hallucinating, using a LangGraph and Gemini pipeline gated by a deterministic grounding validator.",
    impact: [
      { value: "224", label: "manually labelled records benchmarked" },
      { value: "2", label: "evaluation sets" },
    ],
  },
  {
    role: "Product Management Intern",
    company: "DevLaunch",
    period: "May 2025 \u2013 Aug 2025",
    summary:
      "Designed features for a breakup-recovery therapy app, adapting Alcoholics Anonymous peer meetings into Loud Room, a peer-support feature, and handed specs to developers as user stories and Figma flows.",
    impact: [
      { value: "3 + 5", label: "major and minor features scoped" },
      { value: "7", label: "stakeholder meetings" },
      { value: "2", label: "industry experts onboarded as mentors" },
    ],
  },
  {
    role: "Business Analyst Intern",
    company: "SCMYuga Technologies",
    period: "Jul 2024 \u2013 Aug 2024",
    summary:
      "Analysed a 20K-order Order-to-Cash dataset to find what drives late deliveries, testing three engineered features and fitting a logistic regression with SHAP attribution.",
    impact: [
      { value: "23.9x", label: "odds ratio for shipping mode" },
      { value: "15.6x", label: "SHAP attribution gap" },
      { value: "20K", label: "orders analysed" },
    ],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
      {/* ── HERO ── */}
      <section
        id="home"
        className="flex min-h-[calc(100svh-96px)] [@media(max-height:640px)]:min-h-0"
        style={{ paddingTop: "60px" }}
      >
        <div className="w-full px-page-tight pt-6 pb-12 grid grid-cols-1 min-[1184px]:grid-cols-2 gap-12">
          {/* left: name, subtitle, actions */}
          <div className="flex flex-col justify-center">
            <h1
              id="hero-name"
              className="font-semibold text-foreground"
              style={{
                fontSize: "clamp(44px, 7vw, 100px)",
                lineHeight: 0.92,
                letterSpacing: "-0.045em",
                whiteSpace: "nowrap",
              }}
            >
              <span>Aman</span> <span>Tater</span>
            </h1>
            <p className="mt-4 text-fore2" style={{ fontSize: "18px", lineHeight: 1.4 }}>
              Mechanical Engineering &middot; IIT Kharagpur
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="inline-flex min-h-12 items-center gap-2 rounded-[6px] px-6 font-semibold no-underline text-white bg-primary hover:bg-blue-hover transition-colors"
                style={{ fontSize: "14px", lineHeight: 1.4 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-[6px] border border-border px-6 font-semibold no-underline text-foreground hover:border-primary transition-colors"
                style={{ fontSize: "14px", lineHeight: 1.4 }}
              >
                View projects
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <span className="hidden sm:block h-7 w-px bg-border" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <a
                  href="https://www.linkedin.com/in/aman-tater"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-border text-foreground hover:border-primary transition-colors"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://github.com/jainaman4710"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-border text-foreground hover:border-primary transition-colors"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href="mailto:amantater026@gmail.com"
                  aria-label="Email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-border text-foreground hover:border-primary transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* right: paragraph */}
          <div className="flex flex-col justify-center border-t border-border pt-12 min-[1184px]:border-t-0 min-[1184px]:border-l min-[1184px]:pt-0 min-[1184px]:pl-12">
            <p className="max-w-[660px] text-fore2 text-[16px] sm:text-[17px]" style={{ lineHeight: 1.62 }}>
              Aspiring to build a career at the intersection of{" "}
              <strong className="font-semibold text-foreground">product management</strong>,{" "}
              <strong className="font-semibold text-foreground">business analytics</strong>, and{" "}
              <strong className="font-semibold text-foreground">data science</strong>, and open to
              roles across all three. I enjoy solving ambiguous problems with data-driven
              approaches and translating insights into actionable strategies. My engineering
              background sharpens how I think about systems, trade-offs, and scale, while my work
              in analytics and product has grounded me in the craft of building things people
              actually need.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="px-page pt-6 pb-12 bg-background border-t border-border">
        <p className="t-label mb-2">Proof of work</p>
        <h2 className="t-h2 mb-6 text-foreground">Projects</h2>
        <ProjectsShowcase projects={projects} />
      </section>

      {/* ── INTERNSHIPS ── */}
      <section id="internships" className="px-page-tight py-12 bg-background border-t border-border">
        <p className="t-label mb-2">Work experience</p>
        <h2 className="t-h2 mb-6 text-foreground">Internships</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {internships.map((internship, index) => (
            <InternshipCard key={index} internship={internship} />
          ))}
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" className="px-page-tight py-12 bg-background border-t border-border">
        <p className="t-label mb-2">Academic background</p>
        <h2 className="t-h2 mb-6 text-foreground">Education</h2>
        <div className="grid grid-cols-1 min-[860px]:grid-cols-[1fr_minmax(420px,34%)] gap-6 rounded-[10px] p-6 bg-card border border-border">
          {/* left: degree */}
          <div className="flex flex-col min-[860px]:flex-row items-start gap-6">
            <Image
              src="/images/iit-kharagpur-logo.png"
              alt="IIT Kharagpur logo"
              width={92}
              height={103}
              className="shrink-0 h-auto w-[68px] min-[860px]:w-[92px]"
            />
            <div>
              <span className="t-tag inline-block rounded-[6px] px-2 mb-4 text-primary border border-primary">
                Integrated dual degree &middot; B.Tech + M.Tech
              </span>
              <h3 className="t-card-title mb-2 text-foreground">
                Mechanical Engineering &amp; Mechanical System Design
              </h3>
              <p className="t-ui font-semibold mb-2 text-foreground">
                Indian Institute of Technology, Kharagpur
              </p>
              <p className="t-meta tnum mb-4">Nov 2022 &ndash; May 2027 (expected)</p>
              <p className="t-body measure text-fore2">
                A five-year integrated programme combining a B.Tech in Mechanical Engineering
                with an M.Tech specialisation in Mechanical System Design.
              </p>
            </div>
          </div>

          {/* right: degree work */}
          <div className="border-t border-border pt-6 min-[860px]:border-t-0 min-[860px]:border-l min-[860px]:pt-0 min-[860px]:pl-6">
            <p className="t-label mb-2">Degree work in my portfolio</p>
            {degreeWork.map((row, i) => {
              const inner = (
                <>
                  <span>
                    <span className="t-card-title block text-foreground">{row.title}</span>
                    <span className="t-meta block">{row.subtitle}</span>
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-border text-primary transition-all ${
                      row.href
                        ? "group-hover:translate-x-[3px] group-hover:bg-primary/10 group-focus-visible:translate-x-[3px] group-focus-visible:bg-primary/10"
                        : ""
                    }`}
                    aria-hidden="true"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </>
              )
              const rowClass = `group flex items-center justify-between gap-4 py-4 ${i > 0 ? "border-t border-border" : ""}`
              return row.href ? (
                <a
                  key={row.title}
                  href={row.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${rowClass} no-underline rounded-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                >
                  {inner}
                </a>
              ) : (
                <div key={row.title} className={rowClass}>
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="px-page-tight py-12 text-center bg-secondary border-t border-border">
        <p className="t-label mb-2">Get in touch</p>
        <h2 className="t-h2 mb-6 text-foreground">Contact</h2>
        <p className="t-body measure mx-auto mb-6 text-fore2">
          Interested in discussing opportunities, collaborations, or just want to connect?
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:amantater026@gmail.com"
            className="t-btn inline-flex min-h-11 items-center rounded-[6px] px-6 no-underline text-primary border border-primary hover:text-blue-hover hover:border-blue-hover transition-colors"
          >
            amantater026@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/aman-tater"
            target="_blank"
            rel="noopener noreferrer"
            className="t-btn inline-flex min-h-11 items-center rounded-[6px] px-6 no-underline text-primary border border-primary hover:text-blue-hover hover:border-blue-hover transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/jainaman4710"
            target="_blank"
            rel="noopener noreferrer"
            className="t-btn inline-flex min-h-11 items-center rounded-[6px] px-6 no-underline text-primary border border-primary hover:text-blue-hover hover:border-blue-hover transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>
      </main>
    </div>
  )
}
