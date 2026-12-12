import { ProjectPage } from "../project-page"
import { GmvChartChart } from "./charts"
import "./electromart.css"

export const electromartMeta = {
  title: "ElectroMart Analytics \u00b7 IIT KGP General Championship Data Analytics 2025",
  description: "Reallocated an electronics retailer\u2019s fixed \u20b9846 Cr marketing budget across 9 channels to lift projected revenue.",
}

export function ElectromartPage() {
  return (
    <ProjectPage accent="#C8962E" className="pg-electromart">
      <section className="hero" id="overview">
        <p className="eyebrow">IIT Kharagpur · General Championship Data Analytics 2025</p>
        <h1>
          ElectroMart
          <br />
          <em>Marketing Analytics</em>
          <br />
          &amp; Budget Optimisation
        </h1>
        <p className="hero-sub">
          A full-stack data science case study for an Ontario-based electronics e-commerce firm, spanning
          exploratory analysis of 1.65M order records, KPI architecture, Ridge Regression modelling with
          hypothesis testing, and gradient-ascent budget optimisation across 9 marketing channels. Awarded
          {" "}
          <strong style={{ color: 'var(--gold)' }}>Gold Medal</strong>
          {" "}
          at IIT KGP General Championship Data Analytics 2025.
        </p>
        <div className="stat-row">
          <div className="stat">
            <span className="stat-val">🥇 Gold</span>
            <span className="stat-label">GC Data Analytics 2025</span>
          </div>
          <div className="stat">
            <span className="stat-val">128%</span>
            <span className="stat-label">Optimised ROI</span>
          </div>
          <div className="stat">
            <span className="stat-val">₹10.94B</span>
            <span className="stat-label">Projected Revenue</span>
          </div>
          <div className="stat">
            <span className="stat-val">0.968</span>
            <span className="stat-label">Ridge R²</span>
          </div>
          <div className="stat">
            <span className="stat-val">1.65M</span>
            <span className="stat-label">Order Records</span>
          </div>
          <div className="stat">
            <span className="stat-val">7 datasets</span>
            <span className="stat-label">Problem Datasets</span>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="context">
        <p className="sec-eyebrow">01 · Context</p>
        <h2 className="sec-title">The Business Problem</h2>
        <p className="sec-desc">
          ElectroMart&apos;s CFO raised concerns: over the previous 12 months, the company spent ₹8.46B on
          marketing while generating only ₹4.04B in revenue, meaning spend outpaced revenue by more than 2×.
          Only
          {" "}
          <strong style={{ color: 'var(--red)' }}>1 of 12 months</strong>
          {" "}
          saw revenue exceed that month&apos;s marketing spend. The question was whether to cut the budget,
          or prove that smarter allocation of the same budget could turn this around.
        </p>
        <div className="grid-2">
          <div className="card">
            <p className="card-label">Company Profile</p>
            <p style={{ fontSize: '.87rem', color: 'var(--label)', lineHeight: '1.75' }}>
              ElectroMart is an Ontario, Canada-based e-commerce firm specialising in consumer electronics,
              cameras, gaming hardware, speakers, and home audio. They run large-scale promotions (Big
              Billion Day analogues) and invest heavily in multi-channel advertising: TV, digital, SEM,
              sponsorship, affiliates, and more. Canada&apos;s e-commerce market is on track to exceed
              {" "}
              <strong style={{ color: 'var(--gold)' }}>$130B by 2027</strong>
              , making smart allocation critical.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginTop: '1rem' }}>
              <span className="pill p-gold">Ontario, Canada</span>
              {" "}
              <span className="pill p-cyan">Electronics</span>
              {" "}
              <span className="pill p-cyan">E-Commerce</span>
              {" "}
              <span className="pill p-gold">B2C</span>
              {" "}
              <span className="pill p-purple">Jul 2023–Jun 2024</span>
            </div>
          </div>
          <div className="card">
            <p className="card-label">Three Core Objectives</p>
            <div className="steps">
              <div className="step">
                <span className="step-num">01</span>
                <div>
                  <h4>Performance Driver Analysis</h4>
                  <p>
                    Which KPIs drive top-line GMV? Used distance correlation (dCor) to capture non-linear
                    dependencies, going beyond Pearson to detect saturation, threshold, and compounding
                    effects.
                  </p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">02</span>
                <div>
                  <h4>Marketing ROI Impact</h4>
                  <p>
                    Quantify the revenue elasticity of each of 9 advertising channels via a log-linear Ridge
                    Regression model. Log transform captures diminishing returns; Ridge handles
                    multicollinearity between highly correlated channels.
                  </p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">03</span>
                <div>
                  <h4>Budget Optimisation</h4>
                  <p>
                    Apply constrained gradient-ascent optimisation, 100 random restarts, to maximise
                    projected GMV subject to a fixed ₹8.46B total budget with per-channel min/max
                    constraints.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="data">
        <p className="sec-eyebrow">02 · Data</p>
        <h2 className="sec-title">Data Sources &amp; Preprocessing</h2>
        <p className="sec-desc">
          All datasets were provided as part of the problem statement and integrated into a unified
          analytical frame covering July 2023 – June 2024. Total processed order records:
          {" "}
          <strong style={{ color: 'var(--gold)' }}>1,648,824</strong>
          .
        </p>
        <div className="grid-3" style={{ marginBottom: '1.4rem' }}>
          <div className="card c-cyan">
            <p className="card-label">Customer Orders</p>
            <p className="card-val">1.65M</p>
            <p className="card-sub">
              Daily order records, GMV, units, payment type, SLA, delivery days, FSN ID, customer ID. Shape:
              (1,648,824 × 34 after feature engineering)
            </p>
          </div>
          <div className="card c-gold">
            <p className="card-label">Media Investment</p>
            <p className="card-val">₹8.46B</p>
            <p className="card-sub">
              12-month spend across 9 channels: TV, Digital, Sponsorship, Content Mktg, Online, Affiliates,
              SEM, Radio, Other
            </p>
          </div>
          <div className="card c-purple">
            <p className="card-label">NPS + Stock Index</p>
            <p className="card-val">Monthly</p>
            <p className="card-sub">
              NPS ranging 44.4–60.0 across the year; monthly stock index as supplementary business health
              signal
            </p>
          </div>
          <div className="card">
            <p className="card-label">Sale Calendar</p>
            <p className="card-val" style={{ fontSize: '1.1rem' }}>Special Dates</p>
            <p className="card-sub">
              Big-ticket promotional event flags, used to engineer binary
              {" "}
              <code>sales_mark</code>
              {" "}
              and
              {" "}
              <code>is_special_date</code>
              {" "}
              indicators
            </p>
          </div>
          <div className="card">
            <p className="card-label">Weather, Ontario</p>
            <p className="card-val" style={{ fontSize: '1.1rem' }}>2023–2024</p>
            <p className="card-sub">
              Daily max/min/mean temperature, precipitation, snow cover. Missing values filled with 3-day
              rolling average (temporal imputation)
            </p>
          </div>
          <div className="card">
            <p className="card-label">SKU + Holidays</p>
            <p className="card-val" style={{ fontSize: '1.1rem' }}>15 holidays</p>
            <p className="card-sub">
              5-level product hierarchy (Super Cat → Cat → Sub-Cat → Vertical → Product). 15 Canadian
              holidays flagged, 45,449 holiday orders identified
            </p>
          </div>
        </div>
        <div className="grid-2">
          <div className="ibox">
            <h4>Cleaning &amp; Imputation Methods</h4>
            <ul className="ilist">
              <li>
                Replaced
                {" "}
                <code>&quot;\N&quot;</code>
                {" "}
                and empty strings in
                {" "}
                <code>deliverybdays</code>
                /
                <code>deliverycdays</code>
                {" "}
                with 0 per case specification
              </li>
              <li>
                Missing GMV imputed via median GMV-per-unit grouped by FSN ID, preserves product-level
                pricing signal
              </li>
              <li>
                Weather nulls: 3-prior + 3-next rolling average, ensures temporal consistency (MICE also
                evaluated but local rolling outperformed it on stationarity tests)
              </li>
              <li>
                IQR filtering on GMV and delivery time, removed distorting extreme outliers without losing
                distribution shape
              </li>
              <li>Postal code validation, eliminated geographic inconsistencies in location-based features</li>
              <li>
                All timestamps standardised to
                {" "}
                <code>%Y-%m-%d</code>
                {" "}
                uniform format
              </li>
            </ul>
          </div>
          <div className="ibox">
            <h4>Feature Engineering, 34 Final Columns</h4>
            <ul className="ilist">
              <li>
                <code>discount_pct = 100 × (MRP − list_price) / MRP</code>
                , actual markdown per order
              </li>
              <li>
                <code>total_delivery_days = deliverybdays + deliverycdays</code>
                , end-to-end fulfillment time
              </li>
              <li>
                <code>delivery_delay_vs_sla</code>
                , difference from contracted SLA target
              </li>
              <li>
                <code>is_weekend</code>
                ,
                {" "}
                <code>is_holiday</code>
                ,
                {" "}
                <code>sales_mark</code>
                ,
                {" "}
                <code>is_special_date</code>
                , binary temporal flags
              </li>
              <li>
                <code>gmv_category = &quot;Luxury&quot;</code>
                {" "}
                if GMV &gt; 80th percentile, else
                {" "}
                <code>&quot;Normal&quot;</code>
              </li>
              <li>
                Monthly order frequency per customer; first-order vs. repeat-order flags from customer
                purchase history
              </li>
              <li>SKU merged with product hierarchy enabling Category, Sub_Category, Vertical groupings</li>
              <li>
                <code>elapsed_time_minutes</code>
                , minutes since first order in dataset; captures overall trend
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="eda">
        <p className="sec-eyebrow">03 · Exploratory Analysis</p>
        <h2 className="sec-title">Exploratory Data Analysis</h2>
        <p className="sec-desc">
          EDA spanned univariate distributions, bivariate correlation analysis, temporal trends,
          product-level decomposition, payment-type behaviour, weather correlations, and customer
          segmentation.
        </p>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div className="chart-wrap">
            <p className="chart-title">Monthly GMV (₹ Crore), Jul 2023 to Jun 2024</p>
            <GmvChartChart height={200} />
          </div>
          <div className="card">
            <p className="card-label">Product-wise GMV Distribution</p>
            <p style={{ fontSize: '.79rem', color: 'var(--muted)', marginBottom: '.9rem' }}>
              A small set of products drives the vast majority of revenue. DSLR cameras alone account for
              35.4% of all GMV.
            </p>
            <div className="bar-chart" id="productBars">
              <div className="bar-row">
                <span className="bar-lbl">DSLR</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}>
                    <span>35.4%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Speaker</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="28" style={{ width: '28%' }}>
                    <span>9.9%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Point &amp; Shoot</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="21" style={{ width: '21%' }}>
                    <span>7.3%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Laptop Speaker</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="16" style={{ width: '16%' }}>
                    <span>5.5%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Home Audio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="16" style={{ width: '16%' }}>
                    <span>5.5%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Others (&lt;1%)</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="35" style={{ width: '35%' }}>
                    <span>12.3%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div className="card">
            <p className="card-label">Category-wise Total GMV (Jul 2023–Jun 2024)</p>
            <div style={{ overflowX: "auto" }}>
              <table className="dtable" style={{ marginTop: '.6rem' }}>
                <tbody>
                <tr>
                  <th>Category</th>
                  <th>Total GMV (₹)</th>
                  <th>Share</th>
                </tr>
                <tr>
                  <td>Camera</td>
                  <td className="mono hl">1,780,718,983</td>
                  <td>
                    <span className="pill p-gold">44.0%</span>
                  </td>
                </tr>
                <tr>
                  <td>EntertainmentSmall</td>
                  <td className="mono">1,293,196,036</td>
                  <td>
                    <span className="pill p-cyan">32.0%</span>
                  </td>
                </tr>
                <tr>
                  <td>GamingHardware</td>
                  <td className="mono">454,665,254</td>
                  <td>
                    <span className="pill p-purple">11.2%</span>
                  </td>
                </tr>
                <tr>
                  <td>CameraAccessory</td>
                  <td className="mono">303,562,521</td>
                  <td>
                    <span className="pill p-blue" style={{ background: 'rgba(30,78,156,.1)', color: 'var(--blue)', border: '1px solid rgba(30,78,156,.3)' }}>7.5%</span>
                  </td>
                </tr>
                <tr>
                  <td>GameCDDVD</td>
                  <td className="mono">213,747,898</td>
                  <td>
                    <span className="pill p-red">5.3%</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ fontWeight: '600', color: 'var(--gold)' }}>TOTAL</td>
                  <td className="mono hl">4,045,890,692</td>
                  <td>
                    <span className="pill p-gold">100%</span>
                  </td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <div className="grid-2" style={{ gap: '.85rem' }}>
              <div className="card c-gold">
                <p className="card-label">Total GMV</p>
                <p className="card-val">₹404Cr</p>
                <p className="card-sub">Total revenue Jul 2023–Jun 2024 across all orders</p>
              </div>
              <div className="card c-cyan">
                <p className="card-label">Total Revenue (net)</p>
                <p className="card-val">₹119Cr</p>
                <p className="card-sub">After discount deductions from GMV</p>
              </div>
              <div className="card c-green">
                <p className="card-label">Avg Order Value</p>
                <p className="card-val">₹2,695</p>
                <p className="card-sub">Per unique order ID across the study period</p>
              </div>
              <div className="card c-blue">
                <p className="card-label">Customer LTV</p>
                <p className="card-val">₹12,379</p>
                <p className="card-sub">AOV × avg purchase freq × 12-month lifespan assumption</p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid-5" style={{ marginBottom: '1.4rem' }}>
          <div className="card c-gold">
            <p className="card-label">Order Fulfilment Rate</p>
            <p className="card-val">81.6%</p>
            <p className="card-sub">Orders delivered on or before SLA</p>
          </div>
          <div className="card c-green">
            <p className="card-label">Delivery Timeliness</p>
            <p className="card-val">95.6%</p>
            <p className="card-sub">Orders delivered within SLA window</p>
          </div>
          <div className="card c-red">
            <p className="card-label">Customer Churn Rate</p>
            <p className="card-val">95.3%</p>
            <p className="card-sub">Customers who did not repurchase</p>
          </div>
          <div className="card c-cyan">
            <p className="card-label">Repeat Purchase Rate</p>
            <p className="card-val">7.7%</p>
            <p className="card-sub">Within the 12-month study window</p>
          </div>
          <div className="card c-purple">
            <p className="card-label">Holiday Orders</p>
            <p className="card-val">45,449</p>
            <p className="card-sub">Orders placed on 15 Canadian holidays</p>
          </div>
          <div className="card c-blue">
            <p className="card-label">First-order Rate</p>
            <p className="card-val">84.3%</p>
            <p className="card-sub">Orders from new customers, acquisition-heavy business</p>
          </div>
          <div className="card c-gold">
            <p className="card-label">Discount Rate (avg)</p>
            <p className="card-val">14.8%</p>
            <p className="card-sub">Average markdown across all orders</p>
          </div>
          <div className="card c-green">
            <p className="card-label">COD:Prepaid GMV</p>
            <p className="card-val">1.41×</p>
            <p className="card-sub">COD orders generate 41% more GMV than prepaid</p>
          </div>
          <div className="card c-red">
            <p className="card-label">GMV Distribution</p>
            <p className="card-val">Right-Skewed</p>
            <p className="card-sub">Most orders near-zero GMV; few high-value transactions drive totals</p>
          </div>
          <div className="card c-cyan">
            <p className="card-label">Delay Threshold</p>
            <p className="card-val">3.5°C</p>
            <p className="card-sub">Temperature above which most delivery delays occur in Ontario</p>
          </div>
        </div>
        <div className="grid-2">
          <div className="card">
            <p className="card-label">Marketing Channel Correlation with Revenue (Pearson)</p>
            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '.9rem' }}>
              Higher correlations indicate stronger linear relationship. Sponsorship, Online Mktg, and
              Affiliates are top linear drivers; Digital shows a negative relationship.
            </p>
            <div className="bar-chart" id="corrBars">
              <div className="bar-row">
                <span className="bar-lbl">Total Investment</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}>
                    <span>1.00</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Online Marketing</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="97" style={{ width: '97%' }}>
                    <span>0.97</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Affiliates</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="96" style={{ width: '96%' }}>
                    <span>0.96</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Sponsorship</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="92" style={{ width: '92%' }}>
                    <span>0.92</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">TV</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="91" style={{ width: '91%' }}>
                    <span>0.91</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">SEM</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="76" style={{ width: '76%' }}>
                    <span>0.76</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Content Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="73" style={{ width: '73%' }}>
                    <span>0.73</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Radio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="34" style={{ width: '34%' }}>
                    <span>0.34</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Digital</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="55" style={{ width: '55%' }}>
                    <span>−0.55</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="acard">
              <h3>🌡️ Weather Impact Discovery</h3>
              <p>
                A threshold effect was identified: delivery delays spike sharply above
                {" "}
                <strong style={{ color: 'var(--gold)' }}>3.5°C</strong>
                , not during extreme cold. This counterintuitive finding reflects order volume surges in
                warm months outpacing logistics capacity, rather than weather directly disrupting shipping.
                <br />
                <br />
                <strong style={{ color: 'var(--gold)' }}>Implication:</strong>
                {" "}
                Pre-scale logistics before warm season. The 3.5°C threshold provides a data-driven trigger
                for activating contingency logistics plans.
              </p>
            </div>
            <div className="ibox">
              <h4>Sales Timing Patterns (2-Hour Heatmap)</h4>
              <ul className="ilist">
                <li>
                  Peak sales:
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>10am–2pm</strong>
                  {" "}
                  consistent across all months
                </li>
                <li>Secondary peak: 8pm–10pm, consistent with mobile browsing after work hours</li>
                <li>
                  Overnight (12am–6am): lowest volume but non-zero, making it a candidate for automated
                  re-marketing
                </li>
                <li>
                  Sales event days show sharp intraday concentration vs. distributed daily pattern on normal
                  days
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="kpis">
        <p className="sec-eyebrow">04 · KPI Framework</p>
        <h2 className="sec-title">Key Performance Indicators</h2>
        <p className="sec-desc">
          A three-tier KPI architecture was designed: Sales &amp; Revenue KPIs, Risk Indicators (KRIs), and
          Environmental Factors. Distance correlation (dCor) was used to rank importance, capturing both
          linear and non-linear dependencies with GMV.
        </p>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div>
            <p style={{ fontSize: '.74rem', color: 'var(--muted)', marginBottom: '.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '.08em' }}>KPI Importance for Revenue, Distance Correlation (dCor)</p>
            <div className="bar-chart" id="kpiBars">
              <div className="bar-row">
                <span className="bar-lbl">Total GMV</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Total Units</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="93" style={{ width: '93%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">NPS Score</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="84" style={{ width: '84%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Unique Customers</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="78" style={{ width: '78%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">First Orders</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="74" style={{ width: '74%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Total Orders</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="71" style={{ width: '71%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Weekend Sales</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="68" style={{ width: '68%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Churn Rate</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="63" style={{ width: '63%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Repeat Orders</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="58" style={{ width: '58%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">AOV Growth %</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="48" style={{ width: '48%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Discount Rate</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="43" style={{ width: '43%' }}></div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Delivery Risk</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="27" style={{ width: '27%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="ibox">
              <h4>Why Distance Correlation (dCor)?</h4>
              <ul className="ilist">
                <li>
                  Pearson correlation only captures
                  {" "}
                  <em>linear</em>
                  {" "}
                  relationships, which is insufficient for marketing data exhibiting saturation curves,
                  thresholds, and interaction effects
                </li>
                <li>
                  dCor detects any statistical dependency including non-linear and non-monotonic ones; zero
                  dCor implies true independence
                </li>
                <li>
                  Key finding:
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>NPS emerged as a stronger revenue driver</strong>
                  {" "}
                  than Pearson suggested, because satisfaction has compounding, lagged future revenue
                  effects that linear measures miss
                </li>
                <li>VIF analysis confirmed no problematic multicollinearity among KPIs (no VIF &gt; 5 found)</li>
              </ul>
            </div>
            <div className="ibox">
              <h4>Pairwise t-Test Significance (p &lt; 0.05)</h4>
              <ul className="ilist">
                <li>
                  <code>total_gmv vs total_units</code>
                  : p = 0.0000 ✓
                </li>
                <li>
                  <code>total_gmv vs total_orders</code>
                  : p = 0.0000 ✓
                </li>
                <li>
                  <code>total_gmv vs weekend_sales</code>
                  : p = 0.0000 ✓
                </li>
                <li>
                  <code>total_gmv vs discount_rate</code>
                  : p = 0.0000 ✓
                </li>
                <li>
                  <code>total_gmv vs repeat_orders</code>
                  : p = 0.0000 ✓
                </li>
                <li>All major KPI pairs significant, confirms these are genuine revenue drivers, not noise</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid-3">
          <div className="card">
            <p className="card-label">Sales &amp; Revenue KPIs</p>
            <div style={{ overflowX: "auto" }}>
              <table className="dtable" style={{ marginTop: '.5rem' }}>
                <tbody>
                <tr>
                  <td>Delivery Timeliness</td>
                  <td className="mono hl-g">95.6%</td>
                </tr>
                <tr>
                  <td>First Order Rate</td>
                  <td className="mono hl">84.3%</td>
                </tr>
                <tr>
                  <td>Repeat Order Rate</td>
                  <td className="mono">15.7%</td>
                </tr>
                <tr>
                  <td>Retention Rate</td>
                  <td className="mono hl-r">7.7%</td>
                </tr>
                <tr>
                  <td>Avg Order Value</td>
                  <td className="mono hl">₹2,695</td>
                </tr>
                <tr>
                  <td>Customer LTV</td>
                  <td className="mono hl">₹12,379</td>
                </tr>
                <tr>
                  <td>High Spender</td>
                  <td className="mono">&gt;75th pctile GMV</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <p className="card-label">Risk Indicators (KRIs)</p>
            <div style={{ overflowX: "auto" }}>
              <table className="dtable" style={{ marginTop: '.5rem' }}>
                <tbody>
                <tr>
                  <td>High Churn Risk</td>
                  <td className="mono hl-r">95.3%</td>
                </tr>
                <tr>
                  <td>Low NPS Risk</td>
                  <td className="mono">% Detractors</td>
                </tr>
                <tr>
                  <td>Delivery Risk</td>
                  <td className="mono">Delayed/Total × 100</td>
                </tr>
                <tr>
                  <td>Proc. SLA Variance</td>
                  <td className="mono hl-r">σ = 53.46</td>
                </tr>
                <tr>
                  <td>SLA Compliance</td>
                  <td className="mono hl-g">81.6%</td>
                </tr>
                <tr>
                  <td>NPS Range (year)</td>
                  <td className="mono">44.4 – 60.0</td>
                </tr>
                <tr>
                  <td>Repeat Purchase</td>
                  <td className="mono">23.8% (6mo window)</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="card">
            <p className="card-label">Environmental &amp; Seasonal KPIs</p>
            <div style={{ overflowX: "auto" }}>
              <table className="dtable" style={{ marginTop: '.5rem' }}>
                <tbody>
                <tr>
                  <td>Weekend GMV vs Weekday</td>
                  <td className="mono hl-g">+19% lift</td>
                </tr>
                <tr>
                  <td>Delay Temperature Threshold</td>
                  <td className="mono hl">3.5°C</td>
                </tr>
                <tr>
                  <td>Holiday Orders</td>
                  <td className="mono">45,449</td>
                </tr>
                <tr>
                  <td>COD:Prepaid GMV Ratio</td>
                  <td className="mono hl">1.41×</td>
                </tr>
                <tr>
                  <td>Luxury vs Normal split</td>
                  <td className="mono">80th pctile threshold</td>
                </tr>
                <tr>
                  <td>SKU Pareto Threshold</td>
                  <td className="mono hl">~2k SKUs = 80% GMV</td>
                </tr>
                <tr>
                  <td>Discount Seeker %</td>
                  <td className="mono">disc. orders / total</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="model">
        <p className="sec-eyebrow">05 · Modelling</p>
        <h2 className="sec-title">Ridge Regression + Hypothesis Testing</h2>
        <p className="sec-desc">
          A log-linear model was built to capture diminishing marginal returns, reflecting the economic
          reality that doubling ad spend does not double revenue. Ridge regularisation handles
          multicollinearity between highly correlated channels (SEM and Digital: r=0.97; Online and
          Affiliates: r=0.99).
        </p>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div>
            <div className="eq">
              <div className="eq-lbl">Per-Channel Revenue Model (Log-Linear)</div>
              R_i = a_i + b_i · log(S_i)
              <br />
              <div className="eq-lbl" style={{ marginTop: '.5rem' }}>Aggregate Revenue (9 channels)</div>
              R_total = Σ(i=1→9) [a_i + b_i · log(S_i)]
              <br />
              <div className="eq-lbl" style={{ marginTop: '.5rem' }}>Where</div>
              R_i = revenue from channel i | S_i = spend on channel i
              <br />
              a_i, b_i = Ridge regression coefficients (α = 0.14)
            </div>
            <div className="eq">
              <div className="eq-lbl">Hypothesis Test (t-statistic)</div>
              t = β / SE(β)  →  Hessian H = ∂²J(w)/∂w²
              <br />
              Cov(w) = H⁻¹  →  σ² = diag(H⁻¹)
              <br />
              <div className="eq-lbl" style={{ marginTop: '.5rem' }}>F-Statistic</div>
              F = Explained Variance / Unexplained Variance
              <br />
              F_computed = 6.70 | F_critical (5%) = 19.38
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card c-gold">
              <p className="card-label">Model Performance, Final Ridge (α=0.14)</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '.5rem' }}>
                <div>
                  <p style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.55rem', color: 'var(--gold)' }}>0.968</p>
                  <p style={{ fontSize: '.72rem', color: 'var(--muted)' }}>R² Score</p>
                </div>
                <div>
                  <p style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.55rem', color: 'var(--cyan)' }}>₹13M</p>
                  <p style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Mean Abs. Error</p>
                </div>
                <div>
                  <p style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.3rem', color: 'var(--purple)' }}>α=0.14</p>
                  <p style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Ridge Alpha (GridSearchCV)</p>
                </div>
                <div>
                  <p style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.3rem', color: 'var(--green)' }}>3-fold CV</p>
                  <p style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Cross-validation strategy</p>
                </div>
              </div>
            </div>
            <div className="ibox">
              <h4>All Coefficients Statistically Significant (t &gt;&gt; t_crit = 2.26)</h4>
              <ul className="ilist">
                <li>
                  SEM: t =
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>10,080</strong>
                  , most precisely estimated coefficient
                </li>
                <li>
                  Content Marketing: t =
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>9,800</strong>
                </li>
                <li>
                  Sponsorship: t =
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>9,775</strong>
                </li>
                <li>Online Marketing: t = 8,307 | TV: t = 7,807 | Affiliates: t = 7,900</li>
                <li>Radio: t = 4,577 | Other: t = 4,050 | Digital: t = 260 (weakest)</li>
                <li>All t-values &gt;&gt; 2.26 critical value → all channels statistically significant at 5% level</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div className="card">
            <p className="card-label">Ridge Coefficients (b_i), Revenue Elasticity per Channel</p>
            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '.9rem' }}>
              Higher coefficient = 1% increase in log-spend drives more GMV. Represents the marginal revenue
              elasticity after regularisation.
            </p>
            <div className="bar-chart" id="coefBars">
              <div className="bar-row">
                <span className="bar-lbl">SEM</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}>
                    <span>101.6M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Content Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="94" style={{ width: '94%' }}>
                    <span>96.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Sponsorship</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="94" style={{ width: '94%' }}>
                    <span>95.6M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Online Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="68" style={{ width: '68%' }}>
                    <span>69.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Affiliates</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="61" style={{ width: '61%' }}>
                    <span>62.4M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">TV</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="60" style={{ width: '60%' }}>
                    <span>61.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Radio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="21" style={{ width: '21%' }}>
                    <span>21.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Other</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="16" style={{ width: '16%' }}>
                    <span>16.4M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Digital</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="1" style={{ width: '1%' }}>
                    <span>~0.07M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="ibox">
              <h4>Why Log Transformation?</h4>
              <ul className="ilist">
                <li>
                  Marketing exhibits
                  {" "}
                  <em>diminishing returns</em>
                  : early ad spend is highly effective, but each incremental dollar yields less as the
                  audience saturates, a core microeconomic principle
                </li>
                <li>
                  Log-transform linearises this relationship for OLS/Ridge without losing the underlying
                  economic structure
                </li>
                <li>
                  Eliminates heteroscedasticity in residuals, confirmed by visual inspection of residual
                  plots
                </li>
                <li>
                  All significant pairs of log-transformed columns have p &lt; 1e-12, confirming strong
                  log-linear relationships
                </li>
              </ul>
            </div>
            <div className="ibox">
              <h4>Why Ridge Regression?</h4>
              <ul className="ilist">
                <li>
                  SEM and Digital correlation:
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>r = 0.97</strong>
                  ; Online and Affiliates:
                  {" "}
                  <strong style={{ color: 'var(--gold)' }}>r = 0.99</strong>
                  . This level of multicollinearity makes OLS coefficients unstable and unreliable
                </li>
                <li>
                  Ridge adds L2 penalty (λ‖β‖²) shrinking correlated coefficients toward each other →
                  stable, interpretable estimates across all 9 channels simultaneously
                </li>
                <li>
                  α = 0.14 selected via GridSearchCV over [0.001, 0.01, 0.1, 1, 10, 100]; k-fold CV
                  confirmed generalisability
                </li>
                <li>
                  Hessian-based uncertainty quantification validates coefficient reliability across channels
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="budget">
        <p className="sec-eyebrow">06 · Optimisation</p>
        <h2 className="sec-title">Marketing Budget Optimisation</h2>
        <p className="sec-desc">
          Constrained gradient ascent was applied to find the optimal allocation of ₹8.46B across 9
          channels, with 100 random restarts to escape local optima. The result: on the same budget,
          projected revenue rises from ₹4.04B to ₹10.94B, making the spend profitable for the first time.
        </p>
        <div className="result-hero">
          <div className="rh-big">128%</div>
          <div className="rh-label">
            Projected ROI on ₹8.46B budget, up from a spend-to-revenue ratio where spend outpaced revenue by
            2× under historical channel allocation
          </div>
          <div className="rh-stats">
            <div className="rh-stat">
              <div className="num">₹8.46B</div>
              <div className="lbl">Total Budget (unchanged)</div>
            </div>
            <div className="rh-stat">
              <div className="num">₹10.94B</div>
              <div className="lbl">Projected Revenue</div>
            </div>
            <div className="rh-stat">
              <div className="num">+7.76%</div>
              <div className="lbl">Net Profit Margin</div>
            </div>
            <div className="rh-stat">
              <div className="num">2.25×</div>
              <div className="lbl">vs. Historical Revenue (₹4.04B)</div>
            </div>
            <div className="rh-stat">
              <div className="num">1 of 12</div>
              <div className="lbl">Months Where Revenue Exceeded Spend (historical)</div>
            </div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div className="card">
            <p className="card-label">Optimal Budget Allocation (% of ₹8.46B total)</p>
            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '.9rem' }}>
              Gradient ascent iteratively adjusts weights proportional to marginal revenue gain.
              High-elasticity channels (SEM, Content Mktg, Sponsorship) receive the most allocation.
            </p>
            <div className="bar-chart" id="budgetBars">
              <div className="bar-row">
                <span className="bar-lbl">Content Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}>
                    <span>19.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">SEM</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="90" style={{ width: '90%' }}>
                    <span>17.8%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Online Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="85" style={{ width: '85%' }}>
                    <span>16.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Sponsorship</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="81" style={{ width: '81%' }}>
                    <span>16.0%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Affiliates</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="66" style={{ width: '66%' }}>
                    <span>12.9%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">TV</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="54" style={{ width: '54%' }}>
                    <span>10.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Radio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="18" style={{ width: '18%' }}>
                    <span>3.5%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Other</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="19" style={{ width: '19%' }}>
                    <span>3.8%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Digital</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="1" style={{ width: '1%' }}>
                    <span>~0%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="eq">
              <div className="eq-lbl">Optimisation Objective</div>
              Maximise: Σ(i=1→9) [a_i + b_i · log(S_i)]
              <br />
              Subject to: Σ S_i = ₹8,463,280,932
              <br />
              S_min ≤ S_i ≤ S_max for all i
              <br />
              <div className="eq-lbl" style={{ marginTop: '.5rem' }}>Method: Gradient Ascent (100 restarts)</div>
              w ← w + η · ∇_w R(w), normalise Σw=1
            </div>
            <div className="ibox">
              <h4>Optimisation Design Choices</h4>
              <ul className="ilist">
                <li>
                  <strong style={{ color: 'var(--gold)' }}>Gradient ascent</strong>
                  {" "}
                  chosen over scipy minimize for speed and transparency, with rapid convergence well-suited
                  to marketing planning timelines
                </li>
                <li>
                  100 random restarts used to avoid local optima; best solution selected by maximum
                  objective value
                </li>
                <li>Normalisation constraint ensures Σwᵢ = 1 at every step, so the budget is never exceeded</li>
                <li>
                  Channel min/max bounds reflect real-world operational constraints: no active channel is
                  fully zeroed, and no single channel absorbs the entire budget
                </li>
                <li>Sensitivity analysis confirmed model robustness across ±20% budget variation scenarios</li>
                <li>
                  <strong style={{ color: 'var(--red)' }}>Digital receives near-zero allocation</strong>
                  , consistent with its near-zero ridge coefficient (0.07M) and negative Pearson correlation
                  with revenue (-0.55)
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="card" style={{ marginBottom: '1.4rem' }}>
          <p className="card-label" style={{ marginBottom: '1rem' }}>Before vs. After: Channel-Level Budget Comparison</p>
          <div className="comp-row">
            <div>Channel</div>
            <div style={{ textAlign: 'center' }}>Historical Budget (₹Cr)</div>
            <div style={{ textAlign: 'right' }}>Optimised Budget (₹Cr)</div>
          </div>
          <div className="comp-row">
            <div className="c1">TV</div>
            <div className="c2">~44Cr</div>
            <div className="c3">90.5Cr ↑</div>
          </div>
          <div className="comp-row">
            <div className="c1">Digital</div>
            <div className="c2">~24Cr</div>
            <div className="c3">0.08Cr ↓↓</div>
          </div>
          <div className="comp-row">
            <div className="c1">Sponsorship</div>
            <div className="c2">~280Cr (peak Oct)</div>
            <div className="c3">135Cr (steady)</div>
          </div>
          <div className="comp-row">
            <div className="c1">Content Marketing</div>
            <div className="c2">~7Cr</div>
            <div className="c3">166Cr ↑↑</div>
          </div>
          <div className="comp-row">
            <div className="c1">Online Marketing</div>
            <div className="c2">~158Cr</div>
            <div className="c3">141Cr (optimised)</div>
          </div>
          <div className="comp-row">
            <div className="c1">Affiliates</div>
            <div className="c2">~55Cr</div>
            <div className="c3">109Cr ↑</div>
          </div>
          <div className="comp-row">
            <div className="c1">SEM</div>
            <div className="c2">~72Cr</div>
            <div className="c3">150Cr ↑↑</div>
          </div>
          <div className="comp-row">
            <div className="c1">Radio + Other</div>
            <div className="c2">~50Cr (variable)</div>
            <div className="c3">62Cr (stable)</div>
          </div>
          <div className="comp-row" style={{ borderBottom: 'none', fontWeight: '600' }}>
            <div style={{ color: 'var(--text)' }}>TOTAL</div>
            <div style={{ textAlign: 'center', color: 'var(--red)' }}>₹846Cr spent, ₹404Cr earned</div>
            <div style={{ textAlign: 'right', color: 'var(--green)' }}>₹846Cr spent, ₹1,094Cr projected</div>
          </div>
        </div>
        <div className="grid-3">
          <div className="card c-red">
            <p className="card-label">Historical Performance</p>
            <p className="card-val">2× overspend</p>
            <p className="card-sub">
              ₹8.46B spent to earn ₹4.04B in revenue. Spend exceeded revenue by more than 2×, and only 1 of
              12 months saw revenue outpace that month&apos;s marketing investment.
            </p>
          </div>
          <div className="card c-gold">
            <p className="card-label">Optimised Performance</p>
            <p className="card-val">+128%</p>
            <p className="card-sub">
              Projected GMV ₹10.94B on the same ₹8.46B budget, a 2.25× increase in revenue. Net profit
              margin of +7.76%, with spend now comfortably below projected revenue.
            </p>
          </div>
          <div className="card c-cyan">
            <p className="card-label">Root Cause</p>
            <p className="card-val" style={{ fontSize: '.95rem' }}>Misallocated to Saturated Channels</p>
            <p className="card-sub">
              Historical budgets over-weighted Digital (coeff ~0, corr -0.55) while under-investing in
              Content Marketing and SEM, the two highest-elasticity channels.
            </p>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="inventory">
        <p className="sec-eyebrow">07 · Operations</p>
        <h2 className="sec-title">Inventory Optimisation</h2>
        <p className="sec-desc">
          Warehouse unit allocation was optimised across 14 product sub-categories using a weighted
          objective combining procurement SLA efficiency and actual sales contribution percentage. Gradient
          descent converged in just
          {" "}
          <strong style={{ color: 'var(--gold)' }}>3 iterations</strong>
          .
        </p>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div>
            <div className="eq">
              <div className="eq-lbl">Inventory Objective Function</div>
              Maximise: Σ(i=1→14) [SLA_i × Sale%_i × Units_i]
              <br />
              <div className="eq-lbl" style={{ marginTop: '.4rem' }}>Where:</div>
              SLA_i = weighted avg procurement SLA for sub-cat i
              <br />
              Sale%_i = sub-category % contribution to total GMV
              <br />
              Units_i = warehouse units allocated
              <br />
              <div className="eq-lbl" style={{ marginTop: '.4rem' }}>Gradient Descent Update</div>
              y ← y + α · ∇f(y), α = 0.001
              <br />
              Converged in 3 iterations | Optimal value: ₹5.70B
            </div>
            <div className="ibox" style={{ marginTop: '1rem' }}>
              <h4>Design Rationale</h4>
              <ul className="ilist">
                <li>
                  SLA weight captures procurement difficulty: faster-to-procure items should be stocked more
                  aggressively to reduce stockout risk
                </li>
                <li>Sales % ensures allocation reflects the actual demand signal from real order data</li>
                <li>
                  Joint multiplication penalises high-SLA, low-sales categories from consuming
                  disproportionate warehouse space
                </li>
                <li>
                  Gradient descent preferred over CVXPY LP, faster for this non-linear formulation with 14
                  variables and achieving the theoretical optimum with standard convergence
                </li>
                <li>
                  GameMembershipCards receive ~0% allocation: digital fulfilment products require no
                  physical warehouse space
                </li>
              </ul>
            </div>
          </div>
          <div>
            <p style={{ fontSize: '.74rem', color: 'var(--muted)', marginBottom: '.9rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '.08em' }}>Optimal Warehouse Allocation (% of total units)</p>
            <div className="bar-chart" id="invBars">
              <div className="bar-row">
                <span className="bar-lbl">Game</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold" data-w="100" style={{ width: '100%' }}>
                    <span>46.1%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Camera</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan" data-w="54" style={{ width: '54%' }}>
                    <span>24.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Speaker</span>
                <div className="bar-track">
                  <div className="bar-fill bg-purple" data-w="17" style={{ width: '17%' }}>
                    <span>8.0%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">GamingConsole</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="15" style={{ width: '15%' }}>
                    <span>6.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">CameraAccessory</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="8" style={{ width: '8%' }}>
                    <span>3.7%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">TVVideoSmall</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green" data-w="5" style={{ width: '5%' }}>
                    <span>2.4%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">HomeAudio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue" data-w="7" style={{ width: '7%' }}>
                    <span>3.4%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">AudioMP3Player</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="4" style={{ width: '4%' }}>
                    <span>1.9%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">GamingAccessory</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted" data-w="5" style={{ width: '5%' }}>
                    <span>2.2%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Others (5 cats)</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red" data-w="3" style={{ width: '3%' }}>
                    <span>~1%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="card" style={{ marginTop: '1rem' }}>
              <p className="card-label">Allocation Rationale</p>
              <p style={{ fontSize: '.82rem', color: 'var(--label)', lineHeight: '1.7' }}>
                <strong style={{ color: 'var(--gold)' }}>Games (46.1%):</strong>
                {" "}
                Highest combined SLA-weighted sales value. Fast-moving, strong margin, wide SKU range.
                <br />
                <br />
                <strong style={{ color: 'var(--cyan)' }}>Camera (24.7%):</strong>
                {" "}
                DSLR accounts for 35.4% of GMV, but its high procurement SLA requires large buffer stock to
                maintain fulfilment rates.
                <br />
                <br />
                <strong style={{ color: 'var(--red)' }}>GameMembershipCards (~0%):</strong>
                {" "}
                Digital fulfilment product; physical warehouse allocation is counterproductive.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="recs">
        <p className="sec-eyebrow">08 · Recommendations</p>
        <h2 className="sec-title">Strategic Recommendations</h2>
        <p className="sec-desc">
          Data-driven recommendations across marketing strategy, product targeting, channel selection, and
          operations, directly derived from model outputs and EDA findings.
        </p>
        <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
          <div className="acard">
            <h3>🎯 Products to Target in Campaigns</h3>
            <p>
              <strong style={{ color: 'var(--gold)' }}>Primary targets:</strong>
              {" "}
              DSLR cameras (35.4% GMV), Speakers (9.9%), Point &amp; Shoot cameras (7.3%). Highest absolute
              revenue contribution, campaigns here generate proportionate returns.
              <br />
              <br />
              <strong style={{ color: 'var(--cyan)' }}>Growth targets:</strong>
              {" "}
              Gaming Consoles and TVVideoSmall, data shows strong sub-category growth trajectory; ideal for
              next-quarter campaign expansion before competition intensifies.
              <br />
              <br />
              <strong style={{ color: 'var(--muted)' }}>De-prioritise:</strong>
              {" "}
              GameMembershipCards (digital) and AmplifierReceiver. Both show minimal sales contribution
              relative to campaign cost, and their low SLA-weighted inventory scores reinforce this.
            </p>
          </div>
          <div className="acard">
            <h3>📡 Channel Strategy by Product Category</h3>
            <p>
              <strong style={{ color: 'var(--gold)' }}>SEM + Content Marketing for Camera/DSLR:</strong>
              {" "}
              High-intent search traffic converts well for premium, considered-purchase electronics. How-to
              content and review-driven pieces support informed buyer journeys.
              <br />
              <br />
              <strong style={{ color: 'var(--cyan)' }}>Sponsorship + Online Mktg → Speakers &amp; Gaming:</strong>
              {" "}
              Brand awareness and influencer/affiliate campaigns align with the younger demographic and
              discovery-driven purchasing behaviour of gaming and audio products.
              <br />
              <br />
              <strong style={{ color: 'var(--muted)' }}>TV + Radio for seasonal peaks only (Nov–Dec):</strong>
              {" "}
              High reach but lowest elasticity year-round. Best reserved for broad awareness during major
              promotional events such as Black Friday and Boxing Day, when audience saturation temporarily
              resets.
            </p>
          </div>
        </div>
        <div className="grid-3">
          <div className="ibox">
            <h4>Budget Reallocation Actions</h4>
            <ul className="ilist">
              <li>Increase Content Marketing by +22%, highest Ridge coefficient at 101.6M</li>
              <li>Increase SEM allocation to 17.8%, second-highest elasticity at 96.0M</li>
              <li>
                Reduce Digital to near-zero; Ridge coefficient ≈ 0.07M and Pearson correlation of -0.55 both
                indicate negligible revenue impact
              </li>
              <li>
                Reduce Radio by 50%; t-value of 4,577 vs. 10,080 for SEM reflects substantially lower
                confidence in its revenue returns
              </li>
              <li>
                Stabilise Sponsorship at 16%; strong Pearson correlation (0.92) with GMV confirms its
                continued relevance
              </li>
              <li>
                Increase Affiliates to 12.9%; correlation of 0.96 with revenue suggests significant untapped
                leverage
              </li>
            </ul>
          </div>
          <div className="ibox">
            <h4>Operational Improvements</h4>
            <ul className="ilist">
              <li>
                Pre-scale logistics capacity before April–June (warm season, where the 3.5°C delay trigger
                activates)
              </li>
              <li>
                Negotiate tighter supplier procurement SLA contracts to reduce σ = 53.46 variance; high
                unpredictability creates stockout and overstock cycles
              </li>
              <li>
                Schedule campaign bursts on weekends, +19% GMV lift is already present organically, amplify
                with targeted push
              </li>
              <li>Reallocate warehouse: 46% Games, 25% Camera, 8% Speaker per optimised inventory model</li>
              <li>
                Improve prepaid checkout UX; a COD:Prepaid GMV ratio of 1.41× suggests prepaid is
                under-leveraged despite its lower operational risk
              </li>
            </ul>
          </div>
          <div className="ibox">
            <h4>Future Research &amp; Model Extensions</h4>
            <ul className="ilist">
              <li>
                Integrate macroeconomic indicators (CAD inflation, GDP, consumer confidence) to refine
                spending elasticity estimates, especially for the luxury/DSLR segment
              </li>
              <li>
                Apply Reinforcement Learning for dynamic real-time budget allocation, where each period
                updates the model with new revenue observations
              </li>
              <li>
                Multi-touch attribution modelling to quantify cross-channel interaction effects (TV
                awareness → SEM conversion funnel)
              </li>
              <li>
                Build a customer churn prediction model using behavioural sequences; at 95.3%, churn
                represents a major growth lever if reduced even modestly
              </li>
              <li>
                Develop live Tableau dashboard with real-time data feed for month-over-month optimisation
                loop
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="tech">
        <p className="sec-eyebrow">09 · Technology</p>
        <h2 className="sec-title">Tech Stack &amp; Methodology</h2>
        <div className="grid-3">
          <div className="card">
            <p className="card-label">Python Data Stack</p>
            <div className="tl">
              <div className="tl-item">
                <div className="tl-dot"></div>
                <div>
                  <h4>Pandas &amp; NumPy</h4>
                  <p>Data wrangling, feature engineering, and aggregation across 7 datasets</p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--cyan)' }}></div>
                <div>
                  <h4>Scikit-learn</h4>
                  <p>
                    Ridge Regression (α=0.14), MinMaxScaler, GridSearchCV, train-test split, k-fold
                    cross-validation
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--purple)' }}></div>
                <div>
                  <h4>SciPy + Autograd</h4>
                  <p>
                    Differential evolution for optimisation, Hessian matrix computation for coefficient
                    uncertainty, statistical tests (t, F)
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--green)' }}></div>
                <div>
                  <h4>CVXPY</h4>
                  <p>
                    Convex optimisation framework for inventory LP formulation, used alongside gradient
                    descent for comparison
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--blue)' }}></div>
                <div>
                  <h4>SHAP</h4>
                  <p>SHapley Additive exPlanations for model-agnostic feature importance validation</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <p className="card-label">Visualisation &amp; Reporting</p>
            <div className="tl">
              <div className="tl-item">
                <div className="tl-dot"></div>
                <div>
                  <h4>Matplotlib &amp; Seaborn</h4>
                  <p>
                    Correlation heatmaps, GMV distributions, Pareto charts, time-series overlays, scatter
                    plots, box plots
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--cyan)' }}></div>
                <div>
                  <h4>Tableau</h4>
                  <p>
                    4 interactive dashboards: Performance Overview, KPI Impact, Budget Optimisation, Product
                    Performance
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--gold)' }}></div>
                <div>
                  <h4>Google Colab / Jupyter</h4>
                  <p>
                    Collaborative notebook environment across 4 notebooks with inline markdown documentation
                    throughout
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <p className="card-label">Statistical Methods</p>
            <div className="tl">
              <div className="tl-item">
                <div className="tl-dot"></div>
                <div>
                  <h4>Distance Correlation (dCor)</h4>
                  <p>
                    Non-linear dependency measurement for KPI importance ranking; detects relationships
                    Pearson misses
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--cyan)' }}></div>
                <div>
                  <h4>F-test &amp; t-test</h4>
                  <p>
                    Model significance at 5% level; per-coefficient significance via Hessian-derived
                    standard errors
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--purple)' }}></div>
                <div>
                  <h4>Rolling-Average Imputation</h4>
                  <p>
                    3-prior + 3-next rolling average for weather missing data, preferred over MICE for
                    temporal consistency
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--green)' }}></div>
                <div>
                  <h4>IQR + Pairwise t-Tests</h4>
                  <p>
                    Outlier filtering on GMV/delivery time; pairwise significance testing across all KPI
                    pairs
                  </p>
                </div>
              </div>
              <div className="tl-item">
                <div className="tl-dot" style={{ background: 'var(--blue)' }}></div>
                <div>
                  <h4>Granger Causality</h4>
                  <p>Time-series analysis on GMV vs. total media investment to test for lagged causal effects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <div>
          <p style={{ fontSize: '.88rem', fontWeight: '600', color: 'var(--text)', marginBottom: '.3rem' }}>🥇 Gold Medal, IIT KGP General Championship Data Analytics 2025</p>
          <p>Data Analytics Case Study, AnalytiXLabs x IIT Kharagpur</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p>Python · Scikit-learn · CVXPY · SciPy · SHAP · Tableau</p>
        </div>
      </footer>
    </ProjectPage>
  )
}
