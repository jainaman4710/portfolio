import { ProjectPage } from "../project-page"
import { SolutionTabs } from "../solution-tabs"
import {
  AdvanceChart,
  CityChart,
  LeadTimeChart,
  PlatformChart,
  PolicyCompareChart,
  PricingChart,
  RatioChart,
  RevenueChart,
  RevenueRatioChart,
  RoomCatChart,
  StatusChart,
  TierScatterChart,
  WeeklyChart,
} from "./charts"
import "./hospitality.css"

export const hospitalityMeta = {
  title: "Revenue Optimization in the Hospitality Sector",
  description:
    "A data-driven investigation into booking behavior, cancellation patterns and dynamic pricing across a 25-property hotel chain.",
}

export function HospitalityPage() {
  return (
    <ProjectPage accent="#0D6E6E">
      <>
      <section id="hero" className="pf-hero">
        <div className="pf-container">
          <div className="pf-rule"></div>
          <div className="pf-eyebrow">Data analysis project · 2025</div>
          <h1>Optimizing revenue leakage &amp; profitability</h1>
          <p className="pf-hero-lede">A data-driven investigation into booking behavior, cancellation patterns, and dynamic pricing across a 25-property hotel chain — identifying and quantifying every rupee left on the table.</p>
          <div className="pf-stats">
            <div className="pf-stat"><div className="pf-stat-value">134,590</div><div className="pf-stat-label">Booking transactions analyzed</div></div>
            <div className="pf-stat"><div className="pf-stat-value">25</div><div className="pf-stat-label">Properties across 4 cities</div></div>
            <div className="pf-stat pf-stat-key"><div className="pf-stat-value">+20.86%</div><div className="pf-stat-label">Combined revenue uplift</div></div>
            <div className="pf-stat"><div className="pf-stat-value">~15%</div><div className="pf-stat-label">Estimated revenue leakage</div></div>
          </div>
        </div>
      </section>

      {/* ═══ DATA ═══ */}
      <section id="overview" className="pf-section">
        <div className="pf-container">
          <div className="pf-label">Dataset</div>
          <h2>Five tables, one story</h2>
          <p className="pf-lede">The dataset spans May–July across 25 properties, four cities, and four room categories — covering everything from daily occupancy to individual booking transactions. <a href="https://docs.google.com/spreadsheets/d/1qJC1u8-5LOwTSfFw-SGhrd7_gJogoRVn/edit?usp=sharing&ouid=100097722024397515424&rtpof=true&sd=true" target="_blank">View dataset →</a></p>
          <div className="pf-grid pf-grid-3" style={{ marginBottom: '48px' }}>
            <div className="pf-card data-card">
              <div className="data-card-icon">📅</div><div className="rows">92 rows</div>
              <h3>dim_date</h3>
              <p>Date, month-year, week number, and day type (weekday / weekend) — the temporal backbone of all trend analysis.</p>
            </div>
            <div className="pf-card data-card">
              <div className="data-card-icon">🏨</div><div className="rows">25 rows</div>
              <h3>dim_hotels</h3>
              <p>Property ID, name, category (Business / Luxury), and city across Bangalore, Mumbai, Pune, and Hyderabad.</p>
            </div>
            <div className="pf-card data-card">
              <div className="data-card-icon">🛏</div><div className="rows">4 rows</div>
              <h3>dim_rooms</h3>
              <p>Four room types: Standard (RT1), Elite (RT2), Premium (RT3), and Presidential (RT4).</p>
            </div>
            <div className="pf-card data-card">
              <div className="data-card-icon">📊</div><div className="rows">9,200 rows</div>
              <h3>fact_aggregated_bookings</h3>
              <p>Successful bookings and room capacity per property-date-room combination. A composite primary key was constructed from three columns.</p>
            </div>
            <div className="pf-card data-card data-card-wide">
              <div className="data-card-icon">🔖</div><div className="rows">134,590 rows</div>
              <h3>fact_bookings — the main event</h3>
              <p>Granular transaction table: booking ID, property, dates, guests, platform, ratings, booking status (checked out / no show / cancelled), revenue generated, and revenue realised. The 60% refund gap between generated and realised revenue for all cancellations is the central revenue leakage signal found here.</p>
            </div>
          </div>
          <div className="pf-card pf-chart">
            <div className="pf-chart-title">Booking platform distribution</div>
            <div className="pf-chart-sub">&quot;Other&quot; leads with ~38%; Direct Offline is the least-used channel at ~4%</div>
            <PlatformChart />
          </div>
          <div className="pf-grid pf-grid-2">
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Booking status breakdown</div>
              <div className="pf-chart-sub">~25% cancellation rate — each cancellation leaks 60% of the booking value under the current policy</div>
              <StatusChart />
            </div>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Days booked in advance</div>
              <div className="pf-chart-sub">Most bookings happen within 7 days — same-day bookings are the single largest segment</div>
              <AdvanceChart />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDA ═══ */}
      <section id="eda" className="pf-section">
        <div className="pf-container">
          <div className="pf-label">Exploratory analysis</div>
          <h2>Key findings from the data</h2>
          <p className="pf-lede">Eight significant observations surfaced during EDA, directly shaping the design of both revenue solutions.</p>
          <div className="pf-grid pf-grid-2" style={{ marginBottom: '48px' }}>
            <div className="pf-card finding-card">
              <div className="finding-num">01</div>
              <div><h4>Weekly demand valleys</h4><p>Below-average bookings in Week 3 of May and Weeks 1 &amp; 4 of June — likely seasonal weather patterns rather than pricing or operational causes.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">02</div>
              <div><h4>Cancellations mirror booking trends</h4><p>Cancellations track the overall booking curve closely with no anomalous spikes, suggesting systematic rather than event-driven churn across the portfolio.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">03</div>
              <div><h4>Mumbai leads, Delhi lags</h4><p>Mumbai holds the highest booking volume and the most hotels. Delhi is at the opposite end. No city shows disproportionate cancellation surges relative to its booking volume.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">04</div>
              <div><h4>60% refund — the core leakage signal</h4><p>All cancelled bookings refund exactly 60% uniformly — a static policy regardless of timing. Revenue ratio is binary: 1.0 for checkouts/no-shows, 0.4 for cancellations.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">05</div>
              <div><h4>Ratings missing for ~40% of stays</h4><p>Approximately 60% of completed stays received a rating. Cancelled and no-show bookings produce zero ratings — no imputation needed for the primary analysis.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">06</div>
              <div><h4>Same-day bookings dominate</h4><p>Days-booked-in-advance is heavily right-skewed: mode = 0. Most bookings cluster in the final 7 days — a critical input for the lead-time variable in dynamic pricing.</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">07</div>
              <div><h4>Three natural performance tiers</h4><p>Scatter of average occupancy vs. mean ratings three clusters: 4 underperformers (&lt;50% occ, &lt;2.5★), 9 mid-tier, and 12 top-tier (&gt;60% occ, &gt;4.0★).</p></div>
            </div>
            <div className="pf-card finding-card">
              <div className="finding-num">08</div>
              <div><h4>Revenue leakage is policy-driven, not platform-driven</h4><p>All platforms, cities, and properties show the exact same 0.4/1.0 revenue ratio split. The leakage is entirely a function of the cancellation policy — not the booking channel.</p></div>
            </div>
          </div>

          {/* EDA Charts Row 1 */}
          <div className="pf-grid pf-grid-2" style={{ marginBottom: '24px' }}>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Revenue ratio by booking status</div>
              <div className="pf-chart-sub">Binary split — cancellations always return 0.4, checkouts always return 1.0</div>
              <RevenueRatioChart />
            </div>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Cancellation rate by city</div>
              <div className="pf-chart-sub">Uniform cancellation rates across cities — no geographic anomaly</div>
              <CityChart />
            </div>
          </div>

          {/* EDA Charts Row 2 */}
          <div className="pf-card pf-chart">
            <div className="pf-chart-title">Property performance scatter — Occupancy vs. Rating</div>
            <div className="pf-chart-sub">Three clusters emerge naturally; tier membership drives the entire portfolio strategy</div>
            <TierScatterChart />
          </div>

          {/* EDA Charts Row 3 */}
          <div className="pf-grid pf-grid-2">
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Booking volume by room category</div>
              <div className="pf-chart-sub">Elite and Standard rooms drive the bulk of transactions</div>
              <RoomCatChart />
            </div>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Weekly booking trend (May – July)</div>
              <div className="pf-chart-sub">Demand valleys visible in Week 3 of May and Week 1 of June</div>
              <WeeklyChart />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SOLUTIONS ═══ */}
      <section id="solutions" className="pf-section">
        <div className="pf-container">
          <div className="pf-label">Revenue solutions</div>
          <h2>Two levers, one framework</h2>
          <p className="pf-lede">Two independent but complementary interventions designed, back-tested, and quantified — plus a portfolio management strategy based on the performance tiers.</p>
          <SolutionTabs label="Solution areas" tabs={[
      { id: "cancellation", label: "① Cancellation policy", content: (<>
            <p className="pf-lede" style={{ marginBottom: '24px' }}>The existing policy returns 60% on every cancellation regardless of timing — leaving revenue on the table for last-minute cancellations while offering little flexibility incentive to advance planners. Three replacement policies were evaluated using estimated cancellation lead times.</p>
            <div className="pf-grid pf-grid-3" style={{ marginBottom: '24px' }}>
              <div className="pf-card policy-card">
                <div className="pf-chip">Policy 1</div>
                <h4>Strict Retention</h4>
                <div className="policy-row"><span className="label">0–1 days before</span><span className="val">10% refund</span></div>
                <div className="policy-row"><span className="label">2–7 days before</span><span className="val">30% refund</span></div>
                <div className="policy-row"><span className="label">8+ days before</span><span className="val">70% refund</span></div>
                <div className="policy-row total"><span className="label">Revenue uplift</span><span className="val">+9.24%</span></div>
                <div className="sat-label"><span>Satisfaction (out of 10)</span><span>4.72/10</span></div>
                <div className="sat-track"><div className="sat-fill" style={{ width: '47%' }}></div></div>
              </div>
              <div className="pf-card policy-card selected">
                <div className="pf-chip pf-chip-solid">✓ Selected — Policy 2</div>
                <h4>Balanced Excellence</h4>
                <div className="policy-row"><span className="label">0–1 days before</span><span className="val good">20% refund</span></div>
                <div className="policy-row"><span className="label">2–7 days before</span><span className="val mid">50% refund</span></div>
                <div className="policy-row"><span className="label">8+ days before</span><span className="val good">80% refund</span></div>
                <div className="policy-row total"><span className="label">Revenue uplift</span><span className="val">+7.65%</span></div>
                <div className="sat-label"><span>Satisfaction (out of 10)</span><span>5.21/10</span></div>
                <div className="sat-track"><div className="sat-fill" style={{ width: '52%' }}></div></div>
              </div>
              <div className="pf-card policy-card">
                <div className="pf-chip">Policy 3</div>
                <h4>Guest-First</h4>
                <div className="policy-row"><span className="label">0–1 days before</span><span className="val">40% refund</span></div>
                <div className="policy-row"><span className="label">2–7 days before</span><span className="val">70% refund</span></div>
                <div className="policy-row"><span className="label">8+ days before</span><span className="val">90% refund</span></div>
                <div className="policy-row total"><span className="label">Revenue uplift</span><span className="val">+7.43%</span></div>
                <div className="sat-label"><span>Satisfaction (out of 10)</span><span>4.94/10</span></div>
                <div className="sat-track"><div className="sat-fill" style={{ width: '49%' }}></div></div>
              </div>
            </div>
            <div className="pf-note" style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '8px' }}>Why Policy 2?</h4>
              <p style={{ maxWidth: '65ch' }}>Policy 1 generates the highest raw revenue (+9.24%) by retaining 90% on last-minute cancellations — but it also scores the <em>lowest</em> on customer satisfaction (4.72/10), meaning aggressive revenue extraction comes at a real cost to guest relationships. Policy 3 improves slightly on satisfaction (4.94/10) but surrenders revenue (+7.43%). Policy 2 is the strategic sweet spot: it earns slightly less than Policy 1 in raw terms (+7.65%) but scores the highest on satisfaction (5.21/10) — the only policy where both metrics move in a favorable direction together. The graduated structure also naturally aligns with booking behavior, rewarding advance planners with 80% refunds while deterring last-minute cancellations through 80% revenue retention.<br /><br /><span>Net revenue uplift from Policy 2: +7.65% · Satisfaction: 5.21/10</span></p>
            </div>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Revenue uplift vs. satisfaction score — all policies</div>
              <div className="pf-chart-sub">Policy 2 achieves the best combined position on both axes</div>
              <PolicyCompareChart />
            </div>
          </>) },
      { id: "pricing", label: "② Dynamic pricing", content: (<>
            <p className="pf-lede" style={{ marginBottom: '24px' }}>A tri-variable dynamic pricing model adjusts the base room rate in real time based on three demand signals derived directly from the booking data.</p>
            <div className="pricing-model">
              <div>
                <div className="pf-card var-card">
                  <h4>Variable 1 — Occupancy Rate Deviation</h4>
                  <p>Price adjusts based on how far current occupancy for a property-room-date combination deviates from its historical average. High occupancy triggers price increases to capture willingness-to-pay; low occupancy triggers discounts to stimulate fill.</p>
                  <div className="pf-code">deviation = (current_occ − avg_occ) / avg_occ</div>
                </div>
                <div className="pf-card var-card">
                  <h4>Variable 2 — Day Type (Weekend/Weekday)</h4>
                  <p>Weekends attract a natural demand premium. The model captures this explicitly as a multiplier rather than letting it stay implicit in the occupancy average, ensuring weekday discounts also run independently to maintain occupancy momentum on slower days.</p>
                  <div className="pf-code">day_mult = 1.10 (weekend) | 0.95 (weekday)</div>
                </div>
                <div className="pf-card var-card">
                  <h4>Variable 3 — Booking Lead Time</h4>
                  <p>Lead time is a powerful proxy for demand urgency and booking certainty. The logic is behavioral: a guest booking today for tonight is price-inelastic — they need the room and have few alternatives. A guest booking 3 weeks out has time to compare and is sensitive to price. The model exploits this asymmetry in three bands:</p>
                  <div className="pf-table-wrap"><table className="pf-table">
                    <thead><tr><th>Lead Time</th><th>Factor</th><th>Rationale</th></tr></thead>
                    <tbody>
                      <tr><td>0–3 days</td><td>× 1.15</td><td>Scarcity premium — high urgency, low alternatives</td></tr>
                      <tr><td>4–14 days</td><td>× 1.00</td><td>Neutral — standard booking window, base rate applies</td></tr>
                      <tr><td>15+ days</td><td>× 0.90</td><td>Early-bird incentive — reduces uncertainty, locks in revenue</td></tr>
                    </tbody>
                  </table></div>
                  <div className="pf-code">final_price = base × (1 + occ_factor) × day_mult × lead_factor</div>
                </div>
              </div>
              <div>
                <div className="pf-card pf-chart">
                  <div className="pf-chart-title">Price multiplier by occupancy deviation</div>
                  <div className="pf-chart-sub">Weekend vs. weekday response curves</div>
                  <PricingChart />
                </div>
                <div className="pf-card pf-chart" style={{ marginTop: '0' }}>
                  <div className="pf-chart-title">Lead time price factor</div>
                  <div className="pf-chart-sub">How far in advance a booking was made determines the price multiplier</div>
                  <LeadTimeChart />
                </div>
              </div>
            </div>
            <div className="pf-note" style={{ marginTop: '24px' }}>
              <strong>Revenue uplift from dynamic pricing: +12.55%</strong>
              <p style={{ marginTop: '8px' }}>Back-tested by replacing revenue_generated with new_revenue_generated under the model, then applying Policy 2 cancellation retention rates to arrive at new_revenue_realised. Both levers were also tested in combination, yielding the cumulative +20.86%.</p>
            </div>
          </>) },
      { id: "portfolio", label: "③ Portfolio tiers", content: (<>
            <p className="pf-lede" style={{ marginBottom: '24px' }}>Scatter analysis of average occupancy vs. average guest rating across all 25 propertiesed three natural performance clusters — each requiring a distinct strategic response.</p>
            <div className="pf-table-wrap"><table className="pf-table">
              <thead><tr><th>Tier</th><th>Properties</th><th>Avg Occupancy</th><th>Avg Rating</th><th>Revenue Share</th><th>Recommended Action</th></tr></thead>
              <tbody>
                <tr>
                  <td><span className="tier-dot t1"></span>Top Tier</td>
                  <td>12</td><td data-tip="65%+ — brand's competitive advantage">65%+</td><td>4.0+</td><td>60%</td>
                  <td><span className="pf-chip">Expand &amp; Market Aggressively</span></td>
                </tr>
                <tr>
                  <td><span className="tier-dot t2"></span>Mid Tier</td>
                  <td>9</td><td data-tip="50–60% — viable, high ROI improvement potential">50–60%</td><td>2.9–3.1</td><td>30%</td>
                  <td><span className="pf-chip">Invest in Service &amp; Infrastructure</span></td>
                </tr>
                <tr>
                  <td><span className="tier-dot t3"></span>Bottom Tier</td>
                  <td>4</td><td data-tip="Below 50% — dragging on brand equity">&lt;50%</td><td>&lt;2.5</td><td>10%</td>
                  <td><span className="pf-chip">Rebrand, Convert, or Divest</span></td>
                </tr>
              </tbody>
            </table></div>
            <div className="pf-grid pf-grid-3 tier-notes" style={{ marginTop: '24px', gap: '16px' }}>
              <div className="pf-note">
                <h4><span className="tier-dot t1"></span>Top Tier — Hold &amp; Scale</h4>
                <p>Capacity expansion, premium amenities, aggressive digital marketing. Primary source of revenue and brand reputation.</p>
              </div>
              <div className="pf-note">
                <h4><span className="tier-dot t2"></span>Mid Tier — Highest ROI Focus</h4>
                <p>Ratings around 3 signal addressable service issues. Staff training and infrastructure upgrades can move these properties to top-tier.</p>
              </div>
              <div className="pf-note">
                <h4><span className="tier-dot t3"></span>Bottom Tier — Strategic Pivot</h4>
                <p>Complete renovation + rebrand, convert to extended-stay/corporate housing, or divest and reallocate capital to higher-performing markets.</p>
              </div>
            </div>
          </>) }
      ]} />
        </div>
      </section>

      {/* ═══ RESULTS ═══ */}
      <section id="results" className="pf-section">
        <div className="pf-container">
          <div className="pf-label">Quantified impact</div>
          <h2>What the numbers say</h2>
          <p className="pf-lede">Both interventions were back-tested on the full 134,590-row dataset. The combined effect is a 20.86% revenue increase with no new customer acquisition cost.</p>
          <div className="pf-grid pf-grid-4" style={{ marginBottom: '48px' }}>
            <div className="pf-card result-card"><div className="result-icon">📋</div><div className="result-num">+7.65%</div><div className="result-label">Revenue uplift from<br />Policy 2 cancellation reform</div></div>
            <div className="pf-card result-card"><div className="result-icon">📈</div><div className="result-num">+12.55%</div><div className="result-label">Revenue uplift from<br />dynamic pricing model</div></div>
            <div className="pf-card result-card pf-stat-key"><div className="result-icon">🎯</div><div className="result-num">+20.86%</div><div className="result-label">Total combined<br />revenue increase</div></div>
            <div className="pf-card result-card"><div className="result-icon">⭐</div><div className="result-num">5.21/10</div><div className="result-label">Customer satisfaction<br />score under Policy 2</div></div>
          </div>
          <div className="pf-card pf-chart">
            <div className="pf-chart-title">Simulated revenue uplift — stacked contribution by lever</div>
            <div className="pf-chart-sub">Each bar shows the indexed revenue across scenarios; Policy 2 + Dynamic Pricing combined yield the maximum gain</div>
            <RevenueChart />
          </div>
          <div className="pf-grid pf-grid-2" style={{ marginTop: '24px' }}>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Cancellation timing assumption model</div>
              <div className="pf-chart-sub">How lead time was estimated for policy back-testing</div>
              <div className="assume">
                <div className="assume-row"><span className="assume-key">≥ 8 days</span><span>Cancels at 40% of original lead time<br /><small>days_cancelled = int(lead × 0.4)</small></span></div>
                <div className="assume-row"><span className="assume-key">2–7 days</span><span>Cancels at 60% of original lead time<br /><small>days_cancelled = int(lead × 0.6)</small></span></div>
                <div className="assume-row assume-last"><span className="assume-key">0–1 days</span><span>Cancels at 80% of original lead time<br /><small>days_cancelled = int(lead × 0.8)</small></span></div>
                <p className="assume-note">These assumptions distribute cancellations across policy tiers before revenue is recalculated under each scenario.</p>
              </div>
            </div>
            <div className="pf-card pf-chart">
              <div className="pf-chart-title">Revenue retention rate — before vs. after</div>
              <div className="pf-chart-sub">How Policy 2 shifts revenue retention per cancellation timing bucket</div>
              <RatioChart />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WORKFLOW ═══ */}
      <section id="workflow" className="pf-section">
        <div className="pf-container">
          <div className="pf-label">Analytical workflow</div>
          <h2>From raw data to revenue insights</h2>
          <p className="pf-lede">A six-step structured pipeline — from data cleaning through policy simulation to final portfolio recommendations.</p>
          <div className="workflow-steps">
            <div className="wf-step"><div className="wf-dot">🧹</div><h4>Data Cleaning</h4><p>Standardize columns, create primary keys, fix date formats, verify no duplicates</p></div>
            <div className="wf-step"><div className="wf-dot">🔍</div><h4>EDA</h4><p>Booking trends, cancellation patterns, revenue ratios, platform &amp; city analysis</p></div>
            <div className="wf-step"><div className="wf-dot">📐</div><h4>Feature Engineering</h4><p>Days booked in advance, cancellation lead time estimation, occupancy rate matrices</p></div>
            <div className="wf-step"><div className="wf-dot">⚖️</div><h4>Policy Simulation</h4><p>Three cancellation policies evaluated on historical data; Policy 2 selected</p></div>
            <div className="wf-step"><div className="wf-dot">💰</div><h4>Dynamic Pricing</h4><p>Tri-variable model built on occupancy deviation, day type, and booking lead time</p></div>
            <div className="wf-step"><div className="wf-dot">📢</div><h4>Recommendations</h4><p>Portfolio tiering strategy, phased implementation roadmap, risk mitigation</p></div>
          </div>
          <div className="pf-label" style={{ marginTop: '48px' }}>Implementation roadmap</div>
          <h2 style={{ marginBottom: '1rem' }}>Three-phase rollout</h2>
          <p className="pf-lede" style={{ marginBottom: '24px' }}>Staged deployment reduces risk while capturing immediate revenue wins in Phase 1.</p>
          <div className="pf-grid pf-grid-3">
            <div className="pf-card phase-card">
              <div className="phase-num">1</div><div className="pf-chip">Phase 1</div>
              <h4>Foundation</h4><div className="phase-time">Months 1–6</div>
              <div className="phase-item">Deploy new cancellation policy across all properties</div>
              <div className="phase-item">Staff training on policy rationale and guest communication</div>
              <div className="phase-item">A/B test dynamic pricing at 3–5 pilot properties</div>
              <div className="phase-item">Establish baseline KPI dashboard (RevPAR, ADR, occupancy)</div>
            </div>
            <div className="pf-card phase-card">
              <div className="phase-num">2</div><div className="pf-chip">Phase 2</div>
              <h4>Market Leadership</h4><div className="phase-time">Months 7–12</div>
              <div className="phase-item">Full dynamic pricing deployment — all 25 properties</div>
              <div className="phase-item">Launch mid-tier property improvement programs</div>
              <div className="phase-item">Begin strategic evaluation of bottom-tier properties</div>
              <div className="phase-item">Week-on-Week reporting and competitive intelligence</div>
            </div>
            <div className="pf-card phase-card">
              <div className="phase-num">3</div><div className="pf-chip">Phase 3</div>
              <h4>Innovation &amp; Scale</h4><div className="phase-time">Months 13–24</div>
              <div className="phase-item">ML demand forecasting integrated into pricing engine</div>
              <div className="phase-item">Automated pricing with human oversight layer</div>
              <div className="phase-item">Portfolio restructuring decisions finalized</div>
              <div className="phase-item">Adjacent revenue streams — events, co-working, bundles</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="pf-footer">
        <p><strong>Revenue Optimization in the Hospitality Sector</strong></p>
        <p style={{ marginTop: '0.4rem' }}>
          Aman Tater &nbsp;·&nbsp;
          <a href="mailto:amantater026@gmail.com">amantater026@gmail.com</a> &nbsp;·&nbsp;
          <a href="https://docs.google.com/spreadsheets/d/1qJC1u8-5LOwTSfFw-SGhrd7_gJogoRVn/edit?usp=sharing&ouid=100097722024397515424&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer">View Dataset →</a>
        </p>
        <p style={{ marginTop: '0.4rem' }}>Analysis based on 134,590 booking transactions across 25 properties · Tools: Python, pandas, matplotlib, seaborn</p>
      </footer>
      </>
    </ProjectPage>
  )
}
