import { ProjectPage } from "../project-page"
import { MonthlyLineChart, SentimentDonutChart, ThemeBarChart } from "./charts"
import "./nykaa.css"

export const nykaaMeta = {
  title: "Nykaa Product Teardown | Aman Tater, Vanguard",
  description: "Analysed 1,768 Nykaa Play Store reviews to find why users do not return and ranked four product fixes by RICE.",
}

export function NykaaPage() {
  return (
    <ProjectPage accent="#FF1F6D" className="pg-nykaa">
      <section className="hero">
        <div className="hero-tag">Product Teardown Season 12  |  Product Space</div>
        <h1>
          Decoding
          {" "}
          <span>Nykaa</span>
          &apos;s
          <br />
          Engagement Gaps
        </h1>
        <div className="hero-meta">
          <div className="hero-meta-item">
            <span className="label">Author</span>
            {" "}
            <span className="value">Aman Tater</span>
          </div>
          <div className="hero-divider"></div>
          <div className="hero-meta-item">
            <span className="label">Team</span>
            {" "}
            <span className="value">Vanguard</span>
          </div>
          <div className="hero-divider"></div>
          <div className="hero-meta-item">
            <span className="label">Competition</span>
            {" "}
            <span className="value">Product Space S12</span>
          </div>
          <div className="hero-divider"></div>
          <div className="hero-meta-item">
            <span className="label">Category</span>
            {" "}
            <span className="value">Beauty &amp; Personal Care</span>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="num">30%</div>
            <div className="desc">Market share in India&apos;s BPC platform space</div>
          </div>
          <div className="hero-stat">
            <div className="num">35M</div>
            <div className="desc">Monthly Active Users (MAU)</div>
          </div>
          <div className="hero-stat">
            <div className="num">1,768</div>
            <div className="desc">Play Store reviews analysed for this teardown</div>
          </div>
          <div className="hero-stat">
            <div className="num">3</div>
            <div className="desc">Core challenges identified via root cause analysis</div>
          </div>
        </div>
      </section>
      <section className="section" id="overview">
        <div className="section-label">Executive Overview  |  Root Cause Analysis</div>
        <div className="section-title">Why Users Aren&apos;t Coming Back</div>
        <div className="section-sub">
          Despite 30% market share and 50M+ app downloads, Nykaa faces three structural challenges driving
          user churn and low repeat purchase frequency.
        </div>
        <div className="rca-grid">
          <div className="rca-card">
            <div className="rca-icon">🚪</div>
            <h3>High First-Order Drop-Off</h3>
            <p>
              A large proportion of new users disengage after their first purchase. The onboarding
              experience lacks personalisation and fulfilment inconsistencies undermine early trust.
            </p>
            <div className="rca-cause">Root Cause: Unpersonalised onboarding + fulfillment failures</div>
          </div>
          <div className="rca-card">
            <div className="rca-icon">🔁</div>
            <h3>Low Repeat Purchase Frequency</h3>
            <p>
              Repeat purchase rates remain low despite regular discount pushes. Loyalty benefits and
              replenishment options are not tailored or automated, reducing motivation to return.
            </p>
            <div className="rca-cause">Root Cause: Generic loyalty + no automated replenishment</div>
          </div>
          <div className="rca-card">
            <div className="rca-icon">📱</div>
            <h3>Limited App Engagement</h3>
            <p>
              Nykaa&apos;s app is highly transactional with minimal reason to open it outside of shopping
              intent. Content and community features are siloed from the core shopping experience.
            </p>
            <div className="rca-cause">Root Cause: Siloed content + no community integration</div>
          </div>
        </div>
      </section>
      <section className="section" id="reviews" style={{ background: 'var(--gray-light)' }}>
        <div className="section-label">User Research  |  Play Store Analysis</div>
        <div className="section-title">1,768 Reviews Tell the Real Story</div>
        <div className="section-sub">
          Google Play Store reviews scraped and analysed to validate pain points. Sentiment scoring and
          thematic tagging surface what users actually experience.
        </div>
        <div className="review-grid">
          <div className="chart-card">
            <h4>Overall Sentiment Distribution</h4>
            <div className="chart-sub">Polarity scoring via TextBlob on 1,768 raw reviews</div>
            <div className="chart-wrap">
              <SentimentDonutChart />
            </div>
            <div className="sentiment-row">
              <div className="sentiment-chip neg">
                <div className="pct">46.7%</div>
                <div className="lbl">Negative</div>
              </div>
              <div className="sentiment-chip pos">
                <div className="pct">30.8%</div>
                <div className="lbl">Positive</div>
              </div>
              <div className="sentiment-chip neu">
                <div className="pct">22.5%</div>
                <div className="lbl">Neutral</div>
              </div>
            </div>
          </div>
          <div className="chart-card">
            <h4>Complaint Volume by Theme</h4>
            <div className="chart-sub">Reviews mentioning each pain point (multiple tags per review possible)</div>
            <div className="chart-wrap">
              <ThemeBarChart />
            </div>
          </div>
        </div>
        <div className="chart-card" style={{ marginBottom: '32px' }}>
          <h4>Monthly Sentiment Trend</h4>
          <div className="chart-sub">Percentage of reviews with negative vs positive polarity per month (Jan–Dec 2025)</div>
          <div className="chart-wrap" style={{ height: '220px' }}>
            <MonthlyLineChart />
          </div>
        </div>
        <div className="chart-card" style={{ marginBottom: '32px' }}>
          <h4>Most Frequent Keywords</h4>
          <div className="chart-sub">Word size proportional to mention frequency across all 1,768 reviews</div>
          <div className="wordcloud" id="wordcloud"></div>
        </div>
        <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '20px', fontWeight: '700', color: 'var(--dark)', marginBottom: '20px' }}>Real Voices: Pain Points Validated</div>
        <div className="quotes-grid">
          <div className="quote-card">
            <p>
              Very very poor service of delivery partner. I want to cancel my order and delete my account. I
              will never use this app.
            </p>
            <span className="quote-tag">📦 Delivery Issues</span>
          </div>
          <div className="quote-card">
            <p>
              Worst aap ever. Expired and damaged products given to us and they are not accepting returns.
              Customer service is also worst.
            </p>
            <span className="quote-tag">⚠️ Fake / Expired Products</span>
          </div>
          <div className="quote-card">
            <p>
              I got 20% off for the first order. I didn&apos;t place my order but the offer shows I have
              collected it. The first impression about Nykaa was very bad.
            </p>
            <span className="quote-tag">🎟️ Coupon Glitches</span>
          </div>
          <div className="quote-card">
            <p>
              10 days and no refund! Worst app of all time! They don&apos;t deserve customers&apos; trust.
              Never gonna buy anything from this app.
            </p>
            <span className="quote-tag">🔄 Returns &amp; Refunds</span>
          </div>
          <div className="quote-card">
            <p>
              Product pics are not downloading. Results are not showing after searching a product. This is
              happening after the update.
            </p>
            <span className="quote-tag">🔍 App / Search UX</span>
          </div>
          <div className="quote-card">
            <p>
              Had a really bad shipment experience. My order was delayed without proper updates. Very
              disappointing service.
            </p>
            <span className="quote-tag">📦 Delivery Issues</span>
          </div>
        </div>
      </section>
      <section className="section" id="market">
        <div className="section-label">Market Research</div>
        <div className="section-title">A $33Bn Market in Motion</div>
        <div className="section-sub">
          India&apos;s Beauty &amp; Personal Care market grew from $28Bn in 2024 to $33Bn in 2025, with
          online channels growing fastest at 25% CAGR.
        </div>
        <div className="market-hero-row">
          <div className="market-size-card">
            <div className="msc-col">
              <div className="msc-year">2024</div>
              <div className="msc-val">$28Bn</div>
            </div>
            <div className="msc-arrow">
              <svg viewBox="0 0 36 36" fill="none">
                <path d="M18 4 L18 32 M8 22 L18 32 L28 22" stroke="#5B7DB8" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>+18% YoY</span>
            </div>
            <div className="msc-col">
              <div className="msc-year">2025</div>
              <div className="msc-val" style={{ fontSize: '54px' }}>$33Bn</div>
            </div>
          </div>
          <div className="market-channels-card">
            <h4>Channel Split &amp; Growth</h4>
            <div className="channel-item">
              <div className="channel-top">
                <span className="channel-name">Online BPC</span>
                {" "}
                <span className="channel-meta">10% share  |  25% CAGR</span>
              </div>
              <div className="channel-track">
                <div className="channel-fill" style={{ width: '10%', background: 'var(--pink)' }}></div>
              </div>
            </div>
            <div className="channel-item">
              <div className="channel-top">
                <span className="channel-name">Organised Offline</span>
                {" "}
                <span className="channel-meta">45% share  |  14% CAGR</span>
              </div>
              <div className="channel-track">
                <div className="channel-fill" style={{ width: '45%', background: 'var(--dark2)' }}></div>
              </div>
            </div>
            <div className="channel-item">
              <div className="channel-top">
                <span className="channel-name">Unorganised Retail</span>
                {" "}
                <span className="channel-meta">45% share  |  falling to 35% by 2028</span>
              </div>
              <div className="channel-track">
                <div className="channel-fill" style={{ width: '45%', background: '#CCC' }}></div>
              </div>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--pink-pale)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--gray)', marginBottom: '8px' }}>Key Insight</div>
              <div style={{ fontSize: '13px', color: 'var(--dark)', lineHeight: '1.6' }}>
                Online is only 10% of the market today but growing at
                {" "}
                <strong style={{ color: 'var(--pink)' }}>2.5x the rate</strong>
                {" "}
                of offline. Unorganised retail&apos;s decline signals a massive migration opportunity for
                platforms like Nykaa.
              </div>
            </div>
          </div>
        </div>
        <div className="market-trends-row">
          <div className="trend-tile">
            <div className="trend-tile-label">Beauty Tech</div>
            <div className="trend-tile-title">AI Diagnostics &amp; AR Try-ons</div>
            <div className="trend-tile-cagr">22.8%</div>
            <div className="trend-tile-sub">
              $2,030.5Mn market. Powers the try-on and personalisation features proposed in this teardown.
            </div>
          </div>
          <div className="trend-tile">
            <div className="trend-tile-label">Organic Personal Care</div>
            <div className="trend-tile-title">Natural &amp; Clean Beauty</div>
            <div className="trend-tile-cagr">14.5%</div>
            <div className="trend-tile-sub">
              $1,074Mn market. 71% of Indian consumers want natural face cream. Directly motivates the
              Organic Filter feature.
            </div>
          </div>
          <div className="trend-tile">
            <div className="trend-tile-label">Influencer Marketing</div>
            <div className="trend-tile-title">BPC Influencer Spend</div>
            <div className="trend-tile-cagr">₹4,500 Cr/yr</div>
            <div className="trend-tile-sub">
              25% of all influencer spend is on BPC products. Reinforces the value of the Video Reviews
              feature for discovery.
            </div>
          </div>
        </div>
        <div className="gen-row">
          <div className="gen-card" style={{ background: 'var(--pink-ultra)' }}>
            <h5 style={{ color: 'var(--pink)' }}>Gen Z (18–25)</h5>
            <ul>
              <li>Ingredient-led searches</li>
              <li>Korean beauty influence</li>
              <li>Community-driven discovery</li>
              <li>Hyper personalisation</li>
            </ul>
          </div>
          <div className="gen-card" style={{ background: '#F0FFF4' }}>
            <h5 style={{ color: '#16A34A' }}>Millennials (26–40)</h5>
            <ul>
              <li>Social-first inspiration</li>
              <li>Sustainable and clean</li>
              <li>Wellness and fusion</li>
              <li>Premium value</li>
            </ul>
          </div>
          <div className="gen-card" style={{ background: '#EFF6FF' }}>
            <h5 style={{ color: '#2563EB' }}>Gen X (41–60)</h5>
            <ul>
              <li>Ingredient transparency</li>
              <li>Trusted legacy brands</li>
              <li>Simplified routine</li>
              <li>Clinical efficacy</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" id="competitors" style={{ background: 'var(--gray-light)' }}>
        <div className="section-label">Competitive Landscape</div>
        <div className="section-title">Where Nykaa Stands</div>
        <div className="section-sub">SWOT mapped across four key players: Nykaa, Purplle, Amazon Beauty, and Flipkart BPC.</div>
        <table className="competitor-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Strength</th>
              <th>Weakness</th>
              <th>Opportunity</th>
              <th>Threat</th>
            </tr>
          </thead>
          <tbody>
            <tr className="nykaa-row">
              <td>
                <div style={{ fontWeight: '700', color: 'var(--pink)' }}>★ Nykaa</div>
                <div style={{ fontSize: '11px', color: 'var(--gray)', marginTop: '3px' }}>30% Market Share</div>
              </td>
              <td>
                <span className="tag-pill tag-green">Deep BPC specialisation</span>
                {" "}
                <span className="tag-pill tag-green">Omnichannel</span>
                {" "}
                <span className="tag-pill tag-green">Content-led</span>
              </td>
              <td>
                <span className="tag-pill tag-red">Transactional UX</span>
                {" "}
                <span className="tag-pill tag-red">Discount-driven loyalty</span>
              </td>
              <td>
                <span className="tag-pill tag-blue">Community / gamification</span>
                {" "}
                <span className="tag-pill tag-blue">Private brand margins</span>
              </td>
              <td>
                <span className="tag-pill tag-orange">Horizontal giants&apos; scale</span>
                {" "}
                <span className="tag-pill tag-orange">D2C insurgents</span>
              </td>
            </tr>
            <tr>
              <td>
                <div style={{ fontWeight: '700' }}>Purplle</div>
                <div style={{ fontSize: '11px', color: 'var(--gray)', marginTop: '3px' }}>12% Market Share</div>
              </td>
              <td>
                <span className="tag-pill tag-green">Budget-friendly</span>
                {" "}
                <span className="tag-pill tag-green">Tier 2/3 penetration</span>
              </td>
              <td>
                <span className="tag-pill tag-red">Limited premium brands</span>
                {" "}
                <span className="tag-pill tag-red">Nascent offline</span>
              </td>
              <td>
                <span className="tag-pill tag-blue">Scale omnichannel</span>
                {" "}
                <span className="tag-pill tag-blue">Exclusive D2C collabs</span>
              </td>
              <td>
                <span className="tag-pill tag-orange">Nykaa premium curation</span>
              </td>
            </tr>
            <tr>
              <td>
                <div style={{ fontWeight: '700' }}>Amazon Beauty</div>
                <div style={{ fontSize: '11px', color: 'var(--gray)', marginTop: '3px' }}>18% Market Share</div>
              </td>
              <td>
                <span className="tag-pill tag-green">Unmatched logistics</span>
                {" "}
                <span className="tag-pill tag-green">Cross-sell flywheel</span>
              </td>
              <td>
                <span className="tag-pill tag-red">Authenticity concerns</span>
                {" "}
                <span className="tag-pill tag-red">Diluted identity</span>
              </td>
              <td>
                <span className="tag-pill tag-blue">Curated premium storefronts</span>
                {" "}
                <span className="tag-pill tag-blue">AR integration</span>
              </td>
              <td>
                <span className="tag-pill tag-orange">Specialist brand trust</span>
              </td>
            </tr>
            <tr>
              <td>
                <div style={{ fontWeight: '700' }}>Flipkart BPC</div>
                <div style={{ fontSize: '11px', color: 'var(--gray)', marginTop: '3px' }}>10% Market Share</div>
              </td>
              <td>
                <span className="tag-pill tag-green">Established brand</span>
                {" "}
                <span className="tag-pill tag-green">Celebrity partnerships</span>
              </td>
              <td>
                <span className="tag-pill tag-red">Weak beauty-first perception</span>
                {" "}
                <span className="tag-pill tag-red">Limited content</span>
              </td>
              <td>
                <span className="tag-pill tag-blue">Shoppable video / livestreams</span>
              </td>
              <td>
                <span className="tag-pill tag-orange">Nykaa category leadership</span>
                {" "}
                <span className="tag-pill tag-orange">Amazon Prime</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="section" id="personas">
        <div className="section-label">Customer Segmentation</div>
        <div className="section-title">Who Uses Nykaa</div>
        <div className="section-sub">
          Three primary user personas identified through segmentation across age, geography, spending, and
          activity level.
        </div>
        <div className="persona-grid">
          <div className="persona-card">
            <div className="persona-header">
              <div className="persona-avatar">👩</div>
              <div>
                <h4>Aditi, 21</h4>
                <div className="age">Gen Z  |  Tier 2 City  |  New User</div>
              </div>
            </div>
            <div className="persona-body">
              <div className="persona-pain">
                <div className="title">Pain Points</div>
                <ul>
                  <li>Overwhelmed by 200K+ SKUs</li>
                  <li>No social discovery features</li>
                  <li>Plain, uninspiring user journey</li>
                </ul>
              </div>
              <div className="persona-pain">
                <div className="title">Behaviour</div>
                <ul>
                  <li>Discovery via Instagram</li>
                  <li>Peer-influenced purchases</li>
                  <li>Flash sale shopper</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="persona-card">
            <div className="persona-header">
              <div className="persona-avatar">💄</div>
              <div>
                <h4>Sneha, 24</h4>
                <div className="age">Millennial  |  Metro  |  Passive User</div>
              </div>
            </div>
            <div className="persona-body">
              <div className="persona-pain">
                <div className="title">Pain Points</div>
                <ul>
                  <li>Coupon glitches frustrate her</li>
                  <li>Siloed community features</li>
                  <li>Generic push notifications</li>
                </ul>
              </div>
              <div className="persona-pain">
                <div className="title">Behaviour</div>
                <ul>
                  <li>Uses AR try-ons before buying</li>
                  <li>Follows influencer tutorials</li>
                  <li>Stays on top of trends</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="persona-card">
            <div className="persona-header">
              <div className="persona-avatar">🌿</div>
              <div>
                <h4>Neha, 34</h4>
                <div className="age">Gen X  |  Tier 3 City  |  Frequent User</div>
              </div>
            </div>
            <div className="persona-body">
              <div className="persona-pain">
                <div className="title">Pain Points</div>
                <ul>
                  <li>Poor post-purchase experience</li>
                  <li>Generic product recommendations</li>
                  <li>Budget vs. trust tradeoff</li>
                </ul>
              </div>
              <div className="persona-pain">
                <div className="title">Behaviour</div>
                <ul>
                  <li>Researches before every purchase</li>
                  <li>Prefers organic/natural products</li>
                  <li>Reads ingredient labels carefully</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="moscow" style={{ background: 'var(--gray-light)' }}>
        <div className="section-label">Prioritisation Framework</div>
        <div className="section-title">MoSCoW Analysis</div>
        <div className="section-sub">
          Pain points scored and prioritised by effort-to-impact ratio, guiding the solution roadmap.
        </div>
        <div className="moscow-grid">
          <div className="moscow-item">
            <span className="moscow-badge must">Must</span>
            <div>
              <h5>Shoppers lack confidence without integrated tutorials and reviews</h5>
              <p>
                Instantly boosts trust and reduces purchase hesitation. Enhances visibility of community
                features.
              </p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge must">Must</span>
            <div>
              <h5>Customers struggle to spot organic and clean options quickly</h5>
              <p>
                A quick win with minimal effort. Clear organic badging improves discoverability and
                conversion.
              </p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge must">Must</span>
            <div>
              <h5>Users feel swamped by too many SKUs</h5>
              <p>
                Personalisation enhances the overall shopping experience. More context leads to higher
                engagement and AOV.
              </p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge must">Must</span>
            <div>
              <h5>Users with poor camera quality can&apos;t try on makeup effectively</h5>
              <p>Image-based try-on expands inclusivity and tackles colour mismatch complaints head-on.</p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge should">Should</span>
            <div>
              <h5>No easy way to reorder consumables</h5>
              <p>
                Encourages repeat purchases and improves customer lifetime value. Retention is the end goal.
              </p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge should">Should</span>
            <div>
              <h5>Niche/D2C brands struggle to get visibility and feedback</h5>
              <p>
                Provides a lead-based marketing channel for niche brands, incentivising onboarding with
                Nykaa.
              </p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge should">Should</span>
            <div>
              <h5>New users face choice paralysis and need structured guidance</h5>
              <p>Would enhance retention of new users. Risk: could be perceived as over-personalisation.</p>
            </div>
          </div>
          <div className="moscow-item">
            <span className="moscow-badge could">Could</span>
            <div>
              <h5>The app feels too transactional and lacks visual excitement</h5>
              <p>
                Creates a more engaging user journey and higher AOVs. Increases emotional attachment to
                shopping.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="solutions">
        <div className="section-label">Product Solutions</div>
        <div className="section-title">Four Features to Fix the Funnel</div>
        <div className="section-sub">
          Each solution targets a specific pain cluster with a phased rollout and measurable success
          criteria. UI mockups illustrate the in-app experience.
        </div>
        <div className="solution-block">
          <div className="solution-inner">
            <div className="phone-mock">
              <div className="phone-screen">
                <div className="ps-bar">
                  <span className="ps-bar-back">←</span>
                  {" "}
                  <span className="ps-bar-title">Smart Navigator</span>
                  <div className="ps-bar-icons">
                    <span>🔍</span>
                    <span>♡</span>
                  </div>
                </div>
                <div className="ps-search">
                  <span>🔍</span>
                  {" "}
                  <input type="text" defaultValue="oil-free serum under ₹500" readOnly />
                  {" "}
                  <span style={{ color: 'var(--pink)', fontSize: '16px' }}>✖</span>
                </div>
                <div style={{ padding: '4px 10px 6px', fontSize: '10px', color: 'var(--gray)' }}>
                  Intent detected:
                  {" "}
                  <strong style={{ color: 'var(--pink)' }}>Skincare &gt; Serum &gt; Budget &gt; Oil-free</strong>
                </div>
                <div className="ps-tag-row">
                  <span className="ps-tag active">Oil-free</span>
                  {" "}
                  <span className="ps-tag active">Under ₹500</span>
                  {" "}
                  <span className="ps-tag inactive">Hyaluronic</span>
                  {" "}
                  <span className="ps-tag inactive">Vitamin C</span>
                </div>
                <div style={{ padding: '4px 10px 6px', fontSize: '10px', fontWeight: '700', color: 'var(--dark)' }}>48 results found</div>
                <div className="ps-product-row">
                  <div className="ps-product">
                    <div className="ps-product-img" style={{ background: '#FBEFF1' }}>🧴</div>
                    <div className="ps-product-name">Minimalist 2% Salicylic</div>
                    <div className="ps-product-price">₹349</div>
                    <div className="ps-product-badge badge-new">Top Pick</div>
                  </div>
                  <div className="ps-product">
                    <div className="ps-product-img" style={{ background: '#F0FFF4' }}>🌿</div>
                    <div className="ps-product-name">Plum 3% Niacinamide</div>
                    <div className="ps-product-price">₹395</div>
                    <div className="ps-product-badge badge-organic">Organic</div>
                  </div>
                  <div className="ps-product">
                    <div className="ps-product-img" style={{ background: '#EFF6FF' }}>✨</div>
                    <div className="ps-product-name">Dot &amp; Key Hydra</div>
                    <div className="ps-product-price">₹449</div>
                    <div className="ps-product-badge badge-new">New</div>
                  </div>
                </div>
                <div style={{ padding: '4px 10px', fontSize: '10px', color: 'var(--gray)' }}>Also try →</div>
                <div className="ps-chat-bubble bot">Did you mean oil-control moisturiser instead? I found 12 more.</div>
              </div>
            </div>
            <div className="sol-content">
              <div className="sol-header">
                <div className="sol-num">01</div>
                <div className="sol-info">
                  <h3>Navigation Wizard</h3>
                  <div className="sol-sub">AI-powered natural language search and discovery</div>
                </div>
              </div>
              <div className="sol-rice">
                RICE Score
                {" "}
                <strong>64.0</strong>
                {" "}
                |  #2 Priority
              </div>
              <p className="sol-desc">
                Users type a natural language query; the system performs intent recognition, slot filling,
                and dynamic query generation to surface perfectly filtered results. Directly tackles the
                overwhelm caused by 200,000+ SKUs and aligns with the Smart Navigator pain point across all
                three user personas.
              </p>
              <div className="sol-phases">
                <div className="sol-phases-title">Rollout</div>
                <div className="sol-phase-row">
                  <span className="phase-chip">P1: Query Parsing + Intent Engine</span>
                  {" "}
                  <span className="phase-chip">P2: Filter Mapping + Ranking</span>
                  {" "}
                  <span className="phase-chip">P3: Local Cache + Feedback Loop</span>
                </div>
              </div>
              <div className="impact-row">
                <span className="impact-chip">↓ Bounce Rate</span>
                {" "}
                <span className="impact-chip">↑ AOV</span>
                {" "}
                <span className="impact-chip">↑ New User Engagement</span>
                {" "}
                <span className="impact-chip">40% Adoption Target</span>
              </div>
            </div>
          </div>
        </div>
        <hr className="sol-divider" />
        <div className="solution-block">
          <div className="solution-inner reverse">
            <div className="sol-content">
              <div className="sol-header">
                <div className="sol-num">02</div>
                <div className="sol-info">
                  <h3>Video-Based Reviews</h3>
                  <div className="sol-sub">Nykaa Play integrated directly into product pages</div>
                </div>
              </div>
              <div className="sol-rice">
                RICE Score
                {" "}
                <strong>75.8</strong>
                {" "}
                |  #1 Priority 🏆
              </div>
              <p className="sol-desc">
                Product pages link to curated video reviews on Nykaa Play, increasing trust, boosting
                influencer visibility, and creating a networking flywheel that brings creators and buyers
                closer to the product. The highest RICE score of all four features due to low effort and
                high confidence.
              </p>
              <div className="sol-phases">
                <div className="sol-phases-title">Rollout</div>
                <div className="sol-phase-row">
                  <span className="phase-chip">P1: Link products to available reviews</span>
                  {" "}
                  <span className="phase-chip">P2: Grow community features</span>
                  {" "}
                  <span className="phase-chip">P3: Video reviews on majority of SKUs</span>
                </div>
              </div>
              <div className="impact-row">
                <span className="impact-chip">↑ Purchase Confidence</span>
                {" "}
                <span className="impact-chip">↑ Nykaa Play MAU</span>
                {" "}
                <span className="impact-chip">↑ Influencer Reach</span>
                {" "}
                <span className="impact-chip">50% Engagement Target</span>
              </div>
            </div>
            <div className="phone-mock">
              <div className="phone-screen">
                <div className="ps-bar">
                  <span className="ps-bar-back">←</span>
                  {" "}
                  <span className="ps-bar-title">Anomaly Shampoo</span>
                  <div className="ps-bar-icons">
                    <span>♡</span>
                    <span>⇧</span>
                  </div>
                </div>
                <div style={{ padding: '10px', background: '#FBEFF1', display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '60px', height: '70px', background: 'var(--pink-pale)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', flexShrink: '0' }}>🖤</div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--dark)', lineHeight: '1.3' }}>Anomaly Clarifying Shampoo 325ml</div>
                    <div style={{ fontSize: '12px', fontWeight: '900', color: 'var(--pink)', marginTop: '3px' }}>₹820</div>
                    <div style={{ fontSize: '10px', color: '#A85F0C', marginTop: '2px' }}>
                      ★★★★☆ 4.1
                      {" "}
                      <span style={{ color: 'var(--gray)' }}>(5,228)</span>
                    </div>
                  </div>
                </div>
                <div style={{ margin: '0 10px 8px', padding: '8px 12px', background: 'var(--pink)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '16px' }}>▶</span>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--white)' }}>Watch Review Video</div>
                      <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.7)' }}>on Nykaa Play</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)' }}>→</span>
                </div>
                <div className="ps-video-item">
                  <div className="ps-video-thumb" style={{ background: '#E8EEF9' }}>🎥</div>
                  <div className="ps-video-info">
                    <div className="ps-video-title">Honest review after 4 weeks of use</div>
                    <div className="ps-video-sub">@beautywithpriya  |  2.1L views</div>
                    <div className="ps-video-stars">★★★★★</div>
                  </div>
                </div>
                <div className="ps-video-item">
                  <div className="ps-video-thumb" style={{ background: '#F0FFF4' }}>🎬</div>
                  <div className="ps-video-info">
                    <div className="ps-video-title">Charcoal shampoo vs regular: what&apos;s different?</div>
                    <div className="ps-video-sub">@scalp.care  |  890K views</div>
                    <div className="ps-video-stars">★★★★☆</div>
                  </div>
                </div>
                <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '10px', color: 'var(--gray)' }}>12 more videos on Nykaa Play</div>
                  <div style={{ fontSize: '10px', color: 'var(--pink)', fontWeight: '700' }}>See all →</div>
                </div>
                <div style={{ margin: '0 10px 10px', padding: '10px', background: 'var(--dark)', borderRadius: '10px', textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--white)' }}>🛞 Add to Bag</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="sol-divider" />
        <div className="solution-block">
          <div className="solution-inner">
            <div className="phone-mock">
              <div className="phone-screen">
                <div className="ps-bar">
                  <span className="ps-bar-back">←</span>
                  {" "}
                  <span className="ps-bar-title">Oil Free Moisturiser</span>
                  <div className="ps-bar-icons">
                    <span>🔍</span>
                    <span>♡</span>
                  </div>
                </div>
                <div style={{ padding: '6px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '10px', color: 'var(--gray)' }}>Sort by: Relevance</div>
                  <div style={{ fontSize: '10px', fontWeight: '700', background: 'var(--pink-pale)', color: 'var(--pink)', padding: '4px 8px', borderRadius: '8px' }}>▼ Filters</div>
                </div>
                <div className="ps-tag-row">
                  <span className="ps-tag active" style={{ background: '#DCFCE7', color: '#16A34A', border: '1px solid #16A34A' }}>🌿 Organic</span>
                  {" "}
                  <span className="ps-tag inactive">Under ₹500</span>
                  {" "}
                  <span className="ps-tag inactive">Oily Skin</span>
                  {" "}
                  <span className="ps-tag inactive">SPF</span>
                </div>
                <div style={{ padding: '2px 10px 6px', fontSize: '10px', color: 'var(--gray)' }}>
                  Showing
                  {" "}
                  <strong style={{ color: 'var(--dark)' }}>23 verified organic</strong>
                  {" "}
                  products
                </div>
                <div className="ps-product-row">
                  <div className="ps-product">
                    <div className="ps-product-img" style={{ background: '#F0FFF4' }}>🌱</div>
                    <div className="ps-product-name">Plum Green Tea Mattifying</div>
                    <div className="ps-product-price">₹445</div>
                    <div className="ps-product-badge badge-organic">🌿 Organic</div>
                  </div>
                  <div className="ps-product">
                    <div className="ps-product-img" style={{ background: '#F0FFF4' }}>🌿</div>
                    <div className="ps-product-name">Mamaearth Neem Oil-free</div>
                    <div className="ps-product-price">₹329</div>
                    <div className="ps-product-badge badge-organic">🌿 Organic</div>
                  </div>
                </div>
                <div style={{ margin: '4px 10px', padding: '8px', background: 'var(--pink-ultra)', border: '1px solid var(--pink-pale)', borderRadius: '10px' }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--pink)', marginBottom: '3px' }}>🌿 What is Nykaa Organic?</div>
                  <div style={{ fontSize: '9px', color: 'var(--gray)', lineHeight: '1.4' }}>
                    Products verified by Nykaa for natural, clean ingredients. No parabens, sulphates, or
                    synthetic fragrances.
                  </div>
                </div>
              </div>
            </div>
            <div className="sol-content">
              <div className="sol-header">
                <div className="sol-num">03</div>
                <div className="sol-info">
                  <h3>Organic Filter &amp; Badge</h3>
                  <div className="sol-sub">Nykaa-verified organic product badging system</div>
                </div>
              </div>
              <div className="sol-rice">
                RICE Score
                {" "}
                <strong>45.0</strong>
                {" "}
                |  #3 Priority
              </div>
              <p className="sol-desc">
                Nykaa verifies and badges organic products with a standardised green label, visible in
                search results and product pages. Addresses the 71% of Indian consumers who want natural
                options, while giving Nykaa a trust differentiator over horizontal marketplaces like Amazon.
              </p>
              <div className="sol-phases">
                <div className="sol-phases-title">Rollout</div>
                <div className="sol-phase-row">
                  <span className="phase-chip">P1: Verify and badge popular products</span>
                  {" "}
                  <span className="phase-chip">P2: Speed up broader verification</span>
                  {" "}
                  <span className="phase-chip">P3: Full rollout with built-in awareness</span>
                </div>
              </div>
              <div className="impact-row">
                <span className="impact-chip">↑ Organic Filter Usage</span>
                {" "}
                <span className="impact-chip">↑ Ingredient Trust</span>
                {" "}
                <span className="impact-chip">↑ New Segment Capture</span>
                {" "}
                <span className="impact-chip">30% Usage Target</span>
              </div>
            </div>
          </div>
        </div>
        <hr className="sol-divider" />
        <div className="solution-block">
          <div className="solution-inner reverse">
            <div className="sol-content">
              <div className="sol-header">
                <div className="sol-num">04</div>
                <div className="sol-info">
                  <h3>Image-Based Try-On</h3>
                  <div className="sol-sub">Upload a photo, see the product on your face</div>
                </div>
              </div>
              <div className="sol-rice">
                RICE Score
                {" "}
                <strong>24.0</strong>
                {" "}
                |  #4 Priority (Long-term)
              </div>
              <p className="sol-desc">
                Users upload a photo; face detection and makeup overlay renders realistic product shades
                instantly. Designed to work on low-camera-quality devices too, expanding accessibility
                significantly. Photos are end-to-end encrypted and auto-deleted after 48 hours, with clear
                consent flows throughout.
              </p>
              <div className="sol-phases">
                <div className="sol-phases-title">Technical Requirements</div>
                <div className="sol-phase-row">
                  <span className="phase-chip">Face Detection</span>
                  {" "}
                  <span className="phase-chip">Makeup Overlay</span>
                  {" "}
                  <span className="phase-chip">Image Enhancement</span>
                  {" "}
                  <span className="phase-chip">Real-Time Rendering</span>
                  {" "}
                  <span className="phase-chip">Colour Matching Logic</span>
                </div>
              </div>
              <div className="impact-row">
                <span className="impact-chip">↓ Colour Mismatch Complaints</span>
                {" "}
                <span className="impact-chip">↓ Return Rate</span>
                {" "}
                <span className="impact-chip">↑ Accessibility</span>
                {" "}
                <span className="impact-chip">25% Trial Rate Target</span>
              </div>
            </div>
            <div className="phone-mock">
              <div className="phone-screen">
                <div className="ps-bar">
                  <span className="ps-bar-back">←</span>
                  {" "}
                  <span className="ps-bar-title">Nykaa Matte Lipstick</span>
                  <div className="ps-bar-icons">
                    <span>♡</span>
                    <span>⇧</span>
                  </div>
                </div>
                <div className="ps-tryon-container">
                  <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--dark)', marginBottom: '6px' }}>Try it on your photo</div>
                  <div className="ps-tryon-img">
                    <div style={{ position: 'relative', textAlign: 'center' }}>
                      <div style={{ fontSize: '48px' }}>🤳</div>
                      <div style={{ position: 'absolute', bottom: '-8px', right: '-8px', background: 'var(--pink)', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>✓</div>
                    </div>
                  </div>
                  <div className="ps-tryon-dots">
                    <span></span>
                    <span className="active"></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div style={{ fontSize: '10px', textAlign: 'center', color: 'var(--gray)', marginBottom: '8px' }}>Boho 16 applied  |  Tap a shade to switch</div>
                  <div className="ps-shade-row">
                    <div className="ps-shade" style={{ background: '#8B1A4A', border: '2px solid var(--pink)' }}></div>
                    <div className="ps-shade" style={{ background: '#A0522D' }}></div>
                    <div className="ps-shade" style={{ background: '#C0392B' }}></div>
                    <div className="ps-shade" style={{ background: '#E91E8C' }}></div>
                    <div className="ps-shade" style={{ background: '#D4916A' }}></div>
                    <div className="ps-shade" style={{ background: '#FF8FAB' }}></div>
                  </div>
                  <div style={{ margin: '8px 0', display: 'flex', gap: '6px' }}>
                    <button className="ps-tryon-btn" style={{ background: '#EBD5DA', color: 'var(--dark)', flex: '1' }}>📸 Use My Photo</button>
                    <button className="ps-tryon-btn" style={{ flex: '1' }}>🛍 Add to Bag</button>
                  </div>
                  <div style={{ fontSize: '9px', color: 'var(--gray)', textAlign: 'center', lineHeight: '1.4' }}>🔒 Photo encrypted &amp; auto-deleted in 48h. One-tap delete available.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="rice" style={{ background: 'var(--gray-light)' }}>
        <div className="section-label">Prioritisation</div>
        <div className="section-title">RICE Scores</div>
        <div className="section-sub">
          Features ranked by Reach × Impact × Confidence ÷ Effort. Video-Based Reviews leads; Image Try-On
          is a long-term investment.
        </div>
        <table className="rice-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Reach (%)</th>
              <th>Impact (1-10)</th>
              <th>Confidence (%)</th>
              <th>Effort (1-10)</th>
              <th>RICE Score</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="rank-badge">1</span>
                Video-Based Reviews
              </td>
              <td>50%</td>
              <td>7</td>
              <td>65%</td>
              <td>3</td>
              <td>
                <div className="rice-score">75.8</div>
              </td>
            </tr>
            <tr>
              <td>
                <span className="rank-badge" style={{ background: 'var(--gray)' }}>2</span>
                Smart Navigator
              </td>
              <td>70%</td>
              <td>8</td>
              <td>80%</td>
              <td>7</td>
              <td>
                <div className="rice-score">64.0</div>
              </td>
            </tr>
            <tr>
              <td>
                <span className="rank-badge" style={{ background: 'var(--dark2)' }}>3</span>
                Organic Tag &amp; Filter
              </td>
              <td>40%</td>
              <td>5</td>
              <td>45%</td>
              <td>2</td>
              <td>
                <div className="rice-score">45.0</div>
              </td>
            </tr>
            <tr>
              <td>
                <span className="rank-badge" style={{ background: '#CCC', color: 'var(--dark)' }}>4</span>
                Image Try-On
              </td>
              <td>40%</td>
              <td>8</td>
              <td>60%</td>
              <td>8</td>
              <td>
                <div className="rice-score">24.0</div>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="section" id="metrics">
        <div className="section-label">Success Metrics</div>
        <div className="section-title">How We Know It&apos;s Working</div>
        <div className="section-sub">
          A hierarchical metrics framework from North Star to behavioral signals to track the impact of all
          four solutions.
        </div>
        <div className="metrics-grid">
          <div className="metric-card l0">
            <div className="metric-type">L0  |  North Star</div>
            <div className="metric-name">Monthly Active Users (MAU)</div>
            <div className="metric-target">+20% to 42M</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L1  |  Key Driver</div>
            <div className="metric-name">Repeat Purchase Rate (2nd order in 90 days)</div>
            <div className="metric-target">+10 to 15 pts</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L1  |  Key Driver</div>
            <div className="metric-name">30-Day Retention Rate</div>
            <div className="metric-target">+15 to 20 pts</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L2  |  Feature Adoption</div>
            <div className="metric-name">Smart Navigator Adoption (first-time users)</div>
            <div className="metric-target">40% adoption</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L2  |  Feature Adoption</div>
            <div className="metric-name">Video and Reviews Engagement (first-time users)</div>
            <div className="metric-target">50% engagement</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L2  |  Feature Adoption</div>
            <div className="metric-name">Organic Filter Usage (first-time searches)</div>
            <div className="metric-target">30% usage</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L2  |  Feature Adoption</div>
            <div className="metric-name">Image Try-On Trial Rate (first-time sessions)</div>
            <div className="metric-target">25% trial rate</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L3  |  Behavioral Signal</div>
            <div className="metric-name">Cart Completion Rate after Feature Use</div>
            <div className="metric-target">50% to 70%</div>
          </div>
          <div className="metric-card">
            <div className="metric-type">L3  |  Quality and Support</div>
            <div className="metric-name">Feature Error Rate and Support Tickets</div>
            <div className="metric-target">Track and minimise</div>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-left">
          <div className="name">Aman Tater</div>
          <div className="detail">Team Vanguard  |  Nykaa Product Teardown</div>
        </div>
        <div className="footer-right">
          <div className="comp">Product Teardown Season 12</div>
          <div className="org">Organised by Product Space</div>
        </div>
      </footer>
    </ProjectPage>
  )
}
