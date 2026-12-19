import Image from "next/image"
import { ProjectPage } from "../project-page"
import "./autoencoder.css"

export const autoencoderMeta = {
  title: "Convolutional Autoencoder for Topology Optimization \u00b7 Academic Report",
  description: "Trained a convolutional autoencoder to predict optimal 2D layouts from loads and supports, as a fast FEM surrogate.",
}

export function AutoencoderPage() {
  return (
    <ProjectPage className="pg-autoencoder">
      <div className="ae">
        <div className="ae-wrap">
          <h1>
            Convolutional Autoencoder for <span>Topology Optimization</span>
          </h1>
          <p className="ae-lede">
            A convolutional autoencoder, normally used for unsupervised compression, was repurposed as a supervised surrogate model. Given a
            structural problem (loads, supports and a material budget), the network predicts the optimal material layout in a single forward
            pass, bypassing the iterative finite element simulation.
          </p>

          <div className="ae-grid ae-g4 ae-gap-top-lg">
            <div className="ae-stat"><b>30,000</b><span>pre-solved 2D topology problems</span></div>
            <div className="ae-stat ae-stat-gold"><b>0.7413</b><span>Dice score on 3,000 held-out test samples</span></div>
            <div className="ae-stat ae-stat-green"><b>0.7417</b><span>average validation Dice across both folds</span></div>
            <div className="ae-stat ae-stat-purple"><b>200,833</b><span>trainable parameters</span></div>
          </div>

          <section className="ae-sec" id="overview">
            <h2>The work at a glance</h2>
            <p className="ae-lede">A summary of the project before the technical detail.</p>
            <div className="ae-grid ae-g4 ae-gap-bottom">
              <div className="ae-card"><span className="ae-pill ae-pill-blue">Goal</span><p>Replace a slow physics-based topology optimization solver with a network that predicts optimal structures directly.</p></div>
              <div className="ae-card"><span className="ae-pill ae-pill-green">Data</span><p>About 30,000 pre-solved 2D problems, each a 5 channel 64 by 64 input paired with a binary topology image.</p></div>
              <div className="ae-card"><span className="ae-pill ae-pill-gold">Model</span><p>A 3 stage encoder compresses to an 8 by 8 by 128 bottleneck and a 3 stage decoder rebuilds the layout.</p></div>
              <div className="ae-card"><span className="ae-pill ae-pill-purple">Result</span><p>Test Dice of 0.7413 on 3,000 unseen samples, with 0.7417 average validation Dice over 2 folds.</p></div>
            </div>
            <div className="ae-card">
              <div className="ae-flow">
                <div className="ae-step ae-step-light"><b>Problem</b>loads, supports, volume fraction</div>
                <span className="ae-arrow" aria-hidden="true">&rarr;</span>
                <div className="ae-step ae-step-light"><b>Input tensor</b>5 channels, 64 x 64</div>
                <span className="ae-arrow" aria-hidden="true">&rarr;</span>
                <div className="ae-step ae-step-blue"><b>Encoder</b>compress to 8 x 8 x 128</div>
                <span className="ae-arrow" aria-hidden="true">&rarr;</span>
                <div className="ae-step ae-step-gold"><b>Bottleneck</b>8,192 values</div>
                <span className="ae-arrow" aria-hidden="true">&rarr;</span>
                <div className="ae-step ae-step-green"><b>Decoder</b>upsample to 64 x 64 x 1</div>
                <span className="ae-arrow" aria-hidden="true">&rarr;</span>
                <div className="ae-step ae-step-ink"><b>Topology</b>solid or void pixel map</div>
              </div>
            </div>
          </section>

          <section className="ae-sec" id="topology">
            <h2>What topology optimization is</h2>
            <p className="ae-lede">Given a fixed amount of material, where should it be placed so that a structure is as stiff as possible?</p>
            <div className="ae-grid ae-g3">
              <div className="ae-card"><h3>The everyday analogy</h3><p>A bridge must be built from a fixed amount of steel, for example enough to fill 40% of its volume. The question is where that steel should go so the bridge is as strong as it can be.</p></div>
              <div className="ae-card"><h3>What the classical solver does</h3><p>A finite element solver simulates many iterations, shifting material, recomputing stresses and shifting again until the shape settles. Each design takes minutes to hours.</p></div>
              <div className="ae-card"><h3>What the network does instead</h3><p>The network learns the pattern from 30,000 pre-solved problems. For a new set of loads and constraints it predicts the layout without running any physics simulation.</p></div>
            </div>
            <div className="ae-grid ae-g2 ae-gap-top">
              <div className="ae-card">
                <h3>The formal problem</h3>
                <p>The solver minimizes structural compliance, which maximizes stiffness, while keeping the total material below a target volume fraction. The design variable is a density between 0 and 1 at every point of the domain.</p>
                <p>Each iteration assembles and solves a global stiffness system, computes sensitivities, filters the result to avoid checkerboard patterns and updates the densities.</p>
              </div>
              <div className="ae-card">
                <h3>Why it is expensive</h3>
                <p>A 64 by 64 mesh means solving a system with roughly 8,192 unknowns at every iteration, and convergence typically takes 50 to 200 iterations. Higher resolutions and 3D problems multiply that cost sharply.</p>
                <div className="ae-note ae-note-blue"><p>The approach pays this cost once, offline, for 30,000 problems, and then amortizes it over every later prediction.</p></div>
              </div>
            </div>
          </section>

          <section className="ae-sec" id="supervised">
            <h2>Why an autoencoder, and why supervised</h2>
            <p className="ae-lede">Autoencoders are normally trained so that input and output are the same data. This project deliberately breaks that convention.</p>
            <div className="ae-grid ae-g2">
              <div className="ae-card">
                <span className="ae-pill ae-pill-coral">The unusual part</span>
                <h3>Standard autoencoder versus this project</h3>
                <p>In a standard autoencoder the network compresses and reconstructs its own input, with no labels. Here the input is a load and constraint field and the output is an optimal structural layout, so the task is supervised prediction inside an encoder decoder body.</p>
                <p>The bottleneck suits the task: it forces the problem specification into a compact structural understanding, which the decoder then expands into a spatially precise prediction.</p>
              </div>
              <div className="ae-card">
                <span className="ae-pill ae-pill-blue">Research framing</span>
                <h3>What the project explores</h3>
                <p>The work is a capability exploration: can a convolutional autoencoder learn the non-linear mapping from boundary conditions to optimal material layouts? The network has to relate load points to supports, find the paths along which material carries force, respect the volume fraction budget and generalize to unseen load configurations.</p>
                <p>He framed it as approximation, not competition. The FEM solver supplies the ground truth, and the question is whether a network can approximate it well enough for rapid design screening.</p>
              </div>
            </div>
          </section>

          <section className="ae-sec" id="dataset">
            <h2>Dataset and input representation</h2>
            <p className="ae-lede">Each sample encodes a complete 2D problem and pairs it with the FEM-computed optimal layout.</p>
            <div className="ae-grid ae-g3">
              <div className="ae-card"><span className="ae-pill ae-pill-blue">Input channels 0 and 1</span><h3>Load channels</h3><p>Two channels hold the x and y components of the applied forces at each location, normalized to the range minus 1 to 1.</p></div>
              <div className="ae-card"><span className="ae-pill ae-pill-green">Input channels 2 to 4</span><h3>Constraint channels</h3><p>Three channels from the prescribed fraction array encode how much material is allowed and where supports are applied.</p></div>
              <div className="ae-card"><span className="ae-pill ae-pill-gold">Output channel</span><h3>Topology target</h3><p>A single 64 by 64 image where 0 is void and 1 is solid, produced by the iterative solver. A sigmoid output is thresholded at 0.5.</p></div>
            </div>
            <div className="ae-spacer" />
            <figure className="ae-fig">
              <Image src="/projects/images/autoencoder-37ae0b6d.webp" width={988} height={496} sizes="(max-width: 1000px) 100vw, 1000px" quality={90} alt="Sample 173: load channels and optimal topology" />
              <figcaption>Sample 173. From left: load channel Fx, load channel Fy, combined load magnitude, and the FEM optimal topology that the network learns to predict.</figcaption>
            </figure>
            <figure className="ae-fig ae-fig-last">
              <Image src="/projects/images/autoencoder-5c91b4da.webp" width={988} height={496} sizes="(max-width: 1000px) 100vw, 1000px" quality={90} alt="Sample 6050: load channels and optimal topology" />
              <figcaption>Sample 6050. A different load configuration produces a very different optimal structure, which is what makes the mapping hard to learn.</figcaption>
            </figure>
          </section>

          <section className="ae-sec" id="architecture">
            <h2>Model architecture</h2>
            <p className="ae-lede">
              A symmetric encoder decoder with progressive max-pooling on the way down and transposed convolutions on the way up. The 8 by 8 by
              128 bottleneck compresses the 20,480 input values to 8,192, a factor of about 2.5, which keeps enough spatial structure for
              topology prediction.
            </p>
            <div className="ae-wide">
              <table className="ae-tbl">
                <thead>
                  <tr><th>Layer</th><th>Type</th><th>Output shape</th><th>Parameters</th><th>Activation</th></tr>
                </thead>
                <tbody>
                  <tr><td>Input</td><td>Input layer</td><td>64 x 64 x 5</td><td>none</td><td>none</td></tr>
                  <tr><td>Encoder conv 1</td><td>Conv 3x3, then max-pool</td><td>64 x 64 x 32, then 32 x 32 x 32</td><td>1,472</td><td>ReLU</td></tr>
                  <tr><td>Encoder conv 2</td><td>Conv 3x3, then max-pool</td><td>32 x 32 x 64, then 16 x 16 x 64</td><td>18,496</td><td>ReLU</td></tr>
                  <tr><td>Encoder conv 3</td><td>Conv 3x3, then max-pool</td><td>16 x 16 x 128, then 8 x 8 x 128</td><td>73,856</td><td>ReLU</td></tr>
                  <tr className="ae-hl"><td><b>Bottleneck</b></td><td>Latent code</td><td>8 x 8 x 128</td><td>none</td><td>none</td></tr>
                  <tr><td>Decoder 1</td><td>Transposed conv, stride 2</td><td>16 x 16 x 128</td><td>65,664</td><td>ReLU</td></tr>
                  <tr><td>Decoder 2</td><td>Transposed conv, stride 2</td><td>32 x 32 x 64</td><td>32,832</td><td>ReLU</td></tr>
                  <tr><td>Decoder 3</td><td>Transposed conv, stride 2</td><td>64 x 64 x 32</td><td>8,224</td><td>ReLU</td></tr>
                  <tr><td>Output</td><td>Conv 3x3</td><td>64 x 64 x 1</td><td>289</td><td>Sigmoid</td></tr>
                </tbody>
              </table>
            </div>
            <p className="ae-foot">Total trainable parameters: 200,833. The model was built in TensorFlow and Keras on Google Colab.</p>
          </section>

          <section className="ae-sec" id="training">
            <h2>Training strategy</h2>
            <p className="ae-lede">The data was shuffled, 3,000 samples were held out as a test set, and the remainder was used for 2 fold cross validation.</p>
            <div className="ae-grid ae-g2">
              <div className="ae-card">
                <h3>Configuration</h3>
                <table className="ae-tbl">
                  <tbody>
                    <tr><td>Optimizer</td><td>Adam, learning rate 0.001</td></tr>
                    <tr><td>Loss</td><td>Dice loss</td></tr>
                    <tr><td>Metric</td><td>Dice coefficient</td></tr>
                    <tr><td>Batch size</td><td>64</td></tr>
                    <tr><td>Epochs per fold</td><td>5</td></tr>
                    <tr><td>Folds</td><td>2, seed 42</td></tr>
                    <tr><td>Test set</td><td>3,000 samples</td></tr>
                    <tr><td>Schedule</td><td>ReduceLROnPlateau</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="ae-card">
                <h3>Why Dice loss</h3>
                <p>In topology maps a large share of pixels are void, so a plain pixel-wise loss can be satisfied by predicting almost nothing. Dice loss optimizes the overlap between predicted and true material regions, which is far more sensitive to structural accuracy.</p>
                <h3 className="ae-h3-gap">Augmentation</h3>
                <p>Random horizontal and vertical flips, each with probability 0.5, are applied to input and output together so the problem and its solution stay aligned. Two dimensional structures have no preferred orientation, so mirrored problems are physically meaningful.</p>
              </div>
            </div>
          </section>

          <section className="ae-sec" id="results">
            <h2>Results</h2>
            <p className="ae-lede">The model reaches a test Dice of 0.7413 on 3,000 held-out samples, with a cross validated average of 0.7417. Nearly all of the learning happens in the first epoch.</p>
            <div className="ae-grid ae-g4 ae-gap-bottom">
              <div className="ae-stat ae-stat-gold"><b>0.7413</b><span>test Dice coefficient</span></div>
              <div className="ae-stat ae-stat-green"><b>0.7417</b><span>average validation Dice, K = 2</span></div>
              <div className="ae-stat"><b>0.2595</b><span>test Dice loss</span></div>
              <div className="ae-stat ae-stat-purple"><b>21.5 s</b><span>to predict all 3,000 test samples</span></div>
            </div>
            <div className="ae-wide">
              <table className="ae-tbl">
                <thead>
                  <tr><th>Epoch</th><th>Fold 1 train Dice</th><th>Fold 1 val Dice</th><th>Fold 2 train Dice</th><th>Fold 2 val Dice</th></tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>0.7007</td><td>0.7420</td><td>0.6939</td><td>0.7414</td></tr>
                  <tr><td>2 to 5</td><td>0.7415</td><td>0.7420</td><td>0.7422</td><td>0.7414</td></tr>
                </tbody>
              </table>
            </div>
            <div className="ae-note ae-note-green">
              <p><b>Key observation.</b> Both folds jump from about 0.70 to 0.74 in the first epoch and stay flat afterwards. Training and validation Dice are nearly identical, so there is no sign of overfitting, but the model also appears to reach the limit of what this architecture can learn quickly. The learning rate never dropped from 0.001.</p>
            </div>
            <div className="ae-note ae-note-plain">
              <p>A Dice of 0.74 means the predicted material region overlaps the FEM ground truth by about 74% on average, counting both false placements and missed material.</p>
            </div>
          </section>

          <section className="ae-sec" id="discussion">
            <h2>Limitations and future work</h2>
            <div className="ae-grid ae-g2 ae-gap-top">
              <div className="ae-card ae-card-gold">
                <h3>Limitations</h3>
                <ul className="ae-list">
                  <li><b>Black box.</b> The 8,192 latent values have no physical interpretation, which limits trust in safety-critical use.</li>
                  <li><b>Generalization.</b> The model is tied to 2D problems at 64 by 64 resolution and needs retraining for 3D or other resolutions.</li>
                  <li><b>Loss function.</b> Dice loss measures overlap only and does not penalize disconnected material islands or violated constraints.</li>
                  <li><b>Physics.</b> Nothing guarantees equilibrium or manufacturable designs.</li>
                </ul>
              </div>
              <div className="ae-card ae-card-green">
                <h3>Future directions</h3>
                <ul className="ae-list">
                  <li><b>U-Net skip connections</b> to preserve load points and boundary detail lost in the bottleneck.</li>
                  <li><b>Variational extension</b> to sample several viable layouts for the same constraints.</li>
                  <li><b>Physics-informed loss</b> with compliance, volume fraction and connectivity terms.</li>
                  <li><b>Sequence modelling</b> of the optimization trajectory to warm-start iterative solvers.</li>
                  <li><b>3D extension</b> with volumetric networks and much larger datasets.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </ProjectPage>
  )
}
