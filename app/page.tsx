import Image from "next/image"
import {
  StressStrainCurve,
  NeuralNetworkDiagram,
} from "@/components/icons"
import { Header } from "@/components/header"
import { ProjectsShowcase } from "@/components/projects-showcase"
import { projects } from "@/lib/projects"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
      {/* ── HERO ── */}
      <section
        id="home"
        className="relative flex items-center overflow-hidden min-h-[75vh]"
        style={{ paddingTop: "60px" }}
      >
        {/* dot grid */}
        <div
          className="absolute inset-0 z-0 pointer-events-none bg-[length:28px_28px]"
          style={{
            backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
            opacity: 0.5,
          }}
        />

        {/* bg diagrams */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute" style={{ left: "-20px", bottom: "0", opacity: 0.10 }}>
            <StressStrainCurve className="h-[240px] w-[320px] text-primary" />
          </div>
          <div className="absolute hidden lg:block" style={{ right: "-10px", bottom: "0", opacity: 0.08 }}>
            <NeuralNetworkDiagram className="h-[240px] w-[320px] text-primary" />
          </div>
        </div>

        {/* content */}
        <div className="relative z-10 w-full px-6 md:px-12 py-24 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-6 lg:gap-12 items-start">
          <div>
            <h1 className="t-name mb-2 text-foreground">Aman Tater</h1>
            <p className="t-meta mb-6">Mechanical Engineering &middot; IIT Kharagpur</p>
            <a
              href="#"
              className="t-btn inline-flex min-h-11 items-center gap-2 rounded-[6px] px-6 no-underline text-white bg-primary hover:bg-blue-hover transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
              Download CV
            </a>
          </div>
          <p className="t-body measure text-fore2">
            Aspiring to build a career at the intersection of product management, business
            analytics, and data science, and open to roles across all three. I enjoy solving
            ambiguous problems with data-driven approaches and translating insights into
            actionable strategies. My engineering background sharpens how I think about
            systems, trade-offs, and scale, while my work in analytics and product has
            grounded me in the craft of building things people actually need.
          </p>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="px-6 md:px-12 py-12 bg-background">
        <p className="t-label mb-2">Proof of work</p>
        <h2 className="t-h2 mb-6 text-foreground">Projects</h2>
        <ProjectsShowcase projects={projects} />
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="px-6 md:px-12 py-12 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-6 lg:gap-12 items-start bg-secondary border-y border-border"
      >
        <div>
          <p className="t-label mb-2">Background</p>
          <h2 className="t-h2 mb-6 text-foreground">About me</h2>
          <div className="t-body measure text-fore2">
            <p className="mb-4">
              I&apos;m pursuing a five-year B.Tech + M.Tech Dual Degree in Mechanical Engineering
              at IIT Kharagpur. My engineering foundation gives me a unique perspective on
              problem-solving, combining analytical rigour with systems thinking.
            </p>
            <blockquote className="mt-6 border-l-[3px] border-border pl-4">
              <p className="text-foreground">
                I enjoy working on ambiguous problems where data meets strategy: optimizing
                marketing budgets, tearing down products to improve retention, or building
                deep learning models for engineering applications.
              </p>
            </blockquote>
          </div>
        </div>
        <div className="grid gap-4 lg:pt-[26px]">
          <div className="rounded-[10px] p-6 bg-card border border-border">
            <span className="t-tag inline-block rounded-[6px] px-2 mb-2 text-primary border border-primary">
              Internship
            </span>
            <h3 className="t-card-title text-foreground">Product Management Intern</h3>
            <p className="t-meta mb-2">DevLaunch</p>
            <p className="t-body text-fore2">
              Architected user flows, authored PRDs for 15+ features, and coordinated a
              17-member cross-functional team.
            </p>
          </div>
          <div className="rounded-[10px] p-6 bg-card border border-border">
            <span className="t-tag inline-block rounded-[6px] px-2 mb-2 text-primary border border-primary">
              Internship
            </span>
            <h3 className="t-card-title text-foreground">Business Analyst Intern</h3>
            <p className="t-meta mb-2">SCMYuga Technologies</p>
            <p className="t-body text-fore2">Evaluated India&apos;s logistics infrastructure.</p>
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" className="px-6 md:px-12 py-12 bg-background">
        <p className="t-label mb-2">Academic background</p>
        <h2 className="t-h2 mb-6 text-foreground">Education</h2>
        <div className="flex items-start gap-6 rounded-[10px] p-6 bg-card border border-border">
          <Image
            src="/images/iit-kharagpur-logo.png"
            alt="IIT Kharagpur logo"
            width={72}
            height={81}
            className="shrink-0 h-auto w-14 sm:w-[72px]"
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
            <p className="t-meta tnum mb-4">Nov 2022 &ndash; Present</p>
            <p className="t-body measure text-fore2">
              A five-year integrated programme combining a B.Tech in Mechanical Engineering
              with an M.Tech specialisation in Mechanical System Design.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="px-6 md:px-12 py-12 text-center bg-secondary border-t border-border">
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

      <Footer />
    </div>
  )
}
