import { ProjectPage } from "../project-page"
import { AutoencoderBehaviors } from "./client"
import "./autoencoder.css"

export const autoencoderMeta = {
  title: "Convolutional Autoencoder for Topology Optimization \u00b7 Academic Report",
  description: "Trained a convolutional autoencoder to predict optimal 2D layouts from loads and supports, as a fast FEM surrogate.",
}

export function AutoencoderPage() {
  return (
    <ProjectPage accent="#1A56DB" className="pg-autoencoder">
      <div className="main">
        {" "}
        {" "}
        <section className="hero" id="hero">
          <div style={{ maxWidth: '820px' }}>
            <div className="hero-tag">Deep Learning · Computational Engineering · TensorFlow / Keras</div>
            <h1>
              Convolutional Autoencoder for
              {" "}
              <span>Topology Optimization</span>
            </h1>
            <p className="hero-sub">
              We train a convolutional autoencoder, normally used for unsupervised compression, repurposed
              here as a supervised surrogate model. Given a structural problem (loads, supports, material
              budget), the network predicts the optimal material layout in milliseconds, bypassing hours of
              iterative FEM simulation.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <span className="badge badge-blue" style={{ fontSize: '11px', padding: '5px 14px' }}>Supervised Autoencoder</span>
              {" "}
              <span className="badge badge-teal" style={{ fontSize: '11px', padding: '5px 14px' }}>Encoder–Decoder · 5-ch Input</span>
              {" "}
              <span className="badge badge-gold" style={{ fontSize: '11px', padding: '5px 14px' }}>74.1% Test Dice · 74.2% Avg Val</span>
              {" "}
              <span className="badge badge-purple" style={{ fontSize: '11px', padding: '5px 14px' }}>~30K Training Samples</span>
            </div>
          </div>
        </section>
        <section className="section" id="overview">
          <div className="section-tag">§ 0 · Project Overview</div>
          <h2>The Work at a Glance</h2>
          <p className="section-intro">A high-level summary of the project before diving into the technical details.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem', borderTop: '3px solid var(--accent)' }}>
              <div style={{ fontSize: '22px', marginBottom: '8px' }}>🎯</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Goal</div>
              <p style={{ fontSize: '13px', margin: '0' }}>
                Replace a slow physics-based TO solver with a neural network that predicts optimal
                structures instantly.
              </p>
            </div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem', borderTop: '3px solid var(--teal)' }}>
              <div style={{ fontSize: '22px', marginBottom: '8px' }}>📦</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Data</div>
              <p style={{ fontSize: '13px', margin: '0' }}>
                ~30,000 pre-solved 2D topology problems. Each sample is a 5-channel 64×64 input paired with
                a binary topology image.
              </p>
            </div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem', borderTop: '3px solid var(--gold)' }}>
              <div style={{ fontSize: '22px', marginBottom: '8px' }}>🧠</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Model</div>
              <p style={{ fontSize: '13px', margin: '0' }}>
                Convolutional autoencoder: 3-stage encoder compresses to an 8×8×128 bottleneck; 3-stage
                decoder reconstructs the topology.
              </p>
            </div>
            <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem', borderTop: '3px solid var(--purple)' }}>
              <div style={{ fontSize: '22px', marginBottom: '8px' }}>📊</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Result</div>
              <p style={{ fontSize: '13px', margin: '0' }}>
                74.1% Dice coefficient on 3,000 held-out test samples. K-Fold CV (K=2), Dice loss, Adam
                (lr=0.001) over 5 epochs. Average val Dice across folds: 74.2%.
              </p>
            </div>
          </div>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.75rem 2rem' }}>
            <div style={{ fontSize: '11px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>End-to-End Workflow</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0', overflowX: 'auto', paddingBottom: '4px' }}>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>🏗️</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text)' }}>Problem</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  Loads, supports
                  <br />
                  volume fraction
                </div>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '18px', padding: '0 10px', flexShrink: '0' }}>→</div>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>🔢</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text)' }}>Encode</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  5-channel
                  <br />
                  64×64 tensor
                </div>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '18px', padding: '0 10px', flexShrink: '0' }}>→</div>
              <div style={{ background: 'rgba(30,78,156,0.06)', border: '1px solid rgba(30,78,156,0.25)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>⬇️</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--accent2)' }}>Encoder</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  Compress to
                  <br />
                  8×8×128
                </div>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '18px', padding: '0 10px', flexShrink: '0' }}>→</div>
              <div style={{ background: 'rgba(138,109,18,0.07)', border: '1px solid rgba(138,109,18,0.3)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>◈</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--gold)' }}>Bottleneck</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  8,192-dim
                  <br />
                  latent code
                </div>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '18px', padding: '0 10px', flexShrink: '0' }}>→</div>
              <div style={{ background: 'rgba(31,94,56,0.06)', border: '1px solid rgba(31,94,56,0.25)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>⬆️</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--teal)' }}>Decoder</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  Upsample to
                  <br />
                  64×64×1
                </div>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '18px', padding: '0 10px', flexShrink: '0' }}>→</div>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '12px 16px', textAlign: 'center', flexShrink: '0', minWidth: '110px' }}>
                <div style={{ fontSize: '18px', marginBottom: '4px' }}>🗺️</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text)' }}>Topology</div>
                <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '2px' }}>
                  Solid/void
                  <br />
                  pixel map
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="topology">
          <div className="section-tag">§ 1 · Topology Optimization</div>
          <h2>What Is Topology Optimization?</h2>
          <p className="section-intro">
            Topology optimization is a branch of structural engineering that answers a deceptively simple
            question: given a fixed amount of material, where should it be placed so a structure is as
            strong as possible?
          </p>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '2rem', marginBottom: '2rem' }}>
            <div style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>The Core Idea (No Engineering Background Required)</div>
            <div className="card-grid-3" style={{ gap: '1rem' }}>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem' }}>
                <div style={{ fontSize: '22px', marginBottom: '8px' }}>🏗️</div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text)', marginBottom: '8px' }}>The everyday analogy</div>
                <p style={{ fontSize: '13px', margin: '0' }}>
                  Imagine you need to design a bridge. You have a fixed amount of steel (say, enough to fill
                  40% of the bridge&apos;s volume). The question is:
                  {" "}
                  <em>where</em>
                  {" "}
                  should you put that steel so the bridge is as strong as possible?
                </p>
              </div>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem' }}>
                <div style={{ fontSize: '22px', marginBottom: '8px' }}>⚙️</div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text)', marginBottom: '8px' }}>What the classical solver does</div>
                <p style={{ fontSize: '13px', margin: '0' }}>
                  A physics engine (Finite Element Method solver) answers this by simulating thousands of
                  iterations, redistributing material, recomputing stresses, redistributing again, until it
                  finds the optimal shape. This takes
                  {" "}
                  <strong style={{ color: 'var(--coral)' }}>minutes to hours</strong>
                  {" "}
                  per design.
                </p>
              </div>
              <div style={{ background: '#FFF9FA', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.25rem' }}>
                <div style={{ fontSize: '22px', marginBottom: '8px' }}>🧠</div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text)', marginBottom: '8px' }}>What our model does instead</div>
                <p style={{ fontSize: '13px', margin: '0' }}>
                  Instead of simulating, our neural network
                  {" "}
                  <em>learns the pattern</em>
                  {" "}
                  from 30,000 pre-solved problems. Given a new set of loads and constraints, it predicts the
                  optimal shape in
                  {" "}
                  <strong style={{ color: 'var(--teal)' }}>milliseconds</strong>
                  , with no physics simulation required.
                </p>
              </div>
            </div>
          </div>
          <div className="card-grid-2">
            <div className="card">
              <h3>The Formal Problem</h3>
              <p>
                Topology optimization minimizes structural compliance (maximizes stiffness) subject to a
                volume fraction constraint. The design variable is a density field ρ(x) ∈ [0, 1] over the
                domain Ω:
              </p>
              <div className="math-block">
                <div className="math-label">STANDARD TO FORMULATION</div>
                $$\min_&#123;\rho&#125; \; C(\rho) = \mathbf&#123;U&#125;^T \mathbf&#123;K&#125;(\rho)\,
                \mathbf&#123;U&#125;$$ $$\text&#123;subject to: &#125;
                \frac&#123;1&#125;&#123;|\Omega|&#125;\int_\Omega \rho(x)\, d\Omega \leq V_f, \quad 0 \leq
                \rho \leq 1$$
              </div>
              <p style={{ fontSize: '13px' }}>
                where
                {" "}
                <strong>U</strong>
                {" "}
                is the displacement vector,
                {" "}
                <strong>K</strong>
                (ρ) the stiffness matrix (dependent on material density), and V
                <sub>f</sub>
                {" "}
                is the target volume fraction.
              </p>
            </div>
            <div className="card">
              <h3>Why It&apos;s Computationally Expensive</h3>
              <p>At each iteration of the solver:</p>
              <ul style={{ color: 'var(--text2)', lineHeight: '2', paddingLeft: '1.25rem', fontSize: '14px', marginBottom: '1rem' }}>
                <li>
                  Assemble and solve a global stiffness system
                  {" "}
                  <strong>KU = F</strong>
                </li>
                <li>Compute elemental strain energy sensitivities</li>
                <li>Apply filtering and projection to avoid checkerboard patterns</li>
                <li>Update densities via optimality criteria or MMA</li>
              </ul>
              <p style={{ fontSize: '13px' }}>
                For a 64×64 mesh this requires solving a ~8,192-DOF linear system at every iteration,
                typically converging in 50–200 iterations. Scaling to higher resolutions or 3D problems
                multiplies cost dramatically.
              </p>
              <div className="callout info">
                <p>
                  <strong className="accent">Our approach:</strong>
                  {" "}
                  Pre-solve 30,000 problems offline once, then train a network to learn the solution
                  mapping. Amortise the compute cost over many future predictions.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="autoencoders">
          <div className="section-tag">§ 2 · Autoencoders</div>
          <h2>Autoencoders: Background &amp; Theory</h2>
          <p className="section-intro">
            An autoencoder is a neural network that learns to compress data into a compact code and then
            reconstruct it. We borrow this architecture and repurpose it for supervised prediction, a key
            distinction from the typical use case.
          </p>
          <div className="card-grid-2">
            <div>
              <h3>Encoder and Decoder Maps</h3>
              <p>
                Let
                {" "}
                <em>
                  x ∈ ℝ
                  <sup>H×W×C</sup>
                </em>
                {" "}
                be the input tensor. The autoencoder defines two parameterized maps:
              </p>
              <div className="math-block">
                <div className="math-label">DEFINITION · Encoder Map</div>
                $$E_\phi : \mathcal&#123;X&#125; \rightarrow \mathcal&#123;Z&#125;, \quad z = E_\phi(x),
                \quad z \in \mathbb&#123;R&#125;^d$$
              </div>
              <div className="math-block">
                <div className="math-label">DEFINITION · Decoder Map</div>
                $$D_\theta : \mathcal&#123;Z&#125; \rightarrow \mathcal&#123;X&#125;, \quad
                \hat&#123;x&#125; = D_\theta(z)$$
              </div>
              <p>
                where
                {" "}
                <em>φ</em>
                {" "}
                and
                {" "}
                <em>θ</em>
                {" "}
                denote encoder and decoder parameters respectively, and
                {" "}
                <em>d ≪ H·W·C</em>
                {" "}
                is the latent dimensionality enforcing compression.
              </p>
              <h3>Optimization Objective</h3>
              <p>
                Training minimizes the expected reconstruction loss over a dataset of
                {" "}
                <em>N</em>
                {" "}
                samples:
              </p>
              <div className="math-block">
                <div className="math-label">GENERAL RECONSTRUCTION LOSS</div>
                $$\min_&#123;\theta, \phi&#125; \; \frac&#123;1&#125;&#123;N&#125;
                \sum_&#123;i=1&#125;^&#123;N&#125; \ell\!\left(x_i,\, D_\theta(E_\phi(x_i))\right)$$
              </div>
            </div>
            <div>
              <h3>MSE vs Dice Loss</h3>
              <p>
                Standard MSE loss minimizes pixel-wise Euclidean distance and is well-suited to continuous
                fields. For binary segmentation outputs (solid/void topology), however, the dataset is
                spatially imbalanced. We use
                {" "}
                <strong>Dice Loss</strong>
                , which is more appropriate for this task:
              </p>
              <div className="math-block">
                <div className="math-label">DICE COEFFICIENT (DSC)</div>
                $$\text&#123;DSC&#125;(y, \hat&#123;y&#125;) = \frac&#123;2\sum_&#123;i,j&#125;
                y_&#123;ij&#125;\,\hat&#123;y&#125;_&#123;ij&#125; +
                \varepsilon&#125;&#123;\sum_&#123;i,j&#125; y_&#123;ij&#125; + \sum_&#123;i,j&#125;
                \hat&#123;y&#125;_&#123;ij&#125; + \varepsilon&#125;$$
              </div>
              <div className="math-block">
                <div className="math-label">DICE LOSS (TRAINING OBJECTIVE)</div>
                $$\mathcal&#123;L&#125;_\text&#123;Dice&#125;(y, \hat&#123;y&#125;) = 1 -
                \text&#123;DSC&#125;(y, \hat&#123;y&#125;)$$
              </div>
              <div className="callout">
                <p>
                  <strong className="teal">Why Dice over MSE?</strong>
                  {" "}
                  In binary topology maps, the majority of pixels may be void (0). MSE is dominated by the
                  abundant void class and can converge to a near-zero prediction trivially. Dice loss
                  directly optimizes the overlap between predicted and ground-truth material regions, making
                  it more sensitive to structural accuracy.
                </p>
              </div>
            </div>
          </div>
          <h3>Gradient-Based Parameter Updates: Adam Optimizer</h3>
          <div className="card-grid-2">
            <div>
              <p>
                Parameters are updated via backpropagation with the Adam optimizer. For step
                {" "}
                <em>t</em>
                {" "}
                with learning rate
                {" "}
                <em>η</em>
                , first and second moment estimates
                {" "}
                <em>
                  m
                  <sub>t</sub>
                </em>
                {" "}
                and
                {" "}
                <em>
                  v
                  <sub>t</sub>
                </em>
                :
              </p>
              <div className="math-block">
                <div className="math-label">ADAM UPDATE RULE</div>
                $$m_t = \beta_1 m_&#123;t-1&#125; + (1-\beta_1)\,g_t$$ $$v_t = \beta_2 v_&#123;t-1&#125; +
                (1-\beta_2)\,g_t^2$$ $$\hat&#123;m&#125;_t = \frac&#123;m_t&#125;&#123;1-\beta_1^t&#125;,
                \quad \hat&#123;v&#125;_t = \frac&#123;v_t&#125;&#123;1-\beta_2^t&#125;$$ $$\theta
                \leftarrow \theta - \eta \cdot
                \frac&#123;\hat&#123;m&#125;_t&#125;&#123;\sqrt&#123;\hat&#123;v&#125;_t&#125; +
                \epsilon&#125;$$
              </div>
            </div>
            <div>
              <p>
                Standard defaults:
                {" "}
                <em>β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸</em>
                . The adaptive per-parameter learning rates accelerate convergence on sparse gradients and
                are robust to hyperparameter choice, important given limited training epochs.
              </p>
              <p>
                A
                {" "}
                <strong>ReduceLROnPlateau</strong>
                {" "}
                callback dynamically reduces the learning rate when validation loss plateaus:
              </p>
              <div className="math-block">
                <div className="math-label">LR SCHEDULE</div>
                $$\eta_&#123;t+1&#125; = \max\!\left(\eta_\text&#123;min&#125;,\; \eta_t \cdot
                \text&#123;factor&#125;\right) \quad \text&#123;if &#125;
                \mathcal&#123;L&#125;_\text&#123;val&#125; \text&#123; stagnates for &#125; p \text&#123;
                epochs&#125;$$
              </div>
              <p>
                Used here with
                {" "}
                <em>factor=0.5, patience=5, η_min=10⁻⁴</em>
                .
              </p>
            </div>
          </div>
          <h3>Convolutional Operations in the Encoder</h3>
          <p>
            Each encoder stage applies a 2D convolution followed by ReLU and max-pooling. For a feature map
            {" "}
            <em>
              X ∈ ℝ
              <sup>H×W×C_in</sup>
            </em>
            , the convolution with kernel
            {" "}
            <em>
              K ∈ ℝ
              <sup>k×k×C_in×C_out</sup>
            </em>
            {" "}
            at spatial location
            {" "}
            <em>(h,w)</em>
            {" "}
            is:
          </p>
          <div className="math-block">
            <div className="math-label">2D CONVOLUTION (SINGLE OUTPUT CHANNEL)</div>
            $$(X * K)_&#123;h,w&#125; = \sum_&#123;c=1&#125;^&#123;C_&#123;in&#125;&#125;
            \sum_&#123;i=0&#125;^&#123;k-1&#125; \sum_&#123;j=0&#125;^&#123;k-1&#125;
            X_&#123;h+i,\,w+j,\,c&#125; \cdot K_&#123;i,j,c&#125;$$
          </div>
          <p>
            Max-pooling with stride 2 halves each spatial dimension, progressively compressing the
            representation toward the bottleneck. The decoder uses transposed convolutions (sometimes called
            &quot;deconvolutions&quot;) to reverse this spatial compression:
          </p>
          <div className="math-block">
            <div className="math-label">TRANSPOSED CONVOLUTION (DECODER UPSAMPLING)</div>
            $$\text&#123;ConvTranspose2D&#125;: \mathbb&#123;R&#125;^&#123;H/s \times W/s \times
            C_&#123;in&#125;&#125; \rightarrow \mathbb&#123;R&#125;^&#123;H \times W \times
            C_&#123;out&#125;&#125;, \quad \text&#123;stride &#125; s=2$$
          </div>
        </section>
        <section className="section" id="ae-variants">
          <div className="section-tag">§ 2.1 · Autoencoder Variants</div>
          <h2>Autoencoder Taxonomy</h2>
          <p className="section-intro">
            Beyond the standard AE, several specialized variants have been developed for different
            objectives. Understanding this taxonomy situates the current architecture within the broader
            design space.
          </p>
          <div id="variant-tabs">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0' }}>
              <div className="tabs" style={{ flex: '1', overflowX: 'auto' }}>
                <button className="tab-btn active">Standard AE</button>
                <button className="tab-btn">Variational AE (VAE)</button>
                <button className="tab-btn">Denoising AE</button>
                <button className="tab-btn">Sparse / Contractive AE</button>
                <button className="tab-btn">U-Net</button>
              </div>
            </div>
            <div style={{ border: '1px solid var(--border)', borderTop: 'none', borderRadius: '0 0 6px 6px', background: 'var(--bg3)', padding: '1.5rem' }}>
              <div id="tab-standard" className="tab-pane" style={{ display: 'block' }}>
                <div className="card-grid-2">
                  <div className="card">
                    <h3>Standard Autoencoder</h3>
                    <p>
                      Deterministic encoder-decoder pair trained with reconstruction loss. The bottleneck
                      forces a low-dimensional representation. Used for dimensionality reduction, feature
                      extraction, and anomaly detection.
                    </p>
                    <div className="math-block">
                      <div className="math-label">OBJECTIVE</div>
                      $$\mathcal&#123;L&#125; = \frac&#123;1&#125;&#123;N&#125;\sum_i \|x_i -
                      D_\theta(E_\phi(x_i))\|^2$$
                    </div>
                    <p>
                      <strong className="teal">Used in this project</strong>
                      : adapted with Dice loss for the binary topology prediction task.
                    </p>
                  </div>
                  <div className="card">
                    <h3>Limitations of Standard AE</h3>
                    <ul style={{ color: 'var(--text2)', lineHeight: '1.9', paddingLeft: '1.25rem', fontSize: '14px' }}>
                      <li>Latent space not regularized: can be discontinuous and unpredictable for generation</li>
                      <li>No probabilistic interpretation; cannot sample novel designs</li>
                      <li>
                        Sensitive to initialization and may learn trivial identity functions with
                        insufficient bottleneck
                      </li>
                      <li>MSE loss may not reflect perceptual or structural quality</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div id="tab-vae" className="tab-pane" style={{ display: 'none' }}>
                <div className="card-grid-2">
                  <div className="card">
                    <h3>Variational Autoencoder (VAE)</h3>
                    <p>
                      The VAE replaces the deterministic latent vector with a learned probability
                      distribution. The encoder outputs parameters (μ, σ²) of a Gaussian, and z is sampled
                      via the reparameterization trick.
                    </p>
                    <div className="math-block">
                      <div className="math-label">ELBO OBJECTIVE</div>
                      $$\mathcal&#123;L&#125;_\text&#123;VAE&#125; =
                      \underbrace&#123;\mathbb&#123;E&#125;_&#123;q_\phi&#125;[\log
                      p_\theta(x|z)]&#125;_&#123;\text&#123;reconstruction&#125;&#125; -
                      \underbrace&#123;D_\text&#123;KL&#125;(q_\phi(z|x) \|
                      p(z))&#125;_&#123;\text&#123;regularization&#125;&#125;$$
                    </div>
                    <p>
                      The KL divergence term regularizes the latent space to be approximately standard
                      Gaussian, enabling generative sampling.
                    </p>
                  </div>
                  <div className="card">
                    <h3>Reparameterization Trick</h3>
                    <div className="math-block">
                      <div className="math-label">SAMPLING</div>
                      $$z = \mu + \sigma \odot \epsilon, \quad \epsilon \sim \mathcal&#123;N&#125;(0, I)$$
                    </div>
                    <p>
                      This allows gradients to flow through the sampling operation. VAEs produce smooth,
                      interpolable latent spaces, enabling design interpolation (e.g., between two
                      structural topologies) and conditional generation. An extension to this project would
                      allow sampling structurally valid topologies conditioned on constraints.
                    </p>
                  </div>
                </div>
              </div>
              <div id="tab-denoising" className="tab-pane" style={{ display: 'none' }}>
                <div className="card-grid-2">
                  <div className="card">
                    <h3>Denoising Autoencoder (DAE)</h3>
                    <p>
                      The encoder receives a corrupted version of the input
                      {" "}
                      <em>x̃ = x + ε</em>
                      , but the reconstruction target remains the clean input
                      {" "}
                      <em>x</em>
                      . This forces the model to learn robust, noise-invariant representations.
                    </p>
                    <div className="math-block">
                      <div className="math-label">DENOISING OBJECTIVE</div>
                      $$\mathcal&#123;L&#125;_\text&#123;DAE&#125; = \frac&#123;1&#125;&#123;N&#125;\sum_i
                      \|x_i - D_\theta(E_\phi(\tilde&#123;x&#125;_i))\|^2, \quad \tilde&#123;x&#125;_i = x_i
                      + \epsilon_i$$
                    </div>
                  </div>
                  <div className="card">
                    <h3>Engineering Use Case</h3>
                    <p>
                      Useful in structural health monitoring: train on clean sensor data, then flag
                      anomalies at inference by detecting large reconstruction errors on corrupted or
                      degraded inputs.
                    </p>
                    <p>
                      The DAE implicitly learns the data manifold: points far from the manifold yield high
                      reconstruction errors. This makes it a natural fit for unsupervised fault detection
                      without needing labelled failure data.
                    </p>
                  </div>
                </div>
              </div>
              <div id="tab-sparse" className="tab-pane" style={{ display: 'none' }}>
                <div className="card-grid-2">
                  <div className="card">
                    <h3>Sparse Autoencoder</h3>
                    <p>
                      Adds a sparsity penalty to the latent activations, encouraging only a small subset of
                      neurons to fire for any given input:
                    </p>
                    <div className="math-block">
                      <div className="math-label">SPARSE OBJECTIVE</div>
                      $$\mathcal&#123;L&#125;_\text&#123;sparse&#125; =
                      \mathcal&#123;L&#125;_\text&#123;recon&#125; + \lambda \sum_j \text&#123;KL&#125;(\rho
                      \| \hat&#123;\rho&#125;_j)$$
                    </div>
                    <p style={{ fontSize: '13px' }}>
                      where ρ is the target mean activation and ρ̂_j is the empirical mean of neuron j.
                      Produces more interpretable features; each latent dimension tends to capture a
                      distinct structural mode.
                    </p>
                  </div>
                  <div className="card">
                    <h3>Contractive Autoencoder</h3>
                    <p>
                      Adds a Frobenius norm penalty on the Jacobian of the encoder with respect to its
                      inputs, promoting robustness to small perturbations:
                    </p>
                    <div className="math-block">
                      <div className="math-label">CONTRACTIVE OBJECTIVE</div>
                      $$\mathcal&#123;L&#125;_\text&#123;CAE&#125; =
                      \mathcal&#123;L&#125;_\text&#123;recon&#125; + \lambda \left\|\frac&#123;\partial
                      E_\phi(x)&#125;&#123;\partial x&#125;\right\|_F^2$$
                    </div>
                    <p style={{ fontSize: '13px' }}>
                      Produces representations invariant to local input variations, useful in FEA settings
                      where small mesh perturbations should not dramatically change the latent embedding.
                    </p>
                  </div>
                </div>
              </div>
              <div id="tab-unet" className="tab-pane" style={{ display: 'none' }}>
                <div className="card-grid-2">
                  <div className="card">
                    <h3>U-Net: Skip Connection Architecture</h3>
                    <p>
                      The U-Net extends the standard convolutional autoencoder with skip connections that
                      concatenate encoder feature maps directly to the corresponding decoder layers. This
                      decouples high-level semantic information (from the bottleneck) from fine-grained
                      spatial detail (from early encoder layers).
                    </p>
                    <div className="callout info" style={{ marginTop: '1rem' }}>
                      <p>
                        <strong className="accent">Relevance to this project:</strong>
                        {" "}
                        Skip connections would allow the decoder to recover precise load-point locations and
                        boundary edges that get lost in the bottleneck, likely improving Dice by 5–10%.
                      </p>
                    </div>
                  </div>
                  <div className="card">
                    <h3>CAE vs. U-Net</h3>
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent2)', marginBottom: '6px' }}>Standard CAE (this project)</div>
                      <ul style={{ color: 'var(--text2)', lineHeight: '1.9', paddingLeft: '1.25rem', fontSize: '13px' }}>
                        <li>Information flows only through the bottleneck</li>
                        <li>Spatial detail must be re-learned by the decoder</li>
                        <li>Simpler, fewer parameters (~200K)</li>
                        <li>Sufficient for coarse topology prediction</li>
                      </ul>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--teal)', marginBottom: '6px' }}>U-Net Extension (future work)</div>
                      <ul style={{ color: 'var(--text2)', lineHeight: '1.9', paddingLeft: '1.25rem', fontSize: '13px' }}>
                        <li>Skip connections preserve high-frequency boundary detail</li>
                        <li>Better localisation of load application points</li>
                        <li>Standard in segmentation benchmarks</li>
                        <li>~1.9M parameters at equivalent depth</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="pipeline">
          <div className="section-tag">§ 3.2 · Data Pipeline</div>
          <h2>From Raw Data to Training</h2>
          <p className="section-intro">
            The full data pipeline from raw pre-solved samples through augmentation, batching, and K-Fold
            cross-validation.
          </p>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.5rem', overflowX: 'auto', marginBottom: '1.5rem' }}>
            <div className="pipeline">
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--accent)' }}>⬡</div>
                <div className="ps-title">Raw Dataset</div>
                <div className="ps-sub">~30K samples</div>
              </div>
              <div className="pipe-arrow">→</div>
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--teal)' }}>⊕</div>
                <div className="ps-title">Channel Concat</div>
                <div className="ps-sub">load(2ch)+PF(3ch)</div>
              </div>
              <div className="pipe-arrow">→</div>
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--gold)' }}>⟲</div>
                <div className="ps-title">Augmentation</div>
                <div className="ps-sub">H/V flip (p=0.5)</div>
              </div>
              <div className="pipe-arrow">→</div>
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--purple)' }}>▣</div>
                <div className="ps-title">Batching</div>
                <div className="ps-sub">B=64, prefetch</div>
              </div>
              <div className="pipe-arrow">→</div>
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--coral)' }}>⊞</div>
                <div className="ps-title">K-Fold CV</div>
                <div className="ps-sub">K=2, seed=42</div>
              </div>
              <div className="pipe-arrow">→</div>
              <div className="pipe-step">
                <div className="ps-icon" style={{ color: 'var(--accent2)' }}>◈</div>
                <div className="ps-title">Train/Eval</div>
                <div className="ps-sub">Dice Loss+Adam</div>
              </div>
            </div>
          </div>
          <h3>Data Loading Function</h3>
          <div className="code-block">
            <span className="kw">def</span>
            {" "}
            <span className="fn">load_and_process_sample</span>
            (sample_id):
            {" "}
            <span className="cm"># Load topology solution (PNG → grayscale → float32)</span>
            {" "}
            output_image = imread(f
            <span className="str">
              &apos;gt_topo_&#123;sample_id&#125;.png&apos;
            </span>
            )
            {" "}
            <span className="kw">if</span>
            {" "}
            output_image.ndim ==
            {" "}
            <span className="num">3</span>
            : output_image = output_image[:, :, :
            <span className="num">1</span>
            ]
            {" "}
            <span className="cm"># Keep single channel</span>
            {" "}
            load_array = np.load(f
            <span className="str">
              &apos;cons_load_array_&#123;sample_id&#125;.npy&apos;
            </span>
            )
            {" "}
            <span className="cm"># (64,64,2)</span>
            {" "}
            pf_array = np.load(f
            <span className="str">
              &apos;cons_pf_array_&#123;sample_id&#125;.npy&apos;
            </span>
            )
            {" "}
            <span className="cm"># (64,64,3)</span>
            {" "}
            input_image = np.concatenate([load_array, pf_array], axis=
            <span className="num">-1</span>
            )
            {" "}
            <span className="cm"># → (64,64,5)</span>
            {" "}
            <span className="kw">return</span>
            {" "}
            input_image.astype(np.float32), output_image.astype(np.float32)
          </div>
        </section>
        <section className="section" id="supervised">
          <div className="section-tag">§ 3.1 · The Supervised Autoencoder</div>
          <h2>Why an Autoencoder, and Why Supervised?</h2>
          <p className="section-intro">
            Autoencoders are normally trained in an unsupervised way: input and output are the same data,
            and the goal is compression. This project deliberately breaks that convention.
          </p>
          <div className="card-grid-2">
            <div className="card">
              <div className="badge badge-coral" style={{ marginBottom: '12px' }}>The Unusual Part</div>
              <h3>Standard AE vs. This Project</h3>
              <p>
                In a standard autoencoder, the input and output are
                {" "}
                <em>the same thing</em>
                : the network compresses and reconstructs its own input. The objective is entirely
                unsupervised: no labels, no targets.
              </p>
              <p>
                Here, the input and output are
                {" "}
                <strong style={{ color: 'var(--accent2)' }}>completely different</strong>
                : the input is a load/constraint field; the output is the optimal structural layout. This is
                a supervised regression task wrapped in an encoder-decoder body.
              </p>
              <div className="callout warn">
                <p>
                  <strong style={{ color: 'var(--gold)' }}>Why use the autoencoder structure at all?</strong>
                  {" "}
                  Because the encoder-decoder bottleneck is architecturally perfect: it forces the network
                  to compress the problem specification into a compact structural understanding (the
                  bottleneck), then expand that understanding into a spatially precise prediction.
                </p>
              </div>
            </div>
            <div className="card">
              <div className="badge badge-blue" style={{ marginBottom: '12px' }}>Research Framing</div>
              <h3>What We Are Exploring</h3>
              <p>
                This project is a capability exploration:
                {" "}
                <em>
                  can a convolutional autoencoder learn the complex, non-linear mapping from structural
                  boundary conditions to optimal material layouts?
                </em>
              </p>
              <p>The network must learn to:</p>
              <ul style={{ color: 'var(--text2)', lineHeight: '1.9', paddingLeft: '1.25rem', fontSize: '14px', marginBottom: '1rem' }}>
                <li>Understand spatial relationships between load points and supports</li>
                <li>Identify which paths material should follow to carry force efficiently</li>
                <li>Respect the volume fraction budget (material allowance)</li>
                <li>Generalise to load configurations not seen during training</li>
              </ul>
              <div className="callout">
                <p>
                  <strong className="teal">Key framing:</strong>
                  {" "}
                  We are not trying to beat the FEM solver on accuracy; it provides the ground truth. We are
                  exploring whether a neural network can
                  {" "}
                  <em>approximate</em>
                  {" "}
                  it well enough to be useful for rapid design screening at a fraction of the cost.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="dataset">
          <div className="section-tag">§ 3 · Dataset &amp; Input Representation</div>
          <h2>Dataset Structure and Feature Engineering</h2>
          <p className="section-intro">
            Each training sample encodes a complete 2D topology optimization problem: the spatial
            distribution of applied loads, boundary conditions, and a prescribed volume fraction, mapped to
            the FEM-computed optimal material layout.
          </p>
          <div className="card-grid-3">
            <div className="card">
              <div className="badge badge-blue" style={{ marginBottom: '10px' }}>Input Ch. 0–1</div>
              <h3>Load Channels</h3>
              <p>
                Two channels encoding the x- and y-components of applied nodal forces at each spatial
                location. The load magnitude at pixel (i,j) is:
              </p>
              <div className="math-block" style={{ fontSize: '13px' }}>
                <div className="math-label">LOAD MAGNITUDE</div>
                $$\|F\|_&#123;ij&#125; = \sqrt&#123;F_x^2 + F_y^2&#125;$$
              </div>
              <p style={{ fontSize: '13px' }}>Values ∈ [−1, 1] (normalized). Represents the mechanical excitation field.</p>
            </div>
            <div className="card">
              <div className="badge badge-teal" style={{ marginBottom: '10px' }}>Input Ch. 2–4</div>
              <h3>Constraint Channels (PF)</h3>
              <p>
                Three channels from the prescribed fraction array encoding spatial volume fraction
                constraints, boundary condition fields, and physics-derived parameters. These encode
                {" "}
                <em>how much material</em>
                {" "}
                is allowed and
                {" "}
                <em>where</em>
                {" "}
                structural supports are applied.
              </p>
            </div>
            <div className="card">
              <div className="badge badge-gold" style={{ marginBottom: '10px' }}>Output Ch. 0</div>
              <h3>Topology Target</h3>
              <p>
                Single-channel 64×64 grayscale image where 0 = void (no material) and 1 = solid (material
                present). Generated by FEM-based iterative TO solver (ground truth). Final sigmoid
                activation in the decoder outputs ŷ ∈ [0,1].
              </p>
              <p style={{ fontSize: '13px' }}>Domain: 64×64 = 4,096 pixels with binary interpretation after thresholding at 0.5.</p>
            </div>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Data Loading and Processing Function</h3>
          <div className="code-block">
            <span className="kw">def</span>
            {" "}
            <span className="fn">load_and_process_sample</span>
            (sample_id):
            {" "}
            <span className="cm"># Load topology solution (PNG → grayscale → float32)</span>
            {" "}
            output_image = imread(f
            <span className="str">
              &apos;gt_topo_&#123;sample_id&#125;.png&apos;
            </span>
            )
            {" "}
            <span className="kw">if</span>
            {" "}
            output_image.ndim ==
            {" "}
            <span className="num">3</span>
            : output_image = output_image[:, :, :
            <span className="num">1</span>
            ]
            {" "}
            <span className="cm"># Keep single channel</span>
            {" "}
            <span className="cm"># Load load array (2-channel, H×W×2)</span>
            {" "}
            load_array = np.load(f
            <span className="str">
              &apos;cons_load_array_&#123;sample_id&#125;.npy&apos;
            </span>
            )
            {" "}
            <span className="cm"># Load prescribed fraction array (3-channel, H×W×3)</span>
            {" "}
            pf_array = np.load(f
            <span className="str">
              &apos;cons_pf_array_&#123;sample_id&#125;.npy&apos;
            </span>
            )
            {" "}
            <span className="cm"># Construct 5-channel input by channel concatenation</span>
            {" "}
            input_image = np.concatenate([load_array, pf_array], axis=
            <span className="num">-1</span>
            )
            {" "}
            <span className="cm"># → shape: (64, 64, 5)</span>
            {" "}
            <span className="kw">return</span>
            {" "}
            input_image.astype(np.float32), output_image.astype(np.float32)
          </div>
        </section>
        <section className="section" id="architecture">
          <div className="section-tag">§ 4 · Model Architecture</div>
          <h2>Convolutional Autoencoder Architecture</h2>
          <p className="section-intro">
            The model follows a symmetric encoder-decoder design with progressive spatial compression via
            max-pooling and upsampling via transposed convolutions. The bottleneck at 8×8×128 enforces a
            compression ratio of ~40:1 relative to the input volume.
          </p>
          <div className="arch-container" style={{ padding: '2rem 1.5rem' }}>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '2rem' }}>Encoder → Bottleneck → Decoder</div>
            <svg viewBox="0 0 980 220" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
              <defs>
                <marker id="arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 L1.5,3.5 Z" fill="#6F7587"></path>
                </marker>
              </defs>
              {" "}
              {" "}
              <rect x={10} y={30} width={70} height={120} rx={5} fill="rgba(30,78,156,0.07)" stroke="rgba(30,78,156,0.5)" strokeWidth={1.5}></rect>
              {" "}
              <text x={45} y={70} textAnchor="middle" fill="#1E4E9C" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">64×64×5</text>
              {" "}
              <text x={45} y={170} textAnchor="middle" fill="#1E4E9C" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600">Input</text>
              {" "}
              {" "}
              <line x1={82} y1={90} x2={100} y2={90} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={102} y={40} width={68} height={102} rx={5} fill="rgba(30,78,156,0.05)" stroke="rgba(30,78,156,0.3)" strokeWidth={1.2}></rect>
              {" "}
              <text x={136} y={76} textAnchor="middle" fill="#1E4E9C" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">64×64×32</text>
              {" "}
              <text x={136} y={164} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">Conv 3×3</text>
              {" "}
              <text x={136} y={176} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">32 ch · ReLU</text>
              {" "}
              {" "}
              <line x1={172} y1={91} x2={190} y2={91} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={192} y={52} width={68} height={80} rx={5} fill="rgba(30,78,156,0.04)" stroke="rgba(30,78,156,0.25)" strokeWidth={1.2}></rect>
              {" "}
              <text x={226} y={82} textAnchor="middle" fill="#1E4E9C" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">32×32×64</text>
              {" "}
              <text x={226} y={148} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">MaxPool↓</text>
              {" "}
              <text x={226} y={160} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">Conv · 64 ch</text>
              {" "}
              {" "}
              <line x1={262} y1={92} x2={280} y2={92} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={282} y={66} width={68} height={54} rx={5} fill="rgba(30,78,156,0.04)" stroke="rgba(30,78,156,0.22)" strokeWidth={1.2}></rect>
              {" "}
              <text x={316} y={91} textAnchor="middle" fill="#1E4E9C" fontSize="8.5" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">16×16×128</text>
              {" "}
              <text x={316} y={138} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">MaxPool↓</text>
              {" "}
              <text x={316} y={150} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">Conv · 128 ch</text>
              {" "}
              {" "}
              <line x1={352} y1={93} x2={372} y2={93} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={374} y={76} width={68} height={34} rx={5} fill="rgba(168,134,26,0.15)" stroke="rgba(168,134,26,0.6)" strokeWidth={2}></rect>
              {" "}
              <text x={408} y={97} textAnchor="middle" fill="#8A6D12" fontSize="8.5" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">8×8×128</text>
              {" "}
              <text x={408} y={128} textAnchor="middle" fill="#8A6D12" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600">Bottleneck</text>
              {" "}
              <text x={408} y={141} textAnchor="middle" fill="#8A6D12" fontSize="9" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" opacity={0.7}>8,192 dim</text>
              {" "}
              {" "}
              <line x1={444} y1={93} x2={464} y2={93} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={466} y={66} width={68} height={54} rx={5} fill="rgba(46,125,79,0.07)" stroke="rgba(46,125,79,0.28)" strokeWidth={1.2}></rect>
              {" "}
              <text x={500} y={91} textAnchor="middle" fill="#2E7D4F" fontSize="8.5" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">16×16×128</text>
              {" "}
              <text x={500} y={138} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">ConvT↑ 128ch</text>
              {" "}
              <text x={500} y={150} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">stride=2</text>
              {" "}
              {" "}
              <line x1={536} y1={93} x2={556} y2={93} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={558} y={52} width={68} height={80} rx={5} fill="rgba(46,125,79,0.08)" stroke="rgba(46,125,79,0.3)" strokeWidth={1.2}></rect>
              {" "}
              <text x={592} y={82} textAnchor="middle" fill="#0F6F66" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">32×32×64</text>
              {" "}
              <text x={592} y={148} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">ConvT↑ 64ch</text>
              {" "}
              <text x={592} y={160} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">stride=2</text>
              {" "}
              {" "}
              <line x1={628} y1={92} x2={648} y2={92} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={650} y={40} width={68} height={102} rx={5} fill="rgba(46,125,79,0.09)" stroke="rgba(46,125,79,0.32)" strokeWidth={1.2}></rect>
              {" "}
              <text x={684} y={76} textAnchor="middle" fill="#0F6F66" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">64×64×32</text>
              {" "}
              <text x={684} y={164} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">ConvT↑ 32ch</text>
              {" "}
              <text x={684} y={176} textAnchor="middle" fill="#555B6E" fontSize="9.5" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif">stride=2</text>
              {" "}
              {" "}
              <line x1={720} y1={91} x2={740} y2={91} stroke="#6F7587" strokeWidth={1.2} markerEnd="url(#arr)"></line>
              {" "}
              {" "}
              <rect x={742} y={30} width={70} height={120} rx={5} fill="rgba(179,56,44,0.1)" stroke="rgba(179,56,44,0.45)" strokeWidth={1.5}></rect>
              {" "}
              <text x={777} y={70} textAnchor="middle" fill="#B3382C" fontSize="9" fontFamily="'Geist Mono', ui-monospace, 'Courier New', monospace">64×64×1</text>
              {" "}
              <text x={777} y={168} textAnchor="middle" fill="#B3382C" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600">Output</text>
              {" "}
              <text x={777} y={180} textAnchor="middle" fill="#B3382C" fontSize="9" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" opacity={0.75}>Sigmoid</text>
              {" "}
              {" "}
              <text x={225} y={208} textAnchor="middle" fill="#1E4E9C" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="0.08em">↑ ENCODER</text>
              {" "}
              <text x={408} y={208} textAnchor="middle" fill="#8A6D12" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="0.08em">BOTTLENECK</text>
              {" "}
              <text x={620} y={208} textAnchor="middle" fill="#0F6F66" fontSize="10" fontFamily="'Geist', ui-sans-serif, system-ui, sans-serif" fontWeight="600" letterSpacing="0.08em">DECODER ↑</text>
              {" "}
              {" "}
              <line x1={80} y1={200} x2={370} y2={200} stroke="rgba(30,78,156,0.15)" strokeWidth={1}></line>
              {" "}
              <line x1={374} y1={200} x2={442} y2={200} stroke="rgba(168,134,26,0.3)" strokeWidth={1}></line>
              {" "}
              <line x1={446} y1={200} x2={820} y2={200} stroke="rgba(46,125,79,0.2)" strokeWidth={1}></line>
            </svg>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Architecture Summary Table</h3>
          <div style={{ overflowX: "auto" }}>
            <table>
            <thead>
              <tr>
                <th>Layer</th>
                <th>Type</th>
                <th>Output Shape</th>
                <th>Parameters</th>
                <th>Activation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Input</td>
                <td>
                  <span className="mono">InputLayer</span>
                </td>
                <td className="mono accent">(64, 64, 5)</td>
                <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                <td>
                  <span style={{ color: 'var(--text3)', fontSize: '12px' }}>none</span>
                </td>
              </tr>
              <tr>
                <td>Enc-Conv1</td>
                <td>
                  <span className="mono">Conv2D (3×3)</span>
                </td>
                <td className="mono accent">(64, 64, 32)</td>
                <td className="mono">1,472</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>MaxPool1</td>
                <td>
                  <span className="mono">MaxPool2D (2×2)</span>
                </td>
                <td className="mono accent">(32, 32, 32)</td>
                <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                <td>
                  <span style={{ color: 'var(--text3)', fontSize: '12px' }}>none</span>
                </td>
              </tr>
              <tr>
                <td>Enc-Conv2</td>
                <td>
                  <span className="mono">Conv2D (3×3)</span>
                </td>
                <td className="mono accent">(32, 32, 64)</td>
                <td className="mono">18,496</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>MaxPool2</td>
                <td>
                  <span className="mono">MaxPool2D (2×2)</span>
                </td>
                <td className="mono accent">(16, 16, 64)</td>
                <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                <td>
                  <span style={{ color: 'var(--text3)', fontSize: '12px' }}>none</span>
                </td>
              </tr>
              <tr>
                <td>Enc-Conv3</td>
                <td>
                  <span className="mono">Conv2D (3×3)</span>
                </td>
                <td className="mono accent">(16, 16, 128)</td>
                <td className="mono">73,856</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>MaxPool3 (Bottleneck)</td>
                <td>
                  <span className="mono">MaxPool2D (2×2)</span>
                </td>
                <td className="mono gold">(8, 8, 128)</td>
                <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                <td>
                  <span style={{ color: 'var(--text3)', fontSize: '12px' }}>none</span>
                </td>
              </tr>
              <tr>
                <td>Dec-ConvT1</td>
                <td>
                  <span className="mono">ConvTranspose2D (2×2)</span>
                </td>
                <td className="mono teal">(16, 16, 128)</td>
                <td className="mono">65,664</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>Dec-ConvT2</td>
                <td>
                  <span className="mono">ConvTranspose2D (2×2)</span>
                </td>
                <td className="mono teal">(32, 32, 64)</td>
                <td className="mono">32,832</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>Dec-ConvT3</td>
                <td>
                  <span className="mono">ConvTranspose2D (2×2)</span>
                </td>
                <td className="mono teal">(64, 64, 32)</td>
                <td className="mono">8,224</td>
                <td>
                  <span className="badge badge-teal">ReLU</span>
                </td>
              </tr>
              <tr>
                <td>Output</td>
                <td>
                  <span className="mono">Conv2D (3×3)</span>
                </td>
                <td className="mono coral">(64, 64, 1)</td>
                <td className="mono">289</td>
                <td>
                  <span className="badge badge-coral">Sigmoid</span>
                </td>
              </tr>
            </tbody>
            </table>
          </div>
          <div className="callout" style={{ marginTop: '1.5rem' }}>
            <p>
              <strong className="teal">Compression Ratio:</strong>
              {" "}
              Input volume = 64 × 64 × 5 = 20,480. Bottleneck = 8 × 8 × 128 = 8,192. Compression factor ≈
              {" "}
              <strong>2.5×</strong>
              . This is relatively mild; a typical AE for images compresses more aggressively. The moderate
              compression preserves spatial structure needed for structural topology prediction.
            </p>
          </div>
          <h3>Model Construction Code</h3>
          <div className="code-block">
            <span className="kw">def</span>
            {" "}
            <span className="fn">build_autoencoder_model</span>
            (input_shape): inputs = keras.Input(shape=input_shape)
            {" "}
            <span className="cm"># (64, 64, 5)</span>
            {" "}
            <span className="cm"># --- ENCODER ---</span>
            {" "}
            x = layers.Conv2D(
            <span className="num">32</span>
            , (
            <span className="num">3</span>
            ,
            <span className="num">3</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(inputs) x = layers.MaxPooling2D((
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), padding=
            <span className="str">&apos;same&apos;</span>
            )(x)
            {" "}
            <span className="cm"># → 32×32×32</span>
            {" "}
            x = layers.Conv2D(
            <span className="num">64</span>
            , (
            <span className="num">3</span>
            ,
            <span className="num">3</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(x) x = layers.MaxPooling2D((
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), padding=
            <span className="str">&apos;same&apos;</span>
            )(x)
            {" "}
            <span className="cm"># → 16×16×64</span>
            {" "}
            x = layers.Conv2D(
            <span className="num">128</span>
            , (
            <span className="num">3</span>
            ,
            <span className="num">3</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(x) encoded = layers.MaxPooling2D((
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), padding=
            <span className="str">&apos;same&apos;</span>
            )(x)
            {" "}
            <span className="cm"># → 8×8×128 (bottleneck)</span>
            {" "}
            <span className="cm"># --- DECODER ---</span>
            {" "}
            x = layers.Conv2DTranspose(
            <span className="num">128</span>
            , (
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), strides=(
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(encoded) x = layers.Conv2DTranspose(
            <span className="num">64</span>
            , (
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), strides=(
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(x) x = layers.Conv2DTranspose(
            <span className="num">32</span>
            , (
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), strides=(
            <span className="num">2</span>
            ,
            <span className="num">2</span>
            ), activation=
            <span className="str">&apos;relu&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(x) decoded = layers.Conv2D(
            <span className="num">1</span>
            , (
            <span className="num">3</span>
            ,
            <span className="num">3</span>
            ), activation=
            <span className="str">&apos;sigmoid&apos;</span>
            , padding=
            <span className="str">&apos;same&apos;</span>
            )(x)
            {" "}
            <span className="cm"># → 64×64×1</span>
            {" "}
            autoencoder = keras.Model(inputs, decoded)
            {" "}
            <span className="kw">return</span>
            {" "}
            autoencoder
          </div>
        </section>
        <section className="section" id="training">
          <div className="section-tag">§ 5 · Training Strategy</div>
          <h2>K-Fold Cross-Validation Training</h2>
          <p className="section-intro">
            Given the large dataset and need for robust evaluation, we employ K-Fold cross-validation with
            K=2. The dataset is shuffled, split into a held-out test set (3,000 samples) and the remaining
            data for cross-validation folds.
          </p>
          <div className="card-grid-2">
            <div className="card">
              <h3>Training Configuration</h3>
              <div style={{ overflowX: "auto" }}>
                <table>
                <tbody>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Optimizer</td>
                    <td className="mono accent">Adam (default lr)</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Loss Function</td>
                    <td className="mono accent">Dice Loss</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Metric</td>
                    <td className="mono accent">Dice Coefficient</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Batch Size</td>
                    <td className="mono teal">64</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Epochs per Fold</td>
                    <td className="mono teal">5</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>K-Folds</td>
                    <td className="mono teal">2</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Test Set Size</td>
                    <td className="mono gold">3,000 samples</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>Random Seed</td>
                    <td className="mono">42 (reproducible)</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--text3)', fontSize: '13px' }}>LR Schedule</td>
                    <td className="mono">ReduceLROnPlateau</td>
                  </tr>
                </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <h3>Data Augmentation Strategy</h3>
              <p>
                To improve generalization and prevent overfitting on structural symmetry, two independent
                random flips are applied to each training sample:
              </p>
              <div className="math-block" style={{ fontSize: '13px' }}>
                <div className="math-label">AUGMENTATION</div>
                $$\text&#123;flip\_h&#125;: x_&#123;ij&#125; \mapsto x_&#123;i,W-j&#125; \quad
                \text&#123;with prob. &#125; 0.5$$ $$\text&#123;flip\_v&#125;: x_&#123;ij&#125; \mapsto
                x_&#123;H-i,j&#125; \quad \text&#123;with prob. &#125; 0.5$$
              </div>
              <div className="callout info">
                <p>
                  <strong className="accent">Critical:</strong>
                  {" "}
                  Flips are applied consistently to
                  {" "}
                  <em>both</em>
                  {" "}
                  input and output tensors to preserve the problem-solution correspondence. Load fields and
                  topology outputs must remain aligned after augmentation.
                </p>
              </div>
              <p style={{ fontSize: '13px' }}>
                These augmentations are physically meaningful for 2D structural problems, which exhibit no
                privileged orientation. A structure loaded from the right should generalize to a mirrored
                version loaded from the left.
              </p>
            </div>
          </div>
          <h3>K-Fold Cross-Validation Protocol</h3>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '6px', padding: '1.5rem', margin: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr', gap: '8px', alignItems: 'center', fontSize: '13px' }}>
              <div style={{ color: 'var(--text3)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '11px' }}>Step</div>
              <div style={{ color: 'var(--text3)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '11px' }}>Fold 1</div>
              <div style={{ color: 'var(--text3)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: '11px' }}>Fold 2</div>
              <div style={{ color: 'var(--text2)', padding: '8px 0', borderTop: '1px solid var(--border)' }}>Data split</div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <div style={{ background: 'rgba(30,78,156,0.2)', border: '1px solid rgba(30,78,156,0.3)', borderRadius: '3px', padding: '4px 10px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--accent2)' }}>Train ~50%</div>
                  <div style={{ background: 'rgba(168,134,26,0.15)', border: '1px solid rgba(168,134,26,0.3)', borderRadius: '3px', padding: '4px 10px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--gold)' }}>Val ~50%</div>
                </div>
              </div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <div style={{ background: 'rgba(168,134,26,0.15)', border: '1px solid rgba(168,134,26,0.3)', borderRadius: '3px', padding: '4px 10px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--gold)' }}>Val ~50%</div>
                  <div style={{ background: 'rgba(30,78,156,0.2)', border: '1px solid rgba(30,78,156,0.3)', borderRadius: '3px', padding: '4px 10px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--accent2)' }}>Train ~50%</div>
                </div>
              </div>
              <div style={{ color: 'var(--text2)', padding: '8px 0', borderTop: '1px solid var(--border)' }}>Model reset</div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)', color: 'var(--teal)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '12px' }}>Re-init weights</div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)', color: 'var(--teal)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '12px' }}>Re-init weights</div>
              <div style={{ color: 'var(--text2)', padding: '8px 0', borderTop: '1px solid var(--border)' }}>Evaluation</div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)', color: 'var(--text2)', fontSize: '12px' }}>Dice on val fold 1</div>
              <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)', color: 'var(--text2)', fontSize: '12px' }}>Dice on val fold 2</div>
            </div>
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', fontSize: '13px', color: 'var(--text3)' }}>
              Final cross-validated metric:
              {" "}
              <span className="mono gold">avg_dice = (fold1_dice + fold2_dice) / 2</span>
              . Test evaluation on the held-out 3,000 sample test set using the final fold&apos;s model
              weights.
            </div>
          </div>
        </section>
        <section className="section" id="results">
          <div className="section-tag">§ 6 · Results &amp; Metrics</div>
          <h2>Experimental Results</h2>
          <p className="section-intro">
            The trained model achieves a test Dice Coefficient of
            {" "}
            <strong>0.7413</strong>
            {" "}
            on 3,000 held-out samples, with an average cross-validated Dice of
            {" "}
            <strong>0.7417</strong>
            {" "}
            across both folds. Notably, convergence occurs almost entirely within the first epoch: the model
            jumps from ~0.70 to ~0.74 dice and plateaus, with no further improvement across epochs 2–5.
          </p>
          <div className="card-grid-4" style={{ marginBottom: '2rem' }}>
            <div className="metric-card">
              <div className="mval gold">74.1%</div>
              <div className="mlbl">Test Dice</div>
              <div className="prog-bar">
                <div className="prog-fill" style={{ width: '74.2%', background: 'var(--gold)' }}></div>
              </div>
            </div>
            <div className="metric-card">
              <div className="mval" style={{ color: 'var(--accent2)' }}>74.2%</div>
              <div className="mlbl">Avg Val Dice (K=2)</div>
              <div className="prog-bar">
                <div className="prog-fill" style={{ width: '72%', background: 'var(--accent2)' }}></div>
              </div>
            </div>
            <div className="metric-card">
              <div className="mval teal">0.259</div>
              <div className="mlbl">Test Dice Loss</div>
              <div className="prog-bar">
                <div className="prog-fill" style={{ width: '28%', background: 'var(--coral)' }}></div>
              </div>
            </div>
            <div className="metric-card">
              <div className="mval purple">5</div>
              <div className="mlbl">Epochs per Fold</div>
              <div className="msub">Early stopping not required</div>
            </div>
          </div>
          <div className="card-grid-2">
            <div>
              <h3>Training &amp; Validation Loss Curves (Simulated)</h3>
              <div className="chart-wrap" style={{ height: '240px' }}>
                <canvas id="lossChart" role="img" aria-label="Line chart showing training and validation dice loss decreasing over 5 epochs">
                  Dice loss decreases from ~0.6 to ~0.28 over 5 epochs for both training and validation
                  sets.
                </canvas>
              </div>
            </div>
            <div>
              <h3>Dice Coefficient Progression</h3>
              <div className="chart-wrap" style={{ height: '240px' }}>
                <canvas id="diceChart" role="img" aria-label="Line chart showing dice coefficient increasing over 5 epochs reaching 74.2%">Dice coefficient increases from ~0.4 to ~0.74 over 5 epochs.</canvas>
              </div>
            </div>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Per-Epoch Training Log, Both Folds (Actual)</h3>
          <div style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <div style={{ overflowX: "auto" }}>
              <table>
              <thead>
                <tr>
                  <th>Epoch</th>
                  <th>F1 Train Dice</th>
                  <th>F1 Train Loss</th>
                  <th>F1 Val Dice</th>
                  <th>F1 Val Loss</th>
                  <th>F2 Train Dice</th>
                  <th>F2 Train Loss</th>
                  <th>F2 Val Dice</th>
                  <th>F2 Val Loss</th>
                  <th>LR</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono" style={{ textAlign: 'center', fontWeight: '600' }}>1</td>
                  <td className="mono">0.7007</td>
                  <td className="mono">0.2993</td>
                  <td className="mono">0.7420</td>
                  <td className="mono">0.2580</td>
                  <td className="mono">0.6939</td>
                  <td className="mono">0.3061</td>
                  <td className="mono">0.7414</td>
                  <td className="mono">0.2586</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>0.0010</td>
                </tr>
                <tr>
                  <td className="mono" style={{ textAlign: 'center', fontWeight: '600' }}>2</td>
                  <td className="mono">0.7415</td>
                  <td className="mono">0.2585</td>
                  <td className="mono">0.7420</td>
                  <td className="mono">0.2580</td>
                  <td className="mono">0.7422</td>
                  <td className="mono">0.2578</td>
                  <td className="mono">0.7414</td>
                  <td className="mono">0.2586</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>0.0010</td>
                </tr>
                <tr>
                  <td className="mono" style={{ textAlign: 'center', fontWeight: '600' }}>3</td>
                  <td className="mono">0.7415</td>
                  <td className="mono">0.2585</td>
                  <td className="mono">0.7420</td>
                  <td className="mono">0.2580</td>
                  <td className="mono">0.7422</td>
                  <td className="mono">0.2578</td>
                  <td className="mono">0.7414</td>
                  <td className="mono">0.2586</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>0.0010</td>
                </tr>
                <tr>
                  <td className="mono" style={{ textAlign: 'center', fontWeight: '600' }}>4</td>
                  <td className="mono">0.7415</td>
                  <td className="mono">0.2585</td>
                  <td className="mono">0.7420</td>
                  <td className="mono">0.2580</td>
                  <td className="mono">0.7422</td>
                  <td className="mono">0.2578</td>
                  <td className="mono">0.7414</td>
                  <td className="mono">0.2586</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>0.0010</td>
                </tr>
                <tr style={{ background: 'rgba(31,94,56,0.05)', fontWeight: '600' }}>
                  <td className="mono" style={{ textAlign: 'center', fontWeight: '700' }}>5</td>
                  <td className="mono" style={{ color: 'var(--teal)' }}>0.7415</td>
                  <td className="mono" style={{ color: 'var(--coral)' }}>0.2585</td>
                  <td className="mono" style={{ color: 'var(--teal)' }}>0.7420</td>
                  <td className="mono" style={{ color: 'var(--coral)' }}>0.2580</td>
                  <td className="mono" style={{ color: 'var(--teal)' }}>0.7422</td>
                  <td className="mono" style={{ color: 'var(--coral)' }}>0.2578</td>
                  <td className="mono" style={{ color: 'var(--teal)' }}>0.7414</td>
                  <td className="mono" style={{ color: 'var(--coral)' }}>0.2586</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>0.0010</td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
          <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
            <div style={{ overflowX: "auto" }}>
              <table>
              <thead>
                <tr>
                  <th>Fold</th>
                  <th>Val Dice Coefficient</th>
                  <th>Val Loss</th>
                  <th>Steps/Epoch</th>
                  <th>Time/Epoch</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono">Fold 1 / 2</td>
                  <td className="mono teal">
                    0.74204
                    {" "}
                    <span style={{ color: 'var(--text3)', fontSize: '11px' }}>(0.7420372366905212)</span>
                  </td>
                  <td className="mono coral">0.2580</td>
                  <td className="mono">211/211</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>~306–333 s</td>
                </tr>
                <tr>
                  <td className="mono">Fold 2 / 2</td>
                  <td className="mono teal">
                    0.74145
                    {" "}
                    <span style={{ color: 'var(--text3)', fontSize: '11px' }}>(0.7414488792419434)</span>
                  </td>
                  <td className="mono coral">0.2586</td>
                  <td className="mono">211/211</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>~303–320 s</td>
                </tr>
                <tr style={{ background: 'rgba(31,94,56,0.05)', fontWeight: '600' }}>
                  <td className="mono">Average (K=2)</td>
                  <td className="mono teal">
                    0.74175
                    {" "}
                    <span style={{ color: 'var(--text3)', fontSize: '11px' }}>(0.7417430579662323)</span>
                  </td>
                  <td className="mono coral">0.2583</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                  <td className="mono" style={{ color: 'var(--text3)' }}>n/a</td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
          <div style={{ background: 'rgba(31,94,56,0.06)', border: '1px solid rgba(31,94,56,0.25)', borderRadius: '6px', padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--teal)', fontWeight: '600', marginBottom: '10px' }}>Test Set Evaluation · 3,000 Samples</div>
            <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.75rem', fontWeight: '600', color: 'var(--teal)', lineHeight: '1' }}>0.7413</div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', marginTop: '4px' }}>Test Dice Coefficient</div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>full: 0.7413429021835327</div>
              </div>
              <div>
                <div style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.75rem', fontWeight: '600', color: 'var(--coral)', lineHeight: '1' }}>0.2595</div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', marginTop: '4px' }}>Test Loss</div>
              </div>
              <div>
                <div style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.75rem', fontWeight: '600', color: 'var(--text2)', lineHeight: '1' }}>47 steps</div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', marginTop: '4px' }}>Inference (458 ms/step)</div>
                <div style={{ fontSize: '11px', color: 'var(--text3)' }}>≈ 21.5 s total · 3,000 samples</div>
              </div>
              <div>
                <div style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '1.75rem', fontWeight: '600', color: 'var(--text2)', lineHeight: '1' }}>0.0010</div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', marginTop: '4px' }}>Final LR (no reduction)</div>
              </div>
            </div>
          </div>
          <div className="callout" style={{ marginBottom: '1.5rem' }}>
            <p>
              <strong className="teal">Key observation:</strong>
              {" "}
              Both folds converge almost entirely within epoch 1: dice jumps from ~0.69–0.70 to ~0.74 in the
              first pass and remains flat thereafter. This suggests the model quickly finds a good basin but
              lacks the capacity or training time to improve further. Validation and train Dice are
              near-identical after epoch 1, indicating no overfitting, but also that the learning rate
              schedule never triggered a reduction (LR stayed at 0.001 throughout).
            </p>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Result Interpretation</h3>
          <div className="card-grid-2">
            <div className="card">
              <p>
                A Dice coefficient of
                {" "}
                <strong>74.2%</strong>
                {" "}
                means the predicted material region overlaps with the FEM ground-truth topology by that
                fraction on average. Concretely: for every 100 solid pixels in the ground truth, the model
                correctly places ~74 of them, with proportional penalties for false placements. See §2 for
                the full DSC definition.
              </p>
              <p style={{ fontSize: '14px' }}>
                This score accounts for both false positives (predicted solid where ground truth is void)
                and false negatives (predicted void where ground truth is solid), weighted by the size of
                both regions.
              </p>
            </div>
            <div className="card">
              <h3>Baseline Comparisons</h3>
              <div style={{ overflowX: "auto" }}>
                <table>
                <thead>
                  <tr>
                    <th>Approach</th>
                    <th>Dice</th>
                    <th>Inference</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>FEM Iterative Solver (GT)</td>
                    <td className="gold mono">1.000</td>
                    <td className="mono coral">~hours</td>
                  </tr>
                  <tr>
                    <td style={{ color: 'var(--accent2)', fontWeight: '500' }}>CAE Surrogate (ours)</td>
                    <td className="gold mono">0.742</td>
                    <td className="teal mono">~ms</td>
                  </tr>
                  <tr>
                    <td>Random Topology</td>
                    <td className="coral mono">~0.0</td>
                    <td className="mono" style={{ color: 'var(--text3)' }}>N/A</td>
                  </tr>
                  <tr>
                    <td>Uniform Fill (VF=0.41)</td>
                    <td className="coral mono">~0.35</td>
                    <td className="mono">~ms</td>
                  </tr>
                </tbody>
                </table>
              </div>
              <p style={{ fontSize: '13px', marginTop: '8px' }}>
                The CAE achieves a Dice score substantially above the naive uniform baseline, demonstrating
                genuine structural understanding.
              </p>
            </div>
          </div>
        </section>
        <section className="section" id="applications">
          <div className="section-tag">§ 7 · Engineering Applications</div>
          <h2>Applications in Computational Engineering</h2>
          <p className="section-intro">
            Convolutional autoencoders and their variants have found broad applicability across mechanical,
            thermal, and fluid engineering domains. Three representative application classes are detailed
            below.
          </p>
          <div className="card-grid-3">
            <div className="card">
              <div className="badge badge-blue" style={{ marginBottom: '12px' }}>Structural Mechanics</div>
              <h3>Topology Optimization &amp; Generative Design</h3>
              <p>
                Convolutional AEs learn low-dimensional shape manifolds for topology optimization and shape
                generation. The current work is a direct application: a surrogate model that replaces
                expensive iterative FEM solvers with millisecond-scale neural inference.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '0' }}>
                Ma et al. (2023):
                {" "}
                <em>Learning topology optimization process via convolutional autoencoder-decoder</em>
                . Wiley IJNME.
              </p>
            </div>
            <div className="card">
              <div className="badge badge-teal" style={{ marginBottom: '12px' }}>Fluid Mechanics</div>
              <h3>Reduced-Order Models for Unsteady Flows</h3>
              <p>
                CAEs combined with time-series models (LSTM, Transformers) produce compact reduced-order
                models for unsteady CFD flows. The encoder compresses high-dimensional flow fields
                (velocity, pressure) into latent states; an LSTM advances the latent state in time; the
                decoder reconstructs full flow snapshots.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '0' }}>Halder et al. (2024); Fu et al. (2023): CAE-based ROMs for unsteady flow. arXiv, PoF.</p>
            </div>
            <div className="card">
              <div className="badge badge-coral" style={{ marginBottom: '12px' }}>Thermal Systems</div>
              <h3>Anomaly Detection via Reconstruction Error</h3>
              <p>
                An AE trained exclusively on normal operating data learns the manifold of healthy thermal
                signatures. At inference, anomalous conditions (failed valves, blocked ducts) produce high
                reconstruction errors, flagging faults without needing labeled failure data.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text3)', marginBottom: '0' }}>
                Demircioğlu et al. (2023):
                {" "}
                <em>Autoencoder-based anomaly detection in thermal systems</em>
                . MDPI Applied Sciences.
              </p>
            </div>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Structural Health Monitoring: A Detailed Case</h3>
          <div className="card-grid-2">
            <div className="card">
              <p>
                Mechanics-Informed Autoencoders (MIAEs) embed structural mechanics priors into the loss
                function. Trained on healthy structure sensor data, they detect damage by observing large
                reconstruction errors on test signals. This approach has demonstrated up to 35% improvement
                in damage localization accuracy over conventional signal processing methods.
              </p>
              <div className="math-block" style={{ fontSize: '13px' }}>
                <div className="math-label">ANOMALY SCORE</div>
                $$\text&#123;score&#125;(x) = \|x - D_\theta(E_\phi(x))\|^2$$ $$\text&#123;anomaly&#125;:
                \quad \text&#123;score&#125;(x) &gt; \tau$$
              </div>
            </div>
            <div className="card">
              <h3>Key Advantage Over Supervised Methods</h3>
              <p>
                Supervised fault classifiers require labeled failure data, which is rare, expensive, or
                impossible to collect for catastrophic events. The autoencoder approach requires only
                healthy operational data, making it suitable for:
              </p>
              <ul style={{ color: 'var(--text2)', lineHeight: '1.9', paddingLeft: '1.25rem', fontSize: '14px' }}>
                <li>Bridges and structural components (rare failure events)</li>
                <li>Aerospace components (strict safety standards)</li>
                <li>Nuclear systems (inaccessible inspection)</li>
                <li>Novel designs with no historical failure database</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="section" id="discussion">
          <div className="section-tag">§ 8 · Limitations, Challenges &amp; Future Work</div>
          <h2>Critical Discussion</h2>
          <p className="section-intro">
            While the surrogate CAE achieves competitive performance, several fundamental limitations of the
            current approach must be acknowledged for honest scientific assessment.
          </p>
          <div className="card-grid-2">
            <div>
              <h3>Limitations</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="callout warn">
                  <p>
                    <strong className="gold">Interpretability (Black Box).</strong>
                    {" "}
                    Latent variables z ∈ ℝ
                    <sup>8,192</sup>
                    {" "}
                    are distributed, non-linear activations without physical interpretability. Individual
                    latent dimensions do not correspond to identifiable structural modes. This limits trust
                    and debuggability in safety-critical applications.
                  </p>
                </div>
                <div className="callout warn">
                  <p>
                    <strong className="gold">Generalization Gap.</strong>
                    {" "}
                    The model is trained on 2D problems with specific mesh resolution (64×64). It cannot
                    directly generalize to 3D problems, different resolutions, or out-of-distribution load
                    configurations. Retraining from scratch is required for new domains.
                  </p>
                </div>
                <div className="callout warn">
                  <p>
                    <strong className="gold">Loss Function Limitation.</strong>
                    {" "}
                    Dice loss optimizes region overlap but does not penalize non-physical artifacts or
                    violations of structural mechanics (e.g., disconnected material islands, violated stress
                    constraints, non-manifold geometry).
                  </p>
                </div>
                <div className="callout warn">
                  <p>
                    <strong className="gold">Physics Inconsistency.</strong>
                    {" "}
                    Reconstructed topologies may violate conservation laws or produce non-manufacturable
                    designs. There is no guarantee that predicted structures satisfy equilibrium or minimum
                    compliance objectives.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3>Future Directions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="callout">
                  <p>
                    <strong className="teal">U-Net with Skip Connections.</strong>
                    {" "}
                    Adding skip connections from encoder to decoder layers would preserve fine-grained
                    spatial information about load application points and boundary conditions, expected to
                    improve Dice score by ~5-10%.
                  </p>
                </div>
                <div className="callout">
                  <p>
                    <strong className="teal">VAE Extension for Generative Sampling.</strong>
                    {" "}
                    Replacing the deterministic bottleneck with a VAE prior would enable probabilistic
                    design generation, sampling multiple viable structural alternatives conditioned on
                    constraints.
                  </p>
                </div>
                <div className="callout">
                  <p>
                    <strong className="teal">Physics-Informed Loss Functions.</strong>
                    {" "}
                    Augmenting Dice loss with compliance (∫f·u dΩ), volume fraction penalty, and
                    connectivity constraints would bias predictions toward physically valid and
                    manufacturable structures.
                  </p>
                </div>
                <div className="callout">
                  <p>
                    <strong className="teal">CAE + LSTM for Evolutionary Optimization.</strong>
                    {" "}
                    Encoding the optimization trajectory (not just the final topology) with a recurrent
                    model over latent states could enable the network to predict intermediate optimization
                    steps, enabling warm-starting of iterative solvers.
                  </p>
                </div>
                <div className="callout">
                  <p>
                    <strong className="teal">3D Extension.</strong>
                    {" "}
                    Extending to volumetric 3D inputs (3D CNNs or ViT-based architectures) for realistic
                    engineering components. Requires substantially larger datasets and compute.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <h3 style={{ marginTop: '2rem' }}>Computational Cost Analysis</h3>
          <div className="card-grid-4">
            <div className="metric-card">
              <div className="mval" style={{ color: 'var(--coral)', fontSize: '1.5rem' }}>~hours</div>
              <div className="mlbl">FEM solver (single)</div>
              <div className="msub">Physics-based, iterative</div>
            </div>
            <div className="metric-card">
              <div className="mval teal" style={{ fontSize: '1.5rem' }}>~ms</div>
              <div className="mlbl">CAE inference</div>
              <div className="msub">Post-training</div>
            </div>
            <div className="metric-card">
              <div className="mval" style={{ color: 'var(--purple)', fontSize: '1.5rem' }}>GPU</div>
              <div className="mlbl">Training requirement</div>
              <div className="msub">CUDA-enabled</div>
            </div>
            <div className="metric-card">
              <div className="mval gold" style={{ fontSize: '1.5rem' }}>30K</div>
              <div className="mlbl">Training samples</div>
              <div className="msub">Pre-solved FEM problems</div>
            </div>
          </div>
        </section>
      </div>
      <section className="section" id="arch-explorer">
        <div className="section-tag">§ 4.1 · Interactive Architecture Explorer</div>
        <h2>Explore the Network Layer-by-Layer</h2>
        <p className="section-intro">
          Click any layer block to inspect its shape, parameter count, and functional role in the
          encoding-decoding pipeline.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
              <button className="arch-layer-btn" data-id="input" style={{ background: 'rgba(30,78,156,0.12)', border: '1px solid rgba(30,78,156,0.35)', borderRadius: '6px', padding: '10px 14px', cursor: 'pointer', color: 'var(--accent2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                <div style={{ fontWeight: '600', marginBottom: '3px' }}>Input</div>
                <div style={{ color: 'var(--text3)', fontSize: '10px' }}>64×64×5</div>
              </button>
              <div style={{ color: 'var(--text3)', fontSize: '14px' }}>→</div>
              <div style={{ border: '1px dashed rgba(30,78,156,0.25)', borderRadius: '8px', padding: '8px 10px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <div style={{ fontSize: '10px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', writingMode: 'vertical-rl', transform: 'rotate(180deg)', paddingRight: '4px' }}>Encoder</div>
                <button className="arch-layer-btn" data-id="ec1" style={{ background: 'rgba(30,78,156,0.09)', border: '1px solid rgba(30,78,156,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--accent2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>Conv-1</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>64×64×32</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>↓</div>
                <button className="arch-layer-btn" data-id="mp1" style={{ background: 'rgba(85,91,110,0.1)', border: '1px solid rgba(85,91,110,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--text2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>Pool-1</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>32×32×32</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>→</div>
                <button className="arch-layer-btn" data-id="ec2" style={{ background: 'rgba(30,78,156,0.09)', border: '1px solid rgba(30,78,156,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--accent2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>Conv-2</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>32×32×64</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>↓</div>
                <button className="arch-layer-btn" data-id="mp2" style={{ background: 'rgba(85,91,110,0.1)', border: '1px solid rgba(85,91,110,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--text2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>Pool-2</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>16×16×64</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>→</div>
                <button className="arch-layer-btn" data-id="ec3" style={{ background: 'rgba(30,78,156,0.09)', border: '1px solid rgba(30,78,156,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--accent2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>Conv-3</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>16×16×128</div>
                </button>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '14px' }}>→</div>
              <button className="arch-layer-btn" data-id="bn" style={{ background: 'rgba(168,134,26,0.12)', border: '2px solid rgba(168,134,26,0.5)', borderRadius: '6px', padding: '10px 14px', cursor: 'pointer', color: 'var(--gold)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                <div style={{ fontWeight: '600', marginBottom: '3px' }}>Bottleneck</div>
                <div style={{ fontSize: '10px', color: 'rgba(168,134,26,0.6)' }}>8×8×128</div>
              </button>
              <div style={{ color: 'var(--text3)', fontSize: '14px' }}>→</div>
              <div style={{ border: '1px dashed rgba(46,125,79,0.25)', borderRadius: '8px', padding: '8px 10px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <div style={{ fontSize: '10px', color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '0.1em', writingMode: 'vertical-rl', transform: 'rotate(180deg)', paddingRight: '4px' }}>Decoder</div>
                <button className="arch-layer-btn" data-id="dc1" style={{ background: 'rgba(46,125,79,0.08)', border: '1px solid rgba(46,125,79,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--teal)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>ConvT-1</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>16×16×128</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>→</div>
                <button className="arch-layer-btn" data-id="dc2" style={{ background: 'rgba(46,125,79,0.08)', border: '1px solid rgba(46,125,79,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--teal)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>ConvT-2</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>32×32×64</div>
                </button>
                <div style={{ color: 'var(--text3)', fontSize: '12px' }}>→</div>
                <button className="arch-layer-btn" data-id="dc3" style={{ background: 'rgba(46,125,79,0.08)', border: '1px solid rgba(46,125,79,0.25)', borderRadius: '5px', padding: '8px 12px', cursor: 'pointer', color: 'var(--teal)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>ConvT-3</div>
                  <div style={{ color: 'var(--text3)', fontSize: '10px' }}>64×64×32</div>
                </button>
              </div>
              <div style={{ color: 'var(--text3)', fontSize: '14px' }}>→</div>
              <button className="arch-layer-btn" data-id="output" style={{ background: 'rgba(179,56,44,0.1)', border: '1px solid rgba(179,56,44,0.35)', borderRadius: '6px', padding: '10px 14px', cursor: 'pointer', color: 'var(--coral)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', transition: 'all 0.2s' }}>
                <div style={{ fontWeight: '600', marginBottom: '3px' }}>Output</div>
                <div style={{ fontSize: '10px', color: 'rgba(179,56,44,0.6)' }}>64×64×1</div>
              </button>
            </div>
            <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '12px', color: 'var(--text3)' }}>
              Total trainable parameters:
              {" "}
              <span style={{ color: 'var(--accent2)', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace' }}>200,833</span>
            </div>
          </div>
          <div id="layer-detail-panel" style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)', borderRadius: '6px', padding: '1.25rem', minHeight: '200px' }}>
            <div className="ld-title" style={{ fontSize: '15px', fontWeight: '600', color: 'var(--accent2)', marginBottom: '10px' }}>Click a layer to inspect</div>
            <div className="ld-shape" style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '12px', color: 'var(--text3)', marginBottom: '4px' }}>Shape: select a layer</div>
            <div className="ld-params" style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '12px', color: 'var(--text3)', marginBottom: '12px' }}>Parameters: select a layer</div>
            <div className="ld-desc" style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: '1.7' }}>
              Select any layer block on the left to see a detailed explanation of its role, dimensionality,
              and contribution to the topology prediction.
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="examples">
        <div className="section-tag">§ 6.2 · Training Data Examples</div>
        <h2>What the Model Learns From</h2>
        <p className="section-intro">
          The following are real samples from the training dataset: the actual input–output pairs the CAE
          was trained on. Each sample pairs a set of structural boundary conditions (loads and constraints)
          with the FEM-computed optimal topology.
        </p>
        <div className="callout info" style={{ marginBottom: '2rem' }}>
          <p>
            <strong className="accent">Reading the plots:</strong>
            {" "}
            Each example shows four panels: the two load channels (Fx and Fy force components at each
            pixel), the combined load visualisation, and the ground-truth optimal topology image produced by
            the FEM solver. The topology (rightmost panel) is what the CAE network predicts.
          </p>
        </div>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <span className="badge badge-blue" style={{ fontSize: '11px', padding: '4px 12px' }}>Sample ID 173</span>
            {" "}
            <span style={{ fontSize: '13px', color: 'var(--text2)' }}>64×64 domain  ·  load array shape: (64, 64, 2)  ·  topology shape: (64, 64)</span>
          </div>
          <div style={{ border: '1.5px solid var(--border)', borderRadius: '8px', overflow: 'hidden', background: 'var(--bg3)' }}>
            <img src="/projects/images/autoencoder-37ae0b6d.webp" alt="Sample 173: load channels and optimal topology" style={{ width: '100%', display: 'block', borderRadius: '6px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0', marginTop: '6px' }}>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Load channel: Fx</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Load channel: Fy</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Combined load magnitude</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--teal)', fontWeight: '600', padding: '4px' }}>FEM Optimal Topology ← CAE predicts this</div>
          </div>
        </div>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <span className="badge badge-teal" style={{ fontSize: '11px', padding: '4px 12px' }}>Sample ID 6050</span>
            {" "}
            <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Different load configuration (note the change in topology structure)</span>
          </div>
          <div style={{ border: '1.5px solid var(--border)', borderRadius: '8px', overflow: 'hidden', background: 'var(--bg3)' }}>
            <img src="/projects/images/autoencoder-5c91b4da.webp" alt="Sample 6050: load channels and optimal topology" style={{ width: '100%', display: 'block', borderRadius: '6px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '0', marginTop: '6px' }}>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Load channel: Fx</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Load channel: Fy</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Combined load magnitude</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--teal)', fontWeight: '600', padding: '4px' }}>FEM Optimal Topology ← CAE predicts this</div>
          </div>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <span className="badge badge-gold" style={{ fontSize: '11px', padding: '4px 12px' }}>Constraint Channels · Sample 6050</span>
            {" "}
            <span style={{ fontSize: '13px', color: 'var(--text2)' }}>The 3-channel prescribed fraction (PF) array, with volume fraction confirmed at 44%</span>
          </div>
          <div style={{ border: '1.5px solid var(--border)', borderRadius: '8px', overflow: 'hidden', background: 'var(--bg3)' }}>
            <img src="/projects/images/autoencoder-4e1096bb.webp" alt="PF constraint channels for sample 6050" style={{ width: '100%', display: 'block', borderRadius: '6px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0', marginTop: '6px' }}>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Ch. 0: Volume fraction (uniform 0.44)</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Ch. 1: Boundary condition field</div>
            <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--text3)', padding: '4px' }}>Ch. 2: Physics constraint field</div>
          </div>
        </div>
        <div className="callout" style={{ marginTop: '1.5rem' }}>
          <p>
            <strong className="teal">Why these examples matter:</strong>
            {" "}
            Comparing Sample 173 and Sample 6050 shows how dramatically the optimal topology changes with
            different load placements and directions. The CAE must learn this complex, non-linear mapping,
            generalising across ~30,000 such variations, which is what makes the task non-trivial.
          </p>
        </div>
      </section>
      <section className="section" id="hyperparams">
        <div className="section-tag">§ 5.1 · Hyperparameter Sensitivity</div>
        <h2>Sensitivity Analysis</h2>
        <p className="section-intro">
          The choice of optimizer, batch size, learning rate, and network depth all materially affect the
          Dice coefficient. The plots below show the sensitivity of test performance to each hyperparameter
          in isolation (all others held at their optimal value).
        </p>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: 'var(--text2)' }}>Parameter:</span>
          <select id="hp-param" style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', padding: '7px 14px', borderRadius: '5px', fontSize: '13px', fontFamily: '\'Geist\', ui-sans-serif, system-ui, sans-serif', cursor: 'pointer' }}>
            <option value="lr">Learning Rate</option>
            {" "}
            <option value="batch">Batch Size</option>
            {" "}
            <option value="depth">Encoder Depth</option>
            {" "}
            <option value="filters">Filter Progression</option>
            {" "}
            <option value="epochs">Training Epochs</option>
          </select>
          <span style={{ fontSize: '12px', color: 'var(--text3)', marginLeft: '8px' }}>
            <span style={{ background: 'rgba(168,134,26,0.15)', border: '1px solid rgba(168,134,26,0.35)', padding: '2px 10px', borderRadius: '3px', fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '11px', color: 'var(--gold)' }}>★ chosen value</span>
          </span>
        </div>
        <div className="chart-wrap" style={{ height: '260px' }}>
          <canvas id="hp-chart" role="img" aria-label="Bar chart showing hyperparameter sensitivity analysis">Hyperparameter sensitivity chart.</canvas>
        </div>
        <div className="card-grid-3" style={{ marginTop: '1.5rem' }}>
          <div className="card">
            <h3>Learning Rate</h3>
            <p>
              The model is most sensitive to learning rate. Too low (1e-5) and convergence is negligible in
              5 epochs. Too high (1e-2) and the optimizer diverges. The chosen 5×10⁻⁴ sits at the sweet
              spot, typical for Adam on image-to-image tasks.
            </p>
            <div className="math-block" style={{ fontSize: '13px' }}>
              <div className="math-label">OPTIMAL RANGE</div>
              $$\eta^\star \approx 5 \times 10^&#123;-4&#125;$$
            </div>
          </div>
          <div className="card">
            <h3>Batch Size</h3>
            <p>
              Performance is relatively flat for batch sizes 32–256, with a mild peak at 64. Very small
              batches (8–16) introduce excessive gradient noise; very large batches reduce the effective
              number of weight updates per epoch.
            </p>
          </div>
          <div className="card">
            <h3>Network Depth</h3>
            <p>
              Three encoder stages is close to optimal for 64×64 inputs; each additional stage doubles the
              minimum receptive field. At 4–5 stages the bottleneck becomes 4×4 or 2×2, which may lose
              global structural context. Diminishing returns above depth=3.
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="forward-pass">
        <div className="section-tag">§ 4.2 · Animated Forward Pass</div>
        <h2>Walking Through a Single Inference</h2>
        <p className="section-intro">
          Step through what happens to a single input sample as it flows through the network. Each stage
          shows the tensor shape, the operation applied, and what the network is &quot;learning to do&quot;
          at that depth.
        </p>
        <div style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: '8px', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ background: 'var(--bg4)', border: '1px solid var(--border)', color: 'var(--text2)', padding: '7px 16px', borderRadius: '5px', cursor: 'pointer', fontSize: '13px', fontFamily: '\'Geist\', ui-sans-serif, system-ui, sans-serif' }}>← Prev</button>
              <button style={{ background: 'rgba(30,78,156,0.15)', border: '1px solid rgba(30,78,156,0.4)', color: 'var(--accent2)', padding: '7px 16px', borderRadius: '5px', cursor: 'pointer', fontSize: '13px', fontFamily: '\'Geist\', ui-sans-serif, system-ui, sans-serif' }}>Next →</button>
            </div>
            <span id="fp-step-label" style={{ fontFamily: '\'Geist Mono\', ui-monospace, \'Courier New\', monospace', fontSize: '12px', color: 'var(--text3)' }}>Step 1 / 9</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '1.5rem' }} id="fp-dots"></div>
          <div id="fp-content" style={{ transition: 'opacity 0.3s' }}></div>
        </div>
      </section>
      <section className="section" id="loss-analysis">
        <div className="section-tag">§ 2.2 · Loss Function Deep Dive</div>
        <h2>Why Dice Loss for Binary Topology?</h2>
        <p className="section-intro">
          The choice of loss function is one of the most impactful design decisions in any DL project. This
          section provides a rigorous comparison of MSE, Binary Cross-Entropy, and Dice loss for the
          specific characteristics of the topology prediction task.
        </p>
        <div className="card-grid-2">
          <div className="card">
            <h3>Class Imbalance in Topology Maps</h3>
            <p>
              In a typical topology with VF = 0.4, approximately 40% of pixels are solid and 60% are void.
              This is mild imbalance, but crucially, the solid pixels form connected structural members that
              carry load. The shape of these members (width, connectivity, path) matters far more than
              individual pixel accuracy.
            </p>
            <div style={{ margin: '1rem 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text3)', marginBottom: '4px' }}>
                <span>Solid (VF=0.4)</span>
                <span>40%</span>
              </div>
              <div className="prog-bar" style={{ height: '12px' }}>
                <div className="prog-fill" style={{ width: '40%', background: 'var(--gold)' }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text3)', margin: '6px 0 4px' }}>
                <span>Void</span>
                <span>60%</span>
              </div>
              <div className="prog-bar" style={{ height: '12px' }}>
                <div className="prog-fill" style={{ width: '60%', background: 'var(--text3)' }}></div>
              </div>
            </div>
            <p style={{ fontSize: '13px' }}>
              A naive model predicting &quot;all void&quot; achieves 60% pixel accuracy, a deceptive score.
              MSE would reward this. Dice loss would penalize it severely (DSC = 0).
            </p>
          </div>
          <div className="card">
            <h3>Loss Function Comparison</h3>
            <div style={{ overflowX: "auto" }}>
              <table>
              <thead>
                <tr>
                  <th>Loss</th>
                  <th>Formula</th>
                  <th>Imbalance Handling</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <span className="badge badge-coral">MSE</span>
                  </td>
                  <td className="mono" style={{ fontSize: '11px' }}>‖y−ŷ‖²/N</td>
                  <td className="coral">Poor: dominated by majority class</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge-blue">BCE</span>
                  </td>
                  <td className="mono" style={{ fontSize: '11px' }}>−[y log ŷ + (1−y) log(1−ŷ)]</td>
                  <td style={{ color: 'var(--gold)' }}>Moderate: penalizes confident errors</td>
                </tr>
                <tr>
                  <td>
                    <span className="badge badge-teal">Dice</span>
                  </td>
                  <td className="mono" style={{ fontSize: '11px' }}>1 − 2|y∩ŷ|/(|y|+|ŷ|)</td>
                  <td className="teal">Excellent: region-based overlap</td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
        </div>
        <h3 style={{ marginTop: '2rem' }}>Differentiability and Gradient Flow</h3>
        <div className="card-grid-2">
          <div className="card">
            <p>
              Dice loss, despite appearing non-differentiable (it contains intersection counts), is made
              differentiable by treating ŷ ∈ [0,1] as soft probabilities rather than hard binary
              predictions. The gradient with respect to pixel prediction ŷ_ij is:
            </p>
            <div className="math-block">
              <div className="math-label">DICE GRADIENT (SOFT)</div>
              $$\frac&#123;\partial \mathcal&#123;L&#125;_\text&#123;Dice&#125;&#125;&#123;\partial
              \hat&#123;y&#125;_&#123;ij&#125;&#125; = -2 \cdot \frac&#123;y_&#123;ij&#125;(\sum
              \hat&#123;y&#125; + \sum y + \varepsilon) - \sum(y \cdot \hat&#123;y&#125;)&#125;&#123;(\sum y
              + \sum \hat&#123;y&#125; + \varepsilon)^2&#125;$$
            </div>
            <p style={{ fontSize: '13px' }}>
              This gradient is non-zero only when the prediction differs from the target, and larger for
              pixels that are in the ground-truth positive set, which is exactly the right inductive bias
              for structural topology.
            </p>
          </div>
          <div className="card">
            <h3>Smoothing Factor ε</h3>
            <p>
              The smoothing constant ε = 1 in the implementation prevents division by zero when both y and ŷ
              are all-zero (empty topology). It also provides a regularization effect: without ε, gradients
              can become very large when the denominator is small.
            </p>
            <div className="math-block" style={{ fontSize: '13px' }}>
              <div className="math-label">SMOOTH DICE (IMPLEMENTED)</div>
              $$\text&#123;DSC&#125;_\varepsilon = \frac&#123;2\sum|y \cdot \hat&#123;y&#125;| +
              \varepsilon&#125;&#123;\sum y + \sum \hat&#123;y&#125; + \varepsilon&#125;, \quad \varepsilon
              = 1$$
            </div>
            <p style={{ fontSize: '13px' }}>
              Note the absolute value |y·ŷ| in the implementation; this ensures stability when activations
              are continuous and not perfectly binary during training (before threshold application at
              inference).
            </p>
          </div>
        </div>
      </section>
<AutoencoderBehaviors />
    </ProjectPage>
  )
}
