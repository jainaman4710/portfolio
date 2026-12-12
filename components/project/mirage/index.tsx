import { ProjectPage } from "../project-page"
import { MirageBehaviors } from "./client"
import "./mirage.css"

export const mirageMeta = {
  title: "Mirage \u00b7 Bringing Boredom Back",
  description: "Designed a smart mirror that turns idle moments into calm visuals, plus its rollout plan and success metrics.",
}

export function MiragePage() {
  return (
    <ProjectPage accent="#C0392B" className="pg-mirage">
      <section id="hero">
        <canvas id="hero-canvas" />
        <div className="hero-grid"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="dot"></span>
              Product Design Challenge
            </div>
            <h1 className="hero-title">
              Bring Back
              <br />
              <span className="red">Bore</span>
              <span className="outline">dom</span>
            </h1>
            <p className="hero-sub">
              The global happiness index reports people are never bored anymore, and creativity is falling.
            </p>
            <div className="hero-problem">
              <p>
                <strong>The Problem:</strong>
                {" "}
                400 minutes of daily screen time. 151 minutes on social media. Idle time is vanishing. With
                it goes our capacity for deep thought, creativity, and genuine innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="stat-strip">
        <div className="stat-row">
          <div className="stat-item">
            <span className="stat-num" data-target="49" data-suffix="%">0%</span>
            <div className="stat-label">of 0–2 year olds interact with a smartphone</div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="400">0</span>
            <div className="stat-label">minutes · global daily average screen time</div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="55" data-suffix="%">0%</span>
            <div className="stat-label">internet penetration in India in 2025</div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="41" data-suffix="%">0%</span>
            <div className="stat-label">people in India are active OTT users</div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="151">0</span>
            <div className="stat-label">minutes on avg spent on social media daily</div>
          </div>
        </div>
      </div>
      <section id="intro">
        <div className="container">
          <div className="eyebrow">01 · Introduction</div>
          <h2 className="sec-title">Boredom: An Unpleasant Necessity</h2>
          <div className="divider"></div>
          <div className="two-col">
            <div className="fade-up">
              <div className="boredom-def">
                <p>
                  Boredom is the
                  {" "}
                  <span className="hl">unpleasant feeling during idle time</span>
                  {" "}
                  when cognitive resources are under-utilised due to a lack of stimulation. It creates a
                  restless urge for something more.
                </p>
              </div>
              <p className="body-text">
                Why scrolling, not sketching? Because the mind seeks the path of least resistance. Passive
                consumption demands little. True creation asks for effort: for us to actively shape the
                quiet. A harder, yet richer, path to take.
              </p>
              <div className="why-box">
                <h3>Why Now?</h3>
                <p>
                  The consequences (mental fatigue, loss of focus, stifled creativity) are no longer niche
                  problems; they define the modern experience. If we don&apos;t consciously design ways to
                  bring back restorative pauses now, the trend towards hyper-stimulation risks fundamentally
                  altering our capacity for deep thought and genuine innovation.
                </p>
              </div>
              {" "}
              <div className="data-bar-wrap fade-up">
                <h4>Daily Time Allocation (Global Average)</h4>
                <div className="bar-row">
                  <div className="bar-label">Screen time</div>
                  <div className="bar-track">
                    <div className="bar-fill" data-width="83">
                      <span>400 min</span>
                    </div>
                  </div>
                </div>
                <div className="bar-row">
                  <div className="bar-label">Social media</div>
                  <div className="bar-track">
                    <div className="bar-fill dim" data-width="31">
                      <span>151 min</span>
                    </div>
                  </div>
                </div>
                <div className="bar-row">
                  <div className="bar-label">Sleep</div>
                  <div className="bar-track">
                    <div className="bar-fill gold" data-width="100">
                      <span>480 min</span>
                    </div>
                  </div>
                </div>
                <div className="bar-row">
                  <div className="bar-label">True idle time</div>
                  <div className="bar-track">
                    <div className="bar-fill dim" data-width="8" style={{ background: 'rgba(138,131,124,0.4)' }}>
                      <span style={{ color: 'var(--muted)' }}>~40 min</span>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.68rem', color: 'var(--muted)', marginTop: '0.75rem', fontStyle: 'italic' }}>Sources: Statista Global Screen Time Report 2024, Sleep Foundation</p>
              </div>
              <div style={{ marginTop: '2.5rem', marginBottom: '1rem' }}>
                <div style={{ background: 'var(--dark)', padding: '0.75rem 1.25rem', display: 'inline-block' }}>
                  <span style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>In 10 Years, When Boredom Reduces to Zero</span>
                </div>
              </div>
              <div className="scenario-row">
                <div className="scenario-card">
                  <div className="scenario-card-art" id="pills-art">
                    <canvas id="pills-canvas" style={{ width: '100%', height: '100%', display: 'block' }} />
                  </div>
                  <div className="scenario-card-body">
                    <h5>Mood-changing Pills &amp; Injectables</h5>
                    <p>
                      People unable to tolerate stillness will seek chemical solutions to manufacture
                      contentment and suppress the discomfort of idle moments.
                    </p>
                  </div>
                </div>
                <div className="scenario-card">
                  <div className="scenario-card-art" id="chew-art">
                    <canvas id="chew-canvas" style={{ width: '100%', height: '100%', display: 'block' }} />
                  </div>
                  <div className="scenario-card-body">
                    <h5>Snacking = Chewing Competition</h5>
                    <p>
                      In a world without boredom, even eating becomes a competitive engagement mechanism:
                      every act gamified to fill the void.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="fade-up d1">
              <p className="eyebrow" style={{ marginBottom: '1.25rem' }}>The Idle Price We Pay</p>
              <div className="consequence-list">
                <div className="cq-item">
                  <div className="cq-bar" style={{ width: '90%' }}></div>
                  <div className="cq-content">
                    <div className="cq-header">
                      <span className="cq-icon">↘</span>
                      <h4>Drop in Divergent Thinking</h4>
                      <span className="cq-cite">Kim, 2011</span>
                    </div>
                    <p>Constant stimulation suppresses creative leaps that only emerge in quiet moments.</p>
                  </div>
                </div>
                <div className="cq-item">
                  <div className="cq-bar" style={{ width: '80%' }}></div>
                  <div className="cq-content">
                    <div className="cq-header">
                      <span className="cq-icon">↘</span>
                      <h4>Creative Output Suppression</h4>
                      <span className="cq-cite">Schweisfurth &amp; Greul, 2023</span>
                    </div>
                    <p>Hyper-connectivity prevents the incubation period essential for original ideas.</p>
                  </div>
                </div>
                <div className="cq-item">
                  <div className="cq-bar" style={{ width: '72%' }}></div>
                  <div className="cq-content">
                    <div className="cq-header">
                      <span className="cq-icon">↘</span>
                      <h4>Impaired Attention Restoration</h4>
                      <span className="cq-cite">Kaplan &amp; Kaplan, 1989</span>
                    </div>
                    <p>Without true rest, the mind cannot recover directed attention capacity.</p>
                  </div>
                </div>
                <div className="cq-item">
                  <div className="cq-bar" style={{ width: '65%' }}></div>
                  <div className="cq-content">
                    <div className="cq-header">
                      <span className="cq-icon">↘</span>
                      <h4>Faster Mental Fatigue</h4>
                      <span className="cq-cite">Brazaitis et al., 2023</span>
                    </div>
                    <p>Non-stop engagement accelerates cognitive exhaustion and reduces resilience.</p>
                  </div>
                </div>
                <div className="cq-item">
                  <div className="cq-bar" style={{ width: '58%' }}></div>
                  <div className="cq-content">
                    <div className="cq-header">
                      <span className="cq-icon">↘</span>
                      <h4>Task Flow Interruption</h4>
                      <span className="cq-cite">Brodsky &amp; Amabile, 2018</span>
                    </div>
                    <p>Fragmented attention prevents deep work states and flow from ever taking hold.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="concept">
        <div className="container">
          <div className="eyebrow">02 · The Concept</div>
          <h2 className="sec-title">The Creation of Mirage</h2>
          <div className="divider"></div>
          <div className="inspo-grid fade-up">
            <div className="mirage-visual">
              <canvas id="mirage-illus" />
            </div>
            <div>
              <p style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontStyle: 'italic', fontSize: '1.45rem', color: 'var(--dark)', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                Remember those moments when you&apos;re travelling? Instead of looking at your phone, you
                find yourself just staring out the window at the passing scenery, letting your mind drift.
              </p>
              <p className="body-text" style={{ marginBottom: '1.5rem' }}>
                That specific
                {" "}
                <strong style={{ color: 'var(--red)' }}>&quot;zone-out&quot; feeling</strong>
                : that effortless pause where your mind isn&apos;t actively working, just quietly observing.
                This was our core inspiration. We designed
                {" "}
                <strong style={{ color: 'var(--red)' }}>Mirage</strong>
                {" "}
                to recreate that moment of calm, quiet reflection and make it part of your regular life.
              </p>
              <p style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.12em', color: 'var(--muted)', marginBottom: '1rem' }}>IS THE ART OF DOING NOTHING THE KEY TO CREATIVITY?</p>
              <div className="rstack">
                <div className="rq">
                  <p>
                    Deliberate mind wandering is associated with greater creativity and helps generate
                    creative ideas and solutions.
                  </p>
                  <div className="auth">Fang et al. (2025)</div>
                </div>
                <div className="rq">
                  <p>
                    Mind wandering during undemanding tasks significantly enhances creative idea generation
                    and serves as a foundation for creative inspiration.
                  </p>
                  <div className="auth">Baird et al. (2012)</div>
                </div>
                <div className="rq">
                  <p>
                    Mind wandering activates the brain&apos;s Default Mode Network, enabling creativity and
                    novel connections between unrelated concepts.
                  </p>
                  <div className="auth">Schooler et al. (2014)</div>
                </div>
                <div className="rq">
                  <p>
                    Allowing the mind to operate in &quot;self-driving mode&quot; prevents the stifling of
                    creativity from constant external stimulation.
                  </p>
                  <div className="auth">Mullainathan (2019)</div>
                </div>
              </div>
            </div>
          </div>
          <div className="fade-up">
            <div className="engaging-header">
              <span>IT IS ENGAGING BECAUSE IT IS BORING</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', margin: '1.5rem 0 2rem', flexWrap: 'wrap', background: '#FFF9FA', border: '1px solid var(--border-light)', padding: '1.5rem' }}>
              <div style={{ textAlign: 'center', padding: '0 1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(30,78,156,0.08)', border: '2px solid var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontSize: '1.4rem' }}>👁</div>
                <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Gaze Lingers</div>
              </div>
              <div style={{ color: 'var(--red)', fontSize: '1.5rem', padding: '0 0.5rem' }}>›</div>
              <div style={{ textAlign: 'center', padding: '0 1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(30,78,156,0.08)', border: '2px solid var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontSize: '1.4rem' }}>🪞</div>
                <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Mirror Shifts</div>
              </div>
              <div style={{ color: 'var(--red)', fontSize: '1.5rem', padding: '0 0.5rem' }}>›</div>
              <div style={{ textAlign: 'center', padding: '0 1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(30,78,156,0.08)', border: '2px solid var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontSize: '1.4rem' }}>🌊</div>
                <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Calm Visuals</div>
              </div>
              <div style={{ color: 'var(--red)', fontSize: '1.5rem', padding: '0 0.5rem' }}>›</div>
              <div style={{ textAlign: 'center', padding: '0 1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(30,78,156,0.08)', border: '2px solid var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontSize: '1.4rem' }}>💭</div>
                <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Mind Wanders</div>
              </div>
              <div style={{ color: 'var(--red)', fontSize: '1.5rem', padding: '0 0.5rem' }}>›</div>
              <div style={{ textAlign: 'center', padding: '0 1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(30,78,156,0.15)', border: '2px solid var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem', fontSize: '1.4rem' }}>✦</div>
                <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--red)' }}>Creativity</div>
              </div>
            </div>
            <div className="principle-visual-grid">
              <div className="pcell">
                <div className="pcell-num">01</div>
                <div className="picon">⊙</div>
                <h4>Passive Induction</h4>
                <p>
                  No action needed. When gaze lingers, Mirage gently shifts from reflection to calming
                  abstract visuals.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">02</div>
                <div className="picon">↗</div>
                <h4>Shifts Focus Outward</h4>
                <p>
                  Guides attention away from self-scrutiny (the anxiety trap of boredom) towards a neutral
                  external stimulus.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">03</div>
                <div className="picon">◌</div>
                <h4>Low Cognitive Load</h4>
                <p>
                  Visuals engage without demanding interpretation or focus, reducing mental effort to near
                  zero.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">04</div>
                <div className="picon">⟳</div>
                <h4>Default Pause</h4>
                <p>
                  Subtly returns to ambient mode by default, making mental breaks an effortless background
                  feature.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">05</div>
                <div className="picon">≈</div>
                <h4>Anti-Stimulation Design</h4>
                <p>
                  Unlike screens, Mirage reduces demands. Engagement comes from the restorative quality of
                  the pause it offers.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">06</div>
                <div className="picon">◎</div>
                <h4>Effortless Transition</h4>
                <p>The shift mirrors the natural process of zoning out: organic, not intrusive.</p>
              </div>
              <div className="pcell">
                <div className="pcell-num">07</div>
                <div className="picon">⬡</div>
                <h4>Calm Anchor</h4>
                <p>
                  Abstract evolving visuals provide a gentle focus point, preventing the restless anxious
                  feeling of &quot;bad&quot; boredom.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">08</div>
                <div className="picon">⊞</div>
                <h4>Choice &amp; Control</h4>
                <p>
                  The user is always in control. The default mode feels like a gentle suggestion, not a
                  forced action.
                </p>
              </div>
              <div className="pcell">
                <div className="pcell-num">09</div>
                <div className="picon">↺</div>
                <h4>Mind Wanders</h4>
                <p>
                  The ultimate goal: restoring the mind&apos;s natural tendency to wander and create in
                  unstructured time.
                </p>
              </div>
            </div>
          </div>
          <div className="sim-wrap fade-up">
            <div className="sim-head">
              <h3>Live Mirage Visual Simulator</h3>
              <div className="sim-controls">
                <button className="sbtn active">Particle Drift</button>
                <button className="sbtn">Aurora Flow</button>
                <button className="sbtn">Water Ripple</button>
              </div>
            </div>
            <canvas id="mc" />
            <div className="sim-cap" id="sim-cap">
              Gentle particles drift in slow currents. Low-demand, naturally calming. Let your mind wander.
            </div>
          </div>
        </div>
      </section>
      <section id="product">
        <div className="container">
          <div className="eyebrow">03 · The Product</div>
          <h2 className="sec-title">Mirage: Simple Reflection, Subtle Shift</h2>
          <div className="divider"></div>
          <div className="vgrid fade-up">
            <div className="vcard">
              <div className="vh">
                <div className="vtype">Residential Variant</div>
                <h3>&quot;The Art of Everyday Calm&quot;</h3>
              </div>
              <div className="vb">
                <p className="vdesc">
                  Designed for homes, hotels &amp; hostels: a mirror that quietly transforms into an art
                  canvas, blending function and emotion.
                </p>
                <p className="vmatter">
                  Why it matters: Subtly adds calm and beauty to daily life, transforming ordinary routines
                  into moments of pause.
                </p>
                <div className="cycle">
                  <div className="cnode">Start Clear</div>
                  <span className="carrow">›</span>
                  <div className="cnode">Calm Shifts</div>
                  <span className="carrow">›</span>
                  <div className="cnode">Mind Wanders</div>
                </div>
                <div className="mech-tag">Mechanism</div>
                <div className="mitem">
                  <h5>Timer-based Trigger</h5>
                  <p>25 sec idle · 10 sec fade-in · looping visuals. Reverts instantly when user leaves.</p>
                </div>
                <div className="mitem">
                  <h5>Smooth Crossfade</h5>
                  <p>Mirror slowly blends into semi-transparent visuals through controlled light modulation.</p>
                </div>
              </div>
            </div>
            <div className="vcard">
              <div className="vh">
                <div className="vtype">Commercial Variant</div>
                <h3>&quot;Making Waiting Effortless.&quot;</h3>
              </div>
              <div className="vb">
                <p className="vdesc">
                  Built for public and semi-public spaces: a mirror that turns idle moments into visual
                  escapes (lifts, lobbies, and waiting areas).
                </p>
                <p className="vmatter">
                  Why it matters: Converts boredom in shared spaces into a calm, engaging experience,
                  enriching ambiance effortlessly.
                </p>
                <div className="cycle">
                  <div className="cnode">Step In</div>
                  <span className="carrow">›</span>
                  <div className="cnode">Blend Softly</div>
                  <span className="carrow">›</span>
                  <div className="cnode">Calm Stays</div>
                </div>
                <div className="mech-tag">Mechanism</div>
                <div className="mitem">
                  <h5>Presence-based Adaptive Logic</h5>
                  <p>Detects crowd presence and adjusts visual intensity dynamically based on occupancy.</p>
                </div>
                <div className="mitem">
                  <h5>Gradient-based Adaptation</h5>
                  <p>
                    Visuals flow smoothly, reacting to motion speed: slow in lifts, faster in busy
                    receptions.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="dchars fade-up">
            <h3>Characteristics of the Display</h3>
            <div className="cgrid">
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Clouds drift, sunlight dapples, and water ripples evolve over minutes to keep visuals
                  low-demand.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Soft washes of complementary hues blend extremely gradually, avoiding sharp edges or rapid
                  transitions.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Simple lines and shapes rotate, expand, or contract smoothly to maintain a meditative
                  flow.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Soft caustics, gentle lens flares, and volumetric light beams shift imperceptibly without
                  overstimulation.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Organic forms, branching structures, cellular motifs, and topographic lines slowly morph,
                  leveraging nature&apos;s calming geometry.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Self-similar patterns inspired by leaf veins and coastlines provide visual complexity
                  without cognitive overload.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Greens, blues, and earth tones mimic outdoor environments to reinforce biophilic benefits.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  All movements follow long, non-repetitive cycles to prevent habituation and sustain quiet
                  interest.
                </p>
              </div>
              <div className="ci">
                <div className="cdot"></div>
                <p>
                  Visuals avoid recognisable objects or storytelling elements. Attention remains at ease,
                  never drawn into active engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="technical">
        <div className="container">
          <div className="eyebrow">04 · Technical Overview</div>
          <h2 className="sec-title">Product Configuration Overview</h2>
          <div className="divider"></div>
          <div className="twrap fade-up">
            <div style={{ overflowX: "auto" }}>
              <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>Residential (Home / Hotel / Hostel)</th>
                  <th>Commercial (Lift / Waiting Area / Reception)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Display Layer</td>
                  <td>One-way reflective smart glass with OLED/AMOLED display behind it.</td>
                  <td>Transparent OLED panel or reflective digital mirror display for larger installations.</td>
                </tr>
                <tr>
                  <td>Core Control Unit</td>
                  <td>
                    Raspberry Pi 5 / NVIDIA Jetson Nano for managing sensors, timer logic, and animation
                    rendering.
                  </td>
                  <td>
                    Edge AI controller (Raspberry Pi / Jetson Xavier) managing multi-user detection and
                    adaptive content control.
                  </td>
                </tr>
                <tr>
                  <td>Sensors Used</td>
                  <td>Infrared / ToF motion &amp; distance sensor for proximity detection.</td>
                  <td>
                    Wide-angle ultrasonic sensors or overhead ToF modules for multi-user detection and crowd
                    estimation.
                  </td>
                </tr>
                <tr>
                  <td>Operational Logic &amp; Recovery</td>
                  <td>Manual switch to disable boredom mode; auto-revert to mirror after inactivity.</td>
                  <td>
                    Auto-recovery from power cut; intensity and speed of visuals vary based on crowd density
                    and location.
                  </td>
                </tr>
                <tr>
                  <td>Visual Generation Engine</td>
                  <td>
                    AI-generated abstract visuals using Perlin noise, particle effects, and GAN-based art
                    loops.
                  </td>
                  <td>
                    Looped ambient motion patterns or AI-driven generative visuals synced with environment
                    lighting and motion.
                  </td>
                </tr>
                <tr>
                  <td>Brightness Control</td>
                  <td>
                    Ambient light sensor to auto-adjust OLED brightness based on surrounding lighting
                    conditions.
                  </td>
                  <td>Adaptive brightness tuning via integrated sensor for visibility under high ambient light.</td>
                </tr>
                <tr>
                  <td>Power System</td>
                  <td>Standard AC adapter with inbuilt transformer and surge protection (30–50W).</td>
                  <td>
                    Dedicated power supply with cooling fans and safety regulation (80–120W for large
                    displays).
                  </td>
                </tr>
                <tr className="crow">
                  <td>Cost Range (Est.)</td>
                  <td>₹15,000 – ₹25,000 depending on installation size.</td>
                  <td>₹60,000 – ₹1,20,000 depending on installation size.</td>
                </tr>
              </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section id="gtm">
        <div className="container">
          <div className="eyebrow">05 · Deployment</div>
          <h2 className="sec-title">Deploying the Mirage</h2>
          <div className="divider"></div>
          <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '14px', height: '14px', background: 'var(--red)', flexShrink: '0' }}></div>
              <span style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Residential Variant</span>
              {" "}
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>4 phases over 24 months</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '14px', height: '14px', background: 'var(--gold)', flexShrink: '0' }}></div>
              <span style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1rem', letterSpacing: '0.08em', color: 'var(--dark)' }}>Commercial Variant</span>
              {" "}
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>2 phases over 24 months</span>
            </div>
          </div>
          <div className="parallel-tl fade-up">
            <div className="ptl-ruler">
              <div className="ptl-label-col"></div>
              <div className="ptl-track-col">
                <div className="ptl-months">
                  <span>0</span>
                  <span>3</span>
                  <span>6</span>
                  <span>9</span>
                  <span>12</span>
                  <span>15</span>
                  <span>18</span>
                  <span>21</span>
                  <span>24</span>
                </div>
              </div>
            </div>
            <div className="ptl-row">
              <div className="ptl-label-col">
                <div className="ptl-variant-label" style={{ color: 'var(--red)', borderLeft: '3px solid var(--red)' }}>Residential</div>
              </div>
              <div className="ptl-track-col">
                <div className="ptl-track">
                  <div className="ptl-phase" style={{ left: '0%', width: '25%', background: 'var(--red)' }} data-phase="R · Phase 1: Launch" data-detail="B2B introduction through boutique hotels, co-living spaces, and wellness retreats. Position the mirror as a guest experience enhancer.">
                    <span>Phase 1 · Launch</span>
                  </div>
                  <div className="ptl-phase" style={{ left: '25%', width: '25%', background: '#163C7A' }} data-phase="R · Phase 2: Digital Expansion" data-detail="D2C launch on premium e-commerce and home-tech platforms. Campaigns: art that breathes and boredom as beauty.">
                    <span>Phase 2 · Digital</span>
                  </div>
                  <div className="ptl-phase" style={{ left: '50%', width: '25%', background: '#163C7A' }} data-phase="R · Phase 3: Experience Creation" data-detail="Create immersive Boredom Stores in malls and interior design showrooms. Users experience the transition in real time.">
                    <span>Phase 3 · Experience</span>
                  </div>
                  <div className="ptl-phase" style={{ left: '75%', width: '25%', background: '#163C7A' }} data-phase="R · Phase 4: Market Penetration" data-detail="Collaborate with interior designers, architects, and home decor vendors. Modular size-adaptive mirrors for personalised spaces.">
                    <span>Phase 4 · Penetration</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="ptl-row">
              <div className="ptl-label-col">
                <div className="ptl-variant-label" style={{ color: 'var(--gold)', borderLeft: '3px solid var(--gold)' }}>Commercial</div>
              </div>
              <div className="ptl-track-col">
                <div className="ptl-track">
                  <div className="ptl-phase" style={{ left: '0%', width: '50%', background: 'var(--gold)' }} data-phase="C · Phase 1: Strategic Entry" data-detail="Target premium offices, wellness centers, airports, and hospitality lobbies. Demo installations and architect collaborations for awareness.">
                    <span>Phase 1 · Strategic Entry</span>
                  </div>
                  <div className="ptl-phase" style={{ left: '50%', width: '50%', background: '#8A6D12' }} data-phase="C · Phase 2: Spatial Expansion" data-detail="Launch interactive Boredom Stores within design studios and smart-space showrooms. Large-format mirrors and adaptive visuals for corporate buyers.">
                    <span>Phase 2 · Spatial Expansion</span>
                  </div>
                </div>
              </div>
            </div>
            <div id="ptl-detail" style={{ display: 'none', marginTop: '1.5rem', background: 'var(--bg2)', borderLeft: '3px solid var(--red)', padding: '1.1rem 1.4rem' }}>
              <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1rem', letterSpacing: '0.08em', color: 'var(--red)', marginBottom: '0.3rem' }} id="ptl-phase-label"></div>
              <div style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: '1.65' }} id="ptl-phase-detail"></div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '3rem' }} className="fade-up">
            <div>
              <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1.4rem', letterSpacing: '0.08em', color: 'var(--red)', paddingBottom: '0.6rem', borderBottom: '2px solid var(--red)', marginBottom: '1.25rem' }}>Residential · 4 Phases</div>
              <div className="pcard">
                <div className="phead">
                  <h4>Phase 1: Launch</h4>
                  <span className="ptag" style={{ background: 'var(--red)', color: '#FFF9FA' }}>0–6 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">B2B introduction through hotels &amp; short-stay spaces</div>
                  <ul>
                    <li>Partner with boutique hotels, co-living spaces, and wellness retreats.</li>
                    <li>Position the mirror as a &quot;guest experience enhancer.&quot;</li>
                  </ul>
                </div>
              </div>
              <div className="pcard">
                <div className="phead">
                  <h4>Phase 2: Digital Expansion</h4>
                  <span className="ptag" style={{ background: '#163C7A', color: '#FFF9FA' }}>6–12 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">Direct-to-consumer (B2C) through online channels</div>
                  <ul>
                    <li>Launch on premium e-commerce and home-tech platforms.</li>
                    <li>Run narrative-driven campaigns: &quot;art that breathes&quot; and &quot;boredom as beauty.&quot;</li>
                  </ul>
                </div>
              </div>
              <div className="pcard">
                <div className="phead">
                  <h4>Phase 3: Experience Creation</h4>
                  <span className="ptag" style={{ background: '#163C7A', color: '#FFF9FA' }}>12–18 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">Establish &quot;Boredom Stores&quot; &amp; brand zones</div>
                  <ul>
                    <li>Create immersive offline experience stores in malls and interior design showrooms.</li>
                    <li>Allow users to experience the transition in real time.</li>
                  </ul>
                </div>
              </div>
              <div className="pcard">
                <div className="phead">
                  <h4>Phase 4: Market Penetration</h4>
                  <span className="ptag" style={{ background: '#163C7A', color: '#FFF9FA' }}>18–24 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">Penetrate through local vendors &amp; design partners</div>
                  <ul>
                    <li>Collaborate with interior designers, architects, and home decor vendors.</li>
                    <li>Offer modular, size-adaptive mirrors for personalised spaces.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1.4rem', letterSpacing: '0.08em', color: 'var(--gold)', paddingBottom: '0.6rem', borderBottom: '2px solid var(--gold)', marginBottom: '1.25rem' }}>Commercial · 2 Phases</div>
              <div className="pcard" style={{ borderLeft: '3px solid var(--gold)' }}>
                <div className="phead">
                  <h4>Phase 1: Strategic Entry</h4>
                  <span className="ptag" style={{ background: 'var(--gold)', color: '#FFF9FA' }}>0–12 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">B2B partnerships &amp; institutional onboarding</div>
                  <ul>
                    <li>Target premium offices, wellness centers, airports, and hospitality lobbies.</li>
                    <li>Use demo installations and architect collaborations for awareness.</li>
                  </ul>
                </div>
              </div>
              <div className="pcard" style={{ borderLeft: '3px solid var(--gold)' }}>
                <div className="phead">
                  <h4>Phase 2: Spatial Expansion</h4>
                  <span className="ptag" style={{ background: '#8A6D12', color: '#FFF9FA' }}>12–24 months</span>
                </div>
                <div className="pbody">
                  <div className="pfocus">Offline experience stores (parallel to Residential Phase 3)</div>
                  <ul>
                    <li>Launch interactive &quot;Boredom Stores&quot; within design studios and smart-space showrooms.</li>
                    <li>Showcase large-format mirrors and adaptive visuals for corporate buyers.</li>
                  </ul>
                </div>
              </div>
              <div style={{ background: 'rgba(138,109,18,0.07)', border: '1px solid rgba(138,109,18,0.2)', padding: '1.25rem', marginTop: '1rem' }}>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.7', fontStyle: 'italic' }}>
                  Commercial phases run in parallel with Residential Phase 1 through 4, sharing timeline
                  overlap at the 12–24 month window for co-located Boredom Store activations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="metrics">
        <div className="container">
          <div className="eyebrow">06 · Metrics &amp; Mitigations</div>
          <h2 className="sec-title">
            The
            {" "}
            <em style={{ fontStyle: 'italic', color: 'var(--red)' }}>Idle</em>
            {" "}
            Outcomes
          </h2>
          <div className="divider"></div>
          <div className="mlayout">
            <div className="fade-up">
              <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem', background: '#FFF9FA', padding: '1.5rem', border: '1px solid var(--border-light)', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <canvas id="metrics-ring" width={110} height={110} style={{ flexShrink: '0' }} />
                <div>
                  <div style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.3rem' }}>Success Framework</div>
                  <div style={{ fontFamily: '\'Playfair Display\', Georgia, serif', fontSize: '1.2rem', letterSpacing: '0.06em', color: 'var(--dark)', marginBottom: '0.5rem' }}>3 Outcome Layers</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.77rem', color: 'var(--muted)' }}>
                      <div style={{ width: '8px', height: '8px', background: 'var(--red)', flexShrink: '0' }}></div>
                      North Star · Units Sold
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.77rem', color: 'var(--muted)' }}>
                      <div style={{ width: '8px', height: '8px', background: '#5B7DB8', flexShrink: '0' }}></div>
                      L1 · Business Outcomes (3 metrics)
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.77rem', color: 'var(--muted)' }}>
                      <div style={{ width: '8px', height: '8px', background: 'var(--gold)', flexShrink: '0' }}></div>
                      L2 · Leading Indicators (3 metrics)
                    </div>
                  </div>
                </div>
              </div>
              <div className="ns">
                <div className="ns-tag">North Star Metric</div>
                <h3>
                  Total Number of Units Sold
                  <br />
                  (Residential &amp; Commercial)
                </h3>
              </div>
              <div className="mg">
                <div className="mgl">L1 · Business Outcomes</div>
                <div className="mr">
                  <h5>1. Customer Retention Rate</h5>
                  <p>Measures sustained use and satisfaction over time.</p>
                </div>
                <div className="mr">
                  <h5>2. Partner Expansion Rate</h5>
                  <p>Number of new hotels, offices, or vendors onboarded quarterly.</p>
                </div>
                <div className="mr">
                  <h5>3. Average Revenue per Mirror</h5>
                  <p>Evaluates upselling and premiumisation potential.</p>
                </div>
              </div>
              <div className="mg">
                <div className="mgl">L2 · Leading Indicators</div>
                <div className="mr">
                  <h5>1. Customer Satisfaction</h5>
                  <p>Simple feedback-driven indicator showing perception of experience value.</p>
                </div>
                <div className="mr">
                  <h5>2. Maintenance Request Frequency</h5>
                  <p>Gauges product reliability and longevity in the field.</p>
                </div>
                <div className="mr">
                  <h5>3. Website Conversion Rate</h5>
                  <p>Tracks online purchase funnel effectiveness.</p>
                </div>
              </div>
            </div>
            <div className="fade-up d1">
              <p className="eyebrow" style={{ marginBottom: '1.25rem' }}>Risks &amp; Mitigations</p>
              <div className="risk-cards">
                <div className="risk-card">
                  <div className="risk-left">
                    <div className="risk-index">01</div>
                    <div className="risk-icon-wrap">⚠</div>
                    <div className="risk-name-label">Misaligned User Perception</div>
                    <p className="risk-desc">Users may not immediately perceive abstract visuals as calming without prior context.</p>
                  </div>
                  <div className="risk-arrow">›</div>
                  <div className="risk-right">
                    <div className="mit-icon-wrap">✓</div>
                    <div className="mit-name-label">A/B Test + Evolve</div>
                    <p className="mit-desc">
                      Conduct A/B testing in pilot installations; evolve content library based on feedback
                      loops.
                    </p>
                  </div>
                </div>
                <div className="risk-card">
                  <div className="risk-left">
                    <div className="risk-index">02</div>
                    <div className="risk-icon-wrap">⚠</div>
                    <div className="risk-name-label">Sensor &amp; Display Degradation</div>
                    <p className="risk-desc">Hardware wear may reduce visual quality over extended use periods.</p>
                  </div>
                  <div className="risk-arrow">›</div>
                  <div className="risk-right">
                    <div className="mit-icon-wrap">✓</div>
                    <div className="mit-name-label">Maintenance Contracts</div>
                    <p className="mit-desc">Preventive maintenance contracts and modular replaceable components built into pricing.</p>
                  </div>
                </div>
                <div className="risk-card">
                  <div className="risk-left">
                    <div className="risk-index">03</div>
                    <div className="risk-icon-wrap">⚠</div>
                    <div className="risk-name-label">High Initial Cost Barrier</div>
                    <p className="risk-desc">Premium pricing may limit early mass adoption and market penetration.</p>
                  </div>
                  <div className="risk-arrow">›</div>
                  <div className="risk-right">
                    <div className="mit-icon-wrap">✓</div>
                    <div className="mit-name-label">Tiered Market Entry</div>
                    <p className="mit-desc">
                      Start with luxury positioning; gradually introduce smaller, more affordable variants
                      for mid-range users.
                    </p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '2rem' }}>
                <p className="eyebrow" style={{ marginBottom: '1rem' }}>Unintended Consequences</p>
                <div className="ugrid">
                  <div className="ubadge">
                    <h5>Desensitisation Effect</h5>
                    <p>
                      Repeated exposure could normalise abstract visuals, reducing the zoning-out impact
                      over time.
                    </p>
                  </div>
                  <div className="ubadge">
                    <h5>Accessibility Gaps</h5>
                    <p>
                      Visually impaired or colour-blind individuals may not perceive the intended calming
                      effect.
                    </p>
                  </div>
                  <div className="ubadge">
                    <h5>Space Behaviour Alteration</h5>
                    <p>
                      People might unconsciously linger longer in certain areas due to the nature of the
                      visuals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="closing">
        <p className="cquote">&quot;Boredom becomes beautiful when it&apos;s framed as exploration; beyond and within.&quot;</p>
        <div className="cattr">Mirage · Boredom becomes beautiful when framed as exploration</div>
      </div>
      <footer>
        Mirage  ·
        {" "}
        <span>Bringing Boredom Back</span>
      </footer>
<MirageBehaviors />
    </ProjectPage>
  )
}
