import { ProjectPage } from "../project-page"
import { BenchmarkChartChart, BottleneckChartChart, CorrChartChart, DegreeChartChart, FactorDistChart, HitRateChartChart, MaeDeltaChartChart, OsrmActualChart, OsrmHitChart, RouteChartChart, RouteFactorChartChart, StateChartChart, TrainingChartChart } from "./charts"
import "./gnn.css"

export const gnnMeta = {
  title: "Graph-Based ETA Prediction | Delhivery Network Intelligence",
  description: "Built a graph attention model to predict Delhivery delivery delays across a 1,639-hub logistics network.",
}

export function GnnPage() {
  return (
    <ProjectPage className="pg-gnn">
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
            <div className="val">37.1%</div>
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
            <div className="small">Corridors (of 2,750) running &gt;20% over OSRM</div>
          </div>
          <div className="stat-card sc-red">
            <div className="big">21.1%</div>
            <div className="small">Final Model MAPE</div>
          </div>
        </div>
        <div className="grid-2 x-mbottom-2rem" >
          <div className="card">
            <h3 className="x-c-blue_mbottom-9rem_fs-1-02rem_fw-700" >The Core Problem</h3>
            <p className="x-fs-9rem_c-mid_mbottom-7rem" >
              OSRM treats every trip as independent. It has no concept of whether a hub is a structural
              chokepoint, whether a corridor has historically run 3× over estimate, or whether Friday
              evenings are consistently worse than Tuesday mornings.
            </p>
            <p className="x-fs-9rem_c-mid" >
              The result: systematic ETA underestimation, missed SLAs, and capacity planning failures that
              cascade across the entire network.
            </p>
          </div>
          <div className="card">
            <h3 className="x-c-blue_mbottom-9rem_fs-1-02rem_fw-700" >The Graph Approach</h3>
            <p className="x-fs-9rem_c-mid_mbottom-7rem" >
              We model the logistics network as a directed graph
              {" "}
              <strong>G = (V, E)</strong>
              {" "}
              where nodes are facilities and edges are corridors. A Graph Attention Network learns which
              neighbours matter most for predicting delay at any given hub.
            </p>
            <p className="x-fs-9rem_c-mid" >
              The graph model sees hub and corridor history that the tabular baselines do not, and it
              outperforms them. Separating the effect of graph structure from that history is a next step.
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
        <div className="eda-3">
          <div className="gcard">
            <div className="chart-title">Delivery Factor Distribution</div>
            <div className="chart-sub">
              Factor = Actual Time ÷ OSRM Time. Factor &gt; 1.0 means delayed. Bar height is trips per 1.0×
              of factor, so the uneven bin widths do not distort the shape.
            </div>
            <div className="chart-box cb-sm"><FactorDistChart /></div>
            <p className="takeaway">Strongly right-skewed: most trips run 1.0–2.5×, with a long tail above 6× (398 trips, about 1.5%).</p>
          </div>
          <div className="gcard">
            <div className="chart-title">FTL vs Carting: Volume and OSRM Profile</div>
            <div className="chart-sub">
              Each metric is scaled against its larger value, because the units differ. Hover for the
              actual figures.
            </div>
            <div className="chart-box cb-sm"><RouteChartChart /></div>
            <p className="takeaway">FTL trips are longer and fewer. Carting trips are shorter and more frequent.</p>
          </div>
          <div className="gcard">
            <div className="chart-title">FTL vs Carting: Delay Factor</div>
            <div className="chart-sub">Median, P75 and P90 delivery factor by route type.</div>
            <div className="chart-box cb-sm"><RouteFactorChartChart /></div>
            <p className="takeaway">Carting is more variable and worse at every percentile.</p>
          </div>
        </div>
        <div className="gcard x-mbottom-1-5rem" >
          <div className="chart-title">OSRM vs Actual Time Distribution (Percentiles)</div>
          <div className="chart-sub">
            OSRM underestimates actual delivery time at every percentile, and the gap widens sharply at
            the high end.
          </div>
          <div className="osrm-split">
            <div className="chart-box cb-md"><OsrmActualChart /></div>
            <div className="osrm-side">
              <div className="table-scroll">
                <table className="mini-table">
                  <thead><tr><th>Percentile</th><th>OSRM</th><th>Actual</th><th>Over estimate</th></tr></thead>
                  <tbody>
                    <tr><td>P25</td><td>18 min</td><td>32 min</td><td className="over">+78%</td></tr>
                    <tr><td>P50</td><td>35 min</td><td>68 min</td><td className="over">+94%</td></tr>
                    <tr><td>P75</td><td>72 min</td><td>145 min</td><td className="over">+101%</td></tr>
                    <tr><td>P90</td><td>130 min</td><td>285 min</td><td className="over">+119%</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="takeaway">
                Why the model is necessary: the median trip takes nearly twice the OSRM estimate, so half of
                deliveries miss an estimate-based SLA window.
              </p>
            </div>
          </div>
        </div>
        <div className="grid-2 x-mbottom-1-5rem" >
          <div className="gcard">
            <div className="chart-title">How Often OSRM Is Close to Actual Time</div>
            <div className="chart-sub">Share of records where the OSRM time falls within X% of the actual time.</div>
            <div className="chart-box cb-fill"><OsrmHitChart /></div>
            <div className="stat-pair">
              <div><strong>3.45%</strong>land within ±15% of OSRM</div>
              <div><strong>17.7%</strong>land within ±50% of OSRM</div>
            </div>
            <p className="takeaway">Computed on all 144,867 records, before filtering to trips.</p>
          </div>
          <div className="gcard">
            <div className="chart-title">Top States by Trip Volume</div>
            <div className="chart-sub">
              Maharashtra, Karnataka and Gujarat dominate volume. Concentration creates structural
              vulnerability.
            </div>
            <div className="chart-box cb-fill cb-tall"><StateChartChart /></div>
            <p className="takeaway">Delays in the top three states cascade across the network.</p>
          </div>
        </div>
        <div className="grid-2 x-mbottom-1-5rem" >
          <div className="gcard">
            <div className="chart-title">Feature Correlations with Delivery Factor</div>
            <div className="chart-sub">
              Absolute Pearson correlation with the delivery factor. OSRM time and distance barely correlate
              with it, so trip-level features alone are insufficient.
            </div>
            <div className="chart-box cb-fill cb-tall"><CorrChartChart /></div>
            <p className="takeaway">Route-level history (median_time_factor, segment_variance) carries the strongest signal. Hour-of-day features are weak (|r| ≤ 0.08).</p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--blue)', marginBottom: '1rem', fontSize: '.95rem', fontWeight: '700' }}>Key EDA Findings</h3>
            <div className="findings">
              <div>
              <div className="x-fw-700_c-blue_mbottom-35rem_fs-88rem" >⚠️ Severe Right Skew in Factor</div>
              <p className="x-fs-83rem_c-mid" >
                Most trips cluster between 1.2–2.5×, but outliers extend beyond 30×. Extreme cases reflect
                facility breakdowns, route closures, or OSRM miscalibration: not noise. Huber loss was
                chosen specifically for robustness against these outliers.
              </p>
            </div>
              <div>
              <div className="x-fw-700_c-blue_mbottom-35rem_fs-88rem" >📈 Route History Carries the Signal</div>
              <p className="x-fs-83rem_c-mid" >
                The historical route median (r = 0.41) and segment variance (0.28) correlate most with the
                delivery factor, while OSRM time and distance sit near zero. Time of day is a refinement,
                encoded cyclically so that 23:00 and 00:00 stay adjacent.
              </p>
            </div>
              <div>
              <div className="x-fw-700_c-blue_mbottom-35rem_fs-88rem" >🗺️ Geographic Concentration Risk</div>
              <p className="x-fs-83rem_c-mid" >
                Maharashtra, Karnataka, and Gujarat account for a disproportionate share of both volume and
                delay incidents. This concentration means hub-level structural analysis: not just trip-level
                features: is essential for meaningful SLA management.
              </p>
            </div>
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
        <div className="grid-2 x-mbottom-1-5rem" >
          <div className="gcard">
            <h3 className="x-c-blue_mbottom-8rem_fs-92rem_fw-700" >What Each Node and Edge Carries</h3>
            <h4 className="feat-head">📍 Node Features (per facility): dim 4</h4>
            <div className="x-display-flex_flex-direction-column_gap-45rem" >
                <div className="x-1" >
                  <span className="x-c-muted" >Source Degree</span>
                  <span className="x-fw-600_c-dark" >Distinct destinations served</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Destination Degree</span>
                  <span className="x-fw-600_c-dark" >Distinct sources feeding in</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Mode Source Factor</span>
                  <span className="x-fw-600_c-dark" >Modal outbound delay ratio</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Mode Dest. Factor</span>
                  <span className="x-fw-600_c-dark" >Modal inbound delay ratio</span>
                </div>
              </div>
            <h4 className="feat-head">🛤️ Edge Features (per corridor): dim 4</h4>
            <div className="x-display-flex_flex-direction-column_gap-45rem" >
                <div className="x-1" >
                  <span className="x-c-muted" >Mode Distance Factor</span>
                  <span className="x-fw-600_c-dark" >Actual vs OSRM distance ratio</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Mode Time Factor</span>
                  <span className="x-fw-600_c-dark" >Actual vs OSRM time ratio</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Segment Variance</span>
                  <span className="x-fw-600_c-dark" >Delay variance across segments</span>
                </div>
                <div className="x-1" >
                  <span className="x-c-muted" >Trip Count</span>
                  <span className="x-fw-600_c-dark" >Historical volume on corridor</span>
                </div>
              </div>
          </div>
          <div className="gcard">
            <div className="chart-title">Hub Out-Degree Distribution</div>
            <div className="chart-sub">
              Most hubs serve 1–5 corridors. A small number of high-degree hubs are critical junctions:
              structural bottlenecks whose delays propagate network-wide.
            </div>
            <div className="chart-box cb-fill"><DegreeChartChart /></div>
            <div className="stat-pair">
              <div><strong>70%</strong>of hubs serve 5 or fewer corridors</div>
              <div><strong>89</strong>hubs serve 21 or more corridors</div>
            </div>
          </div>
        </div>
        <div className="grid-2">
          <div className="gcard">
            <div className="chart-title">Top 10 Bottleneck Hubs: Composite Risk Score</div>
            <div className="chart-sub">
              Risk Score = Betweenness Centrality x Source Delay Factor. Structurally critical AND
              operationally slow.
            </div>
            <div className="chart-box cb-fill cb-tall"><BottleneckChartChart /></div>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '.5rem' }}>
            <h4 style={{ color: 'var(--blue)', fontSize: '.88rem', fontWeight: '700', marginBottom: '.3rem' }}>What is Betweenness Centrality?</h4>
            <p className="x-fs-82rem_c-mid" >
              Betweenness centrality measures how often a hub lies on the shortest path between other hubs
              in the network. A hub with high betweenness is a structural junction: many routes pass through
              it. If it slows down, many downstream deliveries slow down too.
            </p>
            <p className="x-fs-82rem_c-mid" >
              The composite risk score multiplies this structural importance by the hub&apos;s actual
              historical delay factor. A hub that is both central AND slow is the highest-priority target
              for intervention.
            </p>
            <div style={{ marginTop: '.5rem', padding: '.8rem', background: 'var(--light)', borderRadius: '8px', fontSize: '.82rem', color: 'var(--blue)', fontWeight: '600' }}>IND712311AAA: betweenness 0.148, delay factor 3.0x: risk score 0.443 (highest in network)</div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="features" className="fade-in">
        <div className="section-tag">Feature Engineering</div>
        <div className="section-title">Building the Trip-Level Feature Set</div>
        <div className="section-sub">
          How the trip-level features were chosen, and why time is encoded cyclically.
        </div>
        <div className="grid-2">
          <div className="gcard">
            <h3 className="x-c-blue_mbottom-8rem_fs-92rem_fw-700" >How the Features Were Chosen</h3>
            <div className="steps">
              <div className="reco-card">
                <div className="reco-num">1</div>
                <div className="reco-body">
                  <h4>BFE as a Quick Check</h4>
                  <p>
                    Features were removed one at a time to see which ones added noise. This was a check only:
                    it used lighter training than the final model, so it guided the search without being
                    treated as a result.
                  </p>
                </div>
              </div>
              <div className="reco-card">
                <div className="reco-num">2</div>
                <div className="reco-body">
                  <h4>Full-Scale Retest</h4>
                  <p>
                    The feature set suggested by BFE was then trained at full scale, with 200 epochs, and
                    compared against the main model.
                  </p>
                </div>
              </div>
              <div className="reco-card">
                <div className="reco-num">3</div>
                <div className="reco-body">
                  <h4>Feature Logic</h4>
                  <p>
                    Features that form a cyclic pair are kept or dropped together. start_hour_sin and
                    start_hour_cos, for example, only describe the time of day jointly, so one without the
                    other leaves an ambiguous signal.
                  </p>
                </div>
              </div>
            </div>
            <p className="takeaway">Together, the BFE check, the full-scale retest and the feature logic led to the best model.</p>
          </div>
          <div className="gcard">
            <h3 className="x-c-blue_mbottom-8rem_fs-92rem_fw-700" >Trip-Level Feature Sets</h3>
            <p className="x-fs-83rem_c-mid" >Eight features each. The BFE-suggested set keeps both halves of every cyclic pair.</p>
            <h4 className="feat-head">BFE-suggested set</h4>
            <div className="pill-row">
              <span className="feat-pill">osrm_distance</span><span className="feat-pill">start_day_sin</span><span className="feat-pill">start_day_cos</span><span className="feat-pill">start_hour_sin</span><span className="feat-pill">start_hour_cos</span><span className="feat-pill">is_weekend</span><span className="feat-pill">start_month</span><span className="feat-pill">is_night</span>
            </div>
            <h4 className="feat-head">Iteration 3 set</h4>
            <div className="pill-row">
              <span className="feat-pill">osrm_time</span><span className="feat-pill">osrm_distance</span><span className="feat-pill">start_day_sin</span><span className="feat-pill">start_day_cos</span><span className="feat-pill">start_hour_sin</span><span className="feat-pill">is_weekend</span><span className="feat-pill">start_month</span><span className="feat-pill">route_type</span>
            </div>
            <h4 className="feat-head">Why Cyclic Encoding?</h4>
            <p className="x-fs-83rem_c-mid" >
              A plain hour (0–23) makes 11PM and midnight look maximally different, though they are
              adjacent. Cyclic encoding keeps them close:
            </p>
            <div className="math-box">
              hour_sin = sin(2π · hour / 24)
              {" "}
              day_sin = sin(2π · day / 7) · day_cos = cos(2π · day / 7)
            </div>
          </div>
        </div>
      </section>
      <div className="divider"></div>
      <section id="models" className="fade-in">
        <div className="section-tag">Model Architecture</div>
        <div className="section-title">From Baselines to Graph Attention Networks</div>
        <div className="section-sub">
          GNN variants developed iteratively, each addressing a specific limitation of the previous.
          Three tabular baselines provide the benchmark floor.
        </div>
        <div className="x-mbottom-2rem" >
          <div className="iter-card base">
            <span className="iter-badge badge-gray">BASELINES</span>
            <h4 className="x-fs-92rem_mbottom-35rem" >Linear Regression · Random Forest · XGBoost</h4>
            <p className="x-fs-84rem_c-mid" >
              Each trip treated as an independent row with trip-level features only: no network topology and no
              route or hub history. Best baseline (XGBoost) achieves
              MAE 1.133, MAPE 41.78%, Hit Rate@15% of 29.63%. These establish the floor the graph models
              must beat: and beat convincingly.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ITERATION 1</span>
            <h4 className="x-fs-92rem_mbottom-35rem" >GCN Baseline: Graph Convolutional Network</h4>
            <p className="x-fs-84rem_c-mid" >
              First graph model. Introduces spatial awareness by aggregating neighbour features. Key
              limitation: GCN uses fixed, normalised adjacency weights: it cannot distinguish which
              neighbours matter more. Every neighbouring hub is treated equally regardless of how much
              traffic it contributes or how often it delays.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ITERATION 2</span>
            <h4 className="x-fs-92rem_mbottom-35rem" >ST-GAT with Residual Connections: GATv2Conv</h4>
            <p className="x-fs-84rem_c-mid" >
              Replaces GCN with GATv2Conv, which learns attention coefficients α_ij: the model discovers
              which neighbouring hubs carry more predictive signal for a given prediction. A residual skip
              connection (h_out = GAT(h) + Linear(h_in)) preserves raw spatial features through deep
              aggregation, preventing gradient loss and retaining local hub characteristics.
            </p>
          </div>
          <div className="iter-card active">
            <span className="iter-badge badge-green">DEPLOYED: BEST MODEL</span>
            <h4 className="x-fs-92rem_mbottom-35rem" >ST-GAT Iteration 3: Full Architecture with Regularisation</h4>
            <p className="x-fs-84rem_c-mid" >
              Two GATv2 layers (4 heads → 1 head), residual skip, MLP prediction head. Dropout 0.3 + L2
              weight decay 1e-4. Trained 200 epochs with Huber loss for outlier robustness. Adam optimiser,
              learning rate 1e-3. Achieves MAE 0.713, MAPE 21.11%, Hit Rate@15% of 52.57%: nearly double
              XGBoost.
            </p>
          </div>
          <div className="iter-card mid">
            <span className="iter-badge badge-blue">ALTERNATIVE ARCHITECTURE</span>
            <h4 className="x-fs-92rem_mbottom-35rem" >Decoupled GAT-LSTM: Parallel Spatial + Temporal Modelling</h4>
            <p className="x-fs-84rem_c-mid" >
              Separates spatial modelling (GATv2) from temporal modelling (LSTM). Despite explicit temporal
              sequence learning, underperforms ST-GAT Iteration 3 (MAE 0.789 vs 0.713). Conclusion: for this
              dataset, cyclic feature encoding captures temporal signal better than an LSTM: the sequence is
              too short to benefit from recurrence.
            </p>
          </div>
        </div>
        <div className="grid-2">
          <div className="gcard">
            <h3 className="x-c-blue_mbottom-1rem_fs-92rem_fw-700" >Deployed Architecture: ST-GAT Iteration 3</h3>
            <div className="arch-stack">
            <div className="arch-block" style={{ background: 'var(--blue)' }}>
              <div className="arch-label">Input</div>
              <div className="arch-detail">Node features (4-dim) · Edge attributes (4-dim) · Trip features (8-dim)</div>
            </div>
            <div className="x-p3rem-1-2rem_fs-8rem_c-muted" >↓ graph message passing with learned attention</div>
            <div className="arch-block x-bg-accent_mleft-1-2rem" >
              <div className="arch-label">GATv2Conv Layer 1</div>
              <div className="arch-detail">4 attention heads · concat=True → 64 × 4 = 256 dim</div>
            </div>
            <div style={{ padding: '.3rem 2.4rem', fontSize: '.8rem', color: 'var(--muted)' }}>↓ + skip connection from input (Linear 4→64)</div>
            <div className="arch-block x-bg-accent_mleft-1-2rem" >
              <div className="arch-label">GATv2Conv Layer 2</div>
              <div className="arch-detail">1 attention head · concat=False → 64 dim · ReLU</div>
            </div>
            <div className="x-p3rem-1-2rem_fs-8rem_c-muted" >↓ extract src &amp; dst hub embeddings → concat with trip features</div>
            <div className="arch-block" style={{ background: '#1E4E9C', marginLeft: '2.4rem' }}>
              <div className="arch-label">MLP Head</div>
              <div className="arch-detail">
                [h_src ‖ h_dst ‖ trip] (64+64+8=136) → Linear(128) → ReLU → Dropout(0.3) → Linear(64) → ReLU
                → Linear(1)
              </div>
            </div>
            <div className="x-p3rem-1-2rem_fs-8rem_c-muted" >↓ scalar output</div>
            <div className="arch-block x-bg-2e7d4f" >
              <div className="arch-label">Output: Predicted Delivery Factor</div>
              <div className="arch-detail">Multiply by OSRM time → Predicted ETA in minutes</div>
            </div>
            </div>
          </div>
          <div className="stack-col">
            <div className="gcard grow">
              <div className="chart-title">Training Convergence: ST-GAT Iteration 3</div>
              <div className="chart-sub">
                MAE on train and test sets across 200 epochs. Test MAE plateaus from about epoch 140 while
                the train–test gap stays modest (0.57 vs 0.71): the regularisation is holding.
              </div>
              <div className="chart-box cb-fill"><TrainingChartChart /></div>
            </div>
            <div className="card">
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
        <div className="chart-wrap x-mbottom-1-5rem" >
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
              <div className="x-fs-2-6rem_fw-800" >37.1%</div>
              <div className="x-fs-82rem_opacity-85_mtop-2rem" >MAE improvement over XGBoost (ST-GAT Iteration 3). 39.0% with BFE</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1.4rem', background: 'linear-gradient(135deg,#163C7A,#1E4E9C)', borderRadius: '10px', color: '#FFF9FA' }}>
              <div className="x-fs-2-6rem_fw-800" >1.77×</div>
              <div className="x-fs-82rem_opacity-85_mtop-2rem" >Better Hit Rate@15% vs XGBoost</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1.4rem', background: 'linear-gradient(135deg,#8A6D12,#A85F0C)', borderRadius: '10px', color: '#FFF9FA' }}>
              <div className="x-fs-2-6rem_fw-800" >91.6%</div>
              <div className="x-fs-82rem_opacity-85_mtop-2rem" >ST-GAT Hit Rate@50%: vs 72.8% for XGBoost</div>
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
        <div className="deploy-card x-mbottom-1-5rem" >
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
        <div className="grid-2 x-mbottom-1-5rem" >
          <div className="card">
            <div className="x-fs-1-8rem_mbottom-6rem" >⏱️</div>
            <h3 className="x-c-blue_mbottom-4rem_fs-92rem_fw-700" >ETA Predictor</h3>
            <p className="x-fs-84rem_c-mid" >
              Select any of the 2,750 known corridors. OSRM time and distance are pre-filled from historical
              medians. A ±20% variance slider simulates traffic conditions. The ST-GAT model runs live
              inference returning predicted factor and ETA, displayed with a gauge chart. Inputs are
              constrained to real corridors to prevent nonsensical extrapolation.
            </p>
          </div>
          <div className="card">
            <div className="x-fs-1-8rem_mbottom-6rem" >🗺️</div>
            <h3 className="x-c-blue_mbottom-4rem_fs-92rem_fw-700" >Network Bottlenecks (3 sub-tabs)</h3>
            <p className="x-fs-84rem_c-mid" >
              (1) Hub rankings by composite risk score with scatter and bar charts. (2) SLA breach corridor
              table, filterable by minimum trip count, showing which routes are chronically running 20%+
              over OSRM. (3) Interactive network graph: node size = betweenness, colour = delay risk, red
              edges = breach corridors.
            </p>
          </div>
          <div className="card">
            <div className="x-fs-1-8rem_mbottom-6rem" >🚛</div>
            <h3 className="x-c-blue_mbottom-4rem_fs-92rem_fw-700" >FTL vs Carting Simulator</h3>
            <p className="x-fs-84rem_c-mid" >
              Run both route strategies on any corridor simultaneously and compare predicted ETAs side by
              side. Includes an hour-of-day sensitivity sweep showing how ETA varies across all 24 departure
              hours: enabling data-backed departure time decisions without any manual analysis.
            </p>
          </div>
          <div className="card">
            <div className="x-fs-1-8rem_mbottom-6rem" >📋</div>
            <h3 className="x-c-blue_mbottom-4rem_fs-92rem_fw-700" >Strategy Memo (auto-generated)</h3>
            <p className="x-fs-84rem_c-mid" >
              A live-rendered Network Operations Strategy Memo that names the top 5 bottleneck hubs with
              graph metrics and specific interventions, lists the worst SLA breach corridors with
              recommended actions, and summarises the model benchmark. Updates automatically when the pickle
              is updated.
            </p>
          </div>
        </div>
        <div className="card">
          <h3 className="x-c-blue_mbottom-1rem_fs-92rem_fw-700" >Technical Stack</h3>
          <div className="grid-4">
            <div className="x-text-align-center_p8rem_bg-bg_b-radius-8px" >
              <div className="x-fs-1-4rem_mbottom-3rem" >🔥</div>
              <div className="x-fs-8rem_fw-700_c-blue" >PyTorch + PyG</div>
              <div className="x-fs-72rem_c-muted" >Model training &amp; inference</div>
            </div>
            <div className="x-text-align-center_p8rem_bg-bg_b-radius-8px" >
              <div className="x-fs-1-4rem_mbottom-3rem" >🌊</div>
              <div className="x-fs-8rem_fw-700_c-blue" >Streamlit</div>
              <div className="x-fs-72rem_c-muted" >Interactive web app</div>
            </div>
            <div className="x-text-align-center_p8rem_bg-bg_b-radius-8px" >
              <div className="x-fs-1-4rem_mbottom-3rem" >🐳</div>
              <div className="x-fs-8rem_fw-700_c-blue" >Docker</div>
              <div className="x-fs-72rem_c-muted" >Containerised deployment</div>
            </div>
            <div className="x-text-align-center_p8rem_bg-bg_b-radius-8px" >
              <div className="x-fs-1-4rem_mbottom-3rem" >🤗</div>
              <div className="x-fs-8rem_fw-700_c-blue" >Hugging Face Spaces</div>
              <div className="x-fs-72rem_c-muted" >Cloud hosting</div>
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
              Scheduling FTL departures in low-congestion windows (typically early morning) can recover 10–15%
              of delay on high-factor corridors. This is a zero-capex intervention: pure scheduling discipline
              recovers significant delay on high-factor corridors.
            </p>
          </div>
        </div>
        <div className="card" style={{ marginTop: '1.5rem', background: 'linear-gradient(135deg,#EAF1FA,#D6E0F2)' }}>
          <h3 className="x-c-blue_mbottom-1rem_fs-92rem_fw-700" >Limitations &amp; Future Work</h3>
          <div className="grid-2">
            <div>
              <h4 className="x-fs-86rem_fw-700_c-mid_mbottom-5rem" >Current Limitations</h4>
              <ul className="x-fs-83rem_c-mid_pleft-1-1rem_line-height-2" >
                <li>A few weeks of 2018 data (not a single day): no full seasonal cycle</li>
                <li>The BFE check was guided by test MAE, so a separate validation split would give an unbiased final estimate</li>
                <li>Baselines saw trip-level features only, while the graph model also uses hub and corridor delay history; an XGBoost baseline with the same history is needed to isolate the graph effect</li>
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
              <h4 className="x-fs-86rem_fw-700_c-mid_mbottom-5rem" >High-Value Next Steps</h4>
              <ul className="x-fs-83rem_c-mid_pleft-1-1rem_line-height-2" >
                <li>XGBoost with the same history features, to measure the graph effect on its own</li>
                <li>GraphSAGE / node2vec for inductive generalisation to new hubs</li>
                <li>Multi-day rolling training to capture week-of-year seasonality</li>
                <li>Binary SLA breach prediction as a downstream classification task</li>
                <li>Real-time graph anomaly detection for proactive rerouting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </ProjectPage>
  )
}
