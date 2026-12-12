import { ProjectPage } from "../project-page"
import { BenchmarkChartChart, BfeChartChart, BottleneckChartChart, CorrChartChart, DegreeChartChart, FactorDistChart, HitRateChartChart, HourlyFactorChart, MaeDeltaChartChart, OsrmActualChart, RouteChartChart, RouteFactorChartChart, ScatterChartChart, StateChartChart, TrainingChartChart } from "./charts"
import { NetworkCanvas } from "./client"
import "./gnn.css"

export const gnnMeta = {
  title: "Graph-Based ETA Prediction | Delhivery Network Intelligence",
  description: "Built a graph attention model to predict Delhivery delivery delays across a 1,639-hub logistics network.",
}

export function GnnPage() {
  return (
    <ProjectPage accent="#1F4E79" className="pg-gnn">
      <div className="hero">
        <div className="hero-tag">Machine Learning · Graph Neural Networks · Logistics</div>
        <h1>
          Optimizing Delivery ETAs with
          <br />
          Graph-Based Network Intelligence
        </h1>
        <p>
          Modelling Delhivery&apos;s logistics network as a directed graph of 1,639 facilities and 2,750
          corridors to predict delivery delay factors using a Spatio-Temporal Graph Attention Network.
        </p>
        <div className="hero-cta">
          <a href="https://huggingface.co/spaces/jain-npc/graph-based-ETA-prediction" target="_blank" className="btn btn-primary">🚀 Live Dashboard</a>
          {" "}
          <a href="#overview" className="btn btn-outline">Explore Project ↓</a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="val">38.96%</div>
            <div className="lbl">MAE Improvement over XGBoost</div>
          </div>
          <div className="hero-stat">
            <div className="val">52.57%</div>
            <div className="lbl">Hit Rate at 15% Accuracy</div>
          </div>
          <div className="hero-stat">
            <div className="val">1,639</div>
            <div className="lbl">Logistics Hubs (Nodes)</div>
          </div>
          <div className="hero-stat">
            <div className="val">2,750</div>
            <div className="lbl">Corridors (Edges)</div>
          </div>
        </div>
      </div>
      <section id="overview" className="fade-in">
        <div className="section-tag">Project Overview</div>
        <div className="section-title">Why Standard Routing Engines Fall Short</div>
        <div className="section-sub">
          Delhivery uses OSRM to estimate delivery times. OSRM assumes ideal traffic and shortest paths:
          real-world logistics deviates significantly.
        </div>
        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          <div className="stat-card sc-blue">
            <div className="big">144K</div>
            <div className="small">Raw Trip Segment Records</div>
          </div>
          <div className="stat-card sc-green">
            <div className="big">26K</div>
            <div className="small">Unique Trips After Filtering</div>
          </div>
          <div className="stat-card sc-orange">
            <div className="big">2,616</div>
            <div className="small">SLA Breach Corridors (&gt;20% over OSRM)</div>
          </div>
          <div className="stat-card sc-red">
            <div className="big">21.1%</div>
            <div className="small">Final Model MAPE</div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          <div className="card">
            <h3 style={{ color: 'var(--blue)', marginBottom: '.9rem', fontSize: '1.02rem', fontWeight: '700' }}>The Core Problem</h3>
            <p style={{ fontSize: '.9rem', color: 'var(--mid)', marginBottom: '.7rem' }}>
              OSRM treats every trip as independent. It has no concept of whether a hub is a structural
              chokepoint, whether a corridor has historically run 3× over estimate, or whether Friday
              evenings are consistently worse than Tuesday mornings.
            </p>
            <p style={{ fontSize: '.9rem', color: 'var(--mid)' }}>
              The result: systematic ETA underestimation, missed SLAs, and capacity planning failures that
              cascade across the entire network.
            </p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--blue)', marginBottom: '.9rem', fontSize: '1.02rem', fontWeight: '700' }}>The Graph Approach</h3>
            <p style={{ fontSize: '.9rem', color: 'var(--mid)', marginBottom: '.7rem' }}>
              We model the logistics network as a directed graph
              {" "}
              <strong>G = (V, E)</strong>
              {" "}
              where nodes are facilities and edges are corridors. A Graph Attention Network learns which
              neighbours matter most for predicting delay at any given hub.
            </p>
            <p style={{ fontSize: '.9rem', color: 'var(--mid)' }}>
              This spatial awareness: knowing
              {" "}
              <em>where</em>
              {" "}
              a hub sits in the network, not just its own history: is the primary source of predictive gain
              over tabular baselines.
            </p>
          </div>
        </div>
        <div>
          <h3 style={{ color: 'var(--blue)', marginBottom: '1.3rem', fontSize: '.95rem', fontWeight: '700' }}>End-to-End Pipeline</h3>
          <div className="pipeline">
            <div className="pipe-step">
              <div className="pipe-icon">📦</div>
              <div className="pipe-label">Raw Data</div>
              <div className="pipe-desc">144K trip segments, 24 fields</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-icon">🧹</div>
              <div className="pipe-label">EDA &amp; Cleaning</div>
              <div className="pipe-desc">Dedup, imputation, filter</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-icon">⚙️</div>
              <div className="pipe-label">Feature Eng.</div>
              <div className="pipe-desc">Cyclic time, BFE</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-icon">🕸️</div>
              <div className="pipe-label">Graph Build</div>
              <div className="pipe-desc">1,639 nodes, 2,750 edges</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-icon">🧠</div>
              <div className="pipe-label">ST-GAT Train</div>
              <div className="pipe-desc">GATv2 + residuals, 200 epochs</div>
            </div>
            <div className="pipe-step">
              <div className="pipe-icon">🚀</div>
              <div className="pipe-label">Deploy</div>
              <div className="pipe-desc">Streamlit · HuggingFace</div>
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="eda" className="fade-in">
        <div className="section-tag">Exploratory Data Analysis</div>
        <div className="section-title">Understanding the Data Before Modelling</div>
        <div className="section-sub">
          Before building any model, we need to understand where OSRM fails, what drives delay, and how the
          network is structured geographically and temporally.
        </div>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-wrap">
            <div className="chart-title">Delivery Factor Distribution</div>
            <div className="chart-sub">
              Factor = Actual Time ÷ OSRM Time. Factor &gt; 1.0 = delayed. Distribution is strongly
              right-skewed: most trips are 1.0–2.5×, but a long tail extends beyond 10×.
            </div>
            <FactorDistChart />
          </div>
          <div className="chart-wrap">
            <div className="chart-title">Route Type: FTL vs Carting</div>
            <div className="chart-sub">
              FTL trips cover longer distances with fewer intermediate stops. Carting trips are shorter,
              higher frequency, but more variable in delay. Both charts use the same 26K trip sample.
            </div>
            <p style={{ fontSize: '.78rem', fontWeight: '600', color: 'var(--blue)', marginBottom: '.4rem' }}>Volume and OSRM Characteristics</p>
            <RouteChartChart />
            <p style={{ fontSize: '.78rem', fontWeight: '600', color: 'var(--blue)', margin: '.9rem 0 .4rem' }}>Delay Factor Distribution</p>
            <RouteFactorChartChart />
          </div>
        </div>
        <div className="chart-wrap" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-title">OSRM vs Actual Time Distribution (Percentiles)</div>
          <div className="chart-sub">
            OSRM consistently underestimates actual delivery time across all percentiles. The gap widens
            sharply at higher percentiles.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginTop: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1', minWidth: '280px' }}>
              <OsrmActualChart height={260} />
            </div>
            <div style={{ width: '310px', flexShrink: '0', display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              <div style={{ padding: '.8rem 1rem', background: '#F8E3E0', borderLeft: '4px solid #B3382C', borderRadius: '0 8px 8px 0' }}>
                <div style={{ fontSize: '.8rem', fontWeight: '700', color: '#8E2A20', marginBottom: '.2rem' }}>P25: Bottom Quarter of Trips</div>
                <p style={{ fontSize: '.77rem', color: '#3A4358', lineHeight: '1.5' }}>OSRM: 18 mins. Actual: 32 mins. Even the fastest quarter of trips run 78% over estimate.</p>
              </div>
              <div style={{ padding: '.8rem 1rem', background: '#FBEFE3', borderLeft: '4px solid #A85F0C', borderRadius: '0 8px 8px 0' }}>
                <div style={{ fontSize: '.8rem', fontWeight: '700', color: '#8A6D12', marginBottom: '.2rem' }}>P50: The Median Trip</div>
                <p style={{ fontSize: '.77rem', color: '#3A4358', lineHeight: '1.5' }}>
                  OSRM: 35 mins. Actual: 68 mins. A typical trip takes nearly twice the estimate, directly
                  causing SLA misses at scale.
                </p>
              </div>
              <div style={{ padding: '.8rem 1rem', background: '#F8E3E0', borderLeft: '4px solid #8E2A20', borderRadius: '0 8px 8px 0' }}>
                <div style={{ fontSize: '.8rem', fontWeight: '700', color: '#8E2A20', marginBottom: '.2rem' }}>P75 and P90: Slow Trips</div>
                <p style={{ fontSize: '.77rem', color: '#3A4358', lineHeight: '1.5' }}>
                  OSRM: 72 and 130 mins. Actual: 145 and 285 mins. Delays compound — late trips get far
                  later than OSRM accounts for.
                </p>
              </div>
              <div style={{ padding: '.8rem 1rem', background: '#E8EEF9', borderLeft: '4px solid #1E4E9C', borderRadius: '0 8px 8px 0' }}>
                <div style={{ fontSize: '.8rem', fontWeight: '700', color: '#163C7A', marginBottom: '.2rem' }}>Why the Model Is Necessary</div>
                <p style={{ fontSize: '.77rem', color: '#3A4358', lineHeight: '1.5' }}>
                  When 50% of trips exceed OSRM by 2x, half your deliveries miss their SLA window.
                  Predicting the actual factor turns SLA accuracy from a guess into a calculation.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="chart-wrap" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-title">Delay Factor by Departure Hour</div>
          <div className="chart-sub">
            Night departures (10PM–5AM) show systematically higher delay factors. Early morning windows
            (6AM–10AM) are most reliable — a temporal signal the model captures via cyclic encoding.
          </div>
          <HourlyFactorChart height={220} />
        </div>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-wrap">
            <div className="chart-title">Top States by Trip Volume</div>
            <div className="chart-sub">
              Maharashtra, Karnataka, and Gujarat dominate volume. Concentration creates structural
              vulnerability: delays in these states cascade across the network.
            </div>
            <StateChartChart />
          </div>
          <div className="chart-wrap">
            <div className="chart-title">Feature Correlations with Delivery Factor</div>
            <div className="chart-sub">
              OSRM time and distance are weakly correlated with the factor: confirming trip-level features
              alone are insufficient. Graph-level features (median_time_factor, segment_variance) show
              stronger signal.
            </div>
            <CorrChartChart />
          </div>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--blue)', marginBottom: '1rem', fontSize: '.95rem', fontWeight: '700' }}>Key EDA Findings</h3>
          <div className="grid-3">
            <div>
              <div style={{ fontWeight: '700', color: 'var(--blue)', marginBottom: '.35rem', fontSize: '.88rem' }}>⚠️ Severe Right Skew in Factor</div>
              <p style={{ fontSize: '.83rem', color: 'var(--mid)' }}>
                Most trips cluster between 1.2–2.5×, but outliers extend beyond 30×. Extreme cases reflect
                facility breakdowns, route closures, or OSRM miscalibration: not noise. Huber loss was
                chosen specifically for robustness against these outliers.
              </p>
            </div>
            <div>
              <div style={{ fontWeight: '700', color: 'var(--blue)', marginBottom: '.35rem', fontSize: '.88rem' }}>🕐 Real Temporal Signal</div>
              <p style={{ fontSize: '.83rem', color: 'var(--mid)' }}>
                Night departures show consistently higher delay. A simple integer hour encoding would fail
                (23 and 0 appear maximally different when they&apos;re adjacent). This motivated the cyclic
                sine/cosine encoding used in the final model.
              </p>
            </div>
            <div>
              <div style={{ fontWeight: '700', color: 'var(--blue)', marginBottom: '.35rem', fontSize: '.88rem' }}>🗺️ Geographic Concentration Risk</div>
              <p style={{ fontSize: '.83rem', color: 'var(--mid)' }}>
                Maharashtra, Karnataka, and Gujarat account for a disproportionate share of both volume and
                delay incidents. This concentration means hub-level structural analysis: not just trip-level
                features: is essential for meaningful SLA management.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="graph" className="fade-in">
        <div className="section-tag">Graph Construction</div>
        <div className="section-title">Building the Logistics Network Graph</div>
        <div className="section-sub">
          The logistics network is modelled as a directed weighted graph G = (V, E): facilities as nodes,
          corridors as edges: capturing spatial dependencies that tabular models completely ignore.
        </div>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div>
            <div className="card" style={{ marginBottom: '1rem' }}>
              <h3 style={{ color: 'var(--blue)', marginBottom: '.8rem', fontSize: '.92rem', fontWeight: '700' }}>📍 Node Features (per facility): dim: 4</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.45rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Source Degree</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Distinct destinations served</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Destination Degree</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Distinct sources feeding in</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Mode Source Factor</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Modal outbound delay ratio</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Mode Dest. Factor</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Modal inbound delay ratio</span>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 style={{ color: 'var(--blue)', marginBottom: '.8rem', fontSize: '.92rem', fontWeight: '700' }}>🛤️ Edge Features (per corridor): dim: 4</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.45rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Mode Distance Factor</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Actual vs OSRM distance ratio</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Mode Time Factor</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Actual vs OSRM time ratio</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Segment Variance</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Delay variance across segments</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', padding: '.4rem .6rem', background: 'var(--bg)', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--muted)' }}>Trip Count</span>
                  <span style={{ fontWeight: '600', color: 'var(--dark)' }}>Historical volume on corridor</span>
                </div>
              </div>
            </div>
          </div>
          <div className="chart-wrap">
            <div className="chart-title">Hub Out-Degree Distribution</div>
            <div className="chart-sub">
              Most hubs serve 1–5 corridors. A small number of high-degree hubs are critical junctions:
              structural bottlenecks whose delays propagate network-wide.
            </div>
            <DegreeChartChart />
          </div>
        </div>
        <div className="chart-wrap" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-title">Interactive Network Visualisation: Top Hubs by Betweenness Centrality</div>
          <div className="chart-sub">
            Node size = betweenness centrality (structural importance). Node colour = delay risk (red =
            high, amber = medium, green = low). Red edges = SLA breach corridors. Hover nodes for details.
          </div>
          <NetworkCanvas />
          <div className="legend-row">
            <div className="legend-item">
              <div className="legend-dot" style={{ background: '#B3382C' }}></div>
              High Risk Hub
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: '#C98A1B' }}></div>
              Medium Risk Hub
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: '#2E7D4F' }}></div>
              Low Risk Hub
            </div>
            <div className="legend-item">
              <div style={{ width: '20px', height: '3px', background: '#B3382C', borderRadius: '2px' }}></div>
              SLA Breach Corridor
            </div>
            <div className="legend-item">
              <div style={{ width: '20px', height: '1px', background: '#555B6E', borderRadius: '2px' }}></div>
              Normal Corridor
            </div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-wrap">
            <div className="chart-title">Top 10 Bottleneck Hubs: Composite Risk Score</div>
            <div className="chart-sub">
              Risk Score = Betweenness Centrality x Source Delay Factor. Structurally critical AND
              operationally slow.
            </div>
            <BottleneckChartChart />
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '.5rem' }}>
            <h4 style={{ color: 'var(--blue)', fontSize: '.88rem', fontWeight: '700', marginBottom: '.3rem' }}>What is Betweenness Centrality?</h4>
            <p style={{ fontSize: '.82rem', color: 'var(--mid)' }}>
              Betweenness centrality measures how often a hub lies on the shortest path between other hubs
              in the network. A hub with high betweenness is a structural junction: many routes pass through
              it. If it slows down, many downstream deliveries slow down too.
            </p>
            <p style={{ fontSize: '.82rem', color: 'var(--mid)' }}>
              The composite risk score multiplies this structural importance by the hub&apos;s actual
              historical delay factor. A hub that is both central AND slow is the highest-priority target
              for intervention.
            </p>
            <div style={{ marginTop: '.5rem', padding: '.8rem', background: 'var(--light)', borderRadius: '8px', fontSize: '.82rem', color: 'var(--blue)', fontWeight: '600' }}>IND712311AAA: betweenness 0.148, delay factor 3.0x: risk score 0.443 (highest in network)</div>
          </div>
        </div>
        <div style={{ marginBottom: '2rem' }}>
          <div className="chart-wrap">
            <div className="chart-title">Betweenness Centrality vs Delay Factor: Hub Risk Quadrant</div>
            <div className="chart-sub">
              Every dot is a logistics hub. The x-axis is structural importance (betweenness centrality);
              the y-axis is operational slowness (delay factor). Together they define four distinct risk
              categories.
            </div>
            <ScatterChartChart height={320} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '.75rem', marginTop: '1.25rem' }}>
              <div style={{ padding: '.85rem 1rem', background: '#F8E3E0', borderTop: '4px solid #B3382C', borderRadius: '8px 8px 0 0' }}>
                <div style={{ fontSize: '.78rem', fontWeight: '700', color: '#B3382C', marginBottom: '.25rem' }}>Top-Right: Critical Priority</div>
                <p style={{ fontSize: '.76rem', color: '#3A4358', lineHeight: '1.5' }}>
                  High betweenness AND high delay. Structurally central and operationally slow. Disruptions
                  here propagate farthest. Highest-priority for investment.
                </p>
              </div>
              <div style={{ padding: '.85rem 1rem', background: '#FBEFE3', borderTop: '4px solid #A85F0C', borderRadius: '8px 8px 0 0' }}>
                <div style={{ fontSize: '.78rem', fontWeight: '700', color: '#A85F0C', marginBottom: '.25rem' }}>Top-Left: Localised Delay</div>
                <p style={{ fontSize: '.76rem', color: '#3A4358', lineHeight: '1.5' }}>
                  High delay, low centrality. Impact is contained to nearby corridors. Operational fixes
                  (staffing, scheduling) work better than infrastructure here.
                </p>
              </div>
              <div style={{ padding: '.85rem 1rem', background: '#E8EEF9', borderTop: '4px solid #1E4E9C', borderRadius: '8px 8px 0 0' }}>
                <div style={{ fontSize: '.78rem', fontWeight: '700', color: '#1E4E9C', marginBottom: '.25rem' }}>Bottom-Right: Latent Risk</div>
                <p style={{ fontSize: '.76rem', color: '#3A4358', lineHeight: '1.5' }}>
                  High centrality, currently low delay. Most fragile category: if delay rises here,
                  network-wide impact follows immediately. Monitor proactively.
                </p>
              </div>
              <div style={{ padding: '.85rem 1rem', background: '#EAF4EE', borderTop: '4px solid #2E7D4F', borderRadius: '8px 8px 0 0' }}>
                <div style={{ fontSize: '.78rem', fontWeight: '700', color: '#2E7D4F', marginBottom: '.25rem' }}>Bottom-Left: Low Risk</div>
                <p style={{ fontSize: '.76rem', color: '#3A4358', lineHeight: '1.5' }}>
                  Low centrality and low delay. Peripheral hubs with limited volume performing close to OSRM
                  estimates. Standard monitoring sufficient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="features" className="fade-in">
        <div className="section-tag">Feature Engineering</div>
        <div className="section-title">Building the Trip-Level Feature Set</div>
        <div className="section-sub">
          Eight features selected through Backward Feature Elimination: each capturing a signal that OSRM
          misses.
        </div>
        <div className="grid-2">
          <div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '.9rem', fontSize: '.92rem', fontWeight: '700' }}>Final Feature Set (post-BFE)</h3>
            <div style={{ marginBottom: '1rem' }}>
              <span className="feat-pill">osrm_time</span>
              <span className="feat-pill">osrm_distance</span>
              {" "}
              <span className="feat-pill">start_day_sin</span>
              <span className="feat-pill">start_day_cos</span>
              {" "}
              <span className="feat-pill">start_hour_sin</span>
              <span className="feat-pill">is_weekend</span>
              {" "}
              <span className="feat-pill">start_month</span>
              <span className="feat-pill">route_type</span>
            </div>
            <p style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '.4rem' }}>Removed by BFE (added noise):</p>
            <div style={{ marginBottom: '1.2rem' }}>
              <span className="feat-pill removed">start_hour_cos</span>
              {" "}
              <span className="feat-pill removed">start_date</span>
              {" "}
              <span className="feat-pill removed">is_night</span>
            </div>
            <div className="card">
              <h4 style={{ fontSize: '.86rem', fontWeight: '700', color: 'var(--blue)', marginBottom: '.6rem' }}>Why Cyclic Encoding?</h4>
              <p style={{ fontSize: '.83rem', color: 'var(--mid)', marginBottom: '.6rem' }}>
                A plain integer hour (0–23) creates a false discontinuity: hour 23 and hour 0 appear
                maximally different, yet they are adjacent in time. Cyclic encoding solves this:
              </p>
              <div className="math-box">hour_sin = sin(2π · hour / 24) day_sin = sin(2π · day / 7) day_cos = cos(2π · day / 7)</div>
              <p style={{ fontSize: '.83rem', color: 'var(--mid)' }}>
                This ensures 11PM and midnight are mathematically close: critical for capturing overnight
                departure delay patterns correctly.
              </p>
            </div>
          </div>
          <div className="chart-wrap">
            <div className="chart-title">Backward Feature Elimination: Test MAE by Feature Count</div>
            <div className="chart-sub">
              BFE iteratively removes the least useful feature. Optimal at 8 features. Adding start_date,
              is_night, start_hour_cos increases test MAE.
            </div>
            <BfeChartChart />
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="models" className="fade-in">
        <div className="section-tag">Model Architecture</div>
        <div className="section-title">From Baselines to Graph Attention Networks</div>
        <div className="section-sub">
          Three GNN architectures developed iteratively, each addressing a specific limitation of the
          previous. Three tabular baselines provide the benchmark floor.
        </div>
        <div style={{ marginBottom: '2rem' }}>
          <div className="iter-card base">
            <span className="iter-badge badge-gray">BASELINES</span>
            <h4 style={{ fontSize: '.92rem', marginBottom: '.35rem' }}>Linear Regression · Random Forest · XGBoost</h4>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Each trip treated as an independent row. No network topology. Best baseline (XGBoost) achieves
              MAE 1.133, MAPE 41.78%, Hit Rate@15% of 29.63%. These establish the floor the graph models
              must beat: and beat convincingly.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ITERATION 1</span>
            <h4 style={{ fontSize: '.92rem', marginBottom: '.35rem' }}>GCN Baseline: Graph Convolutional Network</h4>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              First graph model. Introduces spatial awareness by aggregating neighbour features. Key
              limitation: GCN uses fixed, normalised adjacency weights: it cannot distinguish which
              neighbours matter more. Every neighbouring hub is treated equally regardless of how much
              traffic it contributes or how often it delays.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ITERATION 2</span>
            <h4 style={{ fontSize: '.92rem', marginBottom: '.35rem' }}>ST-GAT with Residual Connections: GATv2Conv</h4>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Replaces GCN with GATv2Conv, which learns attention coefficients α_ij: the model discovers
              which neighbouring hubs carry more predictive signal for a given prediction. A residual skip
              connection (h_out = GAT(h) + Linear(h_in)) preserves raw spatial features through deep
              aggregation, preventing gradient loss and retaining local hub characteristics.
            </p>
          </div>
          <div className="iter-card active">
            <span className="iter-badge badge-green">DEPLOYED: BEST MODEL</span>
            <h4 style={{ fontSize: '.92rem', marginBottom: '.35rem' }}>ST-GAT Iteration 3: Full Architecture with Regularisation</h4>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Two GATv2 layers (4 heads → 1 head), residual skip, MLP prediction head. Dropout 0.3 + L2
              weight decay 1e-4. Trained 200 epochs with Huber loss for outlier robustness. Adam optimiser,
              learning rate 1e-3. Achieves MAE 0.713, MAPE 21.11%, Hit Rate@15% of 52.57%: nearly double
              XGBoost.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ALTERNATIVE ARCHITECTURE</span>
            <h4 style={{ fontSize: '.92rem', marginBottom: '.35rem' }}>Decoupled GAT-LSTM: Parallel Spatial + Temporal Modelling</h4>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Separates spatial modelling (GATv2) from temporal modelling (LSTM). Despite explicit temporal
              sequence learning, underperforms ST-GAT Iteration 3 (MAE 0.789 vs 0.713). Conclusion: for this
              dataset, cyclic feature encoding captures temporal signal better than an LSTM: the sequence is
              too short to benefit from recurrence.
            </p>
          </div>
        </div>
        <div className="grid-2">
          <div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '1rem', fontSize: '.92rem', fontWeight: '700' }}>Deployed Architecture: ST-GAT Iteration 3</h3>
            <div className="arch-block" style={{ background: 'var(--blue)' }}>
              <div className="arch-label">Input</div>
              <div className="arch-detail">Node features (4-dim) · Edge attributes (4-dim) · Trip features (8-dim)</div>
            </div>
            <div style={{ padding: '.3rem 1.2rem', fontSize: '.8rem', color: 'var(--muted)' }}>↓ graph message passing with learned attention</div>
            <div className="arch-block" style={{ background: 'var(--accent)', marginLeft: '1.2rem' }}>
              <div className="arch-label">GATv2Conv Layer 1</div>
              <div className="arch-detail">4 attention heads · concat=True → 64 × 4 = 256 dim</div>
            </div>
            <div style={{ padding: '.3rem 2.4rem', fontSize: '.8rem', color: 'var(--muted)' }}>↓ + skip connection from input (Linear 4→64)</div>
            <div className="arch-block" style={{ background: 'var(--accent)', marginLeft: '1.2rem' }}>
              <div className="arch-label">GATv2Conv Layer 2</div>
              <div className="arch-detail">1 attention head · concat=False → 64 dim · ReLU</div>
            </div>
            <div style={{ padding: '.3rem 1.2rem', fontSize: '.8rem', color: 'var(--muted)' }}>↓ extract src &amp; dst hub embeddings → concat with trip features</div>
            <div className="arch-block" style={{ background: '#1E4E9C', marginLeft: '2.4rem' }}>
              <div className="arch-label">MLP Head</div>
              <div className="arch-detail">
                [h_src ‖ h_dst ‖ trip] (64+64+8=136) → Linear(128) → ReLU → Dropout(0.3) → Linear(64) → ReLU
                → Linear(1)
              </div>
            </div>
            <div style={{ padding: '.3rem 1.2rem', fontSize: '.8rem', color: 'var(--muted)' }}>↓ scalar output</div>
            <div className="arch-block" style={{ background: '#2E7D4F' }}>
              <div className="arch-label">Output: Predicted Delivery Factor</div>
              <div className="arch-detail">Multiply by OSRM time → Predicted ETA in minutes</div>
            </div>
            <div className="card" style={{ marginTop: '1.1rem' }}>
              <h4 style={{ fontSize: '.84rem', fontWeight: '700', color: 'var(--blue)', marginBottom: '.5rem' }}>GATv2 Attention Mechanism</h4>
              <div className="math-box">
                e_ij = a^T · LeakyReLU(W · [h_i ‖ h_j ‖ edge_ij]) α_ij = softmax_j(e_ij) h_out = σ(Σ_j α_ij
                · W·h_j) + Linear(h_in)
              </div>
              <p style={{ fontSize: '.81rem', color: 'var(--mid)', marginTop: '.5rem' }}>
                α_ij tells us how much hub j&apos;s state should influence hub i&apos;s prediction. A hub
                that frequently delays its neighbours gets higher attention weights: the model learns
                network delay propagation patterns automatically.
              </p>
            </div>
          </div>
          <div className="chart-wrap">
            <div className="chart-title">Training Convergence: ST-GAT Iteration 3</div>
            <div className="chart-sub">
              MAE on train and test sets across 200 epochs. Test MAE stabilises around epoch 140 with no
              significant overfitting: the regularisation is working.
            </div>
            <TrainingChartChart />
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="results" className="fade-in">
        <div className="section-tag">Results &amp; Benchmark</div>
        <div className="section-title">The Graph Advantage: Measured, Not Claimed</div>
        <div className="section-sub">
          All models evaluated on a held-out test set. Hit Rate@X% = fraction of predictions within X%
          relative error: the primary business metric for SLA reliability.
        </div>
        <div className="chart-wrap" style={{ marginBottom: '1.5rem' }}>
          <div className="chart-title">Model Comparison: MAE (bars) vs Hit Rate@15% (line)</div>
          <div className="chart-sub">
            Lower MAE is better (left axis). Higher Hit Rate is better (right axis). The jump from XGBoost
            to ST-GAT is dramatic on both metrics simultaneously.
          </div>
          <BenchmarkChartChart />
        </div>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <div style={{ overflowX: "auto" }}>
            <table className="bench-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>MAE ↓</th>
                <th>MAPE (%) ↓</th>
                <th>HR@10% ↑</th>
                <th>HR@15% ↑</th>
                <th>HR@20% ↑</th>
                <th>HR@25% ↑</th>
                <th>HR@50% ↑</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Linear Regression</td>
                <td>1.142</td>
                <td>43.36</td>
                <td>16.57</td>
                <td>24.20</td>
                <td>31.46</td>
                <td>38.29</td>
                <td>66.18</td>
              </tr>
              <tr>
                <td>Random Forest</td>
                <td>1.268</td>
                <td>50.79</td>
                <td>21.27</td>
                <td>29.74</td>
                <td>37.24</td>
                <td>43.86</td>
                <td>67.56</td>
              </tr>
              <tr>
                <td>XGBoost</td>
                <td>1.133</td>
                <td>41.78</td>
                <td>20.00</td>
                <td>29.63</td>
                <td>38.15</td>
                <td>45.88</td>
                <td>72.79</td>
              </tr>
              <tr className="gnn-row">
                <td>
                  ST-GAT (Iteration 3)
                  {" "}
                  <span className="tag-gnn">GNN</span>
                </td>
                <td>0.713</td>
                <td className="best-cell">21.11</td>
                <td className="best-cell">39.02</td>
                <td className="best-cell">52.57</td>
                <td className="best-cell">63.43</td>
                <td className="best-cell">72.13</td>
                <td className="best-cell">91.63</td>
              </tr>
              <tr className="gnn-row">
                <td>
                  ST-GAT (with BFE)
                  {" "}
                  <span className="tag-gnn">GNN</span>
                </td>
                <td className="best-cell">0.692</td>
                <td>21.78</td>
                <td>37.73</td>
                <td>51.97</td>
                <td>63.34</td>
                <td>71.92</td>
                <td>90.93</td>
              </tr>
              <tr className="gnn-row">
                <td>
                  Decoupled GAT-LSTM
                  {" "}
                  <span className="tag-gnn">GNN</span>
                </td>
                <td>0.789</td>
                <td>24.63</td>
                <td>31.67</td>
                <td>44.64</td>
                <td>55.95</td>
                <td>64.68</td>
                <td>88.45</td>
              </tr>
            </tbody>
            </table>
          </div>
          <p style={{ fontSize: '.73rem', color: 'var(--muted)', marginTop: '.4rem' }}>Green cells = best value per column. BFE = Backward Feature Elimination.</p>
        </div>
        <div className="grid-3">
          <div className="chart-wrap">
            <div className="chart-title">Hit Rate at All Thresholds</div>
            <div className="chart-sub">ST-GAT dominates XGBoost at every accuracy threshold</div>
            <HitRateChartChart />
          </div>
          <div className="chart-wrap">
            <div className="chart-title">MAE Reduction vs Baselines (%)</div>
            <div className="chart-sub">Relative improvement of GNN models over each baseline</div>
            <MaeDeltaChartChart />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ textAlign: 'center', padding: '1.4rem', background: 'linear-gradient(135deg,#1F5E38,#2E7D4F)', borderRadius: '10px', color: '#FFF9FA' }}>
              <div style={{ fontSize: '2.6rem', fontWeight: '800' }}>38.96%</div>
              <div style={{ fontSize: '.82rem', opacity: '.85', marginTop: '.2rem' }}>MAE improvement over best baseline (XGBoost)</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1.4rem', background: 'linear-gradient(135deg,#163C7A,#1E4E9C)', borderRadius: '10px', color: '#FFF9FA' }}>
              <div style={{ fontSize: '2.6rem', fontWeight: '800' }}>1.77×</div>
              <div style={{ fontSize: '.82rem', opacity: '.85', marginTop: '.2rem' }}>Better Hit Rate@15% vs XGBoost</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1.4rem', background: 'linear-gradient(135deg,#8A6D12,#A85F0C)', borderRadius: '10px', color: '#FFF9FA' }}>
              <div style={{ fontSize: '2.6rem', fontWeight: '800' }}>91.6%</div>
              <div style={{ fontSize: '.82rem', opacity: '.85', marginTop: '.2rem' }}>ST-GAT Hit Rate@50%: vs 72.8% for XGBoost</div>
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="deployment" className="fade-in">
        <div className="section-tag">Live Deployment</div>
        <div className="section-title">Interactive Dashboard on Hugging Face Spaces</div>
        <div className="section-sub">
          The trained model is deployed as a production-grade Streamlit app, containerised with Docker and
          served on Hugging Face Spaces.
        </div>
        <div className="deploy-card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '3.5rem', flexShrink: '0' }}>🚀</div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '.4rem' }}>Delhivery: Graph-Based ETA &amp; Network Intelligence</h3>
            <p style={{ opacity: '.8', fontSize: '.88rem', lineHeight: '1.6' }}>
              A fully interactive dashboard for real-time ETA prediction, network bottleneck analysis, FTL
              vs Carting strategy simulation, and an auto-generated Network Operations Strategy Memo. Built
              with Streamlit, PyTorch Geometric, Plotly, and NetworkX.
            </p>
            <a href="https://huggingface.co/spaces/jain-npc/graph-based-ETA-prediction" target="_blank" className="deploy-link">🔗 Open Live Dashboard →</a>
            <div className="tab-preview">
              <div className="tab-chip">⏱️ ETA Predictor</div>
              <div className="tab-chip">🗺️ Network Bottlenecks</div>
              <div className="tab-chip">🚛 FTL vs Carting</div>
              <div className="tab-chip">📋 Strategy Memo</div>
            </div>
          </div>
        </div>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <div style={{ fontSize: '1.8rem', marginBottom: '.6rem' }}>⏱️</div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '.4rem', fontSize: '.92rem', fontWeight: '700' }}>ETA Predictor</h3>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Select any of the 2,750 known corridors. OSRM time and distance are pre-filled from historical
              medians. A ±20% variance slider simulates traffic conditions. The ST-GAT model runs live
              inference returning predicted factor and ETA, displayed with a gauge chart. Inputs are
              constrained to real corridors to prevent nonsensical extrapolation.
            </p>
          </div>
          <div className="card">
            <div style={{ fontSize: '1.8rem', marginBottom: '.6rem' }}>🗺️</div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '.4rem', fontSize: '.92rem', fontWeight: '700' }}>Network Bottlenecks (3 sub-tabs)</h3>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              (1) Hub rankings by composite risk score with scatter and bar charts. (2) SLA breach corridor
              table, filterable by minimum trip count, showing which routes are chronically running 20%+
              over OSRM. (3) Interactive network graph: node size = betweenness, colour = delay risk, red
              edges = breach corridors.
            </p>
          </div>
          <div className="card">
            <div style={{ fontSize: '1.8rem', marginBottom: '.6rem' }}>🚛</div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '.4rem', fontSize: '.92rem', fontWeight: '700' }}>FTL vs Carting Simulator</h3>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              Run both route strategies on any corridor simultaneously and compare predicted ETAs side by
              side. Includes an hour-of-day sensitivity sweep showing how ETA varies across all 24 departure
              hours: enabling data-backed departure time decisions without any manual analysis.
            </p>
          </div>
          <div className="card">
            <div style={{ fontSize: '1.8rem', marginBottom: '.6rem' }}>📋</div>
            <h3 style={{ color: 'var(--blue)', marginBottom: '.4rem', fontSize: '.92rem', fontWeight: '700' }}>Strategy Memo (auto-generated)</h3>
            <p style={{ fontSize: '.84rem', color: 'var(--mid)' }}>
              A live-rendered Network Operations Strategy Memo that names the top 5 bottleneck hubs with
              graph metrics and specific interventions, lists the worst SLA breach corridors with
              recommended actions, and summarises the model benchmark. Updates automatically when the pickle
              is updated.
            </p>
          </div>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--blue)', marginBottom: '1rem', fontSize: '.92rem', fontWeight: '700' }}>Technical Stack</h3>
          <div className="grid-4">
            <div style={{ textAlign: 'center', padding: '.8rem', background: 'var(--bg)', borderRadius: '8px' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '.3rem' }}>🔥</div>
              <div style={{ fontSize: '.8rem', fontWeight: '700', color: 'var(--blue)' }}>PyTorch + PyG</div>
              <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Model training &amp; inference</div>
            </div>
            <div style={{ textAlign: 'center', padding: '.8rem', background: 'var(--bg)', borderRadius: '8px' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '.3rem' }}>🌊</div>
              <div style={{ fontSize: '.8rem', fontWeight: '700', color: 'var(--blue)' }}>Streamlit</div>
              <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Interactive web app</div>
            </div>
            <div style={{ textAlign: 'center', padding: '.8rem', background: 'var(--bg)', borderRadius: '8px' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '.3rem' }}>🐳</div>
              <div style={{ fontSize: '.8rem', fontWeight: '700', color: 'var(--blue)' }}>Docker</div>
              <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Containerised deployment</div>
            </div>
            <div style={{ textAlign: 'center', padding: '.8rem', background: 'var(--bg)', borderRadius: '8px' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '.3rem' }}>🤗</div>
              <div style={{ fontSize: '.8rem', fontWeight: '700', color: 'var(--blue)' }}>Hugging Face Spaces</div>
              <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Cloud hosting</div>
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="strategy" className="fade-in">
        <div className="section-tag">Strategic Recommendations</div>
        <div className="section-title">From Model Output to Operational Decisions</div>
        <div className="section-sub">
          The analysis translates directly into five operational decisions for Delhivery&apos;s Head of
          Network Operations: each grounded in graph metrics and historical data, with a clear rationale and
          trade-off.
        </div>
        <div className="reco-card">
          <div className="reco-num">1</div>
          <div className="reco-body">
            <h4>Priority Hub Upgrades: IND712311AAA &amp; IND562132AAA</h4>
            <p>
              These two hubs combine the highest betweenness centrality with the highest delay factors (3.0×
              and 2.0× respectively). Capacity expansion and faster dwell-time processing at these
              facilities reduces SLA breach propagation across the broadest set of downstream corridors.
              Trade-off: significant capex, but highest network-wide impact per investment.
            </p>
          </div>
        </div>
        <div className="reco-card">
          <div className="reco-num">2</div>
          <div className="reco-body">
            <h4>Shift Chronic Breach Corridors to FTL</h4>
            <p>
              Corridors with median factor above 2.0× and more than 10 historical trips are candidates for
              mandatory FTL routing. Eliminating intermediate hub stops removes dwell-time accumulation: the
              primary driver of delay amplification on multi-hop Carting routes. Trade-off: higher per-trip
              cost, offset by SLA compliance improvement.
            </p>
          </div>
        </div>
        <div className="reco-card">
          <div className="reco-num">3</div>
          <div className="reco-body">
            <h4>Recalibrate OSRM Baselines for Outlier Corridors</h4>
            <p>
              A subset of corridors show 500%+ excess over OSRM: this reflects baseline miscalibration
              rather than pure operational delay. Correcting these baselines improves SLA tracking accuracy
              and eliminates false breach alerts that inflate operational response costs unnecessarily.
            </p>
          </div>
        </div>
        <div className="reco-card">
          <div className="reco-num">4</div>
          <div className="reco-body">
            <h4>Deploy ST-GAT in Production ETA Pipeline</h4>
            <p>
              The model achieves 21.1% MAPE vs 41.8% for XGBoost. CPU-only inference (no GPU required).
              Replacing OSRM-only estimates with ST-GAT predictions for the top 500 corridors by volume
              materially reduces customer-facing ETA errors with manageable infrastructure cost.
            </p>
          </div>
        </div>
        <div className="reco-card">
          <div className="reco-num">5</div>
          <div className="reco-body">
            <h4>Implement Time-of-Day Routing Rules</h4>
            <p>
              Hour-of-day sensitivity analysis shows 10–15% ETA improvement by scheduling FTL departures
              during low-congestion early morning windows (6AM–10AM). This is a zero-capex intervention:
              pure scheduling discipline recovers significant delay on high-factor corridors.
            </p>
          </div>
        </div>
        <div className="card" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg,#EAF1FA,#D6E0F2)' }}>
          <h3 style={{ color: 'var(--blue)', marginBottom: '1rem', fontSize: '.92rem', fontWeight: '700' }}>Limitations &amp; Future Work</h3>
          <div className="grid-2">
            <div>
              <h4 style={{ fontSize: '.86rem', fontWeight: '700', color: 'var(--mid)', marginBottom: '.5rem' }}>Current Limitations</h4>
              <ul style={{ fontSize: '.83rem', color: 'var(--mid)', paddingLeft: '1.1rem', lineHeight: '2' }}>
                <li>Single-day dataset (Sept 2018): limited longitudinal seasonal variation</li>
                <li>No real-time traffic integration: model uses historical medians</li>
                <li>Scaled features in training require consistent preprocessing in production</li>
                <li>
                  ST-GAT with BFE was marginally edged by ST-GAT Iter. 3 on some metrics with the current
                  dataset size. With substantially more data, BFE&apos;s leaner feature set is likely to
                  generalise better and outperform the full feature set more decisively.
                </li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '.86rem', fontWeight: '700', color: 'var(--mid)', marginBottom: '.5rem' }}>High-Value Next Steps</h4>
              <ul style={{ fontSize: '.83rem', color: 'var(--mid)', paddingLeft: '1.1rem', lineHeight: '2' }}>
                <li>GraphSAGE / node2vec for inductive generalisation to new hubs</li>
                <li>Multi-day rolling training to capture week-of-year seasonality</li>
                <li>Binary SLA breach prediction as a downstream classification task</li>
                <li>Real-time graph anomaly detection for proactive rerouting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <p>Graph-Based ETA Prediction for Logistics Networks</p>
        <p style={{ marginTop: '.5rem' }}>
          <a href="https://huggingface.co/spaces/jain-npc/graph-based-ETA-prediction" target="_blank">🚀 Open Live Dashboard</a>
        </p>
      </footer>
    </ProjectPage>
  )
}
