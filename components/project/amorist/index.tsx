import { ProjectPage } from "../project-page"
import { ChannelChartChart, FinChartChart, MarketChartChart, MixChartChart, PriceChartChart } from "./charts"
import "./amorist.css"

export const amoristMeta = {
  title: "Amorist Perfumes | IIT Kharagpur General Championship Case Study 2026",
  description: "Diagnosed a discount-dependent D2C fragrance brand and planned a 3-year rebuild of pricing, portfolio and retention.",
}

export function AmoristPage() {
  return (
    <ProjectPage accent="#6C3FCF" className="pg-amorist">
      <div className="hero">
        <div className="hero-ring" style={{ width: '500px', height: '500px', borderColor: 'rgba(30,78,156,0.1)', top: '-120px', right: '-100px' }}></div>
        <div className="hero-ring" style={{ width: '280px', height: '280px', borderColor: 'rgba(30,78,156,0.12)', bottom: '-60px', left: '8%' }}></div>
        <div className="hero-ring" style={{ width: '160px', height: '160px', borderColor: 'rgba(110,140,192,0.08)', top: '30%', right: '20%' }}></div>
        <div className="hero-inner">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-dot"></div>
            IIT Kharagpur · General Championship Case Study 2026 · Meghnad Saha Hall of Residence
          </div>
          <h1>
            Scaling Desire:
            <br />
            <em>
              Designing a Profitable
              <br />
              D2C Fragrance Brand
            </em>
          </h1>
          <p className="hero-tagline">
            A 3-year growth strategy for Amorist Perfumes, transitioning from discount-driven acquisition to
            durable brand equity, defensible pricing, and LTV-compounding retention in India&apos;s
            fastest-growing mid-premium fragrance segment.
          </p>
          <div className="hero-meta-row">
            <div className="hero-meta-chip">
              <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
                <path d="M7 1.5C4.5 1.5 2.5 3.5 2.5 6c0 3.5 4.5 6.5 4.5 6.5s4.5-3 4.5-6.5c0-2.5-2-4.5-4.5-4.5z" stroke="#4C73B3" strokeWidth={1.2} fill="none"></path>
                <circle cx={7} cy={6} r={1.5} stroke="#4C73B3" strokeWidth={1.2}></circle>
              </svg>
              Amorist Perfumes · India D2C
            </div>
            <div className="hero-meta-chip">
              <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
                <rect x={1.5} y={3} width={11} height={9} rx={1.5} stroke="#4C73B3" strokeWidth={1.2}></rect>
                <path d="M4.5 3V2M9.5 3V2" stroke="#4C73B3" strokeWidth={1.2} strokeLinecap="round"></path>
                <path d="M1.5 6h11" stroke="#4C73B3" strokeWidth={1.2}></path>
              </svg>
              3-Year Roadmap · 2026–2029
            </div>
            <div className="hero-meta-chip">
              <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
                <path d="M2 10L5 7l3 3 4-5" stroke="#4C73B3" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Mid-Premium Segment · 18–20% CAGR
            </div>
          </div>
          <div className="hero-kpi-grid">
            <div className="hero-kpi">
              <div className="hero-kpi-val">$1.25B</div>
              <div className="hero-kpi-lbl">India Perfume Market 2025</div>
            </div>
            <div className="hero-kpi">
              <div className="hero-kpi-val">18–20%</div>
              <div className="hero-kpi-lbl">Mid-Premium CAGR</div>
            </div>
            <div className="hero-kpi">
              <div className="hero-kpi-val">3.85:1</div>
              <div className="hero-kpi-lbl">Target LTV:CAC (Year 3)</div>
            </div>
            <div className="hero-kpi">
              <div className="hero-kpi-val">₹1,925</div>
              <div className="hero-kpi-lbl">Target Customer LTV</div>
            </div>
          </div>
        </div>
      </div>
      <div id="problem" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Problem Statement
          </div>
          <h2 className="sec-title">The Strategic Brief: Scaling Desire</h2>
          <p className="sec-subtitle">
            Designing a Profitable and Defensible D2C Fragrance Brand in India — IIT Kharagpur General
            Championship Case Study 2026
          </p>
        </div>
        <div style={{ background: 'var(--deep)', borderRadius: '14px', padding: '1.5rem 2rem', marginBottom: '1.5rem', border: '1px solid rgba(30,78,156,0.3)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(30,78,156,0.12)', pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', bottom: '-30px', left: '20%', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(30,78,156,0.08)', pointerEvents: 'none' }}></div>
          <div style={{ position: 'relative', zIndex: '1' }}>
            <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--p3)', marginBottom: '.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '1px', background: 'var(--p3)' }}></div>
              Case Background
            </div>
            <p style={{ fontSize: '14px', color: '#B9C8E3', lineHeight: '1.8', maxWidth: '820px' }}>
              India’s beauty and personal care market is evolving rapidly, and fragrance is emerging as one
              of its most aspiration-driven categories. For a growing base of young, digital-first
              consumers, perfume is not merely a product but an
              {" "}
              <strong style={{ color: '#D6E0F2' }}>extension of identity, self-expression, and lifestyle.</strong>
            </p>
            <p style={{ fontSize: '14px', color: '#4C73B3', lineHeight: '1.8', maxWidth: '820px', marginTop: '.75rem' }}>
              This shift has enabled the rise of digital-first fragrance brands operating through D2C
              channels, leveraging performance marketing, influencer-led storytelling, and promotional
              mechanics to drive rapid growth. However, fragrance remains structurally complex: sensory,
              trial-driven, and emotionally anchored.
              {" "}
              <strong style={{ color: '#B9C8E3' }}>
                Trial does not automatically translate into loyalty. Promotional intensity can drive
                short-term sales while weakening long-term pricing power.
              </strong>
            </p>
          </div>
        </div>
        <div className="card" style={{ borderLeft: '4px solid var(--p1)', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--p1)', marginBottom: '.75rem' }}>The Central Strategic Question</div>
          <p style={{ fontSize: '16px', fontFamily: '\'Playfair Display\', Georgia, serif', color: 'var(--text)', lineHeight: '1.65', fontStyle: 'italic' }}>
            “Can Amorist scale into a profitable, differentiated, and high-retention fragrance brand without
            becoming structurally dependent on discounting and short-term acquisition tactics?”
          </p>
          <div style={{ marginTop: '1rem', fontSize: '12px', color: 'var(--muted)', lineHeight: '1.6' }}>
            This case is not about maximizing short-term sales. It is about designing a fragrance brand that
            customers return to repeatedly — one that balances aspiration, pricing power, and retention.
            Amorist’s challenge is to transition from high-conversion momentum to durable brand equity and
            profitable scale.
          </div>
        </div>
        <div className="g2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <div className="card-title">Current Company Context: Amorist Perfumes</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p1)', marginTop: '5px', flexShrink: '0' }}></div>
                <span style={{ color: 'var(--text)' }}>Offers full-size perfumes with visible list prices alongside promotional selling prices</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p1)', marginTop: '5px', flexShrink: '0' }}></div>
                <span style={{ color: 'var(--text)' }}>Sells 15ml formats positioned for discovery and trial at ₹249 (margin-negative)</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p1)', marginTop: '5px', flexShrink: '0' }}></div>
                <span style={{ color: 'var(--text)' }}>Communicates premium cues such as longevity claims and certification assurances</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p1)', marginTop: '5px', flexShrink: '0' }}></div>
                <span style={{ color: 'var(--text)' }}>Uses promotional levers: bundle discounts, cart-based offers, and multi-buy incentives</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--p1)', marginTop: '5px', flexShrink: '0' }}></div>
                <span style={{ color: 'var(--text)' }}>
                  Operates primarily through a D2C storefront with perpetual 50% markdowns on 100ml flagship
                </span>
              </div>
            </div>
            <div className="hbox hbox-purple" style={{ marginTop: '.75rem', fontSize: '11px' }}>
              Early traction and durable brand equity are not synonymous. The brand now stands at a
              strategic inflection point.
            </div>
          </div>
          <div className="card">
            <div className="card-title">Structural Risks of the Current Model</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <div style={{ padding: '8px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <span style={{ fontWeight: '600', color: '#DC2626' }}>Discount Dependency:</span>
                <span style={{ color: 'var(--muted)' }}>Continuous markdowns train consumers to perceive discounted price as the true value</span>
              </div>
              <div style={{ padding: '8px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <span style={{ fontWeight: '600', color: '#DC2626' }}>Weak Price Integrity:</span>
                <span style={{ color: 'var(--muted)' }}>MRP becomes a vanity metric; brand loses long-term pricing power permanently</span>
              </div>
              <div style={{ padding: '8px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <span style={{ fontWeight: '600', color: '#DC2626' }}>Low Repeat Purchase Rates:</span>
                <span style={{ color: 'var(--muted)' }}>Deal-seekers churn the moment any competitor offers a steeper discount</span>
              </div>
              <div style={{ padding: '8px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <span style={{ fontWeight: '600', color: '#DC2626' }}>Margin Compression:</span>
                <span style={{ color: 'var(--muted)' }}>High CAC + reduced RSP + free shipping leaves near-zero contribution margin</span>
              </div>
              <div style={{ padding: '8px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <span style={{ fontWeight: '600', color: '#DC2626' }}>Shallow Brand Loyalty:</span>
                <span style={{ color: 'var(--muted)' }}>No emotional switching costs; customers are acquired, not retained</span>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Six Strategic Dimensions the Case Demands</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginTop: '.25rem' }}>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>A • Brand Positioning</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                What should Amorist distinctly stand for? How can the brand move beyond transactional value
                to build emotional resonance?
              </div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>B • Product Portfolio</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                What role should 15ml formats play? How should cannibalization between small and full-size
                formats be managed?
              </div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>C • Pricing Architecture</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                Is the current promotional structure strengthening demand or training customers to wait for
                discounts?
              </div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>D • Retention &amp; LTV</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                Why do customers buy once but fail to repurchase? How can Amorist intentionally improve
                customer lifetime value?
              </div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>E • Channel Strategy</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                Should Amorist remain D2C-led? Which channel mix balances reach, control, margin, and brand
                equity?
              </div>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--p5)', border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: '10px', fontWeight: '700', color: 'var(--p1)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '4px' }}>F • Financial Sustainability</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.5' }}>
                Participants must model CAC, AOV, realized selling price, repeat purchase rate, contribution
                margin, and CLV.
              </div>
            </div>
          </div>
          <div className="hbox hbox-gold" style={{ marginTop: '1rem', fontSize: '11px' }}>
            <strong>Evaluation Philosophy:</strong>
            {" "}
            Judges reward clear diagnosis before recommendation, ability to make explicit strategic
            trade-offs, financial maturity, coherent business-model thinking, and practical implementation
            logic. Superficial marketing ideas without structural economic reasoning will not score highly.
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="market" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Market Research
          </div>
          <h2 className="sec-title">The Indian BPC &amp; Fragrance Landscape</h2>
          <p className="sec-subtitle">
            A structural paradigm shift creating massive opportunity in the mid-premium fragrance vertical
          </p>
        </div>
        <div className="g4" style={{ marginBottom: '1.5rem' }}>
          <div className="stat-card">
            <div className="stat-val">$1.25B</div>
            <div className="stat-lbl">Market Value 2025</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">5.36%</div>
            <div className="stat-lbl">CAGR 2026–2034</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">$1.99B</div>
            <div className="stat-lbl">Projected Value 2034</div>
          </div>
          <div className="stat-card">
            <div className="stat-val">58%</div>
            <div className="stat-lbl">Premium Segment Share</div>
          </div>
        </div>
        <div className="g2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <div className="card-title">India Perfume Market Forecast (USD Million)</div>
            <div style={{ position: 'relative', height: '220px' }}>
              <MarketChartChart />
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '10px', color: 'var(--muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#1E4E9C', borderRadius: '2px', display: 'inline-block' }}></span>
                Premium
              </span>
              {" "}
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#4C73B3', borderRadius: '2px', display: 'inline-block' }}></span>
                Mass
              </span>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Structural Growth Drivers</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="driver" style={{ borderLeftColor: '#1E4E9C' }}>
                <div className="driver-num" style={{ background: '#1E4E9C' }}>1</div>
                <div>
                  <div className="driver-name">Rising Disposable Incomes</div>
                  <div className="driver-sub">Growing middle class with higher purchasing power</div>
                </div>
              </div>
              <div className="driver" style={{ borderLeftColor: '#4C73B3' }}>
                <div className="driver-num" style={{ background: '#4C73B3' }}>2</div>
                <div>
                  <div className="driver-name">Aggressive Urbanization</div>
                  <div className="driver-sub">Rapid metro &amp; Tier-2 city expansion</div>
                </div>
              </div>
              <div className="driver" style={{ borderLeftColor: '#4C73B3' }}>
                <div className="driver-num" style={{ background: '#4C73B3' }}>3</div>
                <div>
                  <div className="driver-name">Identity-Driven Consumption</div>
                  <div className="driver-sub">Fragrance as personal branding for Gen Z</div>
                </div>
              </div>
              <div className="driver" style={{ borderLeftColor: '#2E7D4F' }}>
                <div className="driver-num" style={{ background: '#2E7D4F' }}>4</div>
                <div>
                  <div className="driver-name">D2C Digital Shift</div>
                  <div className="driver-sub">Legacy FMCG → digital-first brands rising</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Market Positioning Map — Amorist’s Target Zone</div>
          <div className="pos-map">
            <div className="pos-axis-h"></div>
            <div className="pos-axis-v"></div>
            <div className="axis-lbl" style={{ top: '6px', left: '50%', transform: 'translateX(-50%)' }}>LUXURY ASPIRATION</div>
            <div className="axis-lbl" style={{ bottom: '6px', left: '50%', transform: 'translateX(-50%)' }}>FUNCTIONAL</div>
            <div className="axis-lbl" style={{ left: '6px', top: '50%', transform: 'translateY(-50%)' }}>LOW PRICE</div>
            <div className="axis-lbl" style={{ right: '6px', top: '50%', transform: 'translateY(-50%)' }}>HIGH PRICE</div>
            <div className="bubble" style={{ left: '18%', top: '70%', width: '76px', height: '76px', background: 'rgba(156,163,175,0.2)', border: '2px solid #6F7587', color: '#555B6E' }}>
              Mass
              <br />
              Deodorants
            </div>
            <div className="bubble" style={{ left: '76%', top: '22%', width: '92px', height: '92px', background: 'rgba(110,140,192,0.18)', border: '2px solid var(--p3)', color: 'var(--p1)' }}>
              Intl. Luxury
              <br />
              Brands
            </div>
            <div className="bubble" style={{ left: '60%', top: '38%', width: '116px', height: '116px', background: 'rgba(30,78,156,0.13)', border: '2.5px solid var(--p1)', color: 'var(--deep)' }}>
              <div>
                <div style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '.04em' }}>AMORIST</div>
                <div style={{ fontSize: '9px', color: 'var(--green)', fontWeight: '700', margin: '2px 0' }}>18–20% CAGR</div>
                <div style={{ fontSize: '8px', color: 'var(--muted)' }}>Underserved</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '.75rem', fontSize: '11px' }}>
            <span style={{ color: 'var(--muted)' }}>Budget Sprays ←</span>
            <div style={{ flex: '1', borderTop: '1.5px solid var(--p1)' }}></div>
            <span style={{ background: 'var(--deep)', color: '#B9C8E3', padding: '3px 14px', borderRadius: '20px', fontWeight: '600', fontSize: '11px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace' }}>AMORIST ₹1,000–₹2,500</span>
            <div style={{ flex: '1', borderTop: '1px dashed var(--border2)' }}></div>
            <span style={{ color: 'var(--muted)' }}>→ Designer Luxury</span>
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="diagnosis" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Problem Diagnosis
          </div>
          <h2 className="sec-title">The Discount Death Spiral</h2>
          <p className="sec-subtitle">How continuous 50% markdowns actively damage long-term brand defensibility</p>
        </div>
        <div className="g2" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '4px solid #B3382C' }}>
            <div className="card-title" style={{ color: '#DC2626' }}>The Spiral Mechanism</div>
            <div className="spiral-step">
              <div className="spiral-icon">↘</div>
              <div className="spiral-text">
                <strong>Deep discounts</strong>
                {" "}
                attract price-sensitive buyers rather than brand advocates
              </div>
            </div>
            <div className="spiral-arrow">↓</div>
            <div className="spiral-step">
              <div className="spiral-icon">↓</div>
              <div className="spiral-text">
                <strong>Low retention</strong>
                {" "}
                forces continuous re-acquisition to maintain revenue volume
              </div>
            </div>
            <div className="spiral-arrow">↓</div>
            <div className="spiral-step">
              <div className="spiral-icon">↑</div>
              <div className="spiral-text">
                <strong>Higher CAC spend required</strong>
                {" "}
                as performance marketing costs climb with volume
              </div>
            </div>
            <div className="spiral-arrow">↓</div>
            <div className="spiral-step">
              <div className="spiral-icon">↘</div>
              <div className="spiral-text">
                <strong>Margins compress further,</strong>
                {" "}
                requiring deeper discounts to convert new buyers
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Structural Risk Factors</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ padding: '10px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#DC2626' }}>Erosion of Price Integrity</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px', lineHeight: '1.5' }}>
                  MRP becomes a vanity metric. Brand permanently loses pricing power; consumers refuse to
                  pay full price.
                </div>
              </div>
              <div style={{ padding: '10px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#DC2626' }}>Severe Margin Compression</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px', lineHeight: '1.5' }}>
                  High performance marketing + reduced RSP leaves near-zero contribution. Free shipping on
                  low-ticket orders worsens the deficit.
                </div>
              </div>
              <div style={{ padding: '10px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#DC2626' }}>Deal-Seeking Cohort Cultivation</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px', lineHeight: '1.5' }}>
                  Retention collapses. Deal-seekers churn immediately when any competitor offers steeper
                  discounts.
                </div>
              </div>
              <div style={{ padding: '10px 12px', background: '#FFF5F5', borderRadius: '8px', borderLeft: '3px solid #B3382C' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#DC2626' }}>Inventory &amp; Portfolio Fragmentation</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px', lineHeight: '1.5' }}>
                  Multiple sizes purely for promo price points. Higher holding costs, hero product
                  stockouts, tied capital.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Transaction-Level P&amp;L Waterfall — Per Customer, Current State</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1rem' }}>
            <div className="wf-row">
              <div className="wf-lbl">AOV</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '100%', background: '#1E4E9C' }}>₹750</div>
              </div>
            </div>
            <div className="wf-row">
              <div className="wf-lbl">COGS (30%)</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '30%', background: '#D1D5DB', color: '#374151' }}>₹225</div>
              </div>
            </div>
            <div className="wf-row">
              <div className="wf-lbl">Payment Fees</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '4%', background: '#D1D5DB', color: '#374151', minWidth: '44px' }}>₹15</div>
              </div>
            </div>
            <div className="wf-row">
              <div className="wf-lbl">Gross Margin</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '68%', background: '#4C73B3' }}>₹510</div>
              </div>
            </div>
            <div className="wf-row">
              <div className="wf-lbl">EBITDA</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '35%', background: '#4C73B3' }}>₹262.5</div>
              </div>
            </div>
            <div className="wf-row">
              <div className="wf-lbl">CAC</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '73%', background: '#B3382C' }}>−₹550</div>
              </div>
            </div>
            <div className="wf-row" style={{ borderTop: '2px solid #FEE2E2', paddingTop: '6px', marginTop: '2px' }}>
              <div className="wf-lbl" style={{ fontWeight: '700', color: '#DC2626' }}>Net P&amp;L</div>
              <div className="wf-track">
                <div className="wf-bar" style={{ width: '42%', background: '#B91C1C' }}>−₹317.50 per order</div>
              </div>
            </div>
          </div>
          <div className="hbox hbox-red">
            <strong>Critical:</strong>
            {" "}
            15ml standalone orders at ₹249 generate deeply negative absolute margins
            {" "}
            <em>before</em>
            {" "}
            marketing costs are applied. CAC 2026: ₹550 • CAC target 2029: ₹500 • Avg. EBITDA per consumer:
            ₹328.12
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="brand" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Brand Building
          </div>
          <h2 className="sec-title">The 3-Year Strategic Roadmap</h2>
          <p className="sec-subtitle">
            Structured around Oliver&apos;s Four-Stage Loyalty Model: progressing from rational preference
            through emotional bonding to habitual omnichannel action
          </p>
        </div>
        <div className="oliver-strip">
          <div className="oliver-title">Oliver&apos;s Loyalty Model (1999) — Academic Framework Applied</div>
          <div className="oliver-stages">
            <div className="oliver-stage os-1">
              <div className="os-phase-lbl">Stage 1 • Phase 1</div>
              <div className="os-loyalty-type">Cognitive Loyalty</div>
              <div className="os-desc">
                Rational, information-based preference. Consumer chooses Amorist because the value
                proposition is objectively superior at the stated price.
              </div>
            </div>
            <div className="oliver-stage os-2">
              <div className="os-phase-lbl">Stage 2 • Phase 2</div>
              <div className="os-loyalty-type">Affective Loyalty</div>
              <div className="os-desc">
                Emotional attachment to the brand. Gamified loyalty mechanics and community build a positive
                feeling that drives repeat preference.
              </div>
            </div>
            <div className="oliver-stage os-3">
              <div className="os-phase-lbl">Stage 3 • Phase 2</div>
              <div className="os-loyalty-type">Conative Loyalty</div>
              <div className="os-desc">
                Behavioural commitment and intent to repurchase. Predictive replenishment workflows convert
                intent into automated re-order behaviour.
              </div>
            </div>
            <div className="oliver-stage os-4">
              <div className="os-phase-lbl">Stage 4 • Phase 3</div>
              <div className="os-loyalty-type">Action Loyalty</div>
              <div className="os-desc">
                Inertia-driven habitual purchasing. Offline phygital kiosks cement sensory habit; the
                consumer acts without deliberation.
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: 'var(--deep)', borderRadius: '12px', padding: '1rem 1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--p1)' }}>
          <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--p3)', marginBottom: '4px' }}>Brand Vision</div>
          <div style={{ fontSize: '14px', color: '#D6E0F2', lineHeight: '1.6', fontStyle: 'italic' }}>
            “A sophisticated, culturally attuned fragrance house that masterfully bridges traditional Indian
            botanical notes with modern, globally inspired aesthetic profiles”
          </div>
        </div>
        <div className="g3" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderTop: '3px solid var(--p1)' }}>
            <div className="badge badge-purple" style={{ marginBottom: '.6rem' }}>Phase 1 • Months 1–12</div>
            <div className="framework-tag ft-oliver" style={{ marginBottom: '.6rem' }}>📚 Oliver Stage 1 — Cognitive Loyalty</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '.5rem' }}>Margin Repair &amp; Price Integrity</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: '1.6', marginBottom: '.75rem' }}>
              Phase out flat site-wide discounts. Restructure 15ml into a structured funnel entry. Implement
              value-led merchandising to establish rational brand preference.
            </div>
            <div className="hbox hbox-purple" style={{ fontSize: '11px' }}>
              <strong style={{ color: 'var(--p1)' }}>Financial Goals:</strong>
              {" "}
              Positive CM2 on first orders • Blended AOV → ₹1,500+ • RPR: 12% → 20–25%
            </div>
          </div>
          <div className="card" style={{ borderTop: '3px solid var(--p2)' }}>
            <div className="badge badge-purple" style={{ marginBottom: '.6rem' }}>Phase 2 • Months 13–24</div>
            <div className="framework-tag ft-oliver" style={{ marginBottom: '.6rem' }}>📚 Oliver Stages 2&amp;3 — Affective + Conative</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '.5rem' }}>LTV Maximization</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: '1.6', marginBottom: '.75rem' }}>
              Gamified tiered loyalty (Affective Loyalty). Predictive replenishment workflows (Conative
              Loyalty). Community mechanics build emotional switching costs.
            </div>
            <div className="hbox hbox-purple" style={{ fontSize: '11px' }}>
              <strong style={{ color: 'var(--p1)' }}>Financial Goals:</strong>
              {" "}
              RPR → 20–25% • LTV:CAC ratio above 3:1 threshold
            </div>
          </div>
          <div className="card" style={{ borderTop: '3px solid var(--p3)' }}>
            <div className="badge badge-purple" style={{ marginBottom: '.6rem' }}>Phase 3 • Months 25–36</div>
            <div className="framework-tag ft-oliver" style={{ marginBottom: '.6rem' }}>📚 Oliver Stage 4 — Action Loyalty</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '.5rem' }}>Omnichannel Scale</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', lineHeight: '1.6', marginBottom: '.75rem' }}>
              Experiential retail kiosks in premium malls drive Action Loyalty via sensory habit. Phygital
              discovery hubs bridge online intent with offline trial.
            </div>
            <div className="hbox hbox-purple" style={{ fontSize: '11px' }}>
              <strong style={{ color: 'var(--p1)' }}>Financial Goals:</strong>
              {" "}
              Revenue mix: 50% D2C • 30% Marketplace • 20% Offline
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div>
                <div className="card-title" style={{ marginBottom: '2px' }}>India-First Scent Portfolio — Climate-Specific 3×2 Seasonal Grid</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
                  Solving the Evaporation Paradox: EDP formulations + heat-stable fixatives at 18–20%
                  aromatic concentrate
                </div>
              </div>
              <div>
                <div className="framework-tag ft-synesthesia">📚 Synesthesia Principle</div>
                <div className="framework-tag ft-gestalt" style={{ marginLeft: '4px' }}>📚 Gestalt Completeness</div>
              </div>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="scent-tbl">
            <thead>
              <tr>
                <th>Season</th>
                <th className="men-td" style={{ borderLeft: '3px solid var(--p1)' }}>Men’s Profile</th>
                <th className="women-td" style={{ borderLeft: '3px solid var(--pink)' }}>Women’s Profile</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="season-lbl">Summer</div>
                  <div style={{ fontSize: '10px', color: 'var(--muted)' }}>Office / Daily</div>
                </td>
                <td className="men-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Slate bottle — blue-grey gradient glass" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="slateG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#B8D4E8"></stop>
                          <stop offset="40%" stopColor="#8BAEC8"></stop>
                          <stop offset="100%" stopColor="#5A8AAA"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="slateHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(255,255,255,0.45)"></stop>
                          <stop offset="100%" stopColor="rgba(255,255,255,0)"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      <path d="M10,28 Q7,36 7,46 L7,90 Q7,96 13,96 L47,96 Q53,96 53,90 L53,46 Q53,36 50,28 Z" fill="url(#slateG)"></path>
                      {" "}
                      <path d="M10,28 Q7,38 7,70 L10,95" stroke="url(#slateHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      <path d="M10,28 Q12,16 16,12 L44,12 Q48,16 50,28 Z" fill="#7AAAC4"></path>
                      {" "}
                      <rect x={20} y={6} width={20} height={8} rx={2} fill="#5A8AAA"></rect>
                      {" "}
                      <rect x={18} y={1} width={24} height={7} rx={2} fill="#88AACC"></rect>
                      {" "}
                      {" "}
                      <rect x={12} y={48} width={36} height={26} rx={2} fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.3)" strokeWidth=".5"></rect>
                      {" "}
                      <text x={30} y={58} textAnchor="middle" fontSize="5" fill="white" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600" letterSpacing="1">A</text>
                      {" "}
                      <text x={30} y={67} textAnchor="middle" fontSize="4" fill="white" fontFamily="'Playfair Display', Georgia, serif" letterSpacing="1">AMORIST</text>
                      {" "}
                      <text x={30} y={73} textAnchor="middle" fontSize="4" fill="rgba(255,255,255,0.8)" fontFamily="'Playfair Display', Georgia, serif">SLATE</text>
                    </svg>
                    <div>
                      <div className="scent-name">Slate</div>
                      <div className="scent-notes">
                        Top: Bergamot, Green Mandarin
                        <br />
                        Heart: Ozonic, Mineral Transparency
                        <br />
                        Base: Dry Cedar, Ambroxan (8hr longevity)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-purple">Breathable</span>
                        <span className="badge badge-purple">Fresh</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="women-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Breeze bottle — pale mint-white glass" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="breezeG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#E8F5F0"></stop>
                          <stop offset="50%" stopColor="#C8E8DC"></stop>
                          <stop offset="100%" stopColor="#A8D4C4"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="breezeHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(255,255,255,0.5)"></stop>
                          <stop offset="100%" stopColor="rgba(255,255,255,0)"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      {" "}
                      <path d="M12,32 Q8,40 8,50 L8,88 Q8,95 15,95 L45,95 Q52,95 52,88 L52,50 Q52,40 48,32 Z" fill="url(#breezeG)"></path>
                      {" "}
                      <path d="M12,32 Q8,42 8,75 L12,94" stroke="url(#breezeHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      <path d="M12,32 Q14,18 18,14 L42,14 Q46,18 48,32 Z" fill="#B8E0D0"></path>
                      {" "}
                      <rect x={22} y={8} width={16} height={8} rx={2} fill="#98C8B8"></rect>
                      {" "}
                      <rect x={20} y={2} width={20} height={8} rx={3} fill="#D0E8DF"></rect>
                      {" "}
                      <rect x={12} y={48} width={36} height={28} rx={2} fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.4)" strokeWidth=".5"></rect>
                      {" "}
                      <text x={30} y={59} textAnchor="middle" fontSize="5" fill="#3A7A60" fontFamily="'Playfair Display', Georgia, serif" letterSpacing="1">AMORIST</text>
                      {" "}
                      <text x={30} y={68} textAnchor="middle" fontSize="4.5" fill="#3A7A60" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">BREEZE</text>
                      {" "}
                      <text x={30} y={75} textAnchor="middle" fontSize="3.5" fill="#5A9A80" fontFamily="'Playfair Display', Georgia, serif">EAU DE PARFUM</text>
                    </svg>
                    <div>
                      <div className="scent-name">Breeze</div>
                      <div className="scent-notes">
                        Top: Cucumber, Aquatic Notes
                        <br />
                        Heart: Green Tea, Crisp Linen
                        <br />
                        Base: Soft White Musk (just-showered aura)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-pink">Clean</span>
                        <span className="badge badge-pink">Focused</span>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="season-lbl">Monsoon</div>
                  <div style={{ fontSize: '10px', color: 'var(--muted)' }}>Casual Weather</div>
                </td>
                <td className="men-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Moss bottle — deep forest green glass" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="mossG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#2A4A2E"></stop>
                          <stop offset="50%" stopColor="#1E3822"></stop>
                          <stop offset="100%" stopColor="#142616"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="mossHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(80,140,80,0.35)"></stop>
                          <stop offset="100%" stopColor="rgba(80,140,80,0)"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      {" "}
                      <rect x={8} y={28} width={44} height={68} rx={4} fill="url(#mossG)"></rect>
                      {" "}
                      <path d="M8,28 Q8,60 9,92" stroke="url(#mossHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      {" "}
                      <rect x={12} y={34} width={36} height={56} rx={2} fill="rgba(255,255,255,0.04)"></rect>
                      {" "}
                      {" "}
                      <rect x={13} y={50} width={34} height={24} rx={1} fill="rgba(255,255,255,0.06)" stroke="rgba(100,160,100,0.3)" strokeWidth=".5"></rect>
                      {" "}
                      <text x={30} y={60} textAnchor="middle" fontSize="5" fill="#A0C8A0" fontFamily="'Playfair Display', Georgia, serif" letterSpacing=".5">AMORIST</text>
                      {" "}
                      <text x={30} y={69} textAnchor="middle" fontSize="5" fill="#A0C8A0" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">MOSS</text>
                      {" "}
                      {" "}
                      <path d="M8,28 Q9,18 14,14 L46,14 Q51,18 52,28 Z" fill="#1E3822"></path>
                      {" "}
                      {" "}
                      <rect x={18} y={7} width={24} height={9} rx={2} fill="#142616"></rect>
                      {" "}
                      <rect x={16} y={2} width={28} height={7} rx={2} fill="#0E1C10"></rect>
                    </svg>
                    <div>
                      <div className="scent-name">Moss</div>
                      <div className="scent-notes">
                        Top: Ginger, Black Pepper
                        <br />
                        Heart: Indian Vetiver (Khus), Patchouli
                        <br />
                        Base: Earthy Cedarwood (petrichor)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-purple">Earthy</span>
                        <span className="badge badge-purple">Grounding</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="women-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Bloom bottle — rose pink rounded glass" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="bloomG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#F0C0C8"></stop>
                          <stop offset="50%" stopColor="#E098A8"></stop>
                          <stop offset="100%" stopColor="#C87888"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="bloomHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(255,255,255,0.4)"></stop>
                          <stop offset="100%" stopColor="rgba(255,255,255,0)"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      {" "}
                      <path d="M11,34 Q8,42 8,52 L8,88 Q8,96 15,96 L45,96 Q52,96 52,88 L52,52 Q52,42 49,34 Z" fill="url(#bloomG)"></path>
                      {" "}
                      <path d="M11,34 Q8,45 8,78 L11,95" stroke="url(#bloomHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      <path d="M11,34 Q13,20 17,16 L43,16 Q47,20 49,34 Z" fill="#D888A0"></path>
                      {" "}
                      <rect x={21} y={9} width={18} height={9} rx={2} fill="#C87888"></rect>
                      {" "}
                      {" "}
                      <rect x={18} y={2} width={24} height={9} rx={3} fill="#D4A0A8"></rect>
                      {" "}
                      <line x1={21} y1={5} x2={21} y2={9} stroke="rgba(255,255,255,0.3)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={30} y1={4} x2={30} y2={9} stroke="rgba(255,255,255,0.3)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={39} y1={5} x2={39} y2={9} stroke="rgba(255,255,255,0.3)" strokeWidth=".8"></line>
                      {" "}
                      <rect x={13} y={52} width={34} height={26} rx={2} fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.35)" strokeWidth=".5"></rect>
                      {" "}
                      <text x={30} y={62} textAnchor="middle" fontSize="5" fill="white" fontFamily="'Playfair Display', Georgia, serif" letterSpacing=".5">AMORIST</text>
                      {" "}
                      <text x={30} y={71} textAnchor="middle" fontSize="5" fill="white" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">BLOOM</text>
                    </svg>
                    <div>
                      <div className="scent-name">Bloom</div>
                      <div className="scent-notes">
                        Top: Lemon Verbena, Dewy Green
                        <br />
                        Heart: Violet Leaf, Lotus Flower
                        <br />
                        Base: Rain-washed musk (mood uplift)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-pink">Uplifting</span>
                        <span className="badge badge-pink">Dewy</span>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td>
                  <div className="season-lbl">Winter</div>
                  <div style={{ fontSize: '10px', color: 'var(--muted)' }}>Wedding / Festive</div>
                </td>
                <td className="men-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Suede bottle — warm amber brown glass with gold cap" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="suedeG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#C89050"></stop>
                          <stop offset="50%" stopColor="#A06830"></stop>
                          <stop offset="100%" stopColor="#7A4818"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="suedeHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(255,200,100,0.3)"></stop>
                          <stop offset="100%" stopColor="rgba(255,200,100,0)"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="goldCapS" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#E8C84A"></stop>
                          <stop offset="100%" stopColor="#C4A030"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      {" "}
                      <rect x={8} y={28} width={44} height={68} rx={3} fill="url(#suedeG)"></rect>
                      {" "}
                      <path d="M8,28 Q8,60 9,92" stroke="url(#suedeHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      {" "}
                      <path d="M12,32 L12,90 L48,90 L48,32 Z" fill="rgba(255,255,255,0.04)"></path>
                      {" "}
                      <rect x={13} y={50} width={34} height={26} rx={1} fill="rgba(0,0,0,0.15)" stroke="rgba(200,160,80,0.4)" strokeWidth=".7"></rect>
                      {" "}
                      <text x={30} y={61} textAnchor="middle" fontSize="5" fill="#E8C880" fontFamily="'Playfair Display', Georgia, serif" letterSpacing=".5">AMORIST</text>
                      {" "}
                      <text x={30} y={70} textAnchor="middle" fontSize="5.5" fill="#E8C880" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">SUEDE</text>
                      {" "}
                      <path d="M8,28 Q9,16 14,12 L46,12 Q51,16 52,28 Z" fill="#8A5828"></path>
                      {" "}
                      {" "}
                      <rect x={16} y={5} width={28} height={9} rx={2} fill="url(#goldCapS)"></rect>
                      {" "}
                      <path d="M16,5 L20,2 L40,2 L44,5" fill="url(#goldCapS)" stroke="#B89030" strokeWidth=".5"></path>
                      {" "}
                      <line x1={22} y1={6} x2={22} y2={12} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={30} y1={5} x2={30} y2={12} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={38} y1={6} x2={38} y2={12} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                    </svg>
                    <div>
                      <div className="scent-name">Suede</div>
                      <div className="scent-notes">
                        Top: Kashmiri Saffron, Cardamom
                        <br />
                        Heart: Premium Oud, Black Pepper
                        <br />
                        Base: Rich Leather, Amber (12hr longevity)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-purple">Magnetic</span>
                        <span className="badge badge-purple">Evening</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="women-td">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <svg viewBox="0 0 60 110" width={46} height={82} aria-label="Velvet bottle — deep burgundy red glass with gold cap" style={{ flexShrink: '0' }}>
                      <defs>
                        <linearGradient id="velvetG" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#7A1828"></stop>
                          <stop offset="50%" stopColor="#5A0E1A"></stop>
                          <stop offset="100%" stopColor="#3A0810"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="velvetHi" x1={0} y1={0} x2={1} y2={0}>
                          <stop offset="0%" stopColor="rgba(200,50,80,0.3)"></stop>
                          <stop offset="100%" stopColor="rgba(200,50,80,0)"></stop>
                        </linearGradient>
                        {" "}
                        <linearGradient id="goldCapV" x1={0} y1={0} x2={1} y2={1}>
                          <stop offset="0%" stopColor="#E8C84A"></stop>
                          <stop offset="100%" stopColor="#C4A030"></stop>
                        </linearGradient>
                      </defs>
                      {" "}
                      {" "}
                      <path d="M10,32 Q7,42 7,54 L7,90 Q7,97 14,97 L46,97 Q53,97 53,90 L53,54 Q53,42 50,32 Z" fill="url(#velvetG)"></path>
                      {" "}
                      <path d="M10,32 Q7,46 7,82 L10,96" stroke="url(#velvetHi)" strokeWidth={5} fill="none"></path>
                      {" "}
                      <path d="M10,32 Q12,18 16,14 L44,14 Q48,18 50,32 Z" fill="#4A0E18"></path>
                      {" "}
                      <rect x={20} y={7} width={20} height={9} rx={2} fill="#3A0810"></rect>
                      {" "}
                      {" "}
                      <rect x={17} y={1} width={26} height={8} rx={2} fill="url(#goldCapV)"></rect>
                      {" "}
                      <line x1={22} y1={2} x2={22} y2={8} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={30} y1={1} x2={30} y2={8} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                      {" "}
                      <line x1={38} y1={2} x2={38} y2={8} stroke="rgba(255,255,255,0.2)" strokeWidth=".8"></line>
                      {" "}
                      {" "}
                      <rect x={12} y={54} width={36} height={26} rx={2} fill="rgba(255,255,255,0.06)" stroke="rgba(200,160,80,0.35)" strokeWidth=".5"></rect>
                      {" "}
                      <text x={30} y={64} textAnchor="middle" fontSize="5" fill="#E8C880" fontFamily="'Playfair Display', Georgia, serif" letterSpacing=".5">AMORIST</text>
                      {" "}
                      <text x={30} y={73} textAnchor="middle" fontSize="5.5" fill="#E8C880" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">VELVET</text>
                    </svg>
                    <div>
                      <div className="scent-name">Velvet</div>
                      <div className="scent-notes">
                        Top: Winter Rose, Bergamot
                        <br />
                        Heart: Vanilla Absolute, Creamy Sandalwood
                        <br />
                        Base: Rich Amber, Deep Resin (silk-cling)
                      </div>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '5px' }}>
                        <span className="badge badge-pink">Romantic</span>
                        <span className="badge badge-pink">Festive</span>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>
        <div className="hbox hbox-gold mt1">
          <strong>The Evaporation Paradox:</strong>
          {" "}
          Indian summer heat accelerates molecular motion → flash evaporation of top notes → light scents
          disappear in under 1 hour. Import formulas fail. Solution: 18–20% aromatic concentrate as EDP +
          base note fixatives with high boiling points that bond to skin (Ambroxan, Dry Vetiver, White
          Musk).
          <br />
          <br />
          <strong>Naming Strategy — Cross-Sensory Mapping (Synesthesia Principle):</strong>
          {" "}
          Names like
          {" "}
          <em>Slate</em>
          ,
          {" "}
          <em>Velvet</em>
          , and
          {" "}
          <em>Suede</em>
          {" "}
          trigger tactile sensations digitally, bypassing the inability to smell through a screen. The 3×2
          mirrored grid applies the
          {" "}
          <strong>Gestalt Principle of Completeness</strong>
          , gamifying consumers’ desire to “collect the full wardrobe.”
        </div>
      </div>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 2.5rem 3rem' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="card-title" style={{ textAlign: 'center', fontSize: '15px', letterSpacing: '.06em', textTransform: 'uppercase' }}>AMRST: The Dual-Function Essence Journey</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', textAlign: 'center', marginBottom: '1.25rem' }}>9-step proprietary process from dawn selection to final seal</div>
          <svg viewBox="0 0 900 200" width="100%" aria-label="9-step winding essence journey from Dawn Selection to Final Seal" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="roadGrad" x1={0} y1={0} x2={1} y2={0}>
                <stop offset="0%" stopColor="#C4A870"></stop>
                {" "}
                <stop offset="50%" stopColor="#D4B878"></stop>
                {" "}
                <stop offset="100%" stopColor="#C4A870"></stop>
              </linearGradient>
              {" "}
              <linearGradient id="stepBg" x1={0} y1={0} x2={0} y2={1}>
                <stop offset="0%" stopColor="#FDF8EE"></stop>
                {" "}
                <stop offset="100%" stopColor="#F5EDD8"></stop>
              </linearGradient>
            </defs>
            {" "}
            {" "}
            {" "}
            <path d="M30,108 Q100,108 130,108 Q160,108 160,80 Q160,52 190,52 Q400,52 400,52 Q430,52 430,80 Q430,108 460,108 Q730,108 730,108 Q760,108 760,80 Q760,52 790,52 Q820,52 870,52" fill="none" stroke="#B8965A" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity=".3"></path>
            {" "}
            {" "}
            <path d="M30,105 Q100,105 130,105 Q160,105 160,77 Q160,49 190,49 Q400,49 400,49 Q430,49 430,77 Q430,105 460,105 Q730,105 730,105 Q760,105 760,77 Q760,49 790,49 Q820,49 870,49" fill="none" stroke="url(#roadGrad)" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round"></path>
            {" "}
            {" "}
            <path d="M30,105 Q100,105 130,105 Q160,105 160,77 Q160,49 190,49 Q400,49 400,49 Q430,49 430,77 Q430,105 460,105 Q730,105 730,105 Q760,105 760,77 Q760,49 790,49 Q820,49 870,49" fill="none" stroke="#FDF8EE" strokeWidth={2} strokeLinecap="round" strokeDasharray="12,10" strokeLinejoin="round" opacity=".8"></path>
            {" "}
            {" "}
            {" "}
            <circle cx={48} cy={105} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text cx={48} cy={96} x={48} y={96} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">1</text>
            {" "}
            {" "}
            <path d="M42,106 Q44,100 48,98 Q52,100 54,106" fill="none" stroke="#8B6A3A" strokeWidth={1.2}></path>
            {" "}
            <circle cx={48} cy={97} r={3} fill="none" stroke="#8B6A3A" strokeWidth={1}></circle>
            {" "}
            <path d="M44,109 L52,109" stroke="#8B6A3A" strokeWidth={1}></path>
            {" "}
            {" "}
            <circle cx={148} cy={84} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={148} y={72} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">2</text>
            {" "}
            {" "}
            <path d="M139,84 Q139,79 148,79 Q157,79 157,84 L155,91 L141,91 Z" fill="none" stroke="#8B6A3A" strokeWidth={1.2}></path>
            {" "}
            <path d="M141,84 Q148,82 155,84" stroke="#8B6A3A" strokeWidth=".8" fill="none"></path>
            {" "}
            <circle cx={144} cy={81} r={1.5} fill="#8B6A3A"></circle>
            {" "}
            <circle cx={152} cy={81} r={1.5} fill="#8B6A3A"></circle>
            {" "}
            {" "}
            <circle cx={235} cy={49} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={235} y={37} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">3</text>
            {" "}
            {" "}
            <rect x={228} y={48} width={14} height={14} rx={2} fill="none" stroke="#8B6A3A" strokeWidth={1.2}></rect>
            {" "}
            <path d="M235,48 L235,42 Q238,38 242,36" stroke="#8B6A3A" strokeWidth={1} fill="none"></path>
            {" "}
            {" "}
            <path d="M231,45 Q233,42 231,39" stroke="#8B6A3A" strokeWidth=".8" fill="none" opacity=".6"></path>
            {" "}
            <path d="M235,44 Q237,41 235,38" stroke="#8B6A3A" strokeWidth=".8" fill="none" opacity=".6"></path>
            {" "}
            {" "}
            <circle cx={310} cy={49} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={310} y={37} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">4</text>
            {" "}
            {" "}
            <path d="M305,42 Q310,46 315,42 Q310,46 305,50 Q310,54 315,50" fill="none" stroke="#8B6A3A" strokeWidth={1.2}></path>
            {" "}
            <line x1={305} y1={46} x2={315} y2={46} stroke="#8B6A3A" strokeWidth=".8" opacity=".5"></line>
            {" "}
            <line x1={305} y1={50} x2={315} y2={50} stroke="#8B6A3A" strokeWidth=".8" opacity=".5"></line>
            {" "}
            {" "}
            <circle cx={385} cy={49} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={385} y={37} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">5</text>
            {" "}
            {" "}
            <ellipse cx={385} cy={58} rx={8} ry={4} fill="none" stroke="#8B6A3A" strokeWidth={1}></ellipse>
            {" "}
            <rect x={377} y={50} width={16} height={10} rx={1} fill="none" stroke="#8B6A3A" strokeWidth={1}></rect>
            {" "}
            <line x1={385} y1={40} x2={385} y2={54} stroke="#8B6A3A" strokeWidth={1.2}></line>
            {" "}
            <circle cx={381} cy={43} r={1.5} fill="#C4A870"></circle>
            {" "}
            {" "}
            <circle cx={460} cy={105} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={460} y={93} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">6</text>
            {" "}
            {" "}
            <path d="M453,97 L467,97 L461,105 L467,113 L453,113 L459,105 Z" fill="none" stroke="#8B6A3A" strokeWidth={1.2}></path>
            {" "}
            <line x1={453} y1={97} x2={467} y2={97} stroke="#8B6A3A" strokeWidth=".8"></line>
            {" "}
            <line x1={453} y1={113} x2={467} y2={113} stroke="#8B6A3A" strokeWidth=".8"></line>
            {" "}
            {" "}
            <circle cx={595} cy={105} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={595} y={93} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">7</text>
            {" "}
            {" "}
            <path d="M585,100 L605,100" stroke="#8B6A3A" strokeWidth={1.2}></path>
            {" "}
            <path d="M586,103 Q595,107 604,103" fill="none" stroke="#8B6A3A" strokeWidth={1}></path>
            {" "}
            <path d="M589,107 Q595,111 601,107" fill="none" stroke="#8B6A3A" strokeWidth=".8"></path>
            {" "}
            <path d="M595,111 L595,116" stroke="#8B6A3A" strokeWidth={1}></path>
            {" "}
            {" "}
            <path d="M593,116 Q595,120 597,116 Q595,114 593,116Z" fill="#8B6A3A" opacity=".6"></path>
            {" "}
            {" "}
            <circle cx={730} cy={84} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={730} y={72} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">8</text>
            {" "}
            {" "}
            <rect x={722} y={80} width={12} height={16} rx={2} fill="none" stroke="#8B6A3A" strokeWidth={1.2}></rect>
            {" "}
            <rect x={725} y={76} width={6} height={6} rx={1} fill="none" stroke="#8B6A3A" strokeWidth={1}></rect>
            {" "}
            <rect x={726} y={73} width={4} height={4} rx={1} fill="#8B6A3A" opacity=".6"></rect>
            {" "}
            <path d="M738,80 Q741,84 738,88" fill="none" stroke="#8B6A3A" strokeWidth={1} strokeDasharray="2,2"></path>
            {" "}
            {" "}
            <circle cx={852} cy={49} r={22} fill="#FDF8EE" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={852} y={37} textAnchor="middle" fontSize="7" fill="#8B6A3A" fontWeight="bold">9</text>
            {" "}
            {" "}
            <circle cx={852} cy={52} r={9} fill="none" stroke="#C4A870" strokeWidth={1.5}></circle>
            {" "}
            <text x={852} y={56} textAnchor="middle" fontSize="6" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
            {" "}
            {" "}
            <path d="M846,45 L843,40 M858,45 L861,40" stroke="#8B6A3A" strokeWidth={1} opacity=".6"></path>
            {" "}
            <path d="M843,40 Q847,42 852,40 Q857,42 861,40" fill="none" stroke="#8B6A3A" strokeWidth=".8"></path>
            {" "}
            {" "}
            <text x={48} y={134} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Dawn</text>
            {" "}
            <text x={48} y={143} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Selection</text>
            {" "}
            <text x={148} y={113} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Botanical</text>
            {" "}
            <text x={148} y={122} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Sorting</text>
            {" "}
            <text x={235} y={77} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Steam</text>
            {" "}
            <text x={235} y={86} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Distillation</text>
            {" "}
            <text x={310} y={77} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Molecular</text>
            {" "}
            <text x={310} y={86} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Infusion</text>
            {" "}
            <text x={385} y={77} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Master&apos;s</text>
            {" "}
            <text x={385} y={86} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Blend</text>
            {" "}
            <text x={460} y={134} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Maceration</text>
            {" "}
            <text x={460} y={143} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">42 days</text>
            {" "}
            <text x={595} y={134} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Chill</text>
            {" "}
            <text x={595} y={143} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Filtration</text>
            {" "}
            <text x={730} y={113} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Hand</text>
            {" "}
            <text x={730} y={122} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Pour</text>
            {" "}
            <text x={852} y={77} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Final</text>
            {" "}
            <text x={852} y={86} textAnchor="middle" fontSize="6.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="600">Seal</text>
            {" "}
            {" "}
            {" "}
            <text x={48} y={155} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Peak purity at 4 AM</text>
            {" "}
            <text x={460} y={155} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Flawless complexity</text>
            {" "}
            <text x={595} y={155} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Crystal-clear clarity</text>
            {" "}
            {" "}
            <text x={235} y={24} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Pure essence captured</text>
            {" "}
            <text x={310} y={24} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Odor-Trap complex added</text>
            {" "}
            <text x={385} y={24} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Notes perfectly balanced</text>
            {" "}
            <text x={852} y={24} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Your invisible armour</text>
            {" "}
            <text x={148} y={100} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Finest blooms chosen</text>
            {" "}
            <text x={730} y={100} textAnchor="middle" fontSize="5.5" fill="#8B6A3A" fontFamily="'Playfair Display', Georgia, serif">Bottled in luxury flacons</text>
          </svg>
        </div>
      </div>
      <hr className="divider" />
      <div id="portfolio" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Product Portfolio Architecture
          </div>
          <h2 className="sec-title">‘Good, Better, Best’ Value Ladder</h2>
          <p className="sec-subtitle">
            Eliminating cannibalization and optimizing the value ladder through structured tier separation
          </p>
        </div>
        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.5rem 1.5rem .75rem' }}>
          <div className="card-title">Lavish Product Craftsmanship — Discovery Set Packaging</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 0.6fr', gap: '14px', alignItems: 'end', marginBottom: '.75rem' }}>
            <div style={{ textAlign: 'center' }}>
              <svg viewBox="0 0 200 160" width="100%" aria-label="Tan kraft discovery box open with three vials">
                <defs>
                  <linearGradient id="tan1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#C9A96E"></stop>
                    <stop offset="100%" stopColor="#A0784A"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="tanLid" x1={0} y1={0} x2={0} y2={1}>
                    <stop offset="0%" stopColor="#D4B47A"></stop>
                    <stop offset="100%" stopColor="#B8965A"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="vialG" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#E8D5B0"></stop>
                    <stop offset="100%" stopColor="#C4A870"></stop>
                  </linearGradient>
                </defs>
                {" "}
                {" "}
                <rect x={20} y={75} width={160} height={75} rx={4} fill="url(#tan1)" stroke="#8B6A3A" strokeWidth={1}></rect>
                {" "}
                {" "}
                <rect x={26} y={81} width={148} height={63} rx={2} fill="#1A0F0A"></rect>
                {" "}
                {" "}
                <rect x={42} y={90} width={22} height={46} rx={3} fill="url(#vialG)" stroke="#C4A870" strokeWidth=".5"></rect>
                {" "}
                <rect x={42} y={90} width={22} height={10} rx={2} fill="#8B6A3A"></rect>
                {" "}
                <text x={53} y={120} textAnchor="middle" fontSize="5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={74} y={90} width={22} height={46} rx={3} fill="url(#vialG)" stroke="#C4A870" strokeWidth=".5"></rect>
                {" "}
                <rect x={74} y={90} width={22} height={10} rx={2} fill="#8B6A3A"></rect>
                {" "}
                <text x={85} y={120} textAnchor="middle" fontSize="5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={106} y={90} width={22} height={46} rx={3} fill="url(#vialG)" stroke="#C4A870" strokeWidth=".5"></rect>
                {" "}
                <rect x={106} y={90} width={22} height={10} rx={2} fill="#8B6A3A"></rect>
                {" "}
                <text x={117} y={120} textAnchor="middle" fontSize="5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                {" "}
                <circle cx={148} cy={95} r={4} fill="#8B6A3A" opacity=".7"></circle>
                {" "}
                <circle cx={155} cy={100} r={3} fill="#A0784A" opacity=".6"></circle>
                {" "}
                <circle cx={38} cy={130} r={3} fill="#8B6A3A" opacity=".5"></circle>
                {" "}
                {" "}
                <path d="M20,75 L20,25 Q20,20 25,20 L175,20 Q180,20 180,25 L180,75" fill="url(#tanLid)" stroke="#8B6A3A" strokeWidth={1}></path>
                {" "}
                <text x={100} y={42} textAnchor="middle" fontSize="11" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic">Amrst</text>
                {" "}
                {" "}
                <rect x={60} y={50} width={80} height={18} rx={2} fill="#F5EDD8" stroke="#C4A870" strokeWidth=".5"></rect>
              </svg>
              <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--muted)', marginTop: '4px' }}>Heritage Tan</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg viewBox="0 0 200 185" width="100%" aria-label="Ornate blue Mughal pattern discovery box labelled Discovery">
                <defs>
                  <linearGradient id="blue1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#1E3A6E"></stop>
                    <stop offset="100%" stopColor="#0F2448"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="blueLid" x1={0} y1={0} x2={0} y2={1}>
                    <stop offset="0%" stopColor="#2A4F8A"></stop>
                    <stop offset="100%" stopColor="#1A3460"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="gold1" x1={0} y1={0} x2={1} y2={0}>
                    <stop offset="0%" stopColor="#D4A830"></stop>
                    <stop offset="100%" stopColor="#F0C84A"></stop>
                  </linearGradient>
                </defs>
                {" "}
                {" "}
                <rect x={15} y={88} width={170} height={85} rx={4} fill="url(#blue1)" stroke="#D4A830" strokeWidth={1.5}></rect>
                {" "}
                {" "}
                <rect x={20} y={93} width={160} height={75} rx={2} fill="none" stroke="#D4A830" strokeWidth=".8" strokeDasharray="3,2"></rect>
                {" "}
                {" "}
                <rect x={24} y={97} width={152} height={63} rx={2} fill="#0A0F1E"></rect>
                {" "}
                {" "}
                <rect x={38} y={105} width={24} height={48} rx={3} fill="#C4A870" opacity=".85" stroke="#D4A830" strokeWidth=".5"></rect>
                {" "}
                <rect x={38} y={105} width={24} height={11} rx={2} fill="url(#gold1)"></rect>
                {" "}
                <text x={50} y={136} textAnchor="middle" fontSize="5" fill="#8B6A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={72} y={105} width={24} height={48} rx={3} fill="#C4A870" opacity=".9" stroke="#D4A830" strokeWidth=".5"></rect>
                {" "}
                <rect x={72} y={105} width={24} height={11} rx={2} fill="url(#gold1)"></rect>
                {" "}
                <text x={84} y={136} textAnchor="middle" fontSize="5" fill="#8B6A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={106} y={105} width={24} height={48} rx={3} fill="#C4A870" opacity=".95" stroke="#D4A830" strokeWidth=".5"></rect>
                {" "}
                <rect x={106} y={105} width={24} height={11} rx={2} fill="url(#gold1)"></rect>
                {" "}
                <text x={118} y={136} textAnchor="middle" fontSize="5" fill="#8B6A2A" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                {" "}
                <circle cx={150} cy={110} r={5} fill="#2A4F3A" opacity=".7"></circle>
                {" "}
                <circle cx={158} cy={118} r={3} fill="#3A5F4A" opacity=".5"></circle>
                {" "}
                {" "}
                <path d="M15,88 L15,22 Q15,16 22,16 L178,16 Q185,16 185,22 L185,88" fill="url(#blueLid)" stroke="#D4A830" strokeWidth={1.5}></path>
                {" "}
                {" "}
                <circle cx={100} cy={52} r={30} fill="none" stroke="#D4A830" strokeWidth=".6" opacity=".5"></circle>
                {" "}
                <circle cx={100} cy={52} r={20} fill="none" stroke="#D4A830" strokeWidth=".6" opacity=".4"></circle>
                {" "}
                {" "}
                <path d="M100,26 L112,34 L116,48 L112,62 L100,70 L88,62 L84,48 L88,34 Z" fill="none" stroke="#D4A830" strokeWidth=".8" opacity=".6"></path>
                {" "}
                {" "}
                <path d="M100,30 L104,34 L100,38 L96,34 Z" fill="#D4A830" opacity=".4"></path>
                {" "}
                <path d="M116,48 L120,52 L116,56 L112,52 Z" fill="#D4A830" opacity=".4"></path>
                {" "}
                <path d="M84,48 L88,52 L84,56 L80,52 Z" fill="#D4A830" opacity=".4"></path>
                {" "}
                {" "}
                <text x={100} y={48} textAnchor="middle" fontSize="13" fill="#D4A830" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic">Amrst</text>
                {" "}
                {" "}
                <rect x={62} y={60} width={76} height={18} rx={2} fill="#A8C4E0" opacity=".9"></rect>
                {" "}
                <text x={100} y={72} textAnchor="middle" fontSize="9" fill="#1A3460" fontFamily="'Playfair Display', Georgia, serif" fontWeight="bold">Discovery</text>
              </svg>
              <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--p1)', marginTop: '4px' }}>Mughal Artisan — Signature Edition</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg viewBox="0 0 200 160" width="100%" aria-label="Forest green discovery box open with three vials">
                <defs>
                  <linearGradient id="grn1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#2D5A3D"></stop>
                    <stop offset="100%" stopColor="#1A3826"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="grnLid" x1={0} y1={0} x2={0} y2={1}>
                    <stop offset="0%" stopColor="#3A6E4E"></stop>
                    <stop offset="100%" stopColor="#264A36"></stop>
                  </linearGradient>
                </defs>
                {" "}
                <rect x={20} y={75} width={160} height={75} rx={4} fill="url(#grn1)" stroke="#4A8A5A" strokeWidth={1}></rect>
                {" "}
                <rect x={26} y={81} width={148} height={63} rx={2} fill="#0F1A12"></rect>
                {" "}
                {" "}
                <rect x={20} y={75} width={160} height={3} fill="#C4A830" opacity=".6"></rect>
                {" "}
                {" "}
                <rect x={42} y={90} width={22} height={46} rx={3} fill="#C4A870" opacity=".8" stroke="#4A8A5A" strokeWidth=".5"></rect>
                {" "}
                <rect x={42} y={90} width={22} height={10} rx={2} fill="#2D5A3D"></rect>
                {" "}
                <text x={53} y={120} textAnchor="middle" fontSize="5" fill="#C4A870" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={74} y={90} width={22} height={46} rx={3} fill="#C4A870" opacity=".85" stroke="#4A8A5A" strokeWidth=".5"></rect>
                {" "}
                <rect x={74} y={90} width={22} height={10} rx={2} fill="#2D5A3D"></rect>
                {" "}
                <text x={85} y={120} textAnchor="middle" fontSize="5" fill="#C4A870" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <rect x={106} y={90} width={22} height={46} rx={3} fill="#C4A870" opacity=".9" stroke="#4A8A5A" strokeWidth=".5"></rect>
                {" "}
                <rect x={106} y={90} width={22} height={10} rx={2} fill="#2D5A3D"></rect>
                {" "}
                <text x={117} y={120} textAnchor="middle" fontSize="5" fill="#C4A870" fontFamily="'Playfair Display', Georgia, serif">Amrst</text>
                {" "}
                <circle cx={148} cy={94} r={4} fill="#4A8A5A" opacity=".7"></circle>
                {" "}
                <circle cx={155} cy={101} r={3} fill="#3A6E4E" opacity=".6"></circle>
                {" "}
                {" "}
                <path d="M20,75 L20,25 Q20,20 25,20 L175,20 Q180,20 180,25 L180,75" fill="url(#grnLid)" stroke="#4A8A5A" strokeWidth={1}></path>
                {" "}
                <rect x={20} y={20} width={160} height={3} fill="#C4A830" opacity=".5"></rect>
                {" "}
                <text x={100} y={42} textAnchor="middle" fontSize="11" fill="#C4A870" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic">Amrst</text>
                {" "}
                <rect x={60} y={50} width={80} height={18} rx={2} fill="#C4A870" opacity=".25" stroke="#4A8A5A" strokeWidth=".5"></rect>
              </svg>
              <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--muted)', marginTop: '4px' }}>Forest Green</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg viewBox="0 0 120 160" width="100%" aria-label="Botanical seed complement kraft pouch">
                <defs>
                  <linearGradient id="pouch" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#D4B878"></stop>
                    <stop offset="100%" stopColor="#B89650"></stop>
                  </linearGradient>
                </defs>
                {" "}
                {" "}
                <rect x={10} y={20} width={100} height={130} rx={6} fill="url(#pouch)" stroke="#8B6A3A" strokeWidth={1}></rect>
                {" "}
                {" "}
                <rect x={22} y={28} width={76} height={42} rx={4} fill="#1A0F0A" opacity=".15" stroke="#8B6A3A" strokeWidth=".5"></rect>
                {" "}
                {" "}
                <ellipse cx={45} cy={49} rx={7} ry={5} fill="#6B4A2A" opacity=".7"></ellipse>
                {" "}
                <ellipse cx={62} cy={44} rx={5} ry={4} fill="#8B6A3A" opacity=".6"></ellipse>
                {" "}
                <ellipse cx={78} cy={50} rx={6} ry={4} fill="#A0784A" opacity=".65"></ellipse>
                {" "}
                <ellipse cx={55} cy={55} rx={4} ry={3} fill="#5A3A1A" opacity=".5"></ellipse>
                {" "}
                {" "}
                <rect x={10} y={20} width={100} height={8} rx={3} fill="#A07838" opacity=".4"></rect>
                {" "}
                {" "}
                <text x={60} y={82} textAnchor="middle" fontSize="8" fill="#4A2A0A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="bold">BOTANICAL SEED</text>
                {" "}
                <text x={60} y={93} textAnchor="middle" fontSize="8" fill="#4A2A0A" fontFamily="'Playfair Display', Georgia, serif" fontWeight="bold">COMPLEMENT</text>
                {" "}
                <text x={60} y={105} textAnchor="middle" fontSize="6" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">AMRST GENTLE SEED POUCH</text>
                {" "}
                {" "}
                <line x1={22} y1={110} x2={98} y2={110} stroke="#8B6A3A" strokeWidth=".5" opacity=".5"></line>
                {" "}
                <text x={60} y={120} textAnchor="middle" fontSize="5.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">Contains: Rare Jasmine, Rose,</text>
                {" "}
                <text x={60} y={129} textAnchor="middle" fontSize="5.5" fill="#6B4A2A" fontFamily="'Playfair Display', Georgia, serif">and Citrus Seed Mix</text>
                {" "}
                {" "}
                {" "}
                <circle cx={38} cy={143} r={6} fill="none" stroke="#6B4A2A" strokeWidth=".8"></circle>
                {" "}
                <path d="M38,137 L38,143 M34,139 L38,143 M42,139 L38,143 M35,147 L38,143 M41,147 L38,143" stroke="#6B4A2A" strokeWidth=".7"></path>
                {" "}
                {" "}
                <path d="M60,138 Q62,136 64,138 Q66,140 64,142 Q62,144 60,142 Q58,140 60,138Z" fill="none" stroke="#6B4A2A" strokeWidth=".8"></path>
                {" "}
                <path d="M62,140 Q63,138 64,140" stroke="#6B4A2A" strokeWidth=".6"></path>
                {" "}
                {" "}
                <circle cx={84} cy={141} r={6} fill="none" stroke="#6B4A2A" strokeWidth=".8"></circle>
                {" "}
                <path d="M78,141 L90,141 M84,135 L84,147" stroke="#6B4A2A" strokeWidth=".6"></path>
                {" "}
                <path d="M80,137 L88,145 M80,145 L88,137" stroke="#6B4A2A" strokeWidth=".4" opacity=".5"></path>
              </svg>
              <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--muted)', marginTop: '4px' }}>Seed Complement</div>
            </div>
          </div>
          <div className="hbox hbox-purple" style={{ fontSize: '11px' }}>
            Three discovery set variants — Heritage Tan, Mughal Artisan, and Forest Green — each housing
            3×15ml vials with a handwritten note slot, botanical accents, and magnetic closure. The
            Botanical Seed Complement pouch ships with select Hero purchases as an unexpected delight.
          </div>
        </div>
        <div className="g3" style={{ marginBottom: '1.5rem' }}>
          <div className="ptier pt-entry">
            <div className="bottle-wrap">
              <svg viewBox="0 0 90 130" width={90} height={130} aria-label="3x15ml discovery set vials">
                <defs>
                  <linearGradient id="vt1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#4C73B3"></stop>
                    <stop offset="100%" stopColor="#7C3AED"></stop>
                  </linearGradient>
                </defs>
                {" "}
                <rect x={4} y={28} width={18} height={72} rx={4} fill="url(#vt1)" opacity=".65"></rect>
                {" "}
                <rect x={4} y={18} width={18} height={12} rx={3} fill="#1E4E9C" opacity=".85"></rect>
                {" "}
                <rect x={7} y={10} width={12} height={10} rx={2} fill="#163C7A"></rect>
                {" "}
                <rect x={36} y={28} width={18} height={72} rx={4} fill="url(#vt1)" opacity=".82"></rect>
                {" "}
                <rect x={36} y={18} width={18} height={12} rx={3} fill="#1E4E9C"></rect>
                {" "}
                <rect x={39} y={10} width={12} height={10} rx={2} fill="#163C7A"></rect>
                {" "}
                <rect x={68} y={28} width={18} height={72} rx={4} fill="url(#vt1)"></rect>
                {" "}
                <rect x={68} y={18} width={18} height={12} rx={3} fill="#163C7A"></rect>
                {" "}
                <rect x={71} y={10} width={12} height={10} rx={2} fill="#4C1D95"></rect>
                {" "}
                <text x={13} y={80} textAnchor="middle" fontSize="4.5" fill="#E8EEF9" fontFamily="'Playfair Display', Georgia, serif" transform="rotate(-90,13,80)">AMRST</text>
                {" "}
                <text x={45} y={80} textAnchor="middle" fontSize="4.5" fill="#E8EEF9" fontFamily="'Playfair Display', Georgia, serif" transform="rotate(-90,45,80)">AMRST</text>
                {" "}
                <text x={77} y={80} textAnchor="middle" fontSize="4.5" fill="#E8EEF9" fontFamily="'Playfair Display', Georgia, serif" transform="rotate(-90,77,80)">AMRST</text>
                {" "}
                <text x={45} y={120} textAnchor="middle" fontSize="8" fill="#163C7A" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">3×15ml</text>
              </svg>
            </div>
            <div className="ptier-price">₹899</div>
            <div className="ptier-name">3×15ml Discovery Set</div>
            <div className="ptier-role-lbl">Conversion Bridge</div>
            <div className="ptier-desc">
              Low-risk trial mechanism. ₹249 rebate toward 100ml. 30-day redemption window. Up to 35%
              convert to full-size Hero format.
            </div>
          </div>
          <div className="ptier pt-core">
            <div className="bottle-wrap">
              <svg viewBox="0 0 70 130" width={70} height={130} aria-label="50ml bridge format bottle">
                <defs>
                  <linearGradient id="bt1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#4C73B3"></stop>
                    <stop offset="100%" stopColor="#163C7A"></stop>
                  </linearGradient>
                </defs>
                {" "}
                {" "}
                <path d="M18,32 Q14,40 14,50 L14,108 Q14,114 20,114 L50,114 Q56,114 56,108 L56,50 Q56,40 52,32 Z" fill="url(#bt1)"></path>
                {" "}
                {" "}
                <rect x={18} y={60} width={34} height={30} rx={2} fill="rgba(255,255,255,0.12)"></rect>
                {" "}
                <text x={35} y={72} textAnchor="middle" fontSize="5" fill="#E8EEF9" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic">AMORIST</text>
                {" "}
                <text x={35} y={82} textAnchor="middle" fontSize="4" fill="#B9C8E3" fontFamily="'Playfair Display', Georgia, serif">50ml EDP</text>
                {" "}
                {" "}
                <path d="M18,32 Q20,20 25,16 L45,16 Q50,20 52,32 Z" fill="#1E4E9C"></path>
                {" "}
                {" "}
                <rect x={28} y={8} width={14} height={10} rx={3} fill="#163C7A"></rect>
                {" "}
                {" "}
                <rect x={26} y={2} width={18} height={8} rx={3} fill="#4C1D95"></rect>
                {" "}
                {" "}
                <path d="M18,50 Q16,70 17,90" stroke="rgba(255,255,255,0.2)" strokeWidth={2} fill="none"></path>
                {" "}
                <text x={35} y={124} textAnchor="middle" fontSize="8" fill="#163C7A" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">50ml</text>
              </svg>
            </div>
            <div className="ptier-price">₹849</div>
            <div className="ptier-name">50ml Bridge Format</div>
            <div className="ptier-role-lbl">Conversion Bridge</div>
            <div className="ptier-desc">
              Travel-friendly, Q-Commerce ready, gifting optimized. Captures post-rebate upgraders from
              Discovery Set.
            </div>
          </div>
          <div className="ptier pt-hero">
            <div className="bottle-wrap">
              <svg viewBox="0 0 80 130" width={80} height={130} aria-label="100ml hero glass bottle with Zamac cap">
                <defs>
                  <linearGradient id="ht1" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#7C3AED"></stop>
                    <stop offset="80%" stopColor="#4C1D95"></stop>
                    <stop offset="100%" stopColor="#2E3547"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="zamac" x1={0} y1={0} x2={1} y2={1}>
                    <stop offset="0%" stopColor="#C0C0C0"></stop>
                    <stop offset="50%" stopColor="#E8E8E8"></stop>
                    <stop offset="100%" stopColor="#A0A0A0"></stop>
                  </linearGradient>
                  {" "}
                  <linearGradient id="hthi" x1={0} y1={0} x2={1} y2={0}>
                    <stop offset="0%" stopColor="rgba(255,255,255,0.25)"></stop>
                    <stop offset="100%" stopColor="rgba(255,255,255,0)"></stop>
                  </linearGradient>
                </defs>
                {" "}
                {" "}
                <path d="M14,34 Q10,44 10,56 L10,104 Q10,112 18,112 L62,112 Q70,112 70,104 L70,56 Q70,44 66,34 Z" fill="url(#ht1)"></path>
                {" "}
                {" "}
                <line x1={22} y1={36} x2={20} y2={110} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}></line>
                {" "}
                <line x1={33} y1={34} x2={31} y2={112} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}></line>
                {" "}
                <line x1={44} y1={33} x2={44} y2={112} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}></line>
                {" "}
                <line x1={55} y1={34} x2={57} y2={112} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}></line>
                {" "}
                <line x1={66} y1={36} x2={68} y2={110} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5}></line>
                {" "}
                {" "}
                <path d="M14,40 Q11,60 11,90 L14,110" stroke="url(#hthi)" strokeWidth={4} fill="none"></path>
                {" "}
                {" "}
                <rect x={16} y={58} width={48} height={34} rx={2} fill="rgba(255,255,255,0.08)" stroke="rgba(139,163,204,0.3)" strokeWidth=".5"></rect>
                {" "}
                <text x={40} y={71} textAnchor="middle" fontSize="6" fill="#D6E0F2" fontFamily="'Playfair Display', Georgia, serif" fontStyle="italic">AMORIST</text>
                {" "}
                <line x1={20} y1={75} x2={60} y2={75} stroke="rgba(139,163,204,0.4)" strokeWidth=".5"></line>
                {" "}
                <text x={40} y={84} textAnchor="middle" fontSize="5" fill="#B9C8E3" fontFamily="'Playfair Display', Georgia, serif">EAU DE PARFUM</text>
                {" "}
                <text x={40} y={91} textAnchor="middle" fontSize="4.5" fill="#4C73B3" fontFamily="'Playfair Display', Georgia, serif">100ml</text>
                {" "}
                {" "}
                <rect x={10} y={104} width={60} height={6} rx={0} fill="#2E3547" opacity=".5"></rect>
                {" "}
                {" "}
                <path d="M14,34 Q16,20 22,16 L58,16 Q64,20 66,34 Z" fill="#163C7A"></path>
                {" "}
                {" "}
                <rect x={28} y={10} width={24} height={8} rx={2} fill="#4C1D95"></rect>
                {" "}
                {" "}
                <rect x={22} y={2} width={36} height={10} rx={2} fill="url(#zamac)" stroke="#B0B0B0" strokeWidth=".5"></rect>
                {" "}
                {" "}
                <line x1={28} y1={4} x2={28} y2={10} stroke="rgba(0,0,0,0.15)" strokeWidth=".8"></line>
                {" "}
                <line x1={34} y1={4} x2={34} y2={10} stroke="rgba(0,0,0,0.15)" strokeWidth=".8"></line>
                {" "}
                <line x1={46} y1={4} x2={46} y2={10} stroke="rgba(0,0,0,0.15)" strokeWidth=".8"></line>
                {" "}
                <line x1={52} y1={4} x2={52} y2={10} stroke="rgba(0,0,0,0.15)" strokeWidth=".8"></line>
                {" "}
                <text x={40} y={122} textAnchor="middle" fontSize="8" fill="#B9C8E3" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">100ml</text>
              </svg>
            </div>
            <div className="ptier-price">₹1,499</div>
            <div className="ptier-name" style={{ color: 'var(--p3)' }}>100ml Glass Bottle</div>
            <div className="ptier-role-lbl">Margin Driver</div>
            <div className="ptier-desc">
              Premium Zamac magnetic cap. Art Deco fluted glass. Highest absolute gross profit per unit in
              the portfolio.
            </div>
          </div>
        </div>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div className="card-title">MRP Step-Down Price Normalization — 6-Month Transition</div>
          <div style={{ position: 'relative', height: '200px' }}>
            <PriceChartChart />
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '10px', color: 'var(--muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '18px', height: '2px', background: '#1E4E9C', display: 'inline-block' }}></span>
              Target MRP
            </span>
            {" "}
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span style={{ width: '18px', height: '2px', background: '#2E7D4F', display: 'inline-block' }}></span>
              Effective Selling Price
            </span>
          </div>
          <div className="hbox hbox-purple" style={{ fontSize: '11px' }}>
            By Month 6, MRP = Selling Price = ₹1,499. Zero discounting. The brand communicates genuine value
            rather than training buyers to wait for markdowns.
          </div>
        </div>
        <div className="card-title">Value-Led Merchandising — Gift With Purchase Tier Structure</div>
        <div className="g3 mt1">
          <div className="gwp gwp-1">
            <div className="badge badge-green">Tier 1 • Entry</div>
            <div className="gwp-name">Aromatic Refresh Wipes</div>
            <div className="gwp-range">Cart ₹1,000–₹2,000</div>
            <div className="gwp-gift">10-piece scented wipe pack</div>
            <div className="gwp-desc">
              Very low COGS. Keeps Amorist scent in the consumer’s surroundings. Passive brand recall
              reinforcement.
            </div>
            <div className="gwp-chips">
              <span className="gwp-chip">COGS: Very Low</span>
              <span className="gwp-chip">Perceived: Medium</span>
            </div>
          </div>
          <div className="gwp gwp-2">
            <div className="badge" style={{ background: '#DBEAFE', color: '#1E40AF' }}>Tier 2 • Mid-Level</div>
            <div className="gwp-name">Essential Oil Candles</div>
            <div className="gwp-range">Cart ₹2,000–₹3,000</div>
            <div className="gwp-gift">4-piece candle set</div>
            <div className="gwp-desc">
              Low COGS. Keeps Amorist scent in the consumer’s daily home environment. High perceived value
              gift.
            </div>
            <div className="gwp-chips">
              <span className="gwp-chip">COGS: Low</span>
              <span className="gwp-chip">Perceived: High</span>
            </div>
          </div>
          <div className="gwp gwp-3">
            <div className="badge badge-purple">Tier 3 • VIP</div>
            <div className="gwp-name">Vegan Leather Atomizer</div>
            <div className="gwp-range">Cart ₹3,000+</div>
            <div className="gwp-gift">Branded decant case</div>
            <div className="gwp-desc">
              Moderate COGS. Reinforces premium brand positioning at every use. Highest perceived value in
              the GWP stack.
            </div>
            <div className="gwp-chips">
              <span className="gwp-chip">COGS: Moderate</span>
              <span className="gwp-chip">Perceived: Very High</span>
            </div>
          </div>
        </div>
        <div className="hbox hbox-green mt1" style={{ fontSize: '11px' }}>
          Manufacturing a premium cosmetic pouch costs far less than sacrificing 20–30% of top-line revenue
          through discounts, resulting in immediate margin protection and expansion.
        </div>
      </div>
      <hr className="divider" />
      <div id="retention" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Retention &amp; LTV
          </div>
          <h2 className="sec-title">WhatsApp + Gamified Loyalty</h2>
          <p className="sec-subtitle">
            Deploying AI-driven retention loops via India’s most ubiquitous communication channel, turning
            passive buyers into compounding advocates
          </p>
        </div>
        <div className="g2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <div className="card-title">Post-Purchase WhatsApp Automation Engine</div>
            <div className="g3" style={{ marginBottom: '1rem' }}>
              <div className="stat-card">
                <div className="stat-val" style={{ fontSize: '20px' }}>500M+</div>
                <div className="stat-lbl">Active WA users in India</div>
              </div>
              <div className="stat-card">
                <div className="stat-val" style={{ fontSize: '20px' }}>85–90%</div>
                <div className="stat-lbl">Message open rate</div>
              </div>
              <div className="stat-card">
                <div className="stat-val" style={{ fontSize: '20px' }}>3–4×</div>
                <div className="stat-lbl">Higher CTR vs email</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              <div className="journey-step js-onboard">
                <div className="js-when" style={{ color: '#15803D' }}>T+1 Day • Onboarding &amp; Excitement</div>
                <div className="js-title">Personalized welcome + micro-video</div>
                <div className="js-detail">
                  Unboxing Zamac bottle + optimal application guide specifically for Indian weather and skin
                </div>
              </div>
              <div className="journey-step js-edu">
                <div className="js-when" style={{ color: '#1E40AF' }}>T+7 Days • Value-Add &amp; Education</div>
                <div className="js-title">Scent stacking introduction</div>
                <div className="js-detail">
                  AI references purchased perfume and suggests a complementary 15ml note with one-click
                  purchase link
                </div>
              </div>
              <div className="journey-step js-sentiment">
                <div className="js-when" style={{ color: '#1E4E9C' }}>T+14 Days • Sentiment Analysis</div>
                <div className="js-title">Interactive quick-reply poll</div>
                <div className="js-detail">
                  Positive → review request + referral code. Negative → instant human agent routing for
                  service recovery
                </div>
              </div>
              <div className="journey-step js-refill">
                <div className="js-when" style={{ color: '#92400E' }}>T+30–45 Days • Predictive Replenishment</div>
                <div className="js-title">Consumption modelling trigger</div>
                <div className="js-detail">
                  AI predicts when bottle is nearing empty. Automated nudge with one-tap checkout for
                  immediate repurchase
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Channel Performance Comparison</div>
            <div style={{ position: 'relative', height: '200px', marginBottom: '1rem' }}>
              <ChannelChartChart />
            </div>
            <div style={{ display: 'flex', gap: '16px', fontSize: '10px', color: 'var(--muted)', marginBottom: '1rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#1E4E9C', borderRadius: '2px', display: 'inline-block' }}></span>
                Open Rate
              </span>
              {" "}
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#2E7D4F', borderRadius: '2px', display: 'inline-block' }}></span>
                Click-Through Rate
              </span>
            </div>
            <div style={{ fontSize: '11px', background: 'var(--p5)', border: '1px solid var(--border2)', borderRadius: '8px', padding: '10px 12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '4px', fontSize: '10px', fontWeight: '600', color: 'var(--p1)', marginBottom: '4px' }}>
                <span>Channel</span>
                <span>Open</span>
                <span>CTR</span>
                <span>Conversion</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '4px', fontSize: '10px', color: 'var(--muted)', padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>WhatsApp</span>
                <span>85–90%</span>
                <span>25–35%</span>
                <span>8–12%</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '4px', fontSize: '10px', color: 'var(--muted)', padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>Email</span>
                <span>18–22%</span>
                <span>2–4%</span>
                <span>1–3%</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '4px', fontSize: '10px', color: 'var(--muted)', padding: '4px 0' }}>
                <span style={{ fontWeight: '600', color: 'var(--text)' }}>Paid Ads</span>
                <span>N/A</span>
                <span>1–2%</span>
                <span>2–4%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '.75rem', flexWrap: 'wrap' }}>
            <div className="card-title" style={{ marginBottom: '0' }}>Gamified Loyalty — “The Amorist Inner Sanctum”</div>
            <div className="framework-tag ft-bps">📚 Behavioural Psychology: Variable Reward Theory</div>
          </div>
          <div style={{ background: 'var(--p5)', border: '1px solid var(--border2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', fontSize: '12px', lineHeight: '1.6' }}>
            <strong style={{ color: 'var(--p1)' }}>67%</strong>
            {" "}
            of Gen Z feel lonely and crave connection (McKinsey, 2023). A purpose-driven community loyalty
            program
            {" "}
            <em>is</em>
            {" "}
            the competitive moat. As members ascend tiers, rewards shift from monetary discounts to
            exclusive non-monetary soft benefits, fostering emotional connection without margin sacrifice.
            This is grounded in
            {" "}
            <strong>Variable Reward Theory</strong>
            {" "}
            (Skinner, 1938): unpredictable, non-monetary rewards drive stronger habit formation than
            predictable discounts.
          </div>
          <div className="g3" style={{ marginBottom: '1rem' }}>
            <div className="loyalty-tier lt-explorer">
              <div className="lt-tier-name">Explorer</div>
              <div className="lt-tier-sub">Entry • 0–2,999 pts • ₹1 = 1pt</div>
              <ul className="lt-perks">
                <li className="lt-perk">Welcome bonus points on sign-up</li>
                <li className="lt-perk">Points on every purchase</li>
                <li className="lt-perk">Monthly scent inspiration newsletter</li>
              </ul>
            </div>
            <div className="loyalty-tier lt-collector">
              <div className="lt-tier-name">Collector</div>
              <div className="lt-tier-sub">Mid • 3,000–5,000 pts • ₹1 = 1pt</div>
              <ul className="lt-perks">
                <li className="lt-perk">Free shipping on all orders</li>
                <li className="lt-perk">VIP customer service line</li>
                <li className="lt-perk">Bonus points on reviews &amp; UGC posts</li>
              </ul>
            </div>
            <div className="loyalty-tier lt-curator">
              <div className="lt-tier-name">Curator</div>
              <div className="lt-tier-sub">Elite • 5,000+ pts • ₹1 = 1pt</div>
              <ul className="lt-perks">
                <li className="lt-perk">Dedicated VIP customer service</li>
                <li className="lt-perk">Birthday exclusive scent gift</li>
                <li className="lt-perk">Early access to seasonal launches</li>
              </ul>
            </div>
          </div>
          <div style={{ background: 'var(--p5)', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border2)' }}>
            <div style={{ background: 'var(--deep)', padding: '8px 14px', display: 'grid', gridTemplateColumns: '130px 1fr 140px 160px', fontSize: '10px', fontWeight: '600', color: 'rgba(139,163,204,0.9)', letterSpacing: '.04em', gap: '8px' }}>
              <span>MECHANIC</span>
              <span>TRIGGER</span>
              <span>REWARD</span>
              <span>PSYCHOLOGY</span>
            </div>
            <div style={{ padding: '8px 14px', display: 'grid', gridTemplateColumns: '130px 1fr 140px 160px', fontSize: '11px', gap: '8px', borderBottom: '1px solid var(--border)', alignItems: 'start' }}>
              <span style={{ fontWeight: '600', color: 'var(--p1)' }}>Scent Quest</span>
              <span style={{ color: 'var(--muted)' }}>Submit detailed olfactory review</span>
              <span style={{ color: 'var(--text)' }}>200 bonus points</span>
              <span style={{ color: 'var(--muted)' }}>Achievement + community validation</span>
            </div>
            <div style={{ padding: '8px 14px', display: 'grid', gridTemplateColumns: '130px 1fr 140px 160px', fontSize: '11px', gap: '8px', borderBottom: '1px solid var(--border)', alignItems: 'start' }}>
              <span style={{ fontWeight: '600', color: 'var(--p1)' }}>UGC Content</span>
              <span style={{ color: 'var(--muted)' }}>Post review on Instagram</span>
              <span style={{ color: 'var(--text)' }}>300 bonus points</span>
              <span style={{ color: 'var(--muted)' }}>Social identity + status signaling</span>
            </div>
            <div style={{ padding: '8px 14px', display: 'grid', gridTemplateColumns: '130px 1fr 140px 160px', fontSize: '11px', gap: '8px', alignItems: 'start' }}>
              <span style={{ fontWeight: '600', color: 'var(--p1)' }}>Referral Unlock</span>
              <span style={{ color: 'var(--muted)' }}>Friend makes their first purchase</span>
              <span style={{ color: 'var(--text)' }}>500 pts + 10% off</span>
              <span style={{ color: 'var(--muted)' }}>Community belonging + advocacy</span>
            </div>
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="channels" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Channel Strategy
          </div>
          <h2 className="sec-title">Phased Channel Expansion Roadmap</h2>
          <p className="sec-subtitle">Disciplined multi-channel approach avoiding margin dilution and inter-channel conflict</p>
        </div>
        <div className="g3" style={{ marginBottom: '1.5rem' }}>
          <div className="phase" style={{ borderLeftColor: 'var(--p1)' }}>
            <div className="phase-num" style={{ color: 'var(--p1)' }}>Phase 1</div>
            <div className="phase-title">D2C &amp; Marketplace Selectivity</div>
            <div className="phase-months">Months 1–12</div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              D2C Storefront as margin anchor at ~65% gross margin
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              Nykaa, Amazon, Flipkart for Tier 2–3 acquisition
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              D2C-exclusive: full loyalty points, GWP tiers, personalized profiling
            </div>
            <div style={{ marginTop: '.75rem' }}>
              <span className="badge badge-purple">Primary focus</span>
            </div>
          </div>
          <div className="phase" style={{ borderLeftColor: 'var(--p2)' }}>
            <div className="phase-num" style={{ color: 'var(--p2)' }}>Phase 2</div>
            <div className="phase-title">Q-Commerce Integration</div>
            <div className="phase-months">Months 13–24</div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              Blinkit, Zepto, Swiggy Instamart for impulse &amp; gifting
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              50ml bridge + premium gift sets for metro hubs
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              Delhi-NCR, Mumbai, Bengaluru — first 3 metros
            </div>
            <div style={{ marginTop: '.75rem' }}>
              <span className="badge" style={{ background: '#E8EEF9', color: '#6D28D9' }}>10–25% urban revenue</span>
            </div>
          </div>
          <div className="phase" style={{ borderLeftColor: 'var(--p3)' }}>
            <div className="phase-num" style={{ color: 'var(--p3)' }}>Phase 3</div>
            <div className="phase-title">Offline Phygital Discovery</div>
            <div className="phase-months">Months 25–36</div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              DLF Mall of India, Phoenix Marketcity, Select Citywalk
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              ₹5–10L setup CAPEX vs traditional store costs
            </div>
            <div className="phase-item">
              <span className="phase-item-arrow">→</span>
              Scent profiling, physical refill stations, QR loyalty onboarding
            </div>
            <div style={{ marginTop: '.75rem' }}>
              <span className="badge badge-green">Lowest blended CAC</span>
            </div>
          </div>
        </div>
        <div className="g2">
          <div className="card">
            <div className="card-title">Year 3 Revenue Mix Target</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ position: 'relative', width: '180px', height: '180px', flexShrink: '0' }}>
                <MixChartChart />
              </div>
              <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '12px', height: '12px', background: '#1E4E9C', borderRadius: '2px', flexShrink: '0' }}></div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>D2C Direct — 50%</div>
                    <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Highest margin • full loyalty data • GWP tiers</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '12px', height: '12px', background: '#4C73B3', borderRadius: '2px', flexShrink: '0' }}></div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>Marketplace / Q-Commerce — 30%</div>
                    <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Acquisition funnel • Tier 2–3 reach • impulse gifting</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '12px', height: '12px', background: '#D6E0F2', borderRadius: '2px', flexShrink: '0' }}></div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>Offline Retail — 20%</div>
                    <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Premium kiosks • sensory trial • trust signal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-title">Channel Conflict Prevention</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ padding: '10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--p1)' }}>D2C Exclusive Benefits</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>Full loyalty points • Personalized scent profiling • GWP tier rewards • Rebate programs</div>
              </div>
              <div style={{ padding: '10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--p1)' }}>Marketplace Role</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                  Top-of-funnel acquisition • Tier 2–3 geographic reach • Trust-based conversion •
                  Differentiated catalog (no exclusive bundles)
                </div>
              </div>
              <div style={{ padding: '10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--p1)' }}>Q-Commerce Role</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                  Impulse purchase occasions • Last-minute gifting • Quick replenishment for existing
                  customers
                </div>
              </div>
              <div style={{ padding: '10px', background: 'var(--p5)', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--p1)' }}>Kiosk Strategy</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                  80–150 sq.ft. • ₹40K–2.5L monthly rent • Highest conversion channel • Bridge to digital
                  loyalty via QR
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="financials" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Financial Projections
          </div>
          <h2 className="sec-title">Current State vs. Year 3 Target</h2>
          <p className="sec-subtitle">Systemic transformation from structural vulnerability to robust profitability</p>
        </div>
        <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div style={{ overflowX: "auto" }}>
            <table className="fin-tbl">
            <thead>
              <tr>
                <th>Strategic Metric</th>
                <th>Current State (Discount Model)</th>
                <th>Year 3 Target (Value-Led)</th>
                <th>Strategic Driver</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="fin-metric">Realized Selling Price (100ml)</td>
                <td className="fin-current">₹1,249</td>
                <td className="fin-target">₹1,499</td>
                <td className="fin-driver">Elimination of flat discounts; premium positioning</td>
              </tr>
              <tr>
                <td className="fin-metric">Average Order Value</td>
                <td className="fin-current">₹750</td>
                <td className="fin-target">₹1,100</td>
                <td className="fin-driver">Regimen bundles, 50ml bridge, ₹899 Discovery rebate</td>
              </tr>
              <tr>
                <td className="fin-metric">Gross Margin %</td>
                <td className="fin-current">70%</td>
                <td className="fin-target">75%</td>
                <td className="fin-driver">Higher RSP, refill pouches reduce COGS</td>
              </tr>
              <tr>
                <td className="fin-metric">Blended CAC</td>
                <td className="fin-current">₹550</td>
                <td className="fin-target">₹500</td>
                <td className="fin-driver">Offline kiosks + organic referrals</td>
              </tr>
              <tr>
                <td className="fin-metric">Avg. Customer Retention</td>
                <td className="fin-current">2.5 years</td>
                <td className="fin-target">3.5 years</td>
                <td className="fin-driver">Gamified loyalty + predictive refill triggers</td>
              </tr>
              <tr>
                <td className="fin-metric">Customer Lifetime Value</td>
                <td className="fin-current">~₹820</td>
                <td className="fin-target">₹1,925</td>
                <td className="fin-driver">Multi-year refill + scent wardrobe journey</td>
              </tr>
              <tr>
                <td className="fin-metric" style={{ color: 'var(--dark)', fontSize: '13px' }}>LTV:CAC Ratio</td>
                <td className="fin-current" style={{ fontSize: '16px', fontWeight: '700' }}>1.49:1</td>
                <td className="fin-target" style={{ fontSize: '16px' }}>3.85:1</td>
                <td className="fin-driver">Compounding retention + efficient acquisition</td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>
        <div className="g2">
          <div className="card">
            <div className="card-title">Key Financial Metrics — Current vs. Year 3</div>
            <div style={{ position: 'relative', height: '250px' }}>
              <FinChartChart />
            </div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '10px', color: 'var(--muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#1E4E9C', borderRadius: '2px', display: 'inline-block' }}></span>
                Current
              </span>
              {" "}
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', background: '#2E7D4F', borderRadius: '2px', display: 'inline-block' }}></span>
                Year 3 Target
              </span>
            </div>
          </div>
          <div className="card">
            <div className="card-title">The Compounding Effect</div>
            <div className="g2" style={{ marginBottom: '1rem' }}>
              <div className="compound-box">
                <div className="cb-label">LTV:CAC Ratio</div>
                <div className="cb-from">1.49:1</div>
                <div className="cb-arrow">↓</div>
                <div className="cb-to">3.85:1</div>
              </div>
              <div className="compound-box">
                <div className="cb-label">AOV Growth</div>
                <div className="cb-from">₹750</div>
                <div className="cb-arrow">↓</div>
                <div className="cb-to">₹1,100</div>
              </div>
              <div className="compound-box">
                <div className="cb-label">EBITDA %</div>
                <div className="cb-from">35%</div>
                <div className="cb-arrow">↓</div>
                <div className="cb-to">40%</div>
              </div>
              <div className="compound-box">
                <div className="cb-label">Gross Margin</div>
                <div className="cb-from">70%</div>
                <div className="cb-arrow">↓</div>
                <div className="cb-to">75%</div>
              </div>
            </div>
            <div className="hbox hbox-green" style={{ fontSize: '11px' }}>
              <strong>North Star Metric: LTV:CAC Ratio.</strong>
              {" "}
              This single metric captures whether Amorist is building a defensible, profitable brand or
              simply burning capital to simulate growth. Everything else is a lever toward this number.
            </div>
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="gtm" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Go-To-Market Strategy
          </div>
          <h2 className="sec-title">Phased Activation Roadmap</h2>
          <p className="sec-subtitle">
            Experiential + digital activation, transitioning from online-only to omnichannel brand over 36
            months
          </p>
        </div>
        <div className="g2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <div className="badge badge-purple" style={{ marginBottom: '.75rem' }}>Pillar 1 • Experiential Activation</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '.75rem' }}>Aura Music Festival Activation</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px', color: 'var(--muted)' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: 'var(--p1)', flexShrink: '0' }}>♫</span>
                Every attendee samples the bestseller fragrance. Scent-embedded band merchandise + QR codes
                linking to D2C storefront.
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: 'var(--p1)', flexShrink: '0' }}>◯</span>
                Perfume-bottle-attire mascot creates organic brand recall and press coverage at scale.
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', marginTop: '.75rem', paddingTop: '.75rem' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text)', marginBottom: '.4rem' }}>Tiered GWP at Events</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.6' }}>
                ₹1,000–2,000: Refresh Wipes • ₹2,000–3,000: Essential Oil Candles • ₹3,000+: Vegan Leather
                Atomiser Case
              </div>
            </div>
          </div>
          <div className="card">
            <div className="badge badge-purple" style={{ marginBottom: '.75rem' }}>Pillar 2 • Digital &amp; Content</div>
            <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '.75rem' }}>4-Part Mini-Documentary Series</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '12px', color: 'var(--muted)' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: 'var(--p1)', flexShrink: '0' }}>▶</span>
                4-part concept-of-fragrances documentary. “Relive the Scent” recaps within 24 hours of
                events.
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ color: 'var(--p1)', flexShrink: '0' }}>◆</span>
                Distribution: YouTube + Facebook + Instagram. WhatsApp lifecycle automation at 85–90% open
                rate.
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', marginTop: '.75rem', paddingTop: '.75rem' }}>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text)', marginBottom: '.4rem' }}>Future Pipeline Ideas</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.6' }}>
                <strong>Metro Scent Pods:</strong>
                {" "}
                Branded aroma-diffusion pods at Delhi/Mumbai stations. ₹2–3/spray via QR. 4M daily commuters
                as trial prospects.
                <br />
                <strong>Brand Ambassador × Character Edition:</strong>
                {" "}
                “Wear what [character] wears.”
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">Milestone Timeline — 36-Month North Star Progression</div>
          <div className="tl mt1">
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div>
                <div className="tl-when">Month 6</div>
                <div className="tl-what">CM2 turns positive for the first time</div>
                <div className="tl-detail">
                  Contribution Margin 2 goes positive. The business stops burning cash on every first order.
                  Discount death spiral officially broken.
                </div>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div>
                <div className="tl-when">Month 12</div>
                <div className="tl-what">AOV crosses ₹1,500 • First kiosk location selected</div>
                <div className="tl-detail">
                  Average order value milestone achieved. First premium mall kiosk location finalized and
                  lease signed for Phase 3 expansion.
                </div>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div>
                <div className="tl-when">Month 18</div>
                <div className="tl-what">RPR crosses 30% • New loyalty perks live</div>
                <div className="tl-detail">
                  Repeat purchase rate crosses 30%. Collector and Curator tier perks fully launched. Inner
                  Sanctum active and growing.
                </div>
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-dot"></div>
              <div>
                <div className="tl-when">Month 24</div>
                <div className="tl-what">LTV:CAC crosses 2:1 • First kiosk open • Q-commerce live</div>
                <div className="tl-detail">
                  First physical retail kiosk operational in premium mall. Q-commerce channels fully
                  activated across Delhi-NCR, Mumbai, Bengaluru.
                </div>
              </div>
            </div>
            <div className="tl-item" style={{ marginBottom: '0' }}>
              <div className="tl-dot tl-dot-final"></div>
              <div>
                <div className="tl-when" style={{ color: 'var(--green)' }}>Month 36</div>
                <div className="tl-what">LTV:CAC = 3.5:1 • Net profitable • 4+ kiosks live</div>
                <div className="tl-detail">
                  ₹4,500+ LTV achieved. 4+ kiosks nationwide. Net profitable business. International
                  licensing actively explored.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div id="risks" className="section">
        <div className="sec-header">
          <div className="sec-eyebrow">
            <div className="sec-eyebrow-line"></div>
            Risk &amp; Mitigation
          </div>
          <h2 className="sec-title">Navigating the Pivot</h2>
          <p className="sec-subtitle">
            Safeguarding brand equity and retention during the transition to a value-led model through
            calculated trade-offs
          </p>
        </div>
        <div className="risk-panel">
          <div className="risk-panel-header">
            <div className="rph-col rph-risk">⚠ Risk Identified</div>
            <div className="rph-mid"></div>
            <div className="rph-col rph-mit">✓ Mitigation Strategy</div>
          </div>
          <div className="risk-panel-body">
            <div className="rpb-risk">
              <div className="risk-num">Risk 01</div>
              <div className="risk-heading">High Entry Price Barrier</div>
              <div className="risk-detail">
                Transitioning from an accessible ₹249 standalone 15ml to an ₹899 Discovery Set creates a
                steeper financial barrier for new customer acquisition. Cold traffic may not convert at the
                higher entry point.
              </div>
              <span className="risk-tag risk-tag-r">Acquisition Risk</span>
            </div>
            <div className="rpb-mid">→</div>
            <div className="rpb-mit">
              <div className="risk-num">Strategy 01</div>
              <div className="risk-heading">AI Chatbot + Tier 1 GWP Code</div>
              <div className="risk-detail">
                Drive traffic to an AI chatbot that recommends fragrance profiles based on user lifestyle.
                Upon completion, users receive a unique code for a Tier 1 GWP (Aromatic Refresh Wipes) to
                redeem with their first purchase. Reduces friction while preserving value framing.
              </div>
              <span className="risk-tag risk-tag-m">Targeted Incentive</span>
            </div>
          </div>
        </div>
        <div className="risk-panel">
          <div className="risk-panel-header">
            <div className="rph-col rph-risk">⚠ Risk Identified</div>
            <div className="rph-mid"></div>
            <div className="rph-col rph-mit">✓ Mitigation Strategy</div>
          </div>
          <div className="risk-panel-body">
            <div className="rpb-risk">
              <div className="risk-num">Risk 02</div>
              <div className="risk-heading">Sales Decline from Discount Removal</div>
              <div className="risk-detail">
                Removing perpetual 50% markdowns may alienate price-sensitive cohorts who formed the primary
                customer base. Short-term revenue impact is expected and will be significant, creating
                pressure to revert to the old model.
              </div>
              <span className="risk-tag risk-tag-r">Revenue Risk</span>
            </div>
            <div className="rpb-mid">→</div>
            <div className="rpb-mit">
              <div className="risk-num">Strategy 02</div>
              <div className="risk-heading">Calculated Trade-Off: This is the Point</div>
              <div className="risk-detail">
                The short-term sales decline is intentional. Eliminating the Discount Death Spiral means
                deliberately shedding low-retention, price-sensitive buyers in favour of a value-led cohort.
                Existing customers receive complimentary sidecar vials with every 100ml Hero purchase to
                maintain Affective Loyalty (Oliver Stage 2) during the transition.
              </div>
              <span className="risk-tag risk-tag-m">Deliberate Trade-Off</span>
            </div>
          </div>
        </div>
        <div className="risk-panel">
          <div className="risk-panel-header">
            <div className="rph-col rph-risk">⚠ Risk Identified</div>
            <div className="rph-mid"></div>
            <div className="rph-col rph-mit">✓ Mitigation Strategy</div>
          </div>
          <div className="risk-panel-body">
            <div className="rpb-risk">
              <div className="risk-num">Risk 03</div>
              <div className="risk-heading">Format Cannibalization</div>
              <div className="risk-detail">
                Consumers may perpetually repurchase the ₹849 50ml bridge format instead of upgrading to the
                ₹1,499 100ml Hero tier, permanently anchoring in the lower-margin format and suppressing the
                portfolio’s AOV ceiling.
              </div>
              <span className="risk-tag risk-tag-r">Portfolio Risk</span>
            </div>
            <div className="rpb-mid">→</div>
            <div className="rpb-mit">
              <div className="risk-num">Strategy 03</div>
              <div className="risk-heading">Scent Collector Bonus via Inner Sanctum</div>
              <div className="risk-detail">
                The Inner Sanctum loyalty program rewards portfolio depth. A “Scent Collector” mechanic
                awards 500 bonus points for every new fragrance purchased in the 100ml Hero format, creating
                strong gamified incentives to upgrade. This applies Variable Reward Theory (Skinner) to push
                consumers up the value ladder without discounting.
              </div>
              <span className="risk-tag risk-tag-m">Gamified Incentive</span>
            </div>
          </div>
        </div>
      </div>
      <footer>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '.75rem' }}>
          <svg width={40} height={40} viewBox="0 0 40 40">
            <circle cx={20} cy={20} r={18} fill="none" stroke="#4C73B3" strokeWidth={1.5}></circle>
            {" "}
            <path d="M20 10 Q26 15 20 20 Q14 25 20 30" stroke="#4C73B3" strokeWidth={2} fill="none" strokeLinecap="round"></path>
          </svg>
        </div>
        <div className="footer-brand">Amorist Perfumes</div>
        <div className="footer-sub">
          <strong style={{ color: '#B9C8E3' }}>IIT Kharagpur General Championship Case Study 2026</strong>
          {" "}
          <span className="footer-sep">·</span>
          {" "}
          Meghnad Saha Hall of Residence
          {" "}
          <span className="footer-sep">·</span>
          {" "}
          3-Year Strategic Roadmap
          <br />
          Market Research → Problem Diagnosis → Brand Building → Portfolio → Retention → Channels →
          Financials → GTM → Risk &amp; Mitigation
        </div>
      </footer>
    </ProjectPage>
  )
}
