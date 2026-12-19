import Image from "next/image"
import type { ReactNode } from "react"
import { Rc0Chart, Rc1Chart, Rc2Chart, Rc3Chart, Rc4Chart, Rc5Chart } from "./charts"
import { AXES } from "./axes"

/**
 * Logo files live in /public/images/logos. Set a company's `logo` to its file path once you add it
 * (SVG or PNG). A company with `logo: null` shows its name as plain text in the tile.
 */
type Bench = {
  name: string
  sector: string
  pill: string
  pillClass: "pill-g" | "pill-t" | "pill-a"
  logo: string | null
  logoWidth: number
  logoHeight: number
  Radar: (props: { width?: number; height?: number }) => ReactNode
  metrics: [string, string][]
}

const benchmarks: Bench[] = [
  { name: "Apple", sector: "Consumer electronics", pill: "Leader", pillClass: "pill-g", logo: "/images/logos/apple.svg", logoWidth: 26, logoHeight: 26, Radar: Rc0Chart,
    metrics: [["Worker interviews annually", "25,000+"], ["GHG emissions cut since 2015", "55%"], ["Renewable energy in supply chain", "16.5 GW"], ["Suppliers on 100% RE by 2030", "320+"]] },
  { name: "Mahindra & Mahindra", sector: "Automotive", pill: "Strong", pillClass: "pill-t", logo: "/images/logos/mahindra.svg", logoWidth: 52, logoHeight: 9, Radar: Rc1Chart,
    metrics: [["Suppliers trained yearly on ethics", "606+"], ["Water-positive status since", "2014"], ["EV adoption in fleets by 2030", "70%"], ["Suppliers screened for human rights", "100%"]] },
  { name: "Brambles", sector: "Logistics", pill: "Strong", pillClass: "pill-t", logo: "/images/logos/brambles.png", logoWidth: 52, logoHeight: 10, Radar: Rc2Chart,
    metrics: [["Certified ethical timber sourcing", "100%"], ["Meals donated yearly via waste reduction", "10M+"], ["Waste avoided per year via reuse", "1.2M t"], ["Recycled plastics in products", "42%"]] },
  { name: "Flex", sector: "Electronics manufacturing", pill: "Advancing", pillClass: "pill-t", logo: "/images/logos/flex.png", logoWidth: 52, logoHeight: 20, Radar: Rc3Chart,
    metrics: [["New suppliers screened for ethics", "98%"], ["Circular economy solutions achieved", "69%"], ["Target: supplier GHG reduction by 2030", "100%"], ["High-risk suppliers audited", "Yes"]] },
  { name: "Nestlé", sector: "Food and beverages", pill: "Progressing", pillClass: "pill-a", logo: "/images/logos/nestle.png", logoWidth: 35, logoHeight: 36, Radar: Rc4Chart,
    metrics: [["Farmers trained on ethical practices", "500K+"], ["Methane emissions cut in 2023", "15.3%"], ["Renewable electricity in production", "91.9%"], ["Human Rights Roadmap active", "Yes"]] },
  { name: "Interface", sector: "Commercial flooring", pill: "Leader", pillClass: "pill-g", logo: "/images/logos/interface.png", logoWidth: 38, logoHeight: 38, Radar: Rc5Chart,
    metrics: [["Emissions cut since 1996", "98%"], ["Recycled or biobased materials", "52%"], ["Zero tolerance for forced labour", "Enforced"], ["Suppliers trained on conflict minerals", "All"]] },
]

export function BenchmarksSection() {
  return (
    <section id="benchmarks" className="px-page-tight">
      <div className="sec-hdr">
        <h2 className="sec-title">Industry benchmarks</h2>
        <div className="sec-div"></div>
      </div>
      <p className="bench-key">
        <strong>Radar axes, scored 0 to 100:</strong>
        {AXES.map((axis, i) => (
          <span key={axis}>
            <b>{i + 1}</b> {axis}
          </span>
        ))}
      </p>
      <div className="bench-grid">
        {benchmarks.map(({ name, sector, pill, pillClass, logo, logoWidth, logoHeight, Radar, metrics }) => (
          <div className="bench-card" key={name}>
            <div className="bench-hdr">
              <div className="bench-logo">
                {logo ? (
                  <Image src={logo} alt={`${name} logo`} width={logoWidth} height={logoHeight} unoptimized />
                ) : (
                  <span className="bench-logo-text">{name}</span>
                )}
              </div>
              <div className="bench-id">
                <div className="bench-name">{name}</div>
                <div className="bench-sector">{sector}</div>
              </div>
              <span className={`bench-pill ${pillClass}`}>{pill}</span>
            </div>
            <div className="bench-body">
              <div className="bench-radar-wrap">
                <Radar />
              </div>
              <div className="bench-metrics">
                {metrics.map(([text, num]) => (
                  <div className="bm-row" key={text}>
                    <span className="bm-text">{text}</span>
                    <span className="bm-num">{num}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const FLAGS = {
  kr: "South Korea",
  tw: "Taiwan",
  us: "USA",
  cn: "China",
  de: "Germany",
  jp: "Japan",
} as const

type Flag = keyof typeof FLAGS

const classes: { name: string; desc: string; cos: string[]; flags: Flag[] }[] = [
  { name: "Semiconductor manufacturing", desc: "Microprocessors, integrated circuits, and basic components: the foundation layer", cos: ["Samsung", "TSMC"], flags: ["kr", "tw"] },
  { name: "Consumer electronics", desc: "Smartphones, televisions, gaming systems, and smart home devices", cos: ["Apple", "Samsung"], flags: ["us", "cn"] },
  { name: "Industrial electronics", desc: "Industrial robots, automation controls, and manufacturing equipment", cos: ["Siemens", "ABB"], flags: ["de", "cn"] },
  { name: "Communications and networking", desc: "Routers, switches, telecom infrastructure, and networking hardware", cos: ["Nokia", "Huawei"], flags: ["us", "cn"] },
  { name: "Computer and electronic equipment", desc: "Personal computers, servers, workstations, and office electronic equipment", cos: ["HP", "Lenovo"], flags: ["us", "cn"] },
  { name: "Medical electronics", desc: "Imaging equipment, diagnostic devices, and precision measurement tools", cos: ["J&J", "Medtronic"], flags: ["jp", "us"] },
]

export function ClassificationSection() {
  return (
    <section id="classification" className="px-page-tight">
      <div className="sec-hdr">
        <h2 className="sec-title">Electronics industry classification</h2>
        <div className="sec-div"></div>
      </div>
      <div className="class-grid">
        {classes.map(({ name, desc, cos, flags }) => (
          <div className="class-card" key={name}>
            <h3 className="class-name">{name}</h3>
            <p className="class-desc">{desc}</p>
            <div className="class-meta">
              <div>
                <div className="class-label">Key players</div>
                <div className="class-cos">
                  {cos.map((c) => (
                    <span className="class-co" key={c}>{c}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="class-label">Based in</div>
                <div className="class-flags">
                  {flags.map((f) => (
                    <span className="class-flag" key={f}>
                      <Image src={`/images/flags/${f}.svg`} alt="" width={22} height={16.5} unoptimized />
                      {FLAGS[f]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
