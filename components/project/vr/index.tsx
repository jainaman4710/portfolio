import { ProjectPage } from "../project-page"
import { Fragment } from "react"
import { ClassTabs } from "../class-tabs"
import "./vr.css"

export const vrMeta = {
  title: "VR Adoption Divergence | Aman Tater | BTP 2025-26",
  description: "Investigated why enterprise VR adoption grows while consumer VR stalls, across consumers, technologies and producers.",
}

export function VrPage() {
  return (
    <ProjectPage accent="#1d4ed8" className="pg-vr">
      <section id="hero">
        <div className="hbg1"></div>
        <div className="hbg2"></div>
        <div className="hero-inner">
          <div className="fu">
            <div className="btp-stamp">
              <span className="bs-badge">BTP</span>
              {" "}
              <span className="bs-text">Bachelor’s Thesis Project  •  Aman Tater</span>
            </div>
            <h1 className="hero-t">
              Exploring VR Adoption
              {" "}
              <em>Divergence</em>
              {" "}
              Between B2B and B2C Markets
            </h1>
            <p className="hero-desc">
              A mixed-methods investigation into why enterprise
              {" "}
              <abbr title="Virtual Reality">VR</abbr>
              {" "}
              adoption accelerates at 24–34%
              {" "}
              <abbr title="Compound Annual Growth Rate">CAGR</abbr>
              {" "}
              while consumer headset shipments contract. Combining primary survey analysis, cross-technology
              case studies, and producer strategy analysis across three interconnected research objectives.
            </p>
            <div className="hero-meta">
              <div className="hmeta-pill">
                👤
                {" "}
                <strong>Aman Tater</strong>
              </div>
              <div className="hmeta-pill">
                🏛 Mechanical Engineering  •
                {" "}
                <abbr title="Indian Institute of Technology">IIT</abbr>
                {" "}
                Kharagpur
              </div>
              <div className="hmeta-pill">
                📊
                {" "}
                <em>n</em>
                {" "}
                = 144 respondents
              </div>
              <div className="hmeta-pill">📅 Session 2025‑26</div>
            </div>
            <div className="cta-row">
              <a href="#objective1" className="btn-p">Survey Analysis ↓</a>
              {" "}
              <a href="#conclusions" className="btn-o">Key Findings</a>
            </div>
          </div>
          <div className="hero-cards fu fu2">
            <div className="hcard blue">
              <div className="hv">24–34%</div>
              <div className="hl">
                Enterprise VR
                {" "}
                <abbr title="Compound Annual Growth Rate">CAGR</abbr>
                {" "}
                (2024)
              </div>
              <div className="hs">54.7% of total VR revenue is B2B • Projected 60% by 2030</div>
            </div>
            <div className="hcard red">
              <div className="hv">−10–12%</div>
              <div className="hl">
                Consumer Headset Shipments
                {" "}
                <abbr title="Year-over-Year">YoY</abbr>
                {" "}
                (2024)
              </div>
              <div className="hs">Despite USD 83B+ in Meta Reality Labs investment</div>
            </div>
            <div className="hcard gold">
              <div className="hv">42.6%</div>
              <div className="hl">
                Survey Model
                {" "}
                <em>R</em>
                ² — Variance Explained
              </div>
              <div className="hs">Strong predictive baseline for an emerging technology category</div>
            </div>
          </div>
        </div>
      </section>
      <section id="abstract">
        <div className="si">
          <div className="sec-lbl">Overview</div>
          <h2 className="sec-t">Research Abstract</h2>
          <p className="sec-desc">
            Virtual Reality presents a compelling paradox in contemporary technology markets: enterprise
            adoption accelerates consistently while consumer markets stagnate. This research investigates
            the structural drivers of this divergence through three interconnected objectives, integrating
            quantitative primary survey data, cross-technology case studies, and producer strategy analysis.
          </p>
          <div className="div-vis">
            <div className="dvp ent">
              <div className="dvl">Enterprise VR (B2B)</div>
              <div className="dvv">54.7%</div>
              <div className="dvd">
                Share of total VR revenue in 2024 — projected to reach 60% by 2030. Driven by quantifiable
                {" "}
                <abbr title="Return on Investment">ROI</abbr>
                {" "}
                in training, simulation, and design visualisation contexts.
              </div>
              <div className="dvtr">↑ 24–34% CAGR • ROI-driven adoption</div>
            </div>
            <div className="dvp con">
              <div className="dvl">Consumer VR (B2C)</div>
              <div className="dvv">−10–12%</div>
              <div className="dvd">
                Year-over-year headset shipment decline in 2024, despite Meta’s sustained hardware
                subsidisation exceeding USD 83B in cumulative Reality Labs operating losses (2020–2025).
              </div>
              <div className="dvtr">↓ Stagnant • Price-value gap unresolved</div>
            </div>
          </div>
          <div className="abs-grid">
            <div className="ocard fu fu1">
              <div className="onum">01</div>
              <div className="otag rose">Consumer Survey</div>
              <h3>Barriers &amp; Drivers of Consumer VR Adoption</h3>
              <p>
                Extended
                {" "}
                <abbr title="Unified Theory of Acceptance and Use of Technology 2">UTAUT2</abbr>
                {" "}
                framework applied to primary survey data (
                <em>n</em>
                =144).
                {" "}
                <abbr title="Structural Equation Modelling">SEM</abbr>
                {" "}
                path analysis identifies Price Value (β=+0.331) and Hedonic Motivation (β=+0.243) as
                dominant positive drivers, while productivity framing suppresses intent (β=−0.312). Model
                {" "}
                <em>R</em>
                ²=0.426. Includes mediation and moderation analyses.
              </p>
            </div>
            <div className="ocard fu fu2">
              <div className="onum">02</div>
              <div className="otag blue">Cross-Technology</div>
              <h3>B2B vs. B2C Purchasing Decision Dimensions</h3>
              <p>
                Case studies of Personal Computers (1950–present), Electric Vehicles (1996–present), and
                {" "}
                <abbr title="Artificial Intelligence">AI</abbr>
                {" "}
                Tools (2022–present) reveal that B2B adoption is
                {" "}
                <abbr title="Return on Investment">ROI</abbr>
                -led; B2C requires subsidies, zero-friction access, or institutional diffusion. Consumer VR
                currently lacks all three enablers.
              </p>
            </div>
            <div className="ocard fu fu3">
              <div className="onum">03</div>
              <div className="otag gold">Producer Strategy</div>
              <h3>Segmentation, Pricing &amp; Market Positioning</h3>
              <p>
                In-depth case studies of Meta Platforms, Sony Interactive Entertainment, and HTC Corporation
                demonstrate that subsidised pricing determines consumer market share, and credible B2B
                pivots require simultaneous transformation across four strategic levers: pricing, channel,
                features, and partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="methodology">
        <div className="si">
          <div className="sec-lbl">Research Design</div>
          <h2 className="sec-t">Methodology</h2>
          <p className="sec-desc">
            A pragmatist mixed-methods design guided by the principle that knowledge generation should use
            whatever combination of methods best serves the research question. Each methodology is matched
            to its corresponding objective.
          </p>
          <div className="mflow">
            <div className="mstep">
              <div className="mnum s1">1</div>
              <h4>Literature Review</h4>
              <p>
                Systematic review of consumer VR adoption research, IDC/Gartner market reports, and academic
                databases (Google Scholar, EBSCO) on adoption barriers and technology diffusion theory.
              </p>
            </div>
            <div className="marr">→</div>
            <div className="mstep">
              <div className="mnum s2">2</div>
              <h4>Quantitative Survey</h4>
              <p>
                Stratified sampling across VR-experienced and non-experienced consumers. 144 valid responses
                on a 7-point Likert scale across 8 independent constructs plus the dependent variable.
              </p>
            </div>
            <div className="marr">→</div>
            <div className="mstep">
              <div className="mnum s3">3</div>
              <h4>Statistical Analysis</h4>
              <p>
                KMO/Bartlett’s suitability → Cronbach’s α reliability → One-way ANOVA → SEM Path Analysis →
                Mediation and Moderation analyses.
              </p>
            </div>
            <div className="marr">→</div>
            <div className="mstep">
              <div className="mnum s4">4</div>
              <h4>Case Study Analysis</h4>
              <p>
                A consistent four-lever analytical framework applied to PC, EV, AI (Obj. 2) and Meta, Sony,
                HTC (Obj. 3) to ensure cross-case comparability.
              </p>
            </div>
          </div>
          <div className="fbox">
            <div>
              <div className="flbl">Theoretical Foundation</div>
              <div className="ftitle">Extended UTAUT2 Framework</div>
              <p className="fdesc">
                The survey operationalises the
                {" "}
                <strong>Unified Theory of Acceptance and Use of Technology 2</strong>
                {" "}
                (Venkatesh, Thong &amp; Xu, 2012), extended with three VR-specific constructs to capture
                adoption barriers unique to immersive hardware not addressed by the original framework.
              </p>
            </div>
            <div>
              <div className="flbl" style={{ marginBottom: '.65rem' }}>Constructs Measured: 8 Independent Variables + 1 Dependent Variable</div>
              <div className="cgrid">
                <div className="cpill">
                  <span className="ccode">PE</span>
                  <span className="cname">Performance Expectancy — Use-Case Clarity</span>
                </div>
                <div className="cpill">
                  <span className="ccode">EE</span>
                  <span className="cname">Effort Expectancy — Technical Complexity</span>
                </div>
                <div className="cpill">
                  <span className="ccode">PV</span>
                  <span className="cname">Price Value — Affordability &amp; Justification</span>
                </div>
                <div className="cpill">
                  <span className="ccode">FC</span>
                  <span className="cname">Facilitating Conditions — Infrastructure Barriers</span>
                </div>
                <div className="cpill">
                  <span className="ccode">HM</span>
                  <span className="cname">Hedonic Motivation — The Fun Factor</span>
                </div>
                <div className="cpill">
                  <span className="ccode">SR</span>
                  <span className="cname">Somatic Risk — Physical Discomfort ★</span>
                </div>
                <div className="cpill">
                  <span className="ccode">EM</span>
                  <span className="cname">Ecosystem Maturity — Content Quality ★</span>
                </div>
                <div className="cpill">
                  <span className="ccode">TR</span>
                  <span className="cname">Trialability — Exposure Barrier ★</span>
                </div>
              </div>
              <p style={{ fontSize: '.68rem', color: 'var(--text-xlight)', marginTop: '.6rem' }}>★ VR-specific extensions to UTAUT2, not present in the original framework</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginTop: '1.25rem', alignItems: 'stretch' }}>
            <div>
              <div className="flbl" style={{ marginBottom: '.65rem' }}>Sample Profile</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.9rem' }}>
                <div className="itile">
                  <div className="iv">144</div>
                  <div className="il">Total respondents</div>
                </div>
                <div className="itile">
                  <div className="iv">22.4</div>
                  <div className="il">Mean respondent age (years)</div>
                </div>
                <div className="itile">
                  <div className="iv">7-point</div>
                  <div className="il">Likert scale</div>
                </div>
              </div>
            </div>
            <div className="defn-box" style={{ marginTop: '0', alignSelf: 'end' }}>
              <div className="defn-term">Behavioural Intention (BI) — Dependent Variable</div>
              <div className="defn-text">
                The degree to which a respondent intends to acquire, research, or make economic sacrifice
                toward owning a VR headset. Operationalised across three dimensions: intent to acquire
                (BI1–BI2), search effort (BI3), and economic sacrifice (BI4).
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="objective1">
        <div className="si">
          <div className="sec-lbl">Objective 1</div>
          <h2 className="sec-t">Consumer VR Adoption: Barriers, Drivers and Survey Analysis</h2>
          <div className="obj-statement">
            <div className="os-label">Research Objective 1</div>
            <div className="os-text">
              To identify and assess the key barriers and drivers influencing consumer VR adoption across
              affordability, content availability, use-case clarity, and technical complexity dimensions
              through combined analysis of market research, consumer studies, and primary survey data (
              <em>n</em>
              {" "}
              = 144) using an extended UTAUT2 framework.
            </div>
          </div>
          <ClassTabs label="o1tabs" ids={["rel", "path", "anova", "med", "mod"]} labels={["Data Suitability & Reliability", "SEM Path Analysis", "ANOVA: Subgroup Tests", "Mediation Analysis", "Moderation Analysis"]} barClass="tab-bar" tabClass="tb" paneClass="tp" paneIdPrefix="o1-"
            panes={[
                    <Fragment key="rel">
                <h3 className="sub-t">Step 1: Data Suitability and Construct Reliability</h3>
                <p className="body-p" style={{ marginBottom: '1.4rem' }}>
                  Before performing predictive analysis, two statistical tests assess whether the survey data is
                  mathematically suited for factor-based structural modelling, followed by internal consistency checks
                  on each construct.
                </p>
                <div className="test-cards">
                  <div className="test-card">
                    <div className="test-name">Kaiser-Meyer-Olkin (KMO) Test</div>
                    <div className="test-result">0.734</div>
                    <div className="test-lbl">Measure of Sampling Adequacy  |  Threshold &gt; 0.60 ✓</div>
                    <div className="test-desc">
                      The
                      {" "}
                      <strong>KMO test</strong>
                      {" "}
                      measures whether the partial correlations among variables are small relative to the sum of
                      correlations, indicating whether the data share sufficient shared variance to be meaningfully
                      grouped into latent constructs. A value of 0.734 confirms the data are well-suited for
                      structural modelling.
                    </div>
                  </div>
                  <div className="test-card">
                    <div className="test-name">Bartlett’s Test of Sphericity</div>
                    <div className="test-result">
                      χ² = 7.2 × 10
                      <sup style={{ fontSize: '.65em' }}>−190</sup>
                    </div>
                    <div className="test-lbl">
                      Significance:
                      {" "}
                      <em>p</em>
                      {" "}
                      &lt; 0.001 ✓
                    </div>
                    <div className="test-desc">
                      The
                      {" "}
                      <strong>Bartlett’s test</strong>
                      {" "}
                      tests the null hypothesis that the correlation matrix is an identity matrix (i.e., variables are
                      uncorrelated). A highly significant result (
                      <em>p</em>
                      {" "}
                      &lt; 0.001) rejects this null, confirming that the variables share a common factor structure and
                      are suitable for factor extraction and SEM analysis.
                    </div>
                  </div>
                </div>
                <h4 className="sub4" style={{ marginTop: '1.75rem' }}>Construct Reliability: Cronbach’s Alpha (α)</h4>
                <p className="body-p" style={{ marginBottom: '1rem' }}>
                  <strong>Cronbach’s alpha</strong>
                  {" "}
                  is a measure of internal consistency, estimating how closely related a set of items are as a group.
                  It ranges from 0 to 1, with values ≥ 0.70 considered good, 0.60–0.70 acceptable in exploratory
                  research, and below 0.60 indicating poor consistency.
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table className="datable">
                  <thead>
                    <tr>
                      <th>Construct</th>
                      <th>Code</th>
                      <th>Items</th>
                      <th>Cronbach’s α</th>
                      <th>Interpretation</th>
                      <th>Visual</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Hedonic Motivation</td>
                      <td>
                        <code>HM</code>
                      </td>
                      <td>3</td>
                      <td>0.801</td>
                      <td>Good (≥ 0.70)</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '80px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Performance Expectancy</td>
                      <td>
                        <code>PE</code>
                      </td>
                      <td>3</td>
                      <td>0.687</td>
                      <td>Acceptable (exploratory threshold)</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '69px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Price Value</td>
                      <td>
                        <code>PV</code>
                      </td>
                      <td>3</td>
                      <td>0.662</td>
                      <td>Acceptable</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '66px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Trialability</td>
                      <td>
                        <code>TR</code>
                      </td>
                      <td>3</td>
                      <td>0.660</td>
                      <td>Acceptable</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '66px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Somatic Risk</td>
                      <td>
                        <code>SR</code>
                      </td>
                      <td>4</td>
                      <td>0.660</td>
                      <td>Acceptable</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '66px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Facilitating Conditions</td>
                      <td>
                        <code>FC</code>
                      </td>
                      <td>4</td>
                      <td>0.642</td>
                      <td>Acceptable</td>
                      <td>
                        <div className="abar">
                          <div className="afill" style={{ width: '64px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Effort Expectancy</td>
                      <td>
                        <code>EE</code>
                      </td>
                      <td>4</td>
                      <td>0.606</td>
                      <td>Marginally Acceptable</td>
                      <td>
                        <div className="abar">
                          <div className="afill marg" style={{ width: '61px' }}></div>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>Ecosystem Maturity</td>
                      <td>
                        <code>EM</code>
                      </td>
                      <td>3</td>
                      <td>0.545</td>
                      <td>Poor — interpret with caution</td>
                      <td>
                        <div className="abar">
                          <div className="afill poor" style={{ width: '55px' }}></div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                  </table>
                </div>
                <p style={{ fontSize: '.74rem', color: 'var(--text-xlight)', marginTop: '.6rem' }}>
                  Note: EM (α=0.545) falls below standard reliability thresholds, indicating respondents may have
                  interpreted its three items inconsistently. All findings for EM are treated as directionally
                  indicative rather than confirmatory.
                </p>
                    </Fragment>,
                    <Fragment key="path">
                <h3 className="sub-t">SEM Path Analysis: Drivers of Behavioural Intention</h3>
                <p className="body-p" style={{ marginBottom: '.6rem' }}>
                  <strong>Structural Equation Modelling (SEM) path analysis</strong>
                  {" "}
                  estimates the direct effect of each independent variable on the dependent variable (Behavioural
                  Intention) while controlling for all other predictors simultaneously. Standardised beta (β)
                  coefficients represent the change in BI (in standard deviation units) per one standard deviation
                  change in the predictor.
                </p>
                <p className="body-p" style={{ marginBottom: '1.4rem' }}>
                  Model
                  {" "}
                  <em>R</em>
                  ² =
                  {" "}
                  <strong>0.426</strong>
                  : the model explains 42.6% of variance in consumer VR adoption intention, a strong predictive
                  baseline for an emerging technology category where adoption decisions involve significant
                  uncertainty.
                </p>
                <div className="sem-wrap">
                  <div className="sem-d">
                    <div className="sem-preds">
                      <div className="spred">
                        <span className="pn">
                          <code>PV</code>
                          {" "}
                          Price Value
                        </span>
                        <span className="pb bp">β = +0.331 ***</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>PE</code>
                          {" "}
                          Performance Expectancy
                        </span>
                        <span className="pb bn">β = −0.312 ***</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>SR</code>
                          {" "}
                          Somatic Risk
                        </span>
                        <span className="pb bp">β = +0.262 **</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>HM</code>
                          {" "}
                          Hedonic Motivation
                        </span>
                        <span className="pb bp">β = +0.243 **</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>FC</code>
                          {" "}
                          Facilitating Conditions
                        </span>
                        <span className="pb bp">β = +0.179 *</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>TR</code>
                          {" "}
                          Trialability
                        </span>
                        <span className="pb bn">β = −0.152 *</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>EM</code>
                          {" "}
                          Ecosystem Maturity
                        </span>
                        <span className="pb bns">β = +0.096  n.s.</span>
                      </div>
                      <div className="spred">
                        <span className="pn">
                          <code>EE</code>
                          {" "}
                          Effort Expectancy
                        </span>
                        <span className="pb bns">β = +0.002  n.s.</span>
                      </div>
                    </div>
                    <svg width={70} height={316} viewBox="0 0 70 316" style={{ flexShrink: '0' }}>
                      <line x1={4} y1={19} x2={64} y2={158} stroke="#EBD5DA" strokeWidth={1.5}></line>
                      {" "}
                      <line x1={4} y1={58} x2={64} y2={158} stroke="#EBD5DA" strokeWidth={1.5}></line>
                      {" "}
                      <line x1={4} y1={97} x2={64} y2={158} stroke="#EBD5DA" strokeWidth={1.5}></line>
                      {" "}
                      <line x1={4} y1={136} x2={64} y2={158} stroke="#EBD5DA" strokeWidth={1.5}></line>
                      {" "}
                      <line x1={4} y1={175} x2={64} y2={158} stroke="#EBD5DA" strokeWidth={1.5}></line>
                      {" "}
                      <line x1={4} y1={214} x2={64} y2={158} stroke="#d1d5db" strokeWidth={1} strokeDasharray="4"></line>
                      {" "}
                      <line x1={4} y1={253} x2={64} y2={158} stroke="#d1d5db" strokeWidth={1} strokeDasharray="4"></line>
                      {" "}
                      <line x1={4} y1={292} x2={64} y2={158} stroke="#d1d5db" strokeWidth={1} strokeDasharray="4"></line>
                      {" "}
                      <polygon points="60,153 68,158 60,163" fill="#232A3B"></polygon>
                    </svg>
                    <div className="sdv">
                      <div className="dl">Dependent Variable</div>
                      <div className="dn">Behavioural Intention (BI)</div>
                      <div className="dr">
                        <em>R</em>
                        ² = 0.426
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '.66rem', color: 'var(--text-xlight)', marginTop: '.8rem' }}>
                    Significance levels: ***
                    {" "}
                    <em>p</em>
                    &lt;0.001  ·  **
                    {" "}
                    <em>p</em>
                    &lt;0.01  ·  *
                    {" "}
                    <em>p</em>
                    &lt;0.05  ·  n.s. not significant. SR coefficient reflects inverse scaling: higher SR score =
                    lower somatic concern = higher adoption intent.
                  </p>
                </div>
                <div className="bar-chart">
                  <div className="bar-row">
                    <span className="bar-lbl">PV</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '66%', background: 'linear-gradient(90deg,#4ade80,#15803d)' }}></div>
                    </div>
                    <span className="bar-val">+0.331</span>
                    <span className="bar-sig">
                      <em>p</em>
                      &lt;0.001
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">PE</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '62%', background: 'linear-gradient(90deg,#B3382C,#b91c1c)' }}></div>
                    </div>
                    <span className="bar-val">−0.312</span>
                    <span className="bar-sig">
                      <em>p</em>
                      &lt;0.001
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">SR</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '52%', background: 'linear-gradient(90deg,#4ade80,#15803d)' }}></div>
                    </div>
                    <span className="bar-val">+0.262</span>
                    <span className="bar-sig">
                      <em>p</em>
                      =0.002
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">HM</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '49%', background: 'linear-gradient(90deg,#4ade80,#15803d)' }}></div>
                    </div>
                    <span className="bar-val">+0.243</span>
                    <span className="bar-sig">
                      <em>p</em>
                      =0.001
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">FC</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '36%', background: 'linear-gradient(90deg,#60a5fa,#1E4E9C)' }}></div>
                    </div>
                    <span className="bar-val">+0.179</span>
                    <span className="bar-sig">
                      <em>p</em>
                      =0.023
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">TR</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '30%', background: 'linear-gradient(90deg,#fb923c,#c2410c)' }}></div>
                    </div>
                    <span className="bar-val">−0.152</span>
                    <span className="bar-sig">
                      <em>p</em>
                      =0.043
                    </span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">EM</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '19%', background: '#EBD5DA' }}></div>
                    </div>
                    <span className="bar-val">+0.096</span>
                    <span className="bar-sig">n.s.</span>
                  </div>
                  <div className="bar-row">
                    <span className="bar-lbl">EE</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: '1%', background: '#EBD5DA' }}></div>
                    </div>
                    <span className="bar-val">+0.002</span>
                    <span className="bar-sig">n.s.</span>
                  </div>
                </div>
                <div className="fg" style={{ marginTop: '1.65rem' }}>
                  <div className="fc-card pos">
                    <div className="fc-tag">★ Strongest Positive Driver</div>
                    <h4>Price Value is the Dominant Motivator</h4>
                    <p>
                      <span className="bb bp">β=+0.331</span>
                      Consumers must feel the high upfront cost is justified over time — not merely that the device is
                      cheap in absolute terms. Confirmed by Sony PSVR2’s 2,300% single-day sales surge when discounted
                      from USD 549 to USD 349. Demand existed but was price-suppressed above the ~USD 350–400
                      threshold.
                    </p>
                  </div>
                  <div className="fc-card neg">
                    <div className="fc-tag">⚠ Most Counterintuitive Finding</div>
                    <h4>Productivity Framing Actively Suppresses Intent</h4>
                    <p>
                      <span className="bb bn">β=−0.312</span>
                      The more consumers evaluate VR through a lens of strict practical utility or productivity, the
                      less likely they are to purchase. VR is succeeding as an entertainment device, not a
                      productivity tool. Consumer-facing marketing through productivity narratives may be actively
                      counterproductive.
                    </p>
                  </div>
                  <div className="fc-card pos">
                    <div className="fc-tag">Entertainment Driver</div>
                    <h4>Hedonic Motivation — The “Wow Factor”</h4>
                    <p>
                      <span className="bb bp">β=+0.243</span>
                      Anticipation of awe and intrinsic pleasure is a meaningful purchase motivator. Validates an
                      entertainment-first positioning strategy and the strategic importance of showcase applications
                      that deliver genuinely novel immersive experiences.
                    </p>
                  </div>
                  <div className="fc-card neu">
                    <div className="fc-tag">Infrastructure Prerequisite</div>
                    <h4>Physical Space and Technical Resources</h4>
                    <p>
                      <span className="bb bp">β=+0.179</span>
                      Consumers without adequate physical space or compatible hardware show significantly lower
                      adoption intent. Product innovations that reduce spatial requirements — standalone headsets,
                      seated experiences — directly address this structural barrier.
                    </p>
                  </div>
                  <div className="fc-card warn">
                    <div className="fc-tag">Trial Barrier</div>
                    <h4>Trialability: Real, but with Structural Limits</h4>
                    <p>
                      <span className="bb bn">β=−0.152</span>
                      Higher trial barriers reduce intent. VR cannot be adequately communicated through 2D media; the
                      value proposition of immersion requires direct sensory experience. However, ANOVA confirms
                      hands-on experience alone does not shift value perception — structural pricing and content fixes
                      remain necessary.
                    </p>
                  </div>
                  <div className="fc-card pos">
                    <div className="fc-tag">✓ Problem Resolved</div>
                    <h4>Technical Complexity Is No Longer a Significant Barrier</h4>
                    <p>
                      <span className="bb bns">β=+0.002</span>
                      Effort Expectancy has essentially zero impact on adoption intention. Meta’s sustained investment
                      in standalone, PC-free hardware has resolved this concern. Further investment in reducing setup
                      complexity will yield diminishing returns in adoption impact.
                    </p>
                  </div>
                </div>
                    </Fragment>,
                    <Fragment key="anova">
                <h3 className="sub-t">One-Way ANOVA: Demographic Subgroup Differences</h3>
                <p className="body-p" style={{ marginBottom: '.9rem' }}>
                  <strong>One-Way Analysis of Variance (ANOVA)</strong>
                  {" "}
                  tests whether the means of a dependent variable differ significantly across three or more groups.
                  Here, it tests whether gaming experience and prior VR exposure produce statistically different
                  construct perceptions — i.e., whether adoption barriers are segment-specific or universal. A
                  significance level of
                  {" "}
                  <em>p</em>
                  {" "}
                  &lt; 0.05 is used throughout.
                </p>
                <div className="split2">
                  <div className="sc b2b">
                    <div className="slbl">
                      ANOVA by Gaming Time — All
                      {" "}
                      <em>p</em>
                      {" "}
                      &gt; 0.05
                    </div>
                    <ul>
                      <li>Hypothesis: Hardcore gamers perceive lower technical barriers and higher VR value</li>
                      <li>Result: No significant differences for any of the eight constructs</li>
                      <li>All η² (eta-squared) values below 0.05 — trivial effect sizes throughout</li>
                      <li>
                        Largest (trivial) effect: Price Value, η²=0.049,
                        {" "}
                        <em>F</em>
                        =1.802,
                        {" "}
                        <em>p</em>
                        =0.132
                      </li>
                      <li>
                        Implication: Campaigns targeting gamers specifically will not produce dramatically different
                        adoption outcomes than general population approaches
                      </li>
                    </ul>
                  </div>
                  <div className="sc b2c">
                    <div className="slbl">
                      ANOVA by Prior VR Usage (Guttman Scale) — All
                      {" "}
                      <em>p</em>
                      {" "}
                      &gt; 0.05
                    </div>
                    <ul>
                      <li>
                        Hypothesis: Users who have tried or owned VR perceive less somatic risk and better utility
                      </li>
                      <li>Result: No significant differences for any of the eight constructs</li>
                      <li>
                        SR: η²≈0.000,
                        {" "}
                        <em>F</em>
                        =0.018,
                        {" "}
                        <em>p</em>
                        =0.997 — near-zero effect
                      </li>
                      <li>
                        Largest (trivial) effect: Behavioural Intention, η²=0.023,
                        {" "}
                        <em>F</em>
                        =1.103,
                        {" "}
                        <em>p</em>
                        =0.350
                      </li>
                      <li>
                        Implication: Hands-on trial programmes, while important for Trialability, will not alone
                        transform perceptions of value or risk. Primary barriers require structural intervention.
                      </li>
                    </ul>
                  </div>
                </div>
                <div style={{ background: 'var(--sky)', border: '1px solid var(--sky-mid)', borderRadius: '9px', padding: '1.15rem', marginTop: '.85rem' }}>
                  <p style={{ fontSize: '.82rem', color: 'var(--navy)', fontWeight: '700', marginBottom: '.35rem' }}>Strategic Implication of Demographic Invariance</p>
                  <p style={{ fontSize: '.78rem', color: 'var(--text-mid)', lineHeight: '1.76' }}>
                    Consumer VR adoption barriers are not segment-specific — they are structural and universal.
                    Neither gaming expertise nor first-hand VR experience provides a meaningful perceptual advantage.
                    The primary levers for improving consumer adoption are structural: price reduction toward the
                    empirically validated ~USD 350–400 adoption threshold, entertainment-focused marketing, and
                    expanded trial infrastructure.
                  </p>
                </div>
                <h4 className="sub4" style={{ marginTop: '1.75rem' }}>
                  Supplementary Gender Comparisons (Independent
                  {" "}
                  <em>t</em>
                  -tests)
                </h4>
                <p className="body-p" style={{ marginBottom: '.85rem' }}>
                  Independent samples
                  {" "}
                  <em>t</em>
                  -tests across gender found no statistically significant differences on any construct (all
                  {" "}
                  <em>p</em>
                  {" "}
                  &gt; 0.20), further reinforcing the cross-segment universality of VR adoption barriers.
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table className="datable">
                  <thead>
                    <tr>
                      <th>Construct</th>
                      <th>Male Mean</th>
                      <th>Female Mean</th>
                      <th>
                        <em>t</em>
                        -statistic
                      </th>
                      <th>
                        <em>p</em>
                        -value
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Performance Expectancy (PE)</td>
                      <td>4.16</td>
                      <td>3.79</td>
                      <td>0.895</td>
                      <td>0.372 n.s.</td>
                    </tr>
                    <tr>
                      <td>Price Value (PV)</td>
                      <td>4.05</td>
                      <td>4.39</td>
                      <td>−0.896</td>
                      <td>0.372 n.s.</td>
                    </tr>
                    <tr>
                      <td>Hedonic Motivation (HM)</td>
                      <td>4.42</td>
                      <td>3.88</td>
                      <td>1.231</td>
                      <td>0.220 n.s.</td>
                    </tr>
                    <tr>
                      <td>Somatic Risk (SR)</td>
                      <td>3.94</td>
                      <td>3.95</td>
                      <td>−0.034</td>
                      <td>0.973 n.s.</td>
                    </tr>
                    <tr>
                      <td>Trialability (TR)</td>
                      <td>4.07</td>
                      <td>4.58</td>
                      <td>−1.224</td>
                      <td>0.223 n.s.</td>
                    </tr>
                    <tr>
                      <td>Behavioural Intention (BI)</td>
                      <td>4.25</td>
                      <td>4.09</td>
                      <td>0.418</td>
                      <td>0.676 n.s.</td>
                    </tr>
                  </tbody>
                  </table>
                </div>
                    </Fragment>,
                    <Fragment key="med">
                <h3 className="sub-t">Mediation Analysis: PV → HM → BI</h3>
                <p className="body-p" style={{ marginBottom: '1.1rem' }}>
                  <strong>Mediation analysis</strong>
                  {" "}
                  tests whether the effect of an independent variable (X) on a dependent variable (Y) operates through
                  an intervening variable (M). Using the Baron and Kenny (1986) causal steps framework and the
                  {" "}
                  <strong>Sobel test</strong>
                  {" "}
                  for indirect effects, this analysis asks: does Hedonic Motivation (HM) transmit part of Price
                  Value’s (PV) effect on Behavioural Intention (BI)?
                </p>
                <div className="med-grid">
                  <div className="mcard">
                    <h4>Mediation Model: PV → HM → BI</h4>
                    <p style={{ fontSize: '.76rem', color: 'var(--text-mid)', marginBottom: '.4rem' }}>
                      Research question: Does the fun/awe expectation (HM) mediate how price-value perception (PV)
                      translates into adoption intention (BI)?
                    </p>
                    <div className="pchain">
                      <div className="pnode">PV</div>
                      <span className="pedge">
                        →
                        <sub style={{ color: '#15803d', fontSize: '.64rem' }}>a=0.231*</sub>
                      </span>
                      <div className="pnode">HM</div>
                      <span className="pedge">
                        →
                        <sub style={{ color: '#555B6E', fontSize: '.64rem' }}>b=0.097</sub>
                      </span>
                      <div className="pnode">BI</div>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                      <table className="datable" style={{ fontSize: '.74rem' }}>
                        <tbody>
                        <tr>
                          <td>
                            Total effect
                            {" "}
                            <em>c</em>
                            {" "}
                            (PV → BI)
                          </td>
                          <td>
                            <code>
                              β=0.378,
                              {" "}
                              <em>p</em>
                              &lt;0.001
                            </code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Path
                            {" "}
                            <em>a</em>
                            {" "}
                            (PV → HM)
                          </td>
                          <td>
                            <code>
                              β=0.231,
                              {" "}
                              <em>p</em>
                              =0.016
                            </code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Path
                            {" "}
                            <em>b</em>
                            {" "}
                            (HM → BI, controlling PV)
                          </td>
                          <td>
                            <code>β=0.097</code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Direct effect
                            {" "}
                            <em>c′</em>
                            {" "}
                            (PV → BI, controlling HM)
                          </td>
                          <td>
                            <code>β=0.355</code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Indirect effect (
                            <em>a</em>
                            {" "}
                            ×
                            {" "}
                            <em>b</em>
                            )
                          </td>
                          <td>
                            <code>0.022</code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sobel
                            {" "}
                            <em>Z</em>
                            -statistic,
                            {" "}
                            <em>p</em>
                            -value
                          </td>
                          <td>
                            <code>
                              <em>Z</em>
                              =1.262,
                              {" "}
                              <em>p</em>
                              =0.207
                            </code>
                          </td>
                        </tr>
                        </tbody>
                      </table>
                    </div>
                    <span className="vpill vpart">Partial Mediation — Not Statistically Significant</span>
                    <p style={{ fontSize: '.73rem', color: 'var(--text-mid)', marginTop: '.7rem', lineHeight: '1.68' }}>
                      HM partially mediates PV → BI, but the indirect effect does not reach significance (Sobel
                      {" "}
                      <em>p</em>
                      =0.207). This confirms that price-value assessment is a direct, rational cognitive judgement —
                      consumers are not primarily “talked into” valuing VR through hedonic associations. The
                      price-value and fun pathways operate largely independently, requiring separate strategic
                      interventions.
                    </p>
                  </div>
                  <div className="mcard">
                    <h4>Theoretical Contribution</h4>
                    <p style={{ fontSize: '.78rem', color: 'var(--text-mid)', lineHeight: '1.75', marginBottom: '.75rem' }}>
                      The non-significant mediation is a substantively meaningful null result. It establishes that:
                    </p>
                    <ul style={{ paddingLeft: '1.1rem', fontSize: '.78rem', color: 'var(--text-mid)', lineHeight: '1.75' }}>
                      <li style={{ marginBottom: '.5rem' }}>
                        Price value drives adoption intent through a
                        {" "}
                        <strong>direct cognitive path</strong>
                        {" "}
                        — consumers assess the cost-benefit trade-off directly, not through the emotional valence of
                        anticipated pleasure.
                      </li>
                      <li style={{ marginBottom: '.5rem' }}>
                        Marketing strategies that attempt to use hedonic appeals as a substitute for genuine pricing
                        improvements are unlikely to be effective. The Sobel test confirms the indirect route is
                        negligible in magnitude.
                      </li>
                      <li>
                        Interventions must address price-value and hedonic motivation as
                        {" "}
                        <strong>independent levers</strong>
                        : price reduction toward the ~USD 350–400 threshold and entertainment content investment are
                        separately necessary, not interchangeable.
                      </li>
                    </ul>
                  </div>
                </div>
                    </Fragment>,
                    <Fragment key="mod">
                <h3 className="sub-t">Moderation Analysis: FC × SR → BI</h3>
                <p className="body-p" style={{ marginBottom: '1.1rem' }}>
                  <strong>Moderation analysis</strong>
                  {" "}
                  tests whether the strength or direction of a relationship between two variables (X → Y) changes as a
                  function of a third variable (M, the moderator). Using mean-centred variables and a hierarchical
                  regression approach, this analysis asks: does having adequate infrastructure (FC) reduce the
                  negative impact of physical discomfort concern (SR) on adoption intent (BI)?
                </p>
                <div className="med-grid">
                  <div className="mcard">
                    <h4>Moderation Model: FC × SR → BI</h4>
                    <p style={{ fontSize: '.76rem', color: 'var(--text-mid)', marginBottom: '.75rem' }}>
                      Research question: Does Facilitating Conditions (FC) moderate the Somatic Risk (SR) → BI
                      relationship? i.e., do consumers with adequate infrastructure feel less impact from physical
                      discomfort concerns?
                    </p>
                    <div style={{ overflowX: "auto" }}>
                      <table className="datable" style={{ fontSize: '.74rem' }}>
                      <thead>
                        <tr>
                          <th>Predictor</th>
                          <th>β (standardised)</th>
                          <th>
                            <em>p</em>
                            -value
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>SR (mean-centred)</td>
                          <td>
                            <code>+0.286</code>
                          </td>
                          <td>0.0002 ***</td>
                        </tr>
                        <tr>
                          <td>FC (mean-centred)</td>
                          <td>
                            <code>+0.315</code>
                          </td>
                          <td>0.0001 ***</td>
                        </tr>
                        <tr>
                          <td>
                            <strong>SR × FC Interaction term</strong>
                          </td>
                          <td>
                            <code>+0.031</code>
                          </td>
                          <td>0.577 n.s.</td>
                        </tr>
                        <tr>
                          <td>
                            Moderation model
                            {" "}
                            <em>R</em>
                            ²
                          </td>
                          <td colSpan={2}>
                            <code>0.207</code>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Δ
                            <em>R</em>
                            ² due to interaction
                          </td>
                          <td colSpan={2}>
                            <code>0.002 (trivial)</code>
                          </td>
                        </tr>
                      </tbody>
                      </table>
                    </div>
                    <span className="vpill vnull">
                      Moderation: Not Supported (
                      <em>p</em>
                      =0.577)
                    </span>
                    <p style={{ fontSize: '.73rem', color: 'var(--text-mid)', marginTop: '.7rem', lineHeight: '1.68' }}>
                      The interaction term SR × FC is not statistically significant and the Δ
                      <em>R</em>
                      ² is trivially small (0.002). FC does not moderate SR’s effect on BI. Both FC and SR operate as
                      independent, additive positive predictors of adoption intent.
                    </p>
                  </div>
                  <div className="mcard">
                    <h4>Theoretical Contribution</h4>
                    <p style={{ fontSize: '.78rem', color: 'var(--text-mid)', lineHeight: '1.75', marginBottom: '.75rem' }}>The non-significant moderation is substantively informative. It establishes that:</p>
                    <ul style={{ paddingLeft: '1.1rem', fontSize: '.78rem', color: 'var(--text-mid)', lineHeight: '1.75' }}>
                      <li style={{ marginBottom: '.5rem' }}>
                        Having adequate infrastructure (FC) does not attenuate physical discomfort concerns (SR). The
                        two barriers are
                        {" "}
                        <strong>orthogonal</strong>
                        {" "}
                        — co-occurring but not interacting.
                      </li>
                      <li style={{ marginBottom: '.5rem' }}>
                        A consumer who lacks physical space
                        {" "}
                        <strong>and</strong>
                        {" "}
                        fears motion sickness faces two independent adoption barriers; addressing one does not reduce
                        the other.
                      </li>
                      <li>
                        Product development priorities must address somatic risk (comfort, optics, ergonomics) and
                        infrastructure barriers (standalone design, space-efficient form factors) as
                        {" "}
                        <strong>separate, independent intervention targets</strong>
                        .
                      </li>
                    </ul>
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
        </div>
      </section>
      <section id="objective2">
        <div className="si">
          <div className="sec-lbl">Objective 2</div>
          <h2 className="sec-t">B2B vs. B2C Technology Purchasing: Cross-Technology Case Studies</h2>
          <div className="obj-statement">
            <div className="os-label">Research Objective 2</div>
            <div className="os-text">
              To explore and characterise the fundamental dimensions of B2B versus B2C technology purchasing
              decision processes through case study analysis of three diverse technology adoption contexts —
              examining how business and consumer markets approach technology evaluation, justification, and
              implementation decisions, to provide a structural explanation for VR’s adoption divergence.
            </div>
          </div>
          <ClassTabs label="o2tabs" ids={["pc", "ev", "ai"]} labels={["Personal Computers", "Electric Vehicles", "AI Tools"]} barClass="tab-bar" tabClass="tb" paneClass="tp" paneIdPrefix="o2-"
            panes={[
                    <Fragment key="pc">
                <h3 className="sub-t">Case Study A: Personal Computers (1950–Present)</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--text-mid)', marginBottom: '1.15rem', background: 'var(--sky)', padding: '.85rem 1rem', borderRadius: '8px', borderLeft: '3px solid var(--blue)' }}>
                  <strong>Adoption Pattern:</strong>
                  {" "}
                  Enterprise-leading adoption followed by workplace-to-home social diffusion. Establishes the baseline
                  B2B “ROI trigger, then B2C social proof” sequence. Enterprise VR (2024) currently mirrors PC Phase
                  2.
                </p>
                <div className="split2">
                  <div className="sc b2b">
                    <div className="slbl">B2B Purchasing Logic</div>
                    <ul>
                      <li>
                        VisiCalc (1979) provided the decisive ROI justification: CFOs calculated a USD 2,000 PC costs
                        less than one month of analyst salary savings
                      </li>
                      <li>
                        IBM’s 1981 entry (65,000 units in 4 months) provided institutional legitimacy signal,
                        transforming “toy” to “productivity tool”
                      </li>
                      <li>
                        Y2K crisis (1999) functioned as enforcement mechanism compelling mandatory fleet replacement
                      </li>
                      <li>
                        Phase 4 (2011–present): AI PCs as compliance and on-device processing tools, shifting from
                        CapEx to Device-as-a-Service (DaaS)
                      </li>
                    </ul>
                  </div>
                  <div className="sc b2c">
                    <div className="slbl">B2C Adoption Enabler: Institutional Diffusion</div>
                    <ul>
                      <li>Workplace familiarity created social learning diffusion — no government subsidy required</li>
                      <li>
                        Email network effects multiplied PC value as more peers adopted: the device only had utility
                        if recipients were connected
                      </li>
                      <li>Household penetration: 15% (1989) → 37% (1997) → 75% (2005)</li>
                      <li>
                        Windows 95 (40M copies sold in Year 1) repositioned the PC as a social connectivity portal
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="ptl">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Institutional Era</div>
                    <div className="pyr">1950–1974</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Hobbyist Genesis</div>
                    <div className="pyr">1975–1980</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">ROI Pivot</div>
                    <div className="pyr">1981–1994</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Connected Utility</div>
                    <div className="pyr">1995–2010</div>
                  </div>
                </div>
                <div className="tl-wrap">
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 0</span>
                      <span className="tl-yr">1950–1974</span>
                    </div>
                    <div className="tl-title">Centralised Institutional Ownership</div>
                    <div className="tl-body">
                      Computing existed exclusively as capital-intensive institutional infrastructure. IBM System/360
                      (1964, ~USD 5B development cost) commanded 70% of the global installed base. The consumer market
                      was non-existent — computers were “Electronic Brains” with zero perceived personal utility and
                      no B2C purchasing mechanisms of any kind.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 1</span>
                      <span className="tl-yr">1975–1980</span>
                    </div>
                    <div className="tl-title">Fragmentation and Hobbyist Genesis</div>
                    <div className="tl-body">
                      Intel 8080 enabled radical miniaturisation. Altair 8800 (1975, USD 439) received 4,000 orders
                      against a 200-unit break-even expectation. The “1977 Trinity” (Apple II, Commodore PET, TRS-80)
                      established that ordinary individuals would purchase computing if friction was sufficiently
                      reduced. First “Shadow IT” instances appeared: engineers buying Apple IIs with petty cash to
                      escape mainframe queues.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 2</span>
                      <span className="tl-yr">1981–1994</span>
                    </div>
                    <div className="tl-title">Professional Standardisation: The ROI Pivot</div>
                    <div className="tl-body">
                      VisiCalc’s automatic recalculation eliminated manual recomputation: 200,000+ copies sold by
                      1982. CFOs could quantify the payback period in weeks. IBM’s 1981 entry (65,000 units in 4
                      months) provided the institutional legitimacy signal. This is the definitive B2B adoption
                      trigger model — quantifiable ROI preceding and enabling scale. Enterprise VR deployments in
                      training and safety currently mirror this exact phase.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 3</span>
                      <span className="tl-yr">1995–2010</span>
                    </div>
                    <div className="tl-title">Connected Utility: The B2C Diffusion Trigger</div>
                    <div className="tl-body">
                      Windows 95 repositioned the PC from standalone productivity device to internet portal. Household
                      penetration rose from 37% (1997) to 75% (2005) — primarily through workplace familiarity
                      creating social learning. Email network effects: the device only had value if the people you
                      communicated with were also connected, creating compounding peer-driven adoption. This
                      workplace-to-home spillover mechanism is precisely what consumer VR currently lacks.
                    </div>
                  </div>
                </div>
                <div className="ctw">
                  <div style={{ overflowX: "auto" }}>
                    <table className="ct">
                    <thead>
                      <tr>
                        <th>Dimension</th>
                        <th>B2B Enterprise</th>
                        <th>B2C Consumer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Decision Structure</td>
                        <td>
                          Multi-stakeholder (IT, CFO, procurement); speed increased as category matured and ROI became
                          calculable
                        </td>
                        <td>Individual or household; driven by social proof, peer adoption, and workplace familiarity</td>
                      </tr>
                      <tr>
                        <td>Justification Logic</td>
                        <td>
                          Phase 2: Capital ROI (VisiCalc). Phase 3: Infrastructure necessity. Phase 4: Compliance,
                          governance, AI capability
                        </td>
                        <td>
                          Phase 2: Educational aspiration. Phase 3: Network effects, social proof. Phase 4: Lifestyle
                          and brand affinity
                        </td>
                      </tr>
                      <tr>
                        <td>Adoption Trigger</td>
                        <td>VisiCalc ROI quantification; IBM legitimacy signal; Y2K enforcement</td>
                        <td>Workplace familiarity; email network effects; social learning from colleagues</td>
                      </tr>
                      <tr>
                        <td>Purchase Type</td>
                        <td>CapEx asset, 5–7 year depreciation, evolving to DaaS (OpEx) in Phase 4</td>
                        <td>Consumer expense, post-tax, non-deductible; no payback period calculation</td>
                      </tr>
                      <tr>
                        <td>Value Realisation</td>
                        <td>Quantified: analyst hours saved, process efficiency, cost per employee per year</td>
                        <td>Perceived: educational advancement, social connection, entertainment, creative output</td>
                      </tr>
                    </tbody>
                    </table>
                  </div>
                </div>
                    </Fragment>,
                    <Fragment key="ev">
                <h3 className="sub-t">Case Study B: Electric Vehicles (1996–Present)</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--text-mid)', marginBottom: '1.15rem', background: 'var(--blush)', padding: '.85rem 1rem', borderRadius: '8px', borderLeft: '3px solid var(--rose-soft)' }}>
                  <strong>Adoption Pattern:</strong>
                  {" "}
                  Subsidy-accelerated consumer adoption compressing the usual enterprise-to-consumer lag. Demonstrates
                  how government intervention can produce the B2C enabler that market economics alone cannot provide —
                  directly applicable to consumer VR’s adoption challenge.
                </p>
                <div className="split2">
                  <div className="sc b2b">
                    <div className="slbl">B2B Adoption Logic: Regulatory → TCO</div>
                    <ul>
                      <li>
                        Phase 1 (1996–2010): Exclusively compliance-driven — California ZEV mandate (1990) created
                        assured demand
                      </li>
                      <li>
                        Phase 3: TCO parity with regulatory certainty enabled large-scale fleet procurement; 9% lower
                        lifetime cost vs. ICE equivalents
                      </li>
                      <li>
                        Phase 4: 87% of fleet operators planned electrification within 5 years; regulatory timelines
                        converted EV from optional to mandatory
                      </li>
                      <li>
                        Amazon, DHL, UPS, FedEx, and municipal transit: large-scale procurement commitments by Phase 4
                      </li>
                    </ul>
                  </div>
                  <div className="sc b2c">
                    <div className="slbl">B2C Enabler: Government Subsidies</div>
                    <ul>
                      <li>US federal tax credit (up to USD 7,500); EU and China NEV subsidy programmes</li>
                      <li>
                        MIT research: direct purchase rebates generated ~8% BEV registration increase per USD 1,000 of
                        incentive offered
                      </li>
                      <li>EV price premium vs. ICE: 42% (2020) → 12% (2024)</li>
                      <li>
                        IRA subsidy expiry (September 2025) created immediate demand uncertainty, confirming B2C
                        adoption remains subsidy-dependent
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="ptl">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Regulatory Genesis</div>
                    <div className="pyr">1996–2010</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Subsidy Acceleration</div>
                    <div className="pyr">2010–2015</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Commercial Scaling</div>
                    <div className="pyr">2015–2022</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Regulatory Dominance</div>
                    <div className="pyr">2022–Present</div>
                  </div>
                </div>
                <div className="tl-wrap">
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 1</span>
                      <span className="tl-yr">1996–2010</span>
                    </div>
                    <div className="tl-title">Commercial Genesis and Regulatory Catalyst</div>
                    <div className="tl-body">
                      The modern EV era began with regulatory mandate, not consumer demand. GM’s EV1 (USD 1B+
                      investment, 1,117 units produced, lease-only) was compliance infrastructure rather than a
                      commercial product. Tesla’s Roadster (2008, USD 100,000+) established the first true B2C model:
                      performance parity with premium ICE vehicles as a lifestyle statement. B2B adoption was
                      exclusively compliance-driven; B2C was prestige-niche. Combined annual volumes below 2,000
                      units.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 2</span>
                      <span className="tl-yr">2010–2015</span>
                    </div>
                    <div className="tl-title">Technology and Subsidy Acceleration</div>
                    <div className="tl-body">
                      Battery cost fell from ~USD 1,200/kWh (2010) to USD 137/kWh (2020) — an 89% reduction over a
                      decade. Government subsidies fundamentally altered the EV value proposition: MIT research
                      confirmed direct rebates generated ~8% BEV registration increase per USD 1,000 of incentive. Tax
                      credits showed weaker significance due to consumer time-discounting of deferred benefits. This
                      is the subsidy-as-B2C-enabler model directly applicable to VR — absent a comparable national
                      programme, VR lacks this demand compression mechanism.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 3</span>
                      <span className="tl-yr">2015–2022</span>
                    </div>
                    <div className="tl-title">Commercial Scaling and Policy Integration</div>
                    <div className="tl-body">
                      Global EV sales: 6.75M in 2021 (doubled from 2020; 8.8% market share). B2B: TCO parity with
                      regulatory certainty enabled large-scale fleet procurement. B2C: price premiums collapsed from
                      42% to 12%, 100+ viable models available, public fast-charging networks expanded to enable
                      multi-state travel. Environmental and cost motivations merged into a single mainstream consumer
                      motivation. US Inflation Reduction Act (2022) extended consumer tax credits through 2032.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 4</span>
                      <span className="tl-yr">2022–Present</span>
                    </div>
                    <div className="tl-title">Infrastructure and Regulatory Dominance</div>
                    <div className="tl-body">
                      17M global EV sales in 2024 (22% of new vehicles). EU 2035 targets, UK 2030 ICE phase-out, China
                      NEV targets at 45% penetration by 2025. B2B: regulatory timelines convert EV purchase from
                      strategic option to compliance obligation — 87% of fleet owners plan electrification within 5
                      years. B2C: 400,000+ public charging ports globally. IRA subsidy expiry (September 2025) tested
                      structural sustainability; immediate demand uncertainty confirmed ongoing B2C subsidy
                      dependence.
                    </div>
                  </div>
                </div>
                    </Fragment>,
                    <Fragment key="ai">
                <h3 className="sub-t">Case Study C: Artificial Intelligence Tools (2022–Present)</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--text-mid)', marginBottom: '1.15rem', background: 'var(--gold-pale)', padding: '.85rem 1rem', borderRadius: '8px', borderLeft: '3px solid var(--gold)' }}>
                  <strong>Adoption Pattern (Inverted):</strong>
                  {" "}
                  B2C consumer adoption preceded B2B enterprise adoption — 100 million users in two months (ChatGPT,
                  November 2022) versus enterprise exploratory phase. Zero-friction free access and peer network
                  effects outpaced capital budgeting cycles. Consumer VR lacks this zero-friction access advantage.
                </p>
                <div className="split2">
                  <div className="sc b2b">
                    <div className="slbl">B2B Adoption Logic: Quantified ROI at Scale</div>
                    <ul>
                      <li>Phase 1 (2022–23): Exploratory sandbox mode — no ROI quantification, defensive assessment</li>
                      <li>Harvard Business School (2024): 25.1% faster task completion, 40%+ quality improvement</li>
                      <li>Sales productivity: +47%; customer service cost reduction: 30%</li>
                      <li>78% enterprise adoption by 2024; ChatGPT Enterprise base grew 10× in months</li>
                      <li>
                        Only 6% of organisations achieving 5%+ EBIT impact; 70–85% of AI projects fail to reach
                        production
                      </li>
                    </ul>
                  </div>
                  <div className="sc b2c">
                    <div className="slbl">B2C Enabler: Zero-Friction Free Access</div>
                    <ul>
                      <li>Email sign-up only — no payment, no API key, no technical knowledge required</li>
                      <li>
                        1M users in 5 days; 100M users in 2 months — fastest consumer application growth in history
                      </li>
                      <li>
                        Student adoption: 92% vs. general adult usage: 12% — stratified by digital capability, not
                        income
                      </li>
                      <li>Premium subscription penetration: &lt;2% despite strong retention (89% quarterly)</li>
                      <li>
                        Workforce displacement anxiety: novel countervailing adoption damper absent from prior
                        technology cycles
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="ptl">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Research Era</div>
                    <div className="pyr">2017–2022</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Consumer Explosion</div>
                    <div className="pyr">Nov 2022–Mar 2023</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Enterprise Scaling</div>
                    <div className="pyr">2023–2024</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Plateau Divergence</div>
                    <div className="pyr">2024–Present</div>
                  </div>
                </div>
                <div className="tl-wrap">
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 1</span>
                      <span className="tl-yr">Nov 2022–Mar 2023</span>
                    </div>
                    <div className="tl-title">Consumer Explosion: The Zero-Friction Effect</div>
                    <div className="tl-body">
                      OpenAI’s 30 November 2022 decision to release ChatGPT as a free, web-accessible application
                      requiring only an email sign-up was the inflexion point. 1M users in 5 days; 100M users in 2
                      months — faster than any prior technology platform (TikTok took 9 months for equivalent reach).
                      Enterprise was in reactive sandbox mode. B2C peer diffusion through schools, offices, and social
                      media preceded any formal B2B evaluation or capital budgeting process. This directly inverted
                      the traditional enterprise-then-consumer adoption sequence.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 2</span>
                      <span className="tl-yr">2023–2024</span>
                    </div>
                    <div className="tl-title">Enterprise Standardisation: ROI Quantification</div>
                    <div className="tl-body">
                      HBS research (2024) provided the definitive enterprise justification: 25.1% faster task
                      completion, 30% customer service cost reduction, 47% sales productivity increase. ChatGPT
                      Enterprise launched August 2023 with enhanced security and unlimited usage — enterprise customer
                      base grew 10× within months. By end of Phase 2: 78% enterprise adoption, USD 37B enterprise AI
                      market — fastest-scaling software category in history.
                    </div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-dot on"></div>
                    <div className="tl-hdr">
                      <span className="tl-ph">Phase 3</span>
                      <span className="tl-yr">2024–Present</span>
                    </div>
                    <div className="tl-title">Enterprise Scaling vs. Consumer Plateau</div>
                    <div className="tl-body">
                      Enterprise: 78% adoption, 92% of Fortune 500, average investment USD 6.5M — but only 6%
                      achieving 5%+ EBIT impact; 70–85% of AI projects failing to reach production. Consumer: 800M
                      weekly active users but only 12% of US adults actively using the product; &lt;2% premium
                      subscription penetration despite strong retention. EU AI Act enforcement (August 2025: penalties
                      up to €35M or 7% of global turnover) adding regulatory friction. The B2B bottleneck is now
                      organisational capability and data quality, not technology availability.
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
          <div className="syn-section">
            <div className="sec-lbl" style={{ marginBottom: '.7rem' }}>Cross-Technology Synthesis</div>
            <h3 className="sub-t">Structural Patterns in B2B vs. B2C Adoption</h3>
            <p className="syn-intro">
              Four structural patterns emerge consistently across all three technology case studies. These
              patterns provide a theoretical lens for interpreting VR’s adoption divergence and for
              identifying the structural conditions that would shift consumer VR toward mass adoption.
            </p>
            <div className="syn-grid">
              <div className="syn-card s1">
                <h4>1. B2B Adoption is Consistently ROI-Led</h4>
                <p>
                  Across all three technologies, B2B enterprise adoption is driven by quantifiable return on
                  investment once a business case can be established. In PCs: VisiCalc provided the decisive
                  ROI trigger. In EVs: TCO parity justified fleet electrification. In AI: HBS productivity
                  data and customer service cost reduction figures provided enterprise justification. Before
                  ROI quantification, enterprise adoption remains in exploratory or compliance-driven mode;
                  once ROI is established, adoption scales rapidly. Enterprise VR succeeds precisely in
                  contexts where ROI is quantifiable — training cost reduction, safety incident reduction,
                  design visualisation — with 12–18 month payback periods documented in successful
                  deployments.
                </p>
              </div>
              <div className="syn-card s2">
                <h4>2. B2C Adoption Requires at Least One of Three Structural Enablers</h4>
                <p>
                  Consumer adoption across all three technologies required at least one of: (i) government
                  subsidies reducing effective price (EVs: ~8% BEV registration increase per USD 1,000
                  incentive); (ii) zero-friction access eliminating financial barriers (AI: 100M users in 2
                  months with email-only sign-up); or (iii) strong institutional diffusion creating social
                  proof (PCs: mandatory workplace use driving household adoption). Without at least one
                  enabler, consumer adoption stalled at enthusiast-only levels. Consumer VR currently lacks
                  all three: no subsidy programme, hardware purchase required (not zero-friction), and no
                  institutional diffusion pathway comparable to workplace PC use.
                </p>
              </div>
              <div className="syn-card s3">
                <h4>3. Regulatory Environment Shapes Adoption Timing Asymmetrically</h4>
                <p>
                  Enabling regulation (EV subsidies, mandates, phase-out timelines) compressed adoption
                  timelines by removing economic barriers and creating regulatory certainty for multi-year
                  procurement planning. Constraining regulation (EU AI Act penalties, copyright litigation)
                  may extend adoption timelines in risk-averse industries. Neutral regulation (PC
                  depreciation rules) provided stable enterprise CapEx framing without actively accelerating
                  or impeding adoption. VR’s current regulatory neutrality explains the absence of the
                  policy-driven demand acceleration visible in EVs.
                </p>
              </div>
              <div className="syn-card s4">
                <h4>4. Implementation Complexity Determines B2B Value Capture in Mature Adoption</h4>
                <p>
                  Enterprise AI adoption reached 78%, but only 6% of organisations achieved meaningful EBIT
                  impact; 70–85% of AI projects failed to reach production. Enterprise EV adoption was
                  extensive among large fleet operators but minimal among SMEs lacking scale to justify
                  charging infrastructure investment. For enterprise VR, organisational readiness — internal
                  champions, compatible infrastructure, KPI frameworks, leadership alignment — is the
                  primary differentiator between successful deployments and abandoned pilots. Technology
                  availability is not the bottleneck; organisational capability to deploy and extract value
                  is.
                </p>
              </div>
            </div>
            <h4 className="sub4" style={{ marginTop: '2rem' }}>B2C Adoption Enablers: VR’s Current Position</h4>
            <div className="enab-row">
              <div className="ecard absent">
                <span className="estatus no" style={{ background: '#fef3e2', color: '#b5640a' }}>Not Applicable</span>
                <div className="eicon">💰</div>
                <h4>Government Subsidies</h4>
                <p>
                  Direct purchase rebates compressed EV consumer adoption timelines by removing the need for
                  demonstrated enterprise ROI as a credibility signal. VR has no equivalent national subsidy
                  programme — pricing remains above the empirically validated USD 350–400 adoption threshold
                  for the majority of potential buyers.
                </p>
              </div>
              <div className="ecard absent">
                <span className="estatus no" style={{ background: '#fce8ff', color: '#7c3aed' }}>Not Feasible</span>
                <div className="eicon">⚡</div>
                <h4>Zero-Friction Access</h4>
                <p>
                  ChatGPT’s email-only sign-up generated 100M users in 2 months. VR requires a USD 299–500+
                  hardware purchase commitment — a high-friction model that structurally prevents casual
                  trial and the peer-observation network effects that drove AI adoption without a single
                  dollar of subsidy.
                </p>
              </div>
              <div className="ecard absent">
                <span className="estatus no">Absent in VR</span>
                <div className="eicon">🏛</div>
                <h4>Institutional Diffusion</h4>
                <p>
                  The PC’s workplace-to-home spillover created mass consumer adoption through social
                  learning at scale. VR lacks a parallel institutional pathway: enterprise VR deployments
                  are narrow vertical use cases (training, simulation) without the cross-sector employee
                  exposure that drove PC household penetration from 15% to 75% in sixteen years.
                </p>
              </div>
            </div>
            <div className="ctw" style={{ marginTop: '1.75rem' }}>
              <div style={{ overflowX: "auto" }}>
                <table className="ct">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>Personal Computers</th>
                    <th>Electric Vehicles</th>
                    <th>AI Tools</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>B2B Adoption Trigger</td>
                    <td>VisiCalc ROI quantification; IBM legitimacy signal</td>
                    <td>TCO parity; regulatory mandate; phase-out timeline certainty</td>
                    <td>HBS productivity data; competitive risk of non-adoption</td>
                  </tr>
                  <tr>
                    <td>B2C Adoption Enabler</td>
                    <td>Workplace familiarity — institutional diffusion (no subsidy required)</td>
                    <td>Government subsidies compressing price barrier (8% per USD 1,000)</td>
                    <td>Zero-friction free access — peer social proof (no subsidy required)</td>
                  </tr>
                  <tr>
                    <td>Adoption Sequence</td>
                    <td>B2B → B2C (traditional; 10–15 year lag)</td>
                    <td>Simultaneous; subsidies eliminated the enterprise-to-consumer credibility lag</td>
                    <td>B2C → B2B (inverted; zero-friction reversed the traditional sequence)</td>
                  </tr>
                  <tr>
                    <td>Regulatory Role</td>
                    <td>Neutral-enabling (depreciation rules providing CapEx tax advantages)</td>
                    <td>Actively enabling (subsidies, mandates, phase-out timelines)</td>
                    <td>Constraining (EU AI Act, copyright litigation, displacement proposals)</td>
                  </tr>
                  <tr>
                    <td>Key B2C Bottleneck</td>
                    <td>Price; limited home use cases; no killer application for mainstream</td>
                    <td>Price above threshold; charging infrastructure; range anxiety</td>
                    <td>Premium price; awareness-usage gap; workforce displacement anxiety</td>
                  </tr>
                  <tr>
                    <td>Implication for VR</td>
                    <td>
                      Enterprise VR mirrors PC Phase 2: ROI-justified, scaling in productive verticals.
                      Consumer VR awaits diffusion trigger.
                    </td>
                    <td>
                      VR lacks EV’s subsidy mechanism; requires alternative price reduction pathway
                      (producer subsidies or new access models)
                    </td>
                    <td>
                      Enterprise VR ROI trajectory parallels AI enterprise adoption. Consumer VR lacks AI’s
                      zero-friction access advantage.
                    </td>
                  </tr>
                </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="objective3">
        <div className="si">
          <div className="sec-lbl">Objective 3</div>
          <h2 className="sec-t">Producer Strategies: Segmentation, Pricing &amp; Market Positioning</h2>
          <div className="obj-statement">
            <div className="os-label">Research Objective 3</div>
            <div className="os-text">
              To evaluate how producer segmentation strategies — pricing differentiation, channel selection,
              feature focus, and partnership models — and targeted market positioning influence VR adoption
              patterns and market dynamics between B2B and B2C segments, through in-depth case studies of
              three leading VR headset manufacturers.
            </div>
          </div>
          <div className="prod-grid">
            <div className="pcard">
              <div className="phdr meta">
                <div className="logo-wrap">
                  <svg viewBox="0 0 200 44" width={110} height={26}>
                    <path d="M14 22C14 16.5 17.2 12 21.5 12C24.1 12 26.2 13.6 28 16.8C29.8 13.6 31.9 12 34.5 12C38.8 12 42 16.5 42 22C42 25.2 41.1 27.8 39.5 29.6C37.9 31.4 35.8 32 34 32C32 32 30.3 31.1 28.8 29.2L28 28L27.2 29.2C25.7 31.1 24 32 22 32C20.2 32 18.1 31.4 16.5 29.6C14.9 27.8 14 25.2 14 22ZM22 29.5C23.4 29.5 24.6 28.7 25.9 26.9L28 23.8L30.1 26.9C31.4 28.7 32.6 29.5 34 29.5C35.4 29.5 36.7 29 37.7 27.8C38.7 26.6 39.2 24.6 39.2 22C39.2 17.9 37.2 14.8 34.5 14.8C32.8 14.8 31.3 16 29.6 19L28 21.8L26.4 19C24.7 16 23.2 14.8 21.5 14.8C18.8 14.8 16.8 17.9 16.8 22C16.8 24.6 17.3 26.6 18.3 27.8C19.3 29 20.6 29.5 22 29.5Z" fill="white"></path>
                    {" "}
                    <text x={52} y={30} fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif" fontSize="22" fontWeight="700" fill="white" letterSpacing="0.5">Meta</text>
                  </svg>
                </div>
                <div className="psub">Oculus / Reality Labs  ·  2013–Present</div>
              </div>
              <div className="pbody">
                <span className="pstag b2c">Mass B2C + Nascent Enterprise</span>
                <div className="pkpi-row">
                  <div className="pkpi">
                    <span className="kl">2024 AR/VR global market share</span>
                    <span className="kv">74.6%</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Q4 2024 share (Quest 3S launch quarter)</span>
                    <span className="kv">84%</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Cumulative Reality Labs losses (2020–25)</span>
                    <span className="kv">USD 83.6B</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Quest 3S entry price (2024)</span>
                    <span className="kv">USD 299</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Horizon Worlds peak MAU (2022)</span>
                    <span className="kv">&lt; 200K</span>
                  </div>
                </div>
                <p style={{ fontSize: '.76rem', color: 'var(--text-mid)', lineHeight: '1.67', margin: '.8rem 0' }}>
                  Meta’s subsidised pricing strategy collapsed standalone VR to near-console levels,
                  capturing dominant global market share. Quest 2 at USD 299 captured ~75% of the global
                  market. The Quest Pro (USD 1,499, 2022) — enterprise hardware without enterprise channel,
                  services, or ecosystem — demonstrated the lever misalignment failure mode and was
                  discontinued within months of launch.
                </p>
                <div className="pins">
                  Key Finding: Loss-leading is only financially sustainable when cross-subsidised by a
                  profitable core business. USD 83.6B in cumulative losses with no near-term profitability
                  path, combined with the late 2025 pivot toward AI wearables (Ray-Ban Meta smart glasses),
                  signals that standalone VR headsets have not achieved the replacement-computing-platform
                  status envisioned in 2021.
                </div>
                <div className="ptl-sm">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Rift Entry</div>
                    <div className="pyr">2013–16</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Quest Pivot</div>
                    <div className="pyr">2016–20</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Metaverse Bet</div>
                    <div className="pyr">2020–24</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">AI Reorientation</div>
                    <div className="pyr">2024–25</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pcard">
              <div className="phdr sony">
                <div className="logo-wrap">
                  <svg viewBox="0 0 200 44" width={100} height={26}>
                    <text x={0} y={31} fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif" fontSize="26" fontWeight="700" fill="white" letterSpacing="2">SONY</text>
                  </svg>
                </div>
                <div className="psub">PlayStation VR / PSVR2  ·  2013–Present</div>
              </div>
              <div className="pbody">
                <span className="pstag b2c">Pure B2C — Console Ecosystem</span>
                <div className="pkpi-row">
                  <div className="pkpi">
                    <span className="kl">2024 AR/VR global market share</span>
                    <span className="kv">4.3–6.7%</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">PSVR2 total units sold (mid-2025 est.)</span>
                    <span className="kv">~3.4M</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">PS5 installed base (Nov 2025)</span>
                    <span className="kv">82.5M</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Implied PSVR2 PS5 attach rate</span>
                    <span className="kv">~4.1%</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">PSVR2 weekly active use rate</span>
                    <span className="kv">40%</span>
                  </div>
                </div>
                <p style={{ fontSize: '.76rem', color: 'var(--text-mid)', lineHeight: '1.67', margin: '.8rem 0' }}>
                  The analytically significant pricing event: when PSVR2 was temporarily discounted from USD
                  549 to USD 349, one retailer reported a 2,300% increase in daily sales on day one — more
                  units sold that day than in the entire prior period at USD 549. Sony subsequently reverted
                  to USD 549, forgoing volume. Price was finally cut to USD 399 only in August 2025 under
                  sustained competitive pressure.
                </p>
                <div className="pins">
                  Key Finding: Ecosystem lock-in sustains a loyal, highly engaged segment (40% weekly use
                  rate) but structurally caps total addressable market. Approximately 96% of PS5 owners
                  chose not to adopt PSVR2 — even within a warm, qualified audience that had already
                  invested in the platform ecosystem.
                </div>
                <div className="ptl-sm">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Project Morpheus</div>
                    <div className="pyr">2013–16</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">PSVR Growth</div>
                    <div className="pyr">2016–20</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">PSVR2 Launch</div>
                    <div className="pyr">2020–24</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">PC Compatibility</div>
                    <div className="pyr">2024–25</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pcard">
              <div className="phdr htc">
                <div className="logo-wrap">
                  <svg viewBox="0 0 200 44" width={100} height={26}>
                    <text x={0} y={31} fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif" fontSize="26" fontWeight="700" fill="white" letterSpacing="3">HTC</text>
                    {" "}
                    <text x={0} y={44} fontFamily="'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif" fontSize="11" fontWeight="400" fill="rgba(255,255,255,0.65)" letterSpacing="4">VIVE</text>
                  </svg>
                </div>
                <div className="psub">Vive Series  ·  2013–Present</div>
              </div>
              <div className="pbody">
                <span className="pstag piv">Consumer → Enterprise Pivot</span>
                <div className="pkpi-row">
                  <div className="pkpi">
                    <span className="kl">Enterprise VR brand trust rank (2024)</span>
                    <span className="kv">#2 (after HoloLens)</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">IDC AR/VR global vendor rank (Q1 2024)</span>
                    <span className="kv">5th overall</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Vive Focus Vision price (2024)</span>
                    <span className="kv">USD 1,000</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">VIVEPORT developer revenue share (2024)</span>
                    <span className="kv">90%</span>
                  </div>
                  <div className="pkpi">
                    <span className="kl">Google investment in HTC (2018)</span>
                    <span className="kv">USD 1.1B</span>
                  </div>
                </div>
                <p style={{ fontSize: '.76rem', color: 'var(--text-mid)', lineHeight: '1.67', margin: '.8rem 0' }}>
                  The most coherent strategic narrative given Meta’s loss-leading context. HTC publicly
                  acknowledged the consumer market was “artificially subsidised” to prices only Meta could
                  sustain. Formal enterprise market exit in 2021 enabled sustainable margins. The 2024
                  Lenovo distribution partnership was as strategically significant as any hardware
                  specification improvement in determining enterprise market viability.
                </p>
                <div className="pins">
                  Key Finding: A credible B2B pivot requires simultaneous transformation across all four
                  levers — enterprise hardware, enterprise channel, enterprise service models, and vertical
                  market case studies as procurement credibility signals. Meta’s Quest Pro failure (USD
                  1,499, 2022) directly demonstrates the inverse: enterprise hardware without enterprise
                  channel and services resulted in commercial failure despite technically competitive
                  specifications.
                </div>
                <div className="ptl-sm">
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Consumer Leader</div>
                    <div className="pyr">2013–16</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Pro Pivot Begins</div>
                    <div className="pyr">2016–20</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Full B2B Exit</div>
                    <div className="pyr">2020–24</div>
                  </div>
                  <div className="pti">
                    <div className="pdot on"></div>
                    <div className="plab">Enterprise Brand</div>
                    <div className="pyr">2024–25</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="divider" />
          <h3 className="sub-t">The Four Strategic Levers: Cross-Case Analysis</h3>
          <p className="body-p" style={{ marginBottom: '1.4rem' }}>
            Across four phases and three manufacturers, four strategic levers interact non-linearly. A
            manufacturer misaligning even one lever with its target segment risks systemic failure, as
            demonstrated by Meta’s Quest Pro at USD 1,499 in 2022.
          </p>
          <div className="lev-grid">
            <div className="lcard">
              <div className="lic">💲</div>
              <h4>Pricing Differentiation</h4>
              <p>
                Subsidised pricing is the dominant variable in B2C adoption: Meta (USD 299) vs. Sony (USD
                549) vs. HTC (USD 1,000+) reflects fundamentally different financial models. Consumer demand
                is highly price-elastic below ~USD 350–400 and suppressed non-linearly above it.
              </p>
            </div>
            <div className="lcard">
              <div className="lic">📡</div>
              <h4>Channel Selection</h4>
              <p>
                Console ecosystem channels cap total addressable market while enabling deep penetration
                within the install base. Enterprise VAR and distribution channels cap volume but enable
                premium pricing. Mass retail and DTC maximises consumer reach but requires sustained
                loss-leading capital.
              </p>
            </div>
            <div className="lcard">
              <div className="lic">⚙️</div>
              <h4>Feature Focus</h4>
              <p>
                Enterprise features (MDM integration, eye-tracking, hot-swap batteries, industrial
                durability) are not valued by consumers. Consumer features (content breadth, social,
                accessible pricing) are insufficient for B2B procurement without corresponding channel and
                service infrastructure.
              </p>
            </div>
            <div className="lcard">
              <div className="lic">🤝</div>
              <h4>Partnership Models</h4>
              <p>
                For second-tier manufacturers, partnerships are outcome-determinative. HTC’s Lenovo
                distribution partnership and Valve’s SteamVR content ecosystem were as strategically
                significant as any hardware specification improvement in determining HTC’s enterprise market
                viability.
              </p>
            </div>
          </div>
          <div style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1.55rem', marginTop: '1.65rem' }}>
            <h4 className="sub4">Critical Finding: Lever Misalignment Produces Systemic Failure</h4>
            <p className="body-p">
              Meta’s Quest Pro (USD 1,499, October 2022) is the clearest demonstration: enterprise-grade
              hardware was released through consumer retail channels, without enterprise SLAs, dedicated B2B
              services, or VAR partnerships. The result was commercial failure and discontinuation despite
              technically competitive specifications and the world’s largest VR brand behind it. Price was
              cut by USD 500 within three months. The lesson generalises across all three manufacturers:
              misaligning even one of the four strategic levers with the target segment risks systemic
              failure regardless of hardware quality or brand strength.
            </p>
          </div>
        </div>
      </section>
      <section id="conclusions">
        <div className="si">
          <div className="sec-lbl">Key Findings</div>
          <h2 className="sec-t">Conclusions</h2>
          <div className="con-grid">
            <div className="ccon">
              <span className="cn">OBJECTIVE 1 • SEM PATH ANALYSIS</span>
              <h3>VR Adoption is a Price-Value and Entertainment Positioning Problem</h3>
              <p>
                Price Value (β=+0.331,
                {" "}
                <em>p</em>
                &lt;0.001) and Hedonic Motivation (β=+0.243,
                {" "}
                <em>p</em>
                =0.001) are the dominant positive drivers of consumer VR adoption intention. Technical
                complexity has effectively zero impact (β=+0.002,
                {" "}
                <em>p</em>
                =0.982), indicating that Meta’s sustained investment in simplifying standalone hardware has
                resolved this concern. The most counterintuitive and strategically significant finding:
                evaluating VR through a productivity lens actively suppresses adoption intent (β=−0.312,
                {" "}
                <em>p</em>
                &lt;0.001). The model explains 42.6% of variance in behavioural intention (
                <em>R</em>
                ²=0.426).
              </p>
            </div>
            <div className="ccon">
              <span className="cn">OBJECTIVE 1 • ANOVA SUBGROUP TESTS</span>
              <h3>Barriers are Universally Felt Across Consumer Segments</h3>
              <p>
                One-way ANOVAs across gaming experience and prior VR usage returned no significant
                differences for any of the eight constructs (all
                {" "}
                <em>p</em>
                {" "}
                &gt; 0.05; all η² below 0.05). VR adoption barriers are not segment-specific — they are
                structural and universal. This has a direct strategic implication: targeted campaigns for
                gamers or VR-experienced users will not generate dramatically different adoption outcomes
                than general population approaches. Structural interventions are required: price convergence
                to ~USD 350–400, entertainment-first marketing, and expanded trial infrastructure.
              </p>
            </div>
            <div className="ccon">
              <span className="cn">OBJECTIVE 1 • MEDIATION &amp; MODERATION ANALYSIS</span>
              <h3>Price-Value and Hedonic Motivation are Independent Adoption Levers</h3>
              <p>
                Mediation analysis (Sobel
                {" "}
                <em>Z</em>
                =1.262,
                {" "}
                <em>p</em>
                =0.207) confirms that Hedonic Motivation does not significantly mediate the PV → BI pathway
                — price-value assessment is a direct, rational cognitive judgement. Moderation analysis
                confirms Facilitating Conditions do not moderate Somatic Risk’s effect on BI (interaction
                β=0.031,
                {" "}
                <em>p</em>
                =0.577; Δ
                <em>R</em>
                ²=0.002). Both null results sharpen the structural intervention model: price, comfort, and
                infrastructure must be addressed as independent, non-interacting priorities.
              </p>
            </div>
            <div className="ccon">
              <span className="cn">OBJECTIVE 2 • CROSS-TECHNOLOGY CASE STUDIES</span>
              <h3>B2B and B2C Technology Adoption are Structurally Different Processes</h3>
              <p>
                B2B adoption is consistently ROI-led and requires quantifiable business case justification
                before scaling. B2C adoption requires at least one of three structural enablers: government
                subsidies, zero-friction access, or strong institutional diffusion. Consumer VR currently
                lacks all three. Implementation complexity — not technology availability — is the primary
                B2B bottleneck in mature adoption phases (cf. AI: 78% enterprise adoption but only 6%
                achieving meaningful EBIT impact). VR’s regulatory neutrality explains the absence of the
                policy-driven demand acceleration visible in EVs.
              </p>
            </div>
            <div className="ccon">
              <span className="cn">OBJECTIVE 3 • PRODUCER STRATEGY CASE STUDIES</span>
              <h3>Subsidised Pricing Dominates Consumer Market Share; B2B Requires Full Lever Alignment</h3>
              <p>
                Meta’s USD 299 Quest 3S captured 74.6% of the 2024 global AR/VR market despite competitors
                offering superior technical specifications. Sony’s 2,300% single-day sales surge at USD 349
                vs. near-zero demand at USD 549 directly confirms that consumer demand exists but is
                price-suppressed above the ~USD 350–400 adoption threshold. HTC’s #2 enterprise brand trust
                ranking demonstrates that a credible B2B pivot is achievable — but only with simultaneous
                transformation across all four strategic levers: pricing, channel, feature focus, and
                partnerships.
              </p>
            </div>
            <div className="ccon">
              <span className="cn">OBJECTIVE 3 • STRATEGIC ASSESSMENT</span>
              <h3>Meta’s Loss-Leading Model Has Reached Its Strategic Limits</h3>
              <p>
                USD 83.6B in cumulative Reality Labs losses (2020–2025) with no near-term profitability
                path, combined with the late 2025 reorientation toward AI wearables (Ray-Ban Meta smart
                glasses) and approximately 1,000 Reality Labs layoffs in January 2026, signals that even the
                world’s best-capitalised VR producer has concluded standalone VR headsets cannot
                independently justify continued loss-leading investment at current consumer adoption levels.
                The consumer VR market, at its current size and engagement level, cannot sustain the
                investment required to grow it.
              </p>
            </div>
          </div>
          <div className="cov">
            <div className="bq">
              “VR adoption divergence reflects structural differences in how enterprise and consumer markets
              evaluate technology — not temporary market conditions or hardware immaturity.”
            </div>
            <p>
              Enterprise VR adoption succeeds because it operates within a B2B purchasing logic that is
              structurally well-aligned with VR’s demonstrable benefits: quantifiable ROI expressible in
              cost savings and incident reduction, multi-stakeholder consensus frameworks suited to large
              capital decisions, and organisational scale that distributes hardware investment across large
              workforces. Consumer VR adoption stalls because VR has not yet satisfied the B2C purchasing
              logic: price-value perception remains the dominant barrier, the content ecosystem lacks a
              non-gaming “killer application” for broader demographics, and VR lacks all three structural
              enablers that drove mass consumer adoption in PCs, EVs, and AI tools. The path to consumer VR
              mass adoption runs through the same structural requirements that preceded every prior consumer
              technology transition — and identifying which of those pathways is available to VR producers
              is the central strategic challenge of the next phase of market development.
            </p>
          </div>
        </div>
      </section>
      <section id="supervisor">
        <div className="si">
          <div className="sec-lbl">Research Team</div>
          <h2 className="sec-t">About this Research</h2>
          <div className="sup-grid">
            <div>
              <h3 className="sub-t">Principal Researcher</h3>
              <div className="supcard">
                <div style={{ flex: '1' }}>
                  <div className="sname">Aman Tater</div>
                  <div className="stitle">
                    Bachelor Thesis Project (BTP) • Session 2025‑26
                    <br />
                    Department of Mechanical Engineering
                    <br />
                    Indian Institute of Technology Kharagpur
                  </div>
                  <p style={{ fontSize: '.77rem', color: 'var(--text-mid)', lineHeight: '1.68', margin: '.5rem 0' }}>
                    This BTP research spans quantitative survey design and analysis (
                    <em>n</em>
                    =144, extended UTAUT2 framework), structural equation modelling including mediation and
                    moderation analysis, systematic cross-technology case study development (PC, EV, AI),
                    and producer strategy analysis (Meta, Sony, HTC) — integrated into a unified
                    mixed-methods investigation into VR adoption divergence across B2B and B2C markets.
                  </p>
                  <div className="slinks">
                    <a href="mailto:amantater026@gmail.com" className="slink mail">✉ amantater026@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="sub-t">Thesis Supervisor</h3>
              <div className="supcard">
                <div style={{ flex: '1' }}>
                  <div className="sname">Prof. Kaushal Kumar Bhagat</div>
                  <div className="stitle">
                    Advanced Technology Development Centre (ATDC)
                    <br />
                    Indian Institute of Technology Kharagpur
                  </div>
                  <p style={{ fontSize: '.77rem', color: 'var(--text-mid)', lineHeight: '1.68', margin: '.5rem 0' }}>
                    Professor Bhagat’s research focuses on educational technology, technology-enhanced
                    learning, immersive learning environments, mobile learning, and game-based learning. His
                    work at ATDC at IIT Kharagpur bridges emerging immersive technologies — including
                    virtual reality and augmented reality — with their pedagogical and organisational
                    applications. This research focus directly informed the study’s theoretical framework
                    for examining VR adoption barriers, enterprise value capture, and the educational and
                    enterprise diffusion of immersive hardware.
                  </p>
                  <div className="slinks">
                    <a href="https://scholar.google.com/citations?user=zE9msuwAAAAJ&amp;hl=en&amp;oi=ao" target="_blank" className="slink sch">🎓 Google Scholar Profile</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="divider" />
          <div className="abs-grid">
            <div className="ocard">
              <div className="otag blue">Methodology</div>
              <h3>Mixed Methods Research</h3>
              <p>
                Pragmatist philosophical orientation. Integrates quantitative SEM path analysis (
                <em>n</em>
                =144), Cronbach’s alpha reliability, KMO/Bartlett’s suitability, one-way ANOVA, mediation
                analysis (Sobel test), moderation analysis, and qualitative cross-case analysis across six
                organisations and three technology domains spanning 75 years of adoption history.
              </p>
            </div>
            <div className="ocard">
              <div className="otag rose">Theoretical Framework</div>
              <h3>Extended UTAUT2</h3>
              <p>
                Built on Venkatesh, Thong &amp; Xu (2012). Extended with three VR-specific constructs:
                Somatic Risk, Ecosystem Maturity, and Trialability. Validated through data suitability tests
                (KMO=0.734; Bartlett’s
                {" "}
                <em>p</em>
                &lt;0.001), construct reliability (Cronbach’s α), and demographic invariance (ANOVA). Model
                {" "}
                <em>R</em>
                ²=0.426.
              </p>
            </div>
            <div className="ocard">
              <div className="otag gold">Research Scope</div>
              <h3>Multi-Level Analysis</h3>
              <p>
                Consumer-level (survey analysis), technology-level (PC, EV, AI case studies spanning
                1950–2025), and firm-level (Meta, Sony, HTC producer case studies) analyses integrated into
                a unified explanatory framework for VR adoption divergence from individual perception to
                market structure.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="references">
        <div className="si">
          <div className="sec-lbl">Bibliography</div>
          <h2 className="sec-t">References</h2>
          <p className="sec-desc" style={{ marginBottom: '1.75rem' }}>
            All sources cited in this research, organised by category. Market and industry data are sourced
            from IDC, Counterpoint Research, and verified company disclosures. Producer case study figures
            are sourced from company earnings releases and analyst reports. Interpretive conclusions are
            explicitly identified as such throughout the main text.
          </p>
          <span className="ref-cat">A. Technology Adoption Theory</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>Venkatesh, V., Thong, J.Y.L. and Xu, X. (2012)</span>
              {" "}
              ‘Consumer Acceptance and Use of Information Technology: Extending the Unified Theory of
              Acceptance and Use of Technology’,
              {" "}
              <em>MIS Quarterly</em>
              , 36(1), pp. 157–178.
            </div>
            <div className="ref-item">
              <span>Venkatesh, V., Morris, M.G., Davis, G.B. and Davis, F.D. (2003)</span>
              {" "}
              ‘User Acceptance of Information Technology: Toward a Unified View’,
              {" "}
              <em>MIS Quarterly</em>
              , 27(3), pp. 425–478.
            </div>
            <div className="ref-item">
              <span>Davis, F.D. (1989)</span>
              {" "}
              ‘Perceived Usefulness, Perceived Ease of Use, and User Acceptance of Information Technology’,
              {" "}
              <em>MIS Quarterly</em>
              , 13(3), pp. 319–340.
            </div>
            <div className="ref-item">
              <span>Rogers, E.M. (2003)</span>
              {" "}
              <em>Diffusion of Innovations</em>
              , 5th edn. New York: Free Press.
            </div>
            <div className="ref-item">
              <span>Christensen, C.M. (1997)</span>
              {" "}
              <em>The Innovator’s Dilemma</em>
              . Boston: Harvard Business School Press.
            </div>
            <div className="ref-item">
              <span>Baron, R.M. and Kenny, D.A. (1986)</span>
              {" "}
              ‘The Moderator-Mediator Variable Distinction in Social Psychological Research’,
              {" "}
              <em>Journal of Personality and Social Psychology</em>
              , 51(6), pp. 1173–1182.
            </div>
          </div>
          <span className="ref-cat">B. Survey Methodology and Statistical Analysis</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>Kaiser, H.F. (1970)</span>
              {" "}
              ‘A second generation Little Jiffy’,
              {" "}
              <em>Psychometrika</em>
              , 35, pp. 401–415. [KMO test basis]
            </div>
            <div className="ref-item">
              <span>Bartlett, M.S. (1950)</span>
              {" "}
              ‘Tests of significance in factor analysis’,
              {" "}
              <em>British Journal of Statistical Psychology</em>
              , 3, pp. 77–85. [Bartlett’s test basis]
            </div>
            <div className="ref-item">
              <span>Cronbach, L.J. (1951)</span>
              {" "}
              ‘Coefficient alpha and the internal structure of tests’,
              {" "}
              <em>Psychometrika</em>
              , 16, pp. 297–334. [Cronbach’s α basis]
            </div>
            <div className="ref-item">
              <span>Sobel, M.E. (1982)</span>
              {" "}
              ‘Asymptotic confidence intervals for indirect effects in structural equation models’,
              {" "}
              <em>Sociological Methodology</em>
              , 13, pp. 290–312. [Sobel test basis]
            </div>
            <div className="ref-item">
              <span>Hair, J.F., Black, W.C., Babin, B.J. and Anderson, R.E. (2010)</span>
              {" "}
              <em>Multivariate Data Analysis</em>
              , 7th edn. Upper Saddle River: Pearson Prentice Hall.
            </div>
            <div className="ref-item">
              <span>Guttman, L. (1950)</span>
              {" "}
              ‘The basis for scalogram analysis’ in Stouffer, S.A. et al. (eds.)
              {" "}
              <em>Measurement and Prediction</em>
              . Princeton: Princeton University Press. [Guttman scale for VR experience segmentation]
            </div>
          </div>
          <span className="ref-cat">C. VR Market and Industry Data</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>IDC Worldwide Quarterly AR/VR Headset Tracker</span>
              {" "}
              Q2 2017–Q4 2024. Framingham: International Data Corporation.
            </div>
            <div className="ref-item">
              <span>Counterpoint Research</span>
              {" "}
              Global XR Market Share Quarterly (2024). Various quarterly reports.
            </div>
            <div className="ref-item">
              <span>MarketsandMarkets</span>
              {" "}
              (2024)
              {" "}
              <em>Virtual Reality Market: Global Forecast to 2030</em>
              . Chicago: MarketsandMarkets.
            </div>
            <div className="ref-item">
              <span>PwC</span>
              {" "}
              (2020)
              {" "}
              <em>Seeing Is Believing: How VR and AR Will Transform Business and the Economy</em>
              . London: PricewaterhouseCoopers.
            </div>
            <div className="ref-item">
              <span>Gartner</span>
              {" "}
              Hype Cycle for Immersive Technologies. Various editions 2018–2024. Stamford: Gartner Inc.
            </div>
            <div className="ref-item">
              <span>SuperData Research</span>
              {" "}
              (2018)
              {" "}
              <em>XR Annual Report</em>
              . New York: SuperData Research (Nielsen).
            </div>
          </div>
          <span className="ref-cat">D. Producer Case Study Sources</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>Meta Platforms Inc.</span>
              {" "}
              Quarterly Earnings Releases and Reality Labs Segment Financial Disclosures, Q1 2020–Q4 2024.
              Menlo Park: Meta Platforms Inc. Available at: investor.fb.com.
            </div>
            <div className="ref-item">
              <span>Sony Interactive Entertainment</span>
              {" "}
              PlayStation VR Unit Sales Milestones (Press Releases, 2017–2020) and Investor Relations
              Presentations (2022–2025). Tokyo: Sony Interactive Entertainment LLC.
            </div>
            <div className="ref-item">
              <span>Bloomberg</span>
              {" "}
              (2023) Sony Halved PSVR2 Internal Sales Forecast Before Launch. Bloomberg Technology, January
              2023.
            </div>
            <div className="ref-item">
              <span>HTC Corporation</span>
              {" "}
              Press Releases: Vive Business Edition (2016), Vive Pro (2018), Vive Pro Eye (2019), Vive Focus
              3 (2021), Vive XR Elite (2023), Vive Focus Vision (2024). New Taipei City: HTC Corporation.
            </div>
            <div className="ref-item">
              <span>HTC Corporation</span>
              {" "}
              (2024) GDC 2024 Announcement: VIVEPORT 90% Developer Revenue Share. New Taipei City: HTC
              Corporation.
            </div>
            <div className="ref-item">
              <span>Road to VR</span>
              {" "}
              Various articles on HTC strategic positioning, 2020–2024. Available at: roadtovr.com.
              [Accessed 2024–2025]
            </div>
            <div className="ref-item">
              <span>2024 XR Industry Insider Survey</span>
              {" "}
              Enterprise VR Brand Trust Rankings. XR Association, 2024.
            </div>
            <div className="ref-item">
              <span>Oculus/Meta Press Releases:</span>
              {" "}
              Rift (2016), Quest (2019), Quest 2 (2020), Quest Pro (2022), Quest 3 (2023), Quest 3S (2024).
              Menlo Park: Meta Platforms Inc.
            </div>
          </div>
          <span className="ref-cat">E. Personal Computer Case Study Sources</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>Computer History Museum</span>
              {" "}
              Historical records on PC adoption, 1975–2010. Available at: computerhistory.org.
            </div>
            <div className="ref-item">
              <span>IBM Corporation</span>
              {" "}
              (1964) System/360 Announcement, 7 April 1964. Armonk: IBM Corporation. [Historical press
              release]
            </div>
            <div className="ref-item">
              <span>Microsoft Corporation</span>
              {" "}
              (1995) Windows 95 Sales Data and Launch Documentation. Redmond: Microsoft Corporation.
            </div>
            <div className="ref-item">
              <span>IDC</span>
              {" "}
              Global PC Shipments Historical Data. Various years 1980–2024. Framingham: International Data
              Corporation.
            </div>
            <div className="ref-item">
              <span>MarketsandMarkets</span>
              {" "}
              (2024) Global AI PC Market: USD 50.68B (2024); 42.8% CAGR projection through 2034. Chicago:
              MarketsandMarkets.
            </div>
          </div>
          <span className="ref-cat">F. Electric Vehicle Case Study Sources</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>California Air Resources Board</span>
              {" "}
              (1990) Zero Emissions Vehicle (ZEV) Mandate Documentation. Sacramento: CARB. Available at:
              arb.ca.gov.
            </div>
            <div className="ref-item">
              <span>BloombergNEF</span>
              {" "}
              (2020–2024)
              {" "}
              <em>Electric Vehicle Outlook</em>
              . Annual editions. New York: Bloomberg New Energy Finance.
            </div>
            <div className="ref-item">
              <span>International Energy Agency</span>
              {" "}
              (2021–2024)
              {" "}
              <em>Global EV Outlook</em>
              . Annual editions. Paris: IEA. Available at: iea.org.
            </div>
            <div className="ref-item">
              <span>MIT Technology Review</span>
              {" "}
              Analysis of EV subsidy effectiveness based on 2011–2015 registration data. Cambridge:
              Massachusetts Institute of Technology.
            </div>
            <div className="ref-item">
              <span>United States Congress</span>
              {" "}
              (2022) Inflation Reduction Act: Electric Vehicle Tax Credit Provisions. Washington D.C.: 117th
              United States Congress.
            </div>
            <div className="ref-item">
              <span>European Commission</span>
              {" "}
              EU 2035 Zero-Emission Vehicle Targets and Regulatory Documentation. Brussels: European
              Commission. Available at: ec.europa.eu.
            </div>
          </div>
          <span className="ref-cat">G. Artificial Intelligence Tools Case Study Sources</span>
          <div className="ref-grid">
            <div className="ref-item">
              <span>OpenAI</span>
              {" "}
              (2022–2023) ChatGPT Launch Announcement (30 November 2022); GPT-4 Release (14 March 2023);
              ChatGPT Enterprise Launch (August 2023). San Francisco: OpenAI. Available at: blog.openai.com.
            </div>
            <div className="ref-item">
              <span>Harvard Business School</span>
              {" "}
              (2024) AI Productivity Study: 25.1% faster task completion, cited in Fullview.io (2024) ‘200+
              AI Statistics and Trends for 2025’. Available at: fullview.io. [Accessed December 2024]
            </div>
            <div className="ref-item">
              <span>BCG</span>
              {" "}
              (2025) ‘Are You Generating Value from AI?’ 15 October 2025. Boston: Boston Consulting Group.
            </div>
            <div className="ref-item">
              <span>IBM Institute for Business Value</span>
              {" "}
              (2024) ‘Data Suggests Growth in Enterprise Adoption of AI’, 10 January 2024. Armonk: IBM
              Corporation.
            </div>
            <div className="ref-item">
              <span>European Parliament and Council</span>
              {" "}
              (2024) Regulation (EU) 2024/1689 — Artificial Intelligence Act. Brussels: Official Journal of
              the European Union. [Enforcement began 2 August 2025]
            </div>
            <div className="ref-item">
              <span>Menlo VC</span>
              {" "}
              (2025)
              {" "}
              <em>2025: The State of Generative AI in the Enterprise</em>
              , 14 December 2025. Menlo Park: Menlo Ventures.
            </div>
          </div>
        </div>
      </section>
      <footer>
        <p>
          Bachelor Thesis Project (BTP)  ·
          {" "}
          <span>Aman Tater</span>
          {" "}
          ·  Department of Mechanical Engineering  ·  IIT Kharagpur  ·  Session 2025‑26
        </p>
        <p style={{ marginTop: '.3rem', fontSize: '.68rem' }}>
          Supervisor: Prof. Kaushal Kumar Bhagat  ·  Advanced Technology Development Centre  ·  IIT
          Kharagpur
        </p>
      </footer>
    </ProjectPage>
  )
}
