import { ProjectPage } from "../project-page"
import { GmvChartChart } from "./charts"
import { Tex } from "../autoencoder/tex"
import "./electromart.css"

export const electromartMeta = {
  title: "ElectroMart Analytics \u00b7 IIT KGP General Championship Data Analytics 2025",
  description: "Reallocated an electronics retailer\u2019s fixed \u20b9846 Cr marketing budget across 9 channels to lift projected revenue.",
}

export function ElectromartPage() {
  return (
    <ProjectPage className="pg-electromart">
      <section className="hero" id="overview">
        <div className="hero-copy">
          <h1>
            ElectroMart
            <br />
            <em>Marketing Analytics</em>
            <br />
            &amp; Budget Optimisation
          </h1>
          <p className="hero-sub">
            A full-stack data analytics case study for an Ontario-based electronics e-commerce firm, spanning
            exploratory analysis of 1.65M order records, KPI architecture, Ridge Regression modelling with
            hypothesis testing, and gradient-ascent budget optimisation across 9 marketing channels. Awarded
            {" "}
            <strong className="x-c-gold">Gold Medal</strong>
            {" "}
            at IIT KGP General Championship Data Analytics 2025.
          </p>
        </div>
        <div className="stat-grid">
          <div className="stat">
            <span className="stat-val">Gold</span>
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
        <h2 className="sec-title">The Business Problem</h2>
        <p className="sec-desc">
          ElectroMart&apos;s CFO raised concerns: over the previous 12 months, the company spent ₹8.46B on
          marketing while generating only ₹4.04B in revenue, meaning spend outpaced revenue by more than 2×.
          Only
          {" "}
          <strong className="x-c-red" >1 of 12 months</strong>
          {" "}
          saw revenue exceed that month&apos;s marketing spend. The question was whether to cut the budget,
          or prove that smarter allocation of the same budget could turn this around.
        </p>
        <div className="card profile">
          <p className="card-label">Company Profile</p>
          <p className="profile-text">
            ElectroMart is an Ontario, Canada-based e-commerce firm specialising in consumer electronics,
            cameras, gaming hardware, speakers, and home audio. They run large-scale promotions (Big
            Billion Day analogues) and invest heavily in multi-channel advertising: TV, digital, SEM,
            sponsorship, affiliates, and more. Canada&apos;s e-commerce market is on track to exceed
            {" "}
            <strong className="x-c-gold">$130B by 2027</strong>
            , making smart allocation critical.
          </p>
          <div className="facts">
            <div className="fact"><span className="fact-k">Location</span><span className="fact-v">Ontario, Canada</span></div>
            <div className="fact"><span className="fact-k">Sector</span><span className="fact-v">Consumer electronics</span></div>
            <div className="fact"><span className="fact-k">Model</span><span className="fact-v">B2C e-commerce</span></div>
            <div className="fact"><span className="fact-k">Study period</span><span className="fact-v">Jul 2023 to Jun 2024</span></div>
            <div className="fact"><span className="fact-k">Marketing channels</span><span className="fact-v">9</span></div>
            <div className="fact"><span className="fact-k">Order records</span><span className="fact-v">1.65M</span></div>
          </div>
        </div>
        <h3 className="sub-title">Three Core Objectives</h3>
        <div className="grid-3">
          <div className="card obj">
            <span className="step-num">01</span>
            <h4>Performance Driver Analysis</h4>
            <p>
              Which KPIs drive top-line GMV? Used distance correlation (dCor) to capture non-linear
              dependencies, going beyond Pearson to detect saturation, threshold, and compounding effects.
            </p>
          </div>
          <div className="card obj">
            <span className="step-num">02</span>
            <h4>Marketing ROI Impact</h4>
            <p>
              Quantify the revenue elasticity of each of 9 advertising channels via a log-linear Ridge
              Regression model. Log transform captures diminishing returns; Ridge handles multicollinearity
              between highly correlated channels.
            </p>
          </div>
          <div className="card obj">
            <span className="step-num">03</span>
            <h4>Budget Optimisation</h4>
            <p>
              Apply constrained gradient-ascent optimisation, 100 random restarts, to maximise projected GMV
              subject to a fixed ₹8.46B total budget with per-channel min/max constraints.
            </p>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="data">
        <h2 className="sec-title">Data Sources &amp; Preprocessing</h2>
        <p className="sec-desc">
          All datasets were provided as part of the problem statement and integrated into a unified
          analytical frame covering July 2023 to June 2024. Total processed order records:
          {" "}
          <strong className="x-c-gold" >1,648,824</strong>
          .
        </p>
        <div className="grid-3 x-mbottom-1-4rem" >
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
              NPS ranging 44.4 to 60.0 across the year; monthly stock index as supplementary business health
              signal
            </p>
          </div>
          <div className="card">
            <p className="card-label">Sale Calendar</p>
            <p className="card-val x-fs-1-1rem" >Special Dates</p>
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
            <p className="card-val x-fs-1-1rem" >2023 to 2024</p>
            <p className="card-sub">
              Daily max/min/mean temperature, precipitation, snow cover. Missing values filled with 3-day
              rolling average (temporal imputation)
            </p>
          </div>
          <div className="card">
            <p className="card-label">SKU + Holidays</p>
            <p className="card-val x-fs-1-1rem" >15 holidays</p>
            <p className="card-sub">
              5-level product hierarchy (Super Cat → Cat → Sub-Cat → Vertical → Product). 15 Canadian
              holidays flagged, 45,449 holiday orders identified
            </p>
          </div>
        </div>
        <div className="grid-2 split-l">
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
                <Tex tex={String.raw`\text{discount\_pct} = 100 \times \dfrac{\text{MRP} - \text{list\_price}}{\text{MRP}}`} />
                , actual markdown per order
              </li>
              <li>
                <Tex tex={String.raw`\text{total\_delivery\_days} = \text{deliverybdays} + \text{deliverycdays}`} />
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
                <Tex tex={String.raw`\text{gmv\_category} = \begin{cases} \text{Luxury} & \text{if GMV} > P_{80} \\ \text{Normal} & \text{otherwise} \end{cases}`} />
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
        <h2 className="sec-title">Exploratory Data Analysis</h2>
        <p className="sec-desc">
          EDA spanned univariate distributions, bivariate correlation analysis, temporal trends,
          product-level decomposition, payment-type behaviour, weather correlations, and customer
          segmentation. GMV is heavily right-skewed: most orders are small, and a few high-value
          transactions drive the totals.
        </p>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="chart-wrap">
            <p className="chart-title">Monthly GMV (₹ Crore), Jul 2023 to Jun 2024</p>
            <GmvChartChart height={200} />
          </div>
          <div className="card">
            <p className="card-label">Product-wise GMV Distribution</p>
            <p className="card-note">
              A small set of products drives the vast majority of revenue. DSLR cameras alone account for
              35.4% of all GMV.
            </p>
            <div className="bar-chart" id="productBars">
              <div className="bar-row">
                <span className="bar-lbl">DSLR</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" >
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
                  <div className="bar-fill bg-purple x-width-21" data-w="21" >
                    <span>7.3%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Laptop Speaker</span>
                <div className="bar-track">
                  <div className="bar-fill bg-blue x-width-16" data-w="16" >
                    <span>5.5%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Home Audio</span>
                <div className="bar-track">
                  <div className="bar-fill bg-green x-width-16" data-w="16" >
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
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="card">
            <p className="card-label">Category-wise Total GMV (Jul 2023 to Jun 2024)</p>
            <div className="x-overflow-x-auto" >
              <table className="dtable">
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
                    <span className="pill p-blue">7.5%</span>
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
                  <td className="hl">TOTAL</td>
                  <td className="mono hl">4,045,890,692</td>
                  <td>
                    <span className="pill p-gold">100%</span>
                  </td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="kpi-quad-wrap">
            <div className="kpi-quad">
              <div className="card c-gold">
                <p className="card-label">Total GMV</p>
                <p className="card-val">₹404Cr</p>
                <p className="card-sub">Total revenue Jul 2023 to Jun 2024 across all orders</p>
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
        <div className="grid-2">
          <div className="card">
            <p className="card-label">Marketing Channel Correlation with Revenue (Pearson)</p>
            <p className="card-note">
              Higher correlations indicate stronger linear relationship. Sponsorship, Online Mktg, and
              Affiliates are top linear drivers; Digital shows a negative relationship.
            </p>
            <div className="bar-chart" id="corrBars">
              <div className="bar-row">
                <span className="bar-lbl">Total Investment</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" >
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
          <div className="col">
            <div className="acard">
              <h3>Weather Impact Discovery</h3>
              <p>
                A threshold effect was identified: delivery delays spike sharply above
                {" "}
                <strong className="x-c-gold" >3.5°C</strong>
                , not during extreme cold. This counterintuitive finding reflects order volume surges in
                warm months outpacing logistics capacity, rather than weather directly disrupting shipping.
                <br />
                <br />
                <strong className="x-c-gold" >Implication:</strong>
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
                  <strong className="x-c-gold" >10am to 2pm</strong>
                  {" "}
                  consistent across all months
                </li>
                <li>Secondary peak: 8pm to 10pm, consistent with mobile browsing after work hours</li>
                <li>
                  Overnight (12am to 6am): lowest volume but non-zero, making it a candidate for automated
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
        <h2 className="sec-title">Key Performance Indicators</h2>
        <p className="sec-desc">
          A three-tier KPI architecture was designed: Sales &amp; Revenue KPIs, Risk Indicators (KRIs), and
          Environmental Factors. Distance correlation (dCor) was used to rank importance, capturing both
          linear and non-linear dependencies with GMV.
        </p>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="card">
            <p className="card-label">KPI Importance for Revenue, Distance Correlation (dCor)</p>
            <div className="bar-chart" id="kpiBars">
              <div className="bar-row">
                <span className="bar-lbl">Total GMV</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" ></div>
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
                  <div className="bar-fill bg-blue x-width-68" data-w="68" ></div>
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
          <div className="col">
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
                  <strong className="x-c-gold" >NPS emerged as a stronger revenue driver</strong>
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
            <div className="x-overflow-x-auto" >
              <table className="dtable">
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
            <div className="x-overflow-x-auto" >
              <table className="dtable">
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
                  <td className="mono"><Tex tex={String.raw`\dfrac{\text{Delayed}}{\text{Total}} \times 100`} /></td>
                </tr>
                <tr>
                  <td>Proc. SLA Variance</td>
                  <td className="mono hl-r"><Tex tex={String.raw`\sigma = 53.46`} /></td>
                </tr>
                <tr>
                  <td>SLA Compliance</td>
                  <td className="mono hl-g">81.6%</td>
                </tr>
                <tr>
                  <td>NPS Range (year)</td>
                  <td className="mono">44.4 to 60.0</td>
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
            <div className="x-overflow-x-auto" >
              <table className="dtable">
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
                  <td className="mono"><Tex tex={String.raw`\dfrac{\text{discounted orders}}{\text{total orders}}`} /></td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="model">
        <h2 className="sec-title">Ridge Regression + Hypothesis Testing</h2>
        <p className="sec-desc">
          A log-linear model was built to capture diminishing marginal returns, reflecting the economic
          reality that doubling ad spend does not double revenue. Ridge regularisation handles
          multicollinearity between highly correlated channels (SEM and Digital: r=0.97; Online and
          Affiliates: r=0.99).
        </p>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="col">
            <div className="eq">
              <div className="eq-lbl">Per-Channel Revenue Model (Log-Linear)</div>
              <Tex block tex={String.raw`R_i = a_i + b_i \log S_i`} />
              <div className="eq-lbl">Aggregate Revenue (9 channels)</div>
              <Tex block tex={String.raw`R_{\text{total}} = \sum_{i=1}^{9} \left[\, a_i + b_i \log S_i \,\right]`} />
              <div className="eq-lbl">Where</div>
              <ul className="eq-defs">
                <li><Tex tex="R_i" />: revenue from channel <Tex tex="i" /></li>
                <li><Tex tex="S_i" />: spend on channel <Tex tex="i" /></li>
                <li><Tex tex="a_i,\, b_i" />: Ridge regression coefficients (<Tex tex={String.raw`\alpha = 0.14`} />)</li>
              </ul>
            </div>
            <div className="eq">
              <div className="eq-lbl">Hypothesis Test (t-statistic)</div>
              <Tex block tex={String.raw`t = \frac{\beta}{\mathrm{SE}(\beta)}, \qquad \mathrm{SE}(\beta) = \sigma`} />
              <Tex block tex={String.raw`H = \frac{\partial^2 J(w)}{\partial w^2}, \qquad \mathrm{Cov}(w) = H^{-1}, \qquad \sigma^2 = \operatorname{diag}\left(H^{-1}\right)`} />
              <div className="eq-lbl">F-Statistic</div>
              <Tex block tex={String.raw`F = \frac{\text{Explained variance}}{\text{Unexplained variance}}`} />
              <Tex block tex={String.raw`F_{\text{computed}} = 6.70, \qquad F_{\text{critical}}\,(5\%) = 19.38`} />
            </div>
          </div>
          <div className="col">
            <div className="card c-gold">
              <p className="card-label">Model Performance, Final Ridge (α=0.14)</p>
              <div className="perf-grid">
                <div>
                  <p className="perf-val x-c-gold">0.968</p>
                  <p className="perf-lbl">R² Score</p>
                </div>
                <div>
                  <p className="perf-val x-c-cyan">₹13M</p>
                  <p className="perf-lbl">Mean Abs. Error</p>
                </div>
                <div>
                  <p className="perf-val x-c-purple">α=0.14</p>
                  <p className="perf-lbl">Ridge Alpha (GridSearchCV)</p>
                </div>
                <div>
                  <p className="perf-val x-c-green">3-fold CV</p>
                  <p className="perf-lbl">Cross-validation strategy</p>
                </div>
              </div>
            </div>
            <div className="ibox">
              <h4>All Coefficients Statistically Significant (<Tex tex={String.raw`t \gg t_{\text{crit}} = 2.26`} />)</h4>
              <ul className="ilist">
                <li>
                  SEM: t =
                  {" "}
                  <strong className="x-c-gold" >10,080</strong>
                  , most precisely estimated coefficient
                </li>
                <li>
                  Content Marketing: t =
                  {" "}
                  <strong className="x-c-gold" >9,800</strong>
                </li>
                <li>
                  Sponsorship: t =
                  {" "}
                  <strong className="x-c-gold" >9,775</strong>
                </li>
                <li>Online Marketing: t = 8,307 | TV: t = 7,807 | Affiliates: t = 7,900</li>
                <li>Radio: t = 4,577 | Other: t = 4,050 | Digital: t = 260 (weakest)</li>
                <li>All t-values <Tex tex={String.raw`\gg 2.26`} /> critical value → all channels statistically significant at 5% level</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="card">
            <p className="card-label">Ridge Coefficients (<Tex tex="b_i" />), Revenue Elasticity per Channel</p>
            <p className="card-note">
              Higher coefficient = 1% increase in log-spend drives more GMV. Represents the marginal revenue
              elasticity after regularisation.
            </p>
            <div className="bar-chart" id="coefBars">
              <div className="bar-row">
                <span className="bar-lbl">SEM</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" >
                    <span>101.6M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Content Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-94" data-w="94" >
                    <span>96.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Sponsorship</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan x-width-94" data-w="94" >
                    <span>95.6M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Online Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan x-width-68" data-w="68" >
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
                  <div className="bar-fill bg-muted x-width-21" data-w="21" >
                    <span>21.0M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Other</span>
                <div className="bar-track">
                  <div className="bar-fill bg-muted x-width-16" data-w="16" >
                    <span>16.4M</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Digital</span>
                <div className="bar-track">
                  <div className="bar-fill bg-red x-width-1" data-w="1" >
                    <span>~0.07M</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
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
                  All significant pairs of log-transformed columns have <Tex tex={String.raw`p < 10^{-12}`} />, confirming strong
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
                  <strong className="x-c-gold" >r = 0.97</strong>
                  ; Online and Affiliates:
                  {" "}
                  <strong className="x-c-gold" >r = 0.99</strong>
                  . This level of multicollinearity makes OLS coefficients unstable and unreliable
                </li>
                <li>
                  Ridge adds L2 penalty (<Tex tex={String.raw`\lambda \lVert \beta \rVert_2^2`} />) shrinking correlated coefficients toward each other →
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
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="card">
            <p className="card-label">Optimal Budget Allocation (% of ₹8.46B total)</p>
            <p className="card-note">
              Gradient ascent iteratively adjusts weights proportional to marginal revenue gain.
              High-elasticity channels (SEM, Content Mktg, Sponsorship) receive the most allocation.
            </p>
            <div className="bar-chart" id="budgetBars">
              <div className="bar-row">
                <span className="bar-lbl">Content Mktg</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" >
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
                  <div className="bar-fill bg-blue x-width-54" data-w="54" >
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
                  <div className="bar-fill bg-red x-width-1" data-w="1" >
                    <span>~0%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="eq">
              <div className="eq-lbl">Optimisation Objective</div>
              <Tex block tex={String.raw`\max_{S_1,\dots,S_9} \; \sum_{i=1}^{9} \left[\, a_i + b_i \log S_i \,\right]`} />
              <Tex block tex={String.raw`\text{subject to} \quad \sum_{i=1}^{9} S_i = B, \qquad S_{\min} \le S_i \le S_{\max} \;\; \forall\, i`} />
              <p className="eq-note">
                <Tex tex="B" /> = total budget, ₹8,463,280,932. <Tex tex="w_i = S_i / B" /> is the budget share of channel <Tex tex="i" />.
              </p>
              <div className="eq-lbl">Method: Gradient Ascent (100 restarts)</div>
              <Tex block tex={String.raw`w \leftarrow w + \eta \, \nabla_w R(w), \qquad \text{then normalise } \textstyle\sum_i w_i = 1`} />
            </div>
            <div className="ibox">
              <h4>Optimisation Design Choices</h4>
              <ul className="ilist">
                <li>
                  <strong className="x-c-gold" >Gradient ascent</strong>
                  {" "}
                  chosen over scipy minimize for speed and transparency, with rapid convergence well-suited
                  to marketing planning timelines
                </li>
                <li>
                  100 random restarts used to avoid local optima; best solution selected by maximum
                  objective value
                </li>
                <li>Normalisation constraint ensures <Tex tex={String.raw`\textstyle\sum_i w_i = 1`} /> at every step, so the budget is never exceeded</li>
                <li>
                  Channel min/max bounds reflect real-world operational constraints: no active channel is
                  fully zeroed, and no single channel absorbs the entire budget
                </li>
                <li>Sensitivity analysis confirmed model robustness across ±20% budget variation scenarios</li>
                <li>
                  <strong className="x-c-red" >Digital receives near-zero allocation</strong>
                  , consistent with its near-zero ridge coefficient (0.07M) and negative Pearson correlation
                  with revenue (−0.55)
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="card x-mbottom-1-4rem" >
          <p className="card-label">Before vs. After: Channel-Level Budget Comparison</p>
          <div className="comp-row comp-head">
            <div>Channel</div>
            <div>Historical Budget (₹Cr)</div>
            <div>Optimised Budget (₹Cr)</div>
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
          <div className="comp-row comp-total">
            <div className="c1">TOTAL</div>
            <div className="c2">₹846Cr spent, ₹404Cr earned</div>
            <div className="c3">₹846Cr spent, ₹1,094Cr projected</div>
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
            <p className="card-val x-fs-1rem">Misallocated to Saturated Channels</p>
            <p className="card-sub">
              Historical budgets over-weighted Digital (coeff ~0, corr −0.55) while under-investing in
              Content Marketing and SEM, the two highest-elasticity channels.
            </p>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="inventory">
        <h2 className="sec-title">Inventory Optimisation</h2>
        <p className="sec-desc">
          Warehouse unit allocation was optimised across 14 product sub-categories using a weighted
          objective combining procurement SLA efficiency and actual sales contribution percentage. Gradient
          descent converged in just
          {" "}
          <strong className="x-c-gold" >3 iterations</strong>
          .
        </p>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="col">
            <div className="eq">
              <div className="eq-lbl">Inventory Objective Function</div>
              <Tex block tex={String.raw`\max \; \sum_{i=1}^{14} \mathrm{SLA}_i \times \mathrm{Sale\%}_i \times \mathrm{Units}_i`} />
              <div className="eq-lbl">Where</div>
              <ul className="eq-defs">
                <li><Tex tex={String.raw`\mathrm{SLA}_i`} />: weighted avg procurement SLA for sub-category <Tex tex="i" /></li>
                <li><Tex tex={String.raw`\mathrm{Sale\%}_i`} />: sub-category % contribution to total GMV</li>
                <li><Tex tex={String.raw`\mathrm{Units}_i`} />: warehouse units allocated</li>
              </ul>
              <div className="eq-lbl">Gradient Descent Update</div>
              <Tex block tex={String.raw`y \leftarrow y + \alpha \, \nabla f(y), \qquad \alpha = 0.001`} />
              <p className="eq-note">Converged in 3 iterations | Optimal value: ₹5.70B</p>
            </div>
            <div className="ibox">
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
          <div className="col">
            <div className="card">
            <p className="card-label">Optimal Warehouse Allocation (% of total units)</p>
            <div className="bar-chart" id="invBars">
              <div className="bar-row">
                <span className="bar-lbl">Game</span>
                <div className="bar-track">
                  <div className="bar-fill bg-gold x-width-100" data-w="100" >
                    <span>46.1%</span>
                  </div>
                </div>
              </div>
              <div className="bar-row">
                <span className="bar-lbl">Camera</span>
                <div className="bar-track">
                  <div className="bar-fill bg-cyan x-width-54" data-w="54" >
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
                  <div className="bar-fill bg-green x-width-5" data-w="5" >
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
                  <div className="bar-fill bg-muted x-width-5" data-w="5" >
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
            </div>
            <div className="card">
              <p className="card-label">Allocation Rationale</p>
              <p className="rationale">
                <strong className="x-c-gold" >Games (46.1%):</strong>
                {" "}
                Highest combined SLA-weighted sales value. Fast-moving, strong margin, wide SKU range.
                <br />
                <br />
                <strong className="x-c-cyan" >Camera (24.7%):</strong>
                {" "}
                DSLR accounts for 35.4% of GMV, but its high procurement SLA requires large buffer stock to
                maintain fulfilment rates.
                <br />
                <br />
                <strong className="x-c-red" >GameMembershipCards (~0%):</strong>
                {" "}
                Digital fulfilment product; physical warehouse allocation is counterproductive.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section fade-in" id="recs">
        <h2 className="sec-title">Strategic Recommendations</h2>
        <p className="sec-desc">
          Data-driven recommendations across marketing strategy, product targeting, channel selection, and
          operations, directly derived from model outputs and EDA findings.
        </p>
        <div className="grid-2 x-mbottom-1-4rem" >
          <div className="acard">
            <h3>Products to Target in Campaigns</h3>
            <p>
              <strong className="x-c-gold" >Primary targets:</strong>
              {" "}
              DSLR cameras (35.4% GMV), Speakers (9.9%), Point &amp; Shoot cameras (7.3%). Highest absolute
              revenue contribution, campaigns here generate proportionate returns.
              <br />
              <br />
              <strong className="x-c-cyan" >Growth targets:</strong>
              {" "}
              Gaming Consoles and TVVideoSmall, data shows strong sub-category growth trajectory; ideal for
              next-quarter campaign expansion before competition intensifies.
              <br />
              <br />
              <strong className="x-c-muted" >De-prioritise:</strong>
              {" "}
              GameMembershipCards (digital) and AmplifierReceiver. Both show minimal sales contribution
              relative to campaign cost, and their low SLA-weighted inventory scores reinforce this.
            </p>
          </div>
          <div className="acard">
            <h3>Channel Strategy by Product Category</h3>
            <p>
              <strong className="x-c-gold" >SEM + Content Marketing for Camera/DSLR:</strong>
              {" "}
              High-intent search traffic converts well for premium, considered-purchase electronics. How-to
              content and review-driven pieces support informed buyer journeys.
              <br />
              <br />
              <strong className="x-c-cyan" >Sponsorship + Online Mktg → Speakers &amp; Gaming:</strong>
              {" "}
              Brand awareness and influencer/affiliate campaigns align with the younger demographic and
              discovery-driven purchasing behaviour of gaming and audio products.
              <br />
              <br />
              <strong className="x-c-muted" >TV + Radio for seasonal peaks only (Nov to Dec):</strong>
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
                Reduce Digital to near-zero; Ridge coefficient ≈ 0.07M and Pearson correlation of −0.55 both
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
                Pre-scale logistics capacity before April to June (warm season, where the 3.5°C delay trigger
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
    </ProjectPage>
  )
}
