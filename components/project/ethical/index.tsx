import { ProjectPage } from "../project-page"
import { EmissionsChartChart, PolicyChartChart, Rc0Chart, Rc1Chart, Rc2Chart, Rc3Chart, Rc4Chart, Rc5Chart } from "./charts"
import { Fragment } from "react"
import { ClassTabs } from "../class-tabs"
import "./ethical.css"

export const ethicalMeta = {
  title: "Ethical Supply Chain in Electronics | Aman Tater",
  description: "Mapped ethical and carbon risks across six electronics supply chain stages and proposed five fix areas.",
}

export function EthicalPage() {
  return (
    <ProjectPage accent="#4A7C2A" className="pg-ethical">
      <div className="hero fade-up">
        <div>
          <div className="hero-tag">Portfolio Case Study</div>
          <h1>
            Ethical Supply Chain in
            {" "}
            <em>Electronics</em>
          </h1>
          <p className="hero-desc">
            A deep-dive into the environmental, social, and governance challenges embedded in the global
            electronics supply chain, with actionable policy, tech, and operational solutions.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-num sc">28Mn</div>
            <div className="stat-label">People in forced labour globally in 2022</div>
          </div>
          <div className="stat-card">
            <div className="stat-num sa">82%</div>
            <div className="stat-label">Indians report shopping more sustainably in recent years</div>
          </div>
          <div className="stat-card">
            <div className="stat-num st">37%</div>
            <div className="stat-label">Of total electronics emissions from semiconductor manufacturing alone</div>
          </div>
          <div className="stat-card">
            <div className="stat-num sg">64Kg</div>
            <div className="stat-label">Total CO2 per iPhone; only 10Kg from actual usage</div>
          </div>
        </div>
      </div>
      <section id="problem" className="fade-up">
        <div className="sec-hdr">
          <span className="sec-num">01</span>
          <h2 className="sec-title">Understanding the problem</h2>
          <div className="sec-div"></div>
        </div>
        <div className="co2-hl">
          <div className="co2-item">
            <div className="co2-big">1 Kg</div>
            <div className="co2-sub">
              of electronics
              <br />
              = 25 Kg CO2
            </div>
          </div>
          <div className="co2-div"></div>
          <div className="co2-item">
            <div className="co2-big">580M</div>
            <div className="co2-sub">
              metric tons CO2
              <br />
              (2020)
            </div>
          </div>
          <div className="co2-div"></div>
          <div className="co2-item">
            <div className="co2-big">852M</div>
            <div className="co2-sub">
              metric tons CO2
              <br />
              projected 2030
            </div>
          </div>
          <div className="co2-div"></div>
          <div className="co2-item">
            <div className="co2-big">47%</div>
            <div className="co2-sub">
              projected growth
              <br />
              in CO2 emissions
            </div>
          </div>
        </div>
        <div className="problem-grid">
          <div className="chart-card">
            <div className="chart-label">Indian consumer lifecycle habits (%)</div>
            <div className="ebar-row">
              <span className="ebar-label">Reducing energy use</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '39%', background: 'var(--g400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--g600)' }}>39%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Carrying reusable items</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '38%', background: 'var(--g400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--g600)' }}>38%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Being vegetarian</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '33%', background: 'var(--t400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--t400)' }}>33%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Avoiding driving</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '32%', background: 'var(--t400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--t400)' }}>32%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Recycling</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '31%', background: 'var(--a400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--a400)' }}>31%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Composting</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '31%', background: 'var(--a400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--a400)' }}>31%</span>
            </div>
            <div className="ebar-row">
              <span className="ebar-label">Avoiding disposables</span>
              <div className="ebar-track">
                <div className="ebar-fill" style={{ width: '31%', background: 'var(--a400)' }}></div>
              </div>
              <span className="ebar-val" style={{ color: 'var(--a400)' }}>31%</span>
            </div>
          </div>
          <div className="chart-card">
            <div className="chart-label">iPhone 13 supply network</div>
            <div className="lc-row">
              <span className="lc-name">Countries sourced from</span>
              <span className="lc-pct">50+</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">Individual components</span>
              <span className="lc-pct">1000+</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">Solder joints</span>
              <span className="lc-pct">1200+</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">PCB layers</span>
              <span className="lc-pct">6</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">Unique suppliers</span>
              <span className="lc-pct">300+</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">CO2 from usage only</span>
              <span className="lc-pct" style={{ color: 'var(--t400)' }}>10 Kg</span>
            </div>
            <div className="lc-row">
              <span className="lc-name">Total lifecycle CO2</span>
              <span className="lc-pct" style={{ color: 'var(--c400)' }}>64 Kg</span>
            </div>
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-label">CO2 emissions trajectory: electronics industry</div>
          <div style={{ position: 'relative', width: '100%', height: '200px' }}>
            <EmissionsChartChart />
          </div>
        </div>
      </section>
      <section id="critical" className="fade-up">
        <div className="sec-hdr">
          <span className="sec-num">02</span>
          <h2 className="sec-title">Critical points in supply chain steps</h2>
          <div className="sec-div"></div>
        </div>
        <div className="crit-grid">
          <div className="crit-card mfg">
            <div className="crit-title">Core manufacturing</div>
            <div className="crit-issue">
              <div className="cdot c"></div>
              High incidence of labour rights violations: excessive overtime, workplace abuse, high turnover
            </div>
            <div className="crit-issue">
              <div className="cdot c"></div>
              Significant energy and water consumption, contributing heavily to industry emissions
            </div>
            <div className="crit-issue">
              <div className="cdot c"></div>
              Generation of hazardous waste (chemicals, heavy metals) requiring strict disposal protocols
            </div>
          </div>
          <div className="crit-card asm">
            <div className="crit-title">Assembly and packaging</div>
            <div className="crit-issue">
              <div className="cdot a"></div>
              Overuse of plastics and non-recyclable materials leads to substantial packaging waste
            </div>
            <div className="crit-issue">
              <div className="cdot a"></div>
              Persistent labour issues: lack of social benefits and wage theft among temporary workers
            </div>
            <div className="crit-issue">
              <div className="cdot a"></div>
              Balancing protective packaging needs against sustainability and recyclability standards
            </div>
          </div>
          <div className="crit-card tst">
            <div className="crit-title">Testing</div>
            <div className="crit-issue">
              <div className="cdot b"></div>
              High risk of counterfeit components entering the supply chain, threatening product quality
            </div>
            <div className="crit-issue">
              <div className="cdot b"></div>
              Poor-quality components increase failure rates and environmental impact from frequent
              replacements
            </div>
            <div className="crit-issue">
              <div className="cdot b"></div>
              Limited integration of ethical sourcing verification in standard testing protocols
            </div>
          </div>
          <div className="crit-card src">
            <div className="crit-title">Component sourcing</div>
            <div className="crit-issue">
              <div className="cdot t"></div>
              Lack of visibility over tier 2 and tier 3 suppliers increases exposure to unethical sourcing
            </div>
            <div className="crit-issue">
              <div className="cdot t"></div>
              Supplier data is often fragmented, outdated, and difficult to verify, hindering traceability
            </div>
            <div className="crit-issue">
              <div className="cdot t"></div>
              Cost and resource constraints make robust tracking systems difficult for SMEs
            </div>
          </div>
          <div className="crit-card afm">
            <div className="crit-title">Aftermarket services</div>
            <div className="crit-issue">
              <div className="cdot g"></div>
              End-of-life processes generate significant e-waste often containing toxic substances
            </div>
            <div className="crit-issue">
              <div className="cdot g"></div>
              Limited infrastructure and inconsistent quality for recycling and remanufacturing
            </div>
            <div className="crit-issue">
              <div className="cdot g"></div>
              Short product lifecycles and lack of spare parts contribute to increased waste
            </div>
          </div>
          <div className="crit-card ent">
            <div className="crit-title">Enterprise logistics</div>
            <div className="crit-issue">
              <div className="cdot gr"></div>
              Inefficiencies in inventory, warehousing, and transport lead to excess resource use
            </div>
            <div className="crit-issue">
              <div className="cdot gr"></div>
              Poor internal coordination results in resource wastage and higher environmental impact
            </div>
            <div className="crit-issue">
              <div className="cdot gr"></div>
              Organisational resistance and lack of integration slow adoption of sustainable practices
            </div>
          </div>
        </div>
      </section>
      <section id="benchmarks" className="fade-up">
        <div className="sec-hdr">
          <span className="sec-num">03</span>
          <h2 className="sec-title">Industry benchmarks</h2>
          <div className="sec-div"></div>
        </div>
        <div className="bench-grid">
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Apple</div>
                <div className="bench-sector">Consumer electronics</div>
              </div>
              <span className="bench-pill pill-g">Leader</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc0Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">Worker interviews annually</span>
                <span className="bm-num">25,000+</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">GHG emissions cut since 2015</span>
                <span className="bm-num">55%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Renewable energy in supply chain</span>
                <span className="bm-num">16.5 GW</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Suppliers on 100% RE by 2030</span>
                <span className="bm-num">320+</span>
              </div>
            </div>
          </div>
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Mahindra &amp; Mahindra</div>
                <div className="bench-sector">Automotive</div>
              </div>
              <span className="bench-pill pill-t">Strong</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc1Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">Suppliers trained yearly on ethics</span>
                <span className="bm-num">606+</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Water-positive status since</span>
                <span className="bm-num">2014</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">EV adoption in fleets by 2030</span>
                <span className="bm-num">70%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Suppliers screened for human rights</span>
                <span className="bm-num">100%</span>
              </div>
            </div>
          </div>
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Brambles</div>
                <div className="bench-sector">Logistics</div>
              </div>
              <span className="bench-pill pill-g">Strong</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc2Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">Certified ethical timber sourcing</span>
                <span className="bm-num">100%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Meals donated yearly via waste reduction</span>
                <span className="bm-num">10M+</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Waste avoided per year via reuse</span>
                <span className="bm-num">1.2M t</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Recycled plastics in products</span>
                <span className="bm-num">42%</span>
              </div>
            </div>
          </div>
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Flex</div>
                <div className="bench-sector">Electronics manufacturing</div>
              </div>
              <span className="bench-pill pill-t">Advancing</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc3Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">New suppliers screened for ethics</span>
                <span className="bm-num">98%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Circular economy solutions achieved</span>
                <span className="bm-num">69%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Target: supplier GHG reduction by 2030</span>
                <span className="bm-num">100%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">High-risk suppliers audited</span>
                <span className="bm-num">Yes</span>
              </div>
            </div>
          </div>
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Nestlé</div>
                <div className="bench-sector">Food and beverages</div>
              </div>
              <span className="bench-pill pill-a">Progressing</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc4Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">Farmers trained on ethical practices</span>
                <span className="bm-num">500K+</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Methane emissions cut in 2023</span>
                <span className="bm-num">15.3%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Renewable electricity in production</span>
                <span className="bm-num">91.9%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Human Rights Roadmap active</span>
                <span className="bm-num">Yes</span>
              </div>
            </div>
          </div>
          <div className="bench-card">
            <div className="bench-hdr">
              <div>
                <div className="bench-name">Interface</div>
                <div className="bench-sector">Commercial flooring</div>
              </div>
              <span className="bench-pill pill-g">Leader</span>
            </div>
            <div className="bench-radar-wrap">
              <Rc5Chart />
            </div>
            <div className="bench-metrics">
              <div className="bm-row">
                <span className="bm-text">Emissions cut since 1996</span>
                <span className="bm-num">98%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Recycled or biobased materials</span>
                <span className="bm-num">52%</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Zero tolerance for forced labour</span>
                <span className="bm-num">Enforced</span>
              </div>
              <div className="bm-row">
                <span className="bm-text">Suppliers trained on conflict minerals</span>
                <span className="bm-num">All</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="classification" className="fade-up">
        <div className="sec-hdr">
          <span className="sec-num">04</span>
          <h2 className="sec-title">Electronics industry classification</h2>
          <div className="sec-div"></div>
        </div>
        <div className="class-grid">
          <div className="class-row">
            <div className="class-num">1</div>
            <div className="class-name">Semiconductor manufacturing</div>
            <div className="class-desc">Microprocessors, integrated circuits, and basic components: the foundation layer</div>
            <div className="class-cos">
              <span className="class-co">Samsung</span>
              <span className="class-co">TSMC</span>
              <span className="class-co">Korea / Taiwan</span>
            </div>
          </div>
          <div className="class-row">
            <div className="class-num">2</div>
            <div className="class-name">Consumer electronics</div>
            <div className="class-desc">Smartphones, televisions, gaming systems, and smart home devices</div>
            <div className="class-cos">
              <span className="class-co">Apple</span>
              <span className="class-co">Samsung</span>
              <span className="class-co">USA / China</span>
            </div>
          </div>
          <div className="class-row">
            <div className="class-num">3</div>
            <div className="class-name">Industrial electronics</div>
            <div className="class-desc">Industrial robots, automation controls, and manufacturing equipment</div>
            <div className="class-cos">
              <span className="class-co">Siemens</span>
              <span className="class-co">ABB</span>
              <span className="class-co">Germany / China</span>
            </div>
          </div>
          <div className="class-row">
            <div className="class-num">4</div>
            <div className="class-name">Communications and networking</div>
            <div className="class-desc">Routers, switches, telecom infrastructure, and networking hardware</div>
            <div className="class-cos">
              <span className="class-co">Nokia</span>
              <span className="class-co">Huawei</span>
              <span className="class-co">USA / China</span>
            </div>
          </div>
          <div className="class-row">
            <div className="class-num">5</div>
            <div className="class-name">Computer and electronic equipment</div>
            <div className="class-desc">Personal computers, servers, workstations, and office electronic equipment</div>
            <div className="class-cos">
              <span className="class-co">HP</span>
              <span className="class-co">Lenovo</span>
              <span className="class-co">USA / China</span>
            </div>
          </div>
          <div className="class-row">
            <div className="class-num">6</div>
            <div className="class-name">Medical electronics</div>
            <div className="class-desc">Imaging equipment, diagnostic devices, and precision measurement tools</div>
            <div className="class-cos">
              <span className="class-co">J&amp;J</span>
              <span className="class-co">Medtronic</span>
              <span className="class-co">Japan / USA</span>
            </div>
          </div>
        </div>
      </section>
      <section id="solutions" className="fade-up">
        <div className="sec-hdr">
          <span className="sec-num">05</span>
          <h2 className="sec-title">Solutions framework</h2>
          <div className="sec-div"></div>
        </div>
        <ClassTabs label="Solution areas" ids={["policy", "tech", "ops", "enduser", "collab"]} labels={["Policy & Regulation", "Digital & Tech", "Operational", "End-User", "Stakeholder Collab"]} barClass="sol-tabs" tabClass="sol-tab" paneClass="sol-pane" paneIdPrefix="pane-"
          panes={[
                  <Fragment key="policy">
              <div className="policy-grid">
                <div className="sol-card">
                  <div className="sol-card-title">Equity investments in certified green companies</div>
                  <div className="sol-desc">
                    100% LTCG exemption on shares held 24+ months in green-certified companies. Aims to channel
                    private capital toward low-carbon startups in India.
                  </div>
                  <div className="sol-list">
                    <div className="sol-li">Qualifying companies listed on BSE/NSE or via SEBI-compliant private placements</div>
                    <div className="sol-li">Max investment of Rs 25 lakh per investor per financial year</div>
                    <div className="sol-li">Up to Rs 1 lakh profits per year tax-exempt</div>
                    <div className="sol-li">Green Registry certification number required for automatic exemption</div>
                  </div>
                  <div className="sol-impact">
                    <div className="imp-label">Mechanism</div>
                    Green Registry Portal (SEBI/MoEFCC) verifies status every 3 years via audited environmental data
                    and on-site audits.
                  </div>
                </div>
                <div className="sol-card">
                  <div className="sol-card-title">Certified green bonds</div>
                  <div className="sol-desc">
                    Interest income on certified green bonds exempt up to Rs 2 lakh/year. Full LTCG exemption on
                    bonds held 36+ months. Issued by IREDA, REC, PSUs or private issuers.
                  </div>
                  <div className="sol-list">
                    <div className="sol-li">Maximum of Rs 50 lakh per individual investor annually</div>
                    <div className="sol-li">Issuers apply 0% TDS with valid KYC and declaration</div>
                    <div className="sol-li">Special &quot;Green Code&quot; or ISIN tagging for automatic exemptions</div>
                    <div className="sol-li">Proceeds ring-fenced for solar parks, EVs, afforestation</div>
                  </div>
                  <div className="sol-impact">
                    <div className="imp-label">Target sectors</div>
                    Solar parks, electric mobility, afforestation, and circular economy projects requiring
                    large-scale patient capital.
                  </div>
                </div>
              </div>
              <div className="policy-chart-row">
                <div className="pol-chart-card">
                  <div className="chart-label">Projected funds mobilised (lakh Cr)</div>
                  <div style={{ position: 'relative', width: '100%', height: '180px' }}>
                    <PolicyChartChart />
                  </div>
                </div>
                <div className="ptable-wrap" style={{ marginTop: '0' }}>
                  <div className="ptable-hdr">Year-wise projection</div>
                  <div style={{ overflowX: "auto" }}>
                    <table className="pt">
                    <thead>
                      <tr>
                        <th>Year</th>
                        <th>Baseline</th>
                        <th>With scheme</th>
                        <th>Uplift</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>2025</td>
                        <td>Rs 160</td>
                        <td>Rs 172.5</td>
                        <td className="pos">+7.8%</td>
                      </tr>
                      <tr>
                        <td>2026</td>
                        <td>Rs 180</td>
                        <td>Rs 205</td>
                        <td className="pos">+13.9%</td>
                      </tr>
                      <tr>
                        <td>2027</td>
                        <td>Rs 200</td>
                        <td>Rs 242.5</td>
                        <td className="pos">+21.2%</td>
                      </tr>
                      <tr>
                        <td>2028</td>
                        <td>Rs 220</td>
                        <td>Rs 280</td>
                        <td className="pos">+27.3%</td>
                      </tr>
                      <tr>
                        <td>2029</td>
                        <td>Rs 240</td>
                        <td>Rs 325</td>
                        <td className="pos">+35.4%</td>
                      </tr>
                    </tbody>
                    </table>
                  </div>
                </div>
              </div>
                  </Fragment>,
                  <Fragment key="tech">
              <div className="tech-grid">
                <div className="tech-card">
                  <div className="tech-top">
                    <div className="tech-icon g" style={{ fontSize: '20px' }}>⚡</div>
                    <div>
                      <div className="tech-title">Renewable energy optimiser</div>
                      <div className="tech-desc">
                        Intelligent energy management platform: analyses consumption across manufacturing,
                        warehouses, and transport to drive sustainable energy adoption.
                      </div>
                    </div>
                  </div>
                  <div className="tech-bars">
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Cost reduction</span>
                        <span style={{ color: 'var(--g600)', fontWeight: '500' }}>High</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '80%', background: 'var(--g400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Carbon footprint minimisation</span>
                        <span style={{ color: 'var(--g600)', fontWeight: '500' }}>Very high</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '90%', background: 'var(--g400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Operational efficiency</span>
                        <span style={{ color: 'var(--g600)', fontWeight: '500' }}>High</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '75%', background: 'var(--t400)' }}></div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <div className="tech-feat">Neural networks, decision trees, and random forests analyse historical energy patterns</div>
                    <div className="tech-feat">Time-series forecasting optimises energy procurement and scheduling</div>
                    <div className="tech-feat">Multi-objective algorithms balance cost, carbon, and operational efficiency</div>
                  </div>
                </div>
                <div className="tech-card">
                  <div className="tech-top">
                    <div className="tech-icon b" style={{ fontSize: '20px' }}>🔗</div>
                    <div>
                      <div className="tech-title">Blockchain product traceability</div>
                      <div className="tech-desc">
                        Distributed ledger creating an immutable product journey record from raw materials to end
                        consumers, providing visibility into tier 2, 3, and 4 suppliers.
                      </div>
                    </div>
                  </div>
                  <div className="tech-bars">
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Supply chain visibility</span>
                        <span style={{ color: 'var(--b400)', fontWeight: '500' }}>Full</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '95%', background: 'var(--b400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Data privacy</span>
                        <span style={{ color: 'var(--b400)', fontWeight: '500' }}>High</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '80%', background: 'var(--b400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Implementation complexity</span>
                        <span style={{ color: 'var(--c400)', fontWeight: '500' }}>High</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '78%', background: 'var(--c400)' }}></div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <div className="tech-feat">Permissioned blockchain with smart contracts records every transaction</div>
                    <div className="tech-feat">RFID tags and sensors auto-capture product info at each supply chain stage</div>
                    <div className="tech-feat">Cryptographic techniques maintain privacy while ensuring transparency</div>
                  </div>
                </div>
                <div className="tech-card">
                  <div className="tech-top">
                    <div className="tech-icon t" style={{ fontSize: '20px' }}>🌎</div>
                    <div>
                      <div className="tech-title">Carbon footprint tracker</div>
                      <div className="tech-desc">
                        Processes complex supply chain data across transport, energy, manufacturing, and materials
                        to calculate accurate Scope 1, 2, and 3 emissions.
                      </div>
                    </div>
                  </div>
                  <div className="tech-bars">
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Scope 1 + 2 accuracy</span>
                        <span style={{ color: 'var(--t400)', fontWeight: '500' }}>Very high</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '92%', background: 'var(--t400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Scope 3 coverage</span>
                        <span style={{ color: 'var(--t400)', fontWeight: '500' }}>High</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '78%', background: 'var(--t400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Automated reporting</span>
                        <span style={{ color: 'var(--g600)', fontWeight: '500' }}>Full</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '95%', background: 'var(--g400)' }}></div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <div className="tech-feat">Standardised methodologies per international carbon accounting standards</div>
                    <div className="tech-feat">Advanced analytics identify emission patterns and optimisation opportunities</div>
                    <div className="tech-feat">Continuous tracking with automated trend analysis and reporting</div>
                  </div>
                </div>
                <div className="tech-card">
                  <div className="tech-top">
                    <div className="tech-icon a" style={{ fontSize: '20px' }}>📦</div>
                    <div>
                      <div className="tech-title">Sustainable packaging advisor</div>
                      <div className="tech-desc">
                        PackSustain Advisor analyses packaging requirements: strength, durability, lifecycle, and
                        protection needs to recommend optimal sustainable solutions.
                      </div>
                    </div>
                  </div>
                  <div className="tech-bars">
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>LCA datasets</span>
                        <span style={{ color: 'var(--a400)', fontWeight: '500' }}>8,000+</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '85%', background: 'var(--a400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Impact categories evaluated</span>
                        <span style={{ color: 'var(--a400)', fontWeight: '500' }}>17</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '70%', background: 'var(--a400)' }}></div>
                      </div>
                    </div>
                    <div className="tbar-row">
                      <div className="tbar-label">
                        <span>Database integrations</span>
                        <span style={{ color: 'var(--g600)', fontWeight: '500' }}>3+</span>
                      </div>
                      <div className="tbar-track">
                        <div className="tbar-fill" style={{ width: '60%', background: 'var(--g400)' }}></div>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '12px' }}>
                    <div className="tech-feat">Evaluates 17 LCA-based categories including carbon footprint and land use</div>
                    <div className="tech-feat">Connects to ecoinvent, EU Product Environmental Footprint, material libraries</div>
                    <div className="tech-feat">Recommends optimal packaging balancing protection and recyclability</div>
                  </div>
                </div>
              </div>
                  </Fragment>,
                  <Fragment key="ops">
              <div className="ops-grid">
                <div className="sol-card">
                  <div className="sol-card-title">Native set-up for audits</div>
                  <div className="sol-desc">
                    Leveraging cultural proximity, language fluency, and local relationships to uncover supplier
                    issues earlier and foster trust, with measurably better outcomes than remote reviews.
                  </div>
                  <div className="sol-list">
                    <div className="sol-li">Recruit in-country audit officers fluent in regional languages and local norms</div>
                    <div className="sol-li">Partner with NGOs or civil-society groups for joint inspection programs</div>
                    <div className="sol-li">Establish confidential hotlines and digital platforms moderated by native staff</div>
                  </div>
                  <div className="ops-vis">
                    <div>
                      <div className="ops-vis-num">30-40%</div>
                      <div className="ops-vis-label">More non-conformities detected vs remote reviews</div>
                    </div>
                    <div>
                      <div className="ops-vis-num">25-30%</div>
                      <div className="ops-vis-label">Faster corrective-action timelines</div>
                    </div>
                    <div>
                      <div className="ops-vis-num">50%</div>
                      <div className="ops-vis-label">Higher remediation engagement</div>
                    </div>
                  </div>
                </div>
                <div className="sol-card">
                  <div className="sol-card-title">Circular economy solutions</div>
                  <div className="sol-desc">
                    A digital marketplace connecting stakeholders for circular packaging flows: integrated
                    logistics, on-site inspection stations, and automated profit calculators for optimal reuse.
                  </div>
                  <div className="sol-list">
                    <div className="sol-li">Digital marketplace with logistics and cost optimisation (50% resale value target)</div>
                    <div className="sol-li">On-site inspection stations evaluate reusability by wear, contamination, and integrity</div>
                    <div className="sol-li">Automated profit calculator factors in half-price resale and incremental fuel costs</div>
                  </div>
                  <div className="ops-vis">
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>60%</div>
                      <div className="ops-vis-label">Reduction in wood-waste streams from packaging reuse</div>
                    </div>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>15-20%</div>
                      <div className="ops-vis-label">Lower supply-chain emissions from optimised routes</div>
                    </div>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>50%</div>
                      <div className="ops-vis-label">Resale value retained on reused packaging</div>
                    </div>
                  </div>
                </div>
              </div>
                  </Fragment>,
                  <Fragment key="enduser">
              <div className="enduser-grid">
                <div className="sol-card">
                  <div className="sol-card-title">In-store waste management</div>
                  <div className="sol-desc">
                    Empowering customers to sort waste on-site via clearly labelled bin stations, elevating
                    recycling rates and strengthening brand loyalty by aligning shopping with eco-values.
                  </div>
                  <div className="funnel-wrap">
                    <div className="funnel-step">
                      <div className="funnel-bar" style={{ width: '100%', background: 'var(--g600)' }}>Waste generated in-store</div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-bar" style={{ width: '80%', background: 'var(--g400)' }}>Sorted at labelled bin stations</div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-bar" style={{ width: '60%', background: 'var(--t400)' }}>Collected by certified recyclers</div>
                    </div>
                    <div className="funnel-step">
                      <div className="funnel-bar" style={{ width: '40%', background: 'var(--t600)' }}>Diverted from landfill (60%)</div>
                    </div>
                  </div>
                  <div className="sol-impact" style={{ marginTop: '12px' }}>
                    <div className="imp-label">Expected impact</div>
                    Up to 60% waste diverted from landfills. Green-Points system drives repeat visits and reduced
                    demand for virgin materials.
                  </div>
                </div>
                <div className="sol-card">
                  <div className="sol-card-title">CO2 footprint transparency</div>
                  <div className="sol-desc">
                    Publicly displaying per-product carbon footprints via LCA empowers informed choices, nudging
                    demand toward lower-emission goods and driving manufacturers to decarbonise.
                  </div>
                  <div style={{ margin: '14px 0 10px' }}>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                      <div style={{ flex: '1', minWidth: '120px', background: 'var(--g50)', border: '0.5px solid var(--g200)', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', color: 'var(--g600)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px' }}>Front-of-pack</div>
                        <div style={{ fontSize: '22px', fontWeight: '500', color: 'var(--g600)' }}>CO2e</div>
                        <div style={{ fontSize: '10px', color: 'var(--muted)' }}>icon + numeric value</div>
                      </div>
                      <div style={{ flex: '1', minWidth: '120px', background: 'var(--t50)', border: '0.5px solid var(--t400)', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', color: 'var(--t600)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px' }}>Shelf tags</div>
                        <div style={{ fontSize: '22px', fontWeight: '500', color: 'var(--t600)' }}>4.2</div>
                        <div style={{ fontSize: '10px', color: 'var(--muted)' }}>kg CO2e per item</div>
                      </div>
                      <div style={{ flex: '1', minWidth: '120px', background: 'var(--b50)', border: '0.5px solid var(--b400)', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', color: 'var(--b400)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px' }}>App/Receipt</div>
                        <div style={{ fontSize: '22px', fontWeight: '500', color: 'var(--b400)' }}>QR</div>
                        <div style={{ fontSize: '10px', color: 'var(--muted)' }}>links to LCA portal</div>
                      </div>
                    </div>
                  </div>
                  <div className="sol-impact">
                    <div className="imp-label">Expected impact</div>
                    12-32% of consumers choosing lower-footprint products. Competitive pressure leads to
                    industry-wide emissions reductions.
                  </div>
                </div>
              </div>
                  </Fragment>,
                  <Fragment key="collab">
              <div className="ops-grid">
                <div className="sol-card">
                  <div className="sol-card-title">Collaborative supply chain audits</div>
                  <div className="sol-desc">
                    Large companies pool resources to audit shared suppliers, reducing costs while improving ethical
                    oversight and eliminating audit fatigue for suppliers.
                  </div>
                  <div className="collab-flow">
                    <div className="cf-node">
                      2-4 companies
                      <br />
                      form consortium
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Unified
                      <br />
                      audit checklist
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Joint
                      <br />
                      on-site audits
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Shared findings
                      <br />
                      platform
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Coordinated
                      <br />
                      remediation
                    </div>
                  </div>
                  <div className="ops-vis" style={{ marginTop: '10px' }}>
                    <div>
                      <div className="ops-vis-num">25%</div>
                      <div className="ops-vis-label">Cut in audit expenses</div>
                    </div>
                    <div>
                      <div className="ops-vis-num">95%</div>
                      <div className="ops-vis-label">Decline in repeated audit requests</div>
                    </div>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>Lasting</div>
                      <div className="ops-vis-label">Environmental performance improvements</div>
                    </div>
                  </div>
                </div>
                <div className="sol-card">
                  <div className="sol-card-title">MSME circular economy networks</div>
                  <div className="sol-desc">
                    Large companies leverage networks to connect MSMEs for circular economy implementation,
                    combining scale with agility while supporting India&apos;s 111 million MSME employees.
                  </div>
                  <div className="collab-flow">
                    <div className="cf-node">
                      Map MSME
                      <br />
                      waste streams
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Portal matches
                      <br />
                      by-products
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Workshops on
                      <br />
                      circular practices
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Pilot material
                      <br />
                      reuse projects
                    </div>
                    <div className="cf-arrow">→</div>
                    <div className="cf-node">
                      Dashboard
                      <br />
                      tracks savings
                    </div>
                  </div>
                  <div className="ops-vis" style={{ marginTop: '10px' }}>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>Rs 40L Cr</div>
                      <div className="ops-vis-label">Economic benefits for India by 2050</div>
                    </div>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>20%</div>
                      <div className="ops-vis-label">Material cost savings for MSMEs</div>
                    </div>
                    <div>
                      <div className="ops-vis-num" style={{ color: 'var(--t400)' }}>23%</div>
                      <div className="ops-vis-label">National GHG reduction by 2030</div>
                    </div>
                  </div>
                </div>
              </div>
                  </Fragment>
          ]}
        />
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
        {" "}
      </section>
      <div className="quote-section">
        <div className="quote-text">
          &quot;Ethics is no longer a luxury or a choice, but a fundamental requirement for business success
          in today&apos;s world.&quot;
        </div>
        <div className="quote-author">Klaus Schwab | Founder and Executive Chairman, World Economic Forum</div>
      </div>
      <footer>
        <div className="footer-name">Aman Tater</div>
        <div className="footer-note">Ethical Supply Chain in Electronics Industry | Portfolio Case Study</div>
        <div className="footer-note">amantater026@gmail.com</div>
      </footer>
    </ProjectPage>
  )
}
