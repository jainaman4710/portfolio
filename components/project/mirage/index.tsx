import type { CSSProperties } from "react"
import { ProjectPage } from "../project-page"
import { MirageBehaviors } from "./client"
import "./mirage.css"

export const mirageMeta = {
  title: "Mirage: Bringing Boredom Back",
  description: "Designed a smart mirror that makes room for boredom, replacing the reflex to scroll with calm visuals that let the mind wander.",
}

export function MiragePage() {
  return (
    <ProjectPage accent="#1E4E9C" className="pg-mirage">
      <div id="prog">
      </div>
      <nav className="mg-nav">
        <a className="nav-logo" href="#hero">
          Mir
          <span>
            age
          </span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#intro">
              Intro
            </a>
          </li>
          <li>
            <a href="#concept">
              Concept
            </a>
          </li>
          <li>
            <a href="#product">
              Settings
            </a>
          </li>
          <li>
            <a href="#how">
              How It Works
            </a>
          </li>
          <li>
            <a href="#moments">
              Moments
            </a>
          </li>
          <li>
            <a href="#boundaries">
              Boundaries
            </a>
          </li>
        </ul>
      </nav>
      <section id="hero">
        <div className="wrap">
          <h1 className="hero-title">
            Bring Back
            {" "}
            <span className="red">
              Bore
            </span>
            <span className="mg-outline">
              dom
            </span>
          </h1>
          <div className="hero-row">
            <p className="hero-sub">
              The global happiness index reports people are never bored anymore, and creativity is falling.
            </p>
            <div className="hero-problem">
              <p>
                <strong>
                  The Problem:
                </strong>
                {" "}
                400 minutes of daily screen time. 151 minutes on social media. Idle time is vanishing. With it goes our capacity for deep thought, creativity, and genuine innovation.
              </p>
            </div>
            <div className="hero-premise">
              <span className="pl">
                The premise
              </span>
              <p>
                Mirage is a hypothetical product for a hypothetical world: one where idle time has all but disappeared. This page is about the idea and how it would work, in detail.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="stat-strip">
        <div className="stat-row">
          <div className="stat-item">
            <span className="stat-num" data-target="49" data-suffix="%">
              0%
            </span>
            <div className="stat-label">
              of 0–2 year olds interact with a smartphone
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="400">
              0
            </span>
            <div className="stat-label">
              minutes · global daily average screen time
            </div>
          </div>
          <div className="stat-item">
            <span className="stat-num" data-target="151">
              0
            </span>
            <div className="stat-label">
              minutes on avg spent on social media daily
            </div>
          </div>
        </div>
      </div>
      <section id="intro" style={{"paddingBottom": "0"}}>
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              01
            </span>
            <h2>
              Boredom: An Unpleasant Necessity
            </h2>
            <span className="tag">
              Introduction
            </span>
          </div>
          <div className="band fade-up">
            <div className="band-label">
              What is boredom?
            </div>
            <div>
              <p className="big-statement">
                Boredom is the unpleasant feeling during
                {" "}
                <em>
                  idle time
                </em>
                , when cognitive resources are under-utilised for lack of stimulation. It creates a restless urge for something.
              </p>
              <div className="lanes">
                <div className="lane">
                  <h4>
                    Why scrolling…
                  </h4>
                  <p>
                    The mind often seeks the path of least resistance. Passive consumption demands little and offers an easy escape.
                  </p>
                  <div className="meter">
                    <span>
                      Effort
                    </span>
                    <i>
                      <b style={{"width": "10%"}}>
                      </b>
                    </i>
                  </div>
                  <div className="meter">
                    <span>
                      Richness
                    </span>
                    <i>
                      <b style={{"width": "25%"}}>
                      </b>
                    </i>
                  </div>
                </div>
                <div className="lane on">
                  <h4>
                    …not sketching?
                  </h4>
                  <p>
                    True creation asks for effort, for us to actively shape the quiet. A harder, yet richer, path to take.
                  </p>
                  <div className="meter">
                    <span>
                      Effort
                    </span>
                    <i>
                      <b style={{"width": "80%"}}>
                      </b>
                    </i>
                  </div>
                  <div className="meter">
                    <span>
                      Richness
                    </span>
                    <i>
                      <b style={{"width": "92%"}}>
                      </b>
                    </i>
                  </div>
                </div>
              </div>
              <p className="note">
                Meters are illustrative of the idea, not measured data.
              </p>
            </div>
          </div>
          <div className="band fade-up">
            <div className="band-label">
              A day, in minutes
              <small>
                Where the idle time went
              </small>
            </div>
            <div>
              <p className="body-text" style={{"marginBottom": "0.5rem"}}>
                A day holds 1,440 minutes. Sleep takes about a third. Screens take more than a quarter. What is left is crowded with obligations, and almost none of it is idle.
              </p>
              <div className="day">
                <div className="sl">
                  Sleep · 480
                </div>
                <div className="sc">
                  Screens · 400
                </div>
                <div className="el">
                  Everything else · 560
                </div>
              </div>
              <div className="day-sub">
                <div className="sc">
                  <b>
                  </b>
                  of which social media · 151
                </div>
              </div>
              <p className="note" style={{"marginTop": "1rem"}}>
                Scale illustration using global averages. Sources: Statista Global Screen Time Report 2024, Sleep Foundation.
              </p>
            </div>
          </div>
        </div>
        <div className="darkfull fade-up">
          <div className="wrap">
            <h3>
              What if there is
              {" "}
              <em>
                no boredom?
              </em>
            </h3>
            <div className="whatif">
              <div className="wi">
                <img src="/projects/images/mirage-fe4619f1.webp" alt="A man surrounded by mood emojis, checking a smartwatch" />
                <h4>
                  Mood changing pills and injectables
                </h4>
              </div>
              <div className="wi">
                <img src="/projects/images/mirage-f99595fc.webp" alt="A bowl of snacks with a fastest-chewers leaderboard" />
                <h4>
                  Snacking = Chewing Competition
                </h4>
              </div>
            </div>
            <p className="wi-text">
              In a world without boredom, even eating would become a chewing competition to keep you engaged, and people will start taking mood changing pills and injectables since they can&apos;t tolerate boredom at all.
            </p>
          </div>
        </div>
        <div className="wrap">
          <div className="band" style={{"paddingTop": "3.5rem", "borderBottom": "none", "display": "block"}}>
            <div className="subhead" style={{"marginTop": "0"}}>
              <h3>
                The Idle Price We Pay
              </h3>
              <span>
              </span>
            </div>
            <div className="ledger fade-up">
              <div className="lrow">
                <span className="i" aria-hidden="true">
                  01
                </span>
                <h4>
                  Drop in Divergent Thinking
                </h4>
                <p>
                  Constant stimulation suppresses creative leaps that only emerge in quiet moments.
                </p>
                <span className="src">
                  Kim (2011)
                </span>
              </div>
              <div className="lrow">
                <span className="i" aria-hidden="true">
                  02
                </span>
                <h4>
                  Creative Output Suppression
                </h4>
                <p>
                  Hyper-connectivity prevents the incubation period essential for original ideas.
                </p>
                <span className="src">
                  Schweisfurth &amp; Greul (2023)
                </span>
              </div>
              <div className="lrow">
                <span className="i" aria-hidden="true">
                  03
                </span>
                <h4>
                  Impaired Attention Restoration
                </h4>
                <p>
                  Without true rest, the mind cannot recover directed attention capacity.
                </p>
                <span className="src">
                  Kaplan &amp; Kaplan (1989)
                </span>
              </div>
              <div className="lrow">
                <span className="i" aria-hidden="true">
                  04
                </span>
                <h4>
                  Faster Mental Fatigue
                </h4>
                <p>
                  Non-stop engagement accelerates cognitive exhaustion and reduces resilience.
                </p>
                <span className="src">
                  Brazaitis et al. (2023)
                </span>
              </div>
              <div className="lrow">
                <span className="i" aria-hidden="true">
                  05
                </span>
                <h4>
                  Task Flow Interruption
                </h4>
                <p>
                  Fragmented attention prevents deep work states and flow from ever taking hold.
                </p>
                <span className="src">
                  Brodsky &amp; Amabile (2018)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="concept" style={{"background": "var(--bg2)"}}>
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              02
            </span>
            <h2>
              The Creation of Mirage
            </h2>
            <span className="tag">
              The Concept
            </span>
          </div>
          <div className="scene fade-up">
            <canvas id="mirage-illus">
            </canvas>
            <div className="scene-text">
              <p className="lead">
                Remember those moments when you&apos;re travelling? Instead of looking at your phone, you find yourself staring out of the window, letting your mind drift.
              </p>
              <p>
                That specific
                {" "}
                <strong>
                  &quot;zone-out&quot; feeling
                </strong>
                , that effortless pause where your mind isn&apos;t actively working, just quietly observing, was our core inspiration. It is a natural way our minds find space, reduce mental load and allow thoughts to wander freely. We designed
                {" "}
                <strong>
                  Mirage
                </strong>
                {" "}
                to recreate that moment of calm, quiet reflection and make it a part of your regular life.
              </p>
            </div>
          </div>
          <div className="subhead">
            <h3>
              Is the art of doing nothing the key to creativity?
            </h3>
            <span>
            </span>
          </div>
          <div className="rail fade-up">
            <div>
              <div className="who">
                Fang et al.
                <span className="yrs">
                  2025
                </span>
              </div>
              <p>
                Deliberate mind wandering, when people intentionally let thoughts drift, is associated with greater creativity and helps generate creative ideas and solutions.
              </p>
            </div>
            <div>
              <div className="who">
                Baird et al.
                <span className="yrs">
                  2012
                </span>
              </div>
              <p>
                Mind wandering during undemanding tasks significantly enhances creative idea generation and is a foundation for creative inspiration.
              </p>
            </div>
            <div>
              <div className="who">
                Schooler et al.
                <span className="yrs">
                  2014
                </span>
              </div>
              <p>
                Mind wandering activates the brain&apos;s Default Mode Network, enabling creativity and novel connections between unrelated concepts.
              </p>
            </div>
            <div>
              <div className="who">
                Mullainathan
                <span className="yrs">
                  2019
                </span>
              </div>
              <p>
                Letting the mind run in &quot;self-driving mode&quot; prevents the stifling of creativity and innovation that comes from constant external stimulation.
              </p>
            </div>
          </div>
          <div className="subhead">
            <h3>
              It is engaging because it is boring
            </h3>
            <span>
            </span>
          </div>
          <div className="flow fade-up">
            <div className="fn">
              <span className="fi">
                1
              </span>
              <b>
                Gaze lingers
              </b>
            </div>
            <svg className="fa" viewBox="0 0 110 48" aria-hidden="true">
              <path d="M2 24h72" strokeWidth="6" />
              <polygon points="70,4 108,24 70,44" />
            </svg>
            <div className="fn">
              <span className="fi">
                2
              </span>
              <b>
                Mirror shifts
              </b>
            </div>
            <svg className="fa" viewBox="0 0 110 48" aria-hidden="true">
              <path d="M2 24h72" strokeWidth="6" />
              <polygon points="70,4 108,24 70,44" />
            </svg>
            <div className="fn">
              <span className="fi">
                3
              </span>
              <b>
                Calm visuals
              </b>
            </div>
            <svg className="fa" viewBox="0 0 110 48" aria-hidden="true">
              <path d="M2 24h72" strokeWidth="6" />
              <polygon points="70,4 108,24 70,44" />
            </svg>
            <div className="fn">
              <span className="fi">
                4
              </span>
              <b>
                Mind wanders
              </b>
            </div>
            <svg className="fa" viewBox="0 0 110 48" aria-hidden="true">
              <path d="M2 24h72" strokeWidth="6" />
              <polygon points="70,4 108,24 70,44" />
            </svg>
            <div className="fn last">
              <span className="fi">
                5
              </span>
              <b>
                Creativity
              </b>
            </div>
          </div>
          <div className="pillars fade-up">
            <div className="pillar">
              <h4>
                <small>
                  Pillar one
                </small>
                It begins by itself
              </h4>
              <div className="pr">
                <h5>
                  Passive Induction
                </h5>
                <p>
                  No action needed. When gaze lingers, Mirage gently shifts from reflection to calming, abstract visuals.
                </p>
              </div>
              <div className="pr">
                <h5>
                  Effortless Transition
                </h5>
                <p>
                  The shift is subtle, mirroring the natural process of zoning out, so it feels organic, not intrusive.
                </p>
              </div>
              <div className="pr">
                <h5>
                  Default Pause
                </h5>
                <p>
                  It subtly returns to ambient mode by default, making mental breaks an effortless background feature.
                </p>
              </div>
            </div>
            <div className="pillar">
              <h4>
                <small>
                  Pillar two
                </small>
                It points outward, gently
              </h4>
              <div className="pr">
                <h5>
                  Shifts Focus Outward
                </h5>
                <p>
                  Guides attention away from self-scrutiny, the anxiety trap of boredom, towards a neutral, external stimulus.
                </p>
              </div>
              <div className="pr">
                <h5>
                  Calm Anchor
                </h5>
                <p>
                  Abstract, evolving visuals give a gentle focus point and prevent the restless, anxious feeling of &quot;bad&quot; boredom.
                </p>
              </div>
              <div className="pr">
                <h5>
                  Low Cognitive Load
                </h5>
                <p>
                  Visuals engage without demanding interpretation or focus, reducing mental effort.
                </p>
              </div>
            </div>
            <div className="pillar">
              <h4>
                <small>
                  Pillar three
                </small>
                It asks nothing of you
              </h4>
              <div className="pr">
                <h5>
                  Anti-Stimulation Design
                </h5>
                <p>
                  Unlike screens, Mirage reduces demands. Engagement comes from the restorative quality of the pause it offers.
                </p>
              </div>
              <div className="pr">
                <h5>
                  Choice &amp; Control
                </h5>
                <p>
                  The user is always in control, so the default mode feels like a gentle suggestion, not a forced action.
                </p>
              </div>
            </div>
          </div>
          <div className="simband fade-up">
            <div className="sim-side">
              <h3>
                Live Mirage Visual Simulator
              </h3>
              <button className="sbtn active" data-mode="particles">
                <b>
                  Particle Drift
                </b>
                <span>
                  Slow currents of light. Low-demand and naturally calming.
                </span>
              </button>
              <button className="sbtn" data-mode="aurora">
                <b>
                  Aurora Flow
                </b>
                <span>
                  Colour bands that breathe. Organic hues that need no interpretation.
                </span>
              </button>
              <button className="sbtn" data-mode="ripple">
                <b>
                  Water Ripple
                </b>
                <span>
                  Concentric rings that expand and fade. Meditative and patient.
                </span>
              </button>
            </div>
            <canvas id="mc">
            </canvas>
          </div>
        </div>
      </section>
      <section id="product">
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              03
            </span>
            <h2>
              Simple Reflection, Subtle Shift
            </h2>
            <span className="tag">
              The Settings
            </span>
          </div>
          <p className="body-text" style={{"marginTop": "1.25rem"}}>
            One idea, two situations. In a private space Mirage responds to one person who has gone still. In a shared space it responds to the room. The principle is the same in both: the mirror waits until you have stopped using it, then offers a pause.
          </p>
          <div className="tabs" role="tablist">
            <button className="tab active" data-t="priv">
              <small>
                Setting 01
              </small>
              Private Spaces
            </button>
            <button className="tab" data-t="shared">
              <small>
                Setting 02
              </small>
              Shared Spaces
            </button>
          </div>
          <div className="tp active" data-t="priv">
            <div>
              <div className="where">
                Homes · Hotels · Hostels
              </div>
              <h3>
                &quot;The Art of Everyday Calm&quot;
              </h3>
              <p className="desc">
                A mirror that quietly transforms into an art canvas, blending function and emotion.
              </p>
              <p className="matter">
                Why it matters: it subtly adds calm and beauty to daily life, turning ordinary routines into moments of pause.
              </p>
            </div>
            <div>
              <h5 className="k">
                The cycle
              </h5>
              <ol className="vsteps">
                <li>
                  <b>
                    Start Clear
                  </b>
                  It is simply a mirror. Nothing is visible.
                </li>
                <li>
                  <b>
                    Calm Shifts
                  </b>
                  After the idle count, the reflection blends into soft visuals.
                </li>
                <li>
                  <b>
                    Mind Wanders
                  </b>
                  Looping visuals hold a gentle focus until the person leaves.
                </li>
              </ol>
            </div>
            <div>
              <h5 className="k">
                Mechanism
              </h5>
              <div className="mech">
                <h6>
                  Timer-based Trigger
                </h6>
                <p>
                  25 seconds idle, then a 10-second fade-in, then looping visuals. It reverts instantly when the person leaves.
                </p>
              </div>
              <div className="mech">
                <h6>
                  Smooth Crossfade
                </h6>
                <p>
                  The mirror slowly blends into semi-transparent visuals through controlled light modulation.
                </p>
              </div>
            </div>
          </div>
          <div className="tp" data-t="shared">
            <div>
              <div className="where">
                Lifts · Lobbies · Waiting Areas
              </div>
              <h3>
                &quot;Making Waiting Effortless.&quot;
              </h3>
              <p className="desc">
                Built for public and semi-public spaces: a mirror that turns idle moments into visual escapes.
              </p>
              <p className="matter">
                Why it matters: it converts boredom in shared spaces into a calm, engaging experience, enriching the ambiance effortlessly.
              </p>
            </div>
            <div>
              <h5 className="k">
                The cycle
              </h5>
              <ol className="vsteps">
                <li>
                  <b>
                    Step In
                  </b>
                  People enter the space. The sensors register the room, not individuals.
                </li>
                <li>
                  <b>
                    Blend Softly
                  </b>
                  Visuals blend in at an intensity matched to how full the space is.
                </li>
                <li>
                  <b>
                    Calm Stays
                  </b>
                  The visuals keep pace with the room for as long as it is occupied.
                </li>
              </ol>
            </div>
            <div>
              <h5 className="k">
                Mechanism
              </h5>
              <div className="mech">
                <h6>
                  Presence-based Adaptive Logic
                </h6>
                <p>
                  Detects crowd presence and adjusts visual intensity dynamically with occupancy.
                </p>
              </div>
              <div className="mech">
                <h6>
                  Gradient-based Adaptation
                </h6>
                <p>
                  Visuals flow smoothly and react to motion speed: slow in lifts, quicker in busy receptions.
                </p>
              </div>
            </div>
          </div>
          <table className="vs">
            <thead>
              <tr>
                <th>
                </th>
                <th>
                  Private Spaces
                </th>
                <th>
                  Shared Spaces
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Responds to
                </td>
                <td>
                  One person who has gone still
                </td>
                <td>
                  The presence of the room
                </td>
              </tr>
              <tr>
                <td>
                  Begins when
                </td>
                <td>
                  25 seconds of idleness
                </td>
                <td>
                  People step in and settle
                </td>
              </tr>
              <tr>
                <td>
                  Pace set by
                </td>
                <td>
                  A constant, slow drift
                </td>
                <td>
                  Crowd density and motion speed
                </td>
              </tr>
              <tr>
                <td>
                  Ends when
                </td>
                <td>
                  The person walks away
                </td>
                <td>
                  The space empties
                </td>
              </tr>
            </tbody>
          </table>
          <div className="subhead" style={{"marginTop": "4.5rem"}}>
            <h3>
              What the display shows
            </h3>
            <span>
            </span>
          </div>
          <div className="fam fade-up">
            <div>
              <div className="fam-sw" style={{"background": "linear-gradient(135deg,#9fc3d6,#e9f1f5 45%,#c7dcc4)"}}>
              </div>
              <h4>
                Natural motion
              </h4>
              <ul>
                <li>
                  Clouds drift, sunlight dapples and water ripples evolve over minutes.
                </li>
                <li>
                  Soft caustics, gentle lens flares and volumetric light beams shift imperceptibly.
                </li>
              </ul>
            </div>
            <div>
              <div className="fam-sw" style={{"background": "linear-gradient(90deg,#2f6f6a,#4d8f7a 35%,#6f9fb8 65%,#b8a77a)"}}>
              </div>
              <h4>
                Colour
              </h4>
              <ul>
                <li>
                  Soft washes of complementary hues blend extremely gradually, with no sharp edges.
                </li>
                <li>
                  Greens, blues and earth tones mimic outdoor environments for biophilic benefit.
                </li>
              </ul>
            </div>
            <div>
              <div className="fam-sw" style={{"background": "repeating-radial-gradient(circle at 30% 60%,rgba(60,90,70,0.5) 0 2px,transparent 2px 14px),#e6ece4"}}>
              </div>
              <h4>
                Form
              </h4>
              <ul>
                <li>
                  Simple lines and shapes rotate, expand or contract smoothly.
                </li>
                <li>
                  Organic forms, branching structures, cellular motifs and topographic lines slowly morph.
                </li>
                <li>
                  Self-similar patterns, like leaf veins and coastlines, add complexity without overload.
                </li>
              </ul>
            </div>
            <div>
              <div className="fam-sw" style={{"background": "linear-gradient(180deg,#1b2a3a,#2d4258 60%,#3d5a6e)"}}>
              </div>
              <h4>
                Rhythm &amp; restraint
              </h4>
              <ul>
                <li>
                  All movement follows long, non-repetitive cycles, so it never becomes habitual.
                </li>
                <li>
                  No recognisable objects or storytelling, so attention stays at ease.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="how" style={{"background": "var(--bg2)"}}>
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              04
            </span>
            <h2>
              One Mirror, Six States
            </h2>
            <span className="tag">
              How It Works
            </span>
          </div>
          <p className="body-text" style={{"marginTop": "1.25rem"}}>
            Mirage has no menu, no app and no settings to learn. Everything it does is decided by one quiet question:
            {" "}
            <strong style={{"color": "var(--red)"}}>
              has this person stopped using the mirror?
            </strong>
            {" "}
            Scroll through the states and watch the mirror respond.
          </p>
          <div className="six fade-up">
            <div className="six-demo">
              <div className="sm-mirror">
                <div className="sm-reflect">
                </div>
                <div className="sm-person" id="sm-person">
                  <i className="head">
                  </i>
                  <i className="body">
                  </i>
                </div>
                <div className="sm-visual" id="sm-visual">
                </div>
                <div className="sm-hud" id="sm-hud">
                  State 01 · Clear Mirror
                </div>
              </div>
              <button className="playbtn" id="sm-play">
                ▶ Play sequence
              </button>
              <p className="demo-cap">
                Time-compressed. In the real product the crossfade takes 10 seconds and the idle count takes 25.
              </p>
            </div>
            <div className="six-list">
              <div className="six-head">
                <span>
                  State
                </span>
                <span>
                  Sensor sees
                </span>
                <span>
                  Mirror does
                </span>
                <span>
                  Person feels
                </span>
              </div>
              <button className="sx active" data-o="0" data-p="0" data-n="Clear Mirror">
                <span className="sx-id">
                  <i>
                    01
                  </i>
                  <b>
                    Clear Mirror
                  </b>
                  <em>
                    Default state
                  </em>
                </span>
                <span data-l="Sees">
                  Nobody in range.
                </span>
                <span data-l="Does">
                  Plain mirror; display dark.
                </span>
                <span data-l="Feels">
                  Nothing. It is just a mirror.
                </span>
              </button>
              <button className="sx" data-o="0" data-p="1" data-n="Someone Steps In">
                <span className="sx-id">
                  <i>
                    02
                  </i>
                  <b>
                    Someone Steps In
                  </b>
                  <em>
                    Presence detected
                  </em>
                </span>
                <span data-l="Sees">
                  Person within range.
                </span>
                <span data-l="Does">
                  Still a plain reflection. Waits.
                </span>
                <span data-l="Feels">
                  Business as usual.
                </span>
              </button>
              <button className="sx" data-o="0" data-p="1" data-n="Settles In">
                <span className="sx-id">
                  <i>
                    03
                  </i>
                  <b>
                    Settles In
                  </b>
                  <em>
                    25 s of stillness
                  </em>
                </span>
                <span data-l="Sees">
                  Movement stops. Active use restarts the count.
                </span>
                <span data-l="Does">
                  Still a reflection while it counts.
                </span>
                <span data-l="Feels">
                  Gaze lingers; eyes soften.
                </span>
              </button>
              <button className="sx" data-o="0.55" data-p="1" data-n="Calm Shifts">
                <span className="sx-id">
                  <i>
                    04
                  </i>
                  <b>
                    Calm Shifts
                  </b>
                  <em>
                    10 s crossfade
                  </em>
                </span>
                <span data-l="Sees">
                  Same person, still settled.
                </span>
                <span data-l="Does">
                  Reflection blends into soft, abstract visuals.
                </span>
                <span data-l="Feels">
                  Reflection softens, like weather through a window.
                </span>
              </button>
              <button className="sx" data-o="0.92" data-p="1" data-n="Mind Wanders">
                <span className="sx-id">
                  <i>
                    05
                  </i>
                  <b>
                    Mind Wanders
                  </b>
                  <em>
                    Visuals settle
                  </em>
                </span>
                <span data-l="Sees">
                  Only watches for them leaving.
                </span>
                <span data-l="Does">
                  Slow, non-repeating visuals; brightness follows the room.
                </span>
                <span data-l="Feels">
                  Nothing to follow. Thoughts wander.
                </span>
              </button>
              <button className="sx" data-o="0" data-p="0" data-n="Back to Clear" data-fast="1">
                <span className="sx-id">
                  <i>
                    06
                  </i>
                  <b>
                    Back to Clear
                  </b>
                  <em>
                    Person leaves
                  </em>
                </span>
                <span data-l="Sees">
                  Presence gone.
                </span>
                <span data-l="Does">
                  Visuals cut instantly. Next visit starts from zero.
                </span>
                <span data-l="Feels">
                  Leaves as they came, perhaps with a new thought.
                </span>
              </button>
            </div>
          </div>
          <div className="subhead">
            <h3>
              What if…
            </h3>
            <span>
            </span>
          </div>
          <div className="qa">
            <details>
              <summary>
                …they walk away mid-fade?
              </summary>
              <p>
                The visuals drop out immediately and the mirror clears. Nothing keeps playing to an empty room.
              </p>
            </details>
            <details>
              <summary>
                …they lean in to use the mirror?
              </summary>
              <p>
                Active use restarts the idle count. Mirage never takes the mirror away from someone who is using it.
              </p>
            </details>
            <details>
              <summary>
                …they don&apos;t want it?
              </summary>
              <p>
                A manual switch turns boredom mode off. By default it behaves like a gentle suggestion, never a forced one.
              </p>
            </details>
            <details>
              <summary>
                …the power cuts out?
              </summary>
              <p>
                With the display dark it is still just a mirror. When power returns, it restarts in the clear state.
              </p>
            </details>
          </div>
          <div className="subhead">
            <h3>
              Under the hood
            </h3>
            <span>
            </span>
          </div>
          <div className="stack">
            <div className="layer h">
              <div>
              </div>
              <div>
                Private Spaces
              </div>
              <div>
                Shared Spaces
              </div>
            </div>
            <div className="layer">
              <b>
                Display layer
              </b>
              <div>
                One-way reflective smart glass with an OLED/AMOLED display behind it.
              </div>
              <div>
                Transparent OLED panel or reflective digital mirror display for larger installations.
              </div>
            </div>
            <div className="layer">
              <b>
                Sensing
              </b>
              <div>
                Infrared / ToF motion and distance sensor for proximity detection.
              </div>
              <div>
                Wide-angle ultrasonic sensors or overhead ToF modules for multi-user detection and crowd estimation.
              </div>
            </div>
            <div className="layer">
              <b>
                Behaviour controller
              </b>
              <div>
                A small on-board controller runs the idle timer, state changes and animation rendering.
              </div>
              <div>
                The same controller, plus multi-user detection and adaptive content control.
              </div>
            </div>
            <div className="layer">
              <b>
                What triggers it
              </b>
              <div>
                One person, 25 seconds of stillness, then a 10-second fade.
              </div>
              <div>
                Presence in the space. Visuals blend in softly; intensity and pace follow crowd and motion.
              </div>
            </div>
            <div className="layer">
              <b>
                Visual generation
              </b>
              <div>
                AI-generated abstract visuals using Perlin noise, particle effects and GAN-based art loops.
              </div>
              <div>
                Looped ambient motion patterns or AI-driven generative visuals synced with environment lighting and motion.
              </div>
            </div>
            <div className="layer">
              <b>
                Brightness
              </b>
              <div>
                Ambient light sensor auto-adjusts OLED brightness to the surrounding light.
              </div>
              <div>
                Adaptive brightness tuning for visibility under high ambient light.
              </div>
            </div>
            <div className="layer">
              <b>
                Control &amp; recovery
              </b>
              <div>
                Manual switch to disable boredom mode; auto-reverts to a plain mirror after inactivity.
              </div>
              <div>
                Auto-recovers from power cuts; visual intensity and speed vary with crowd density and location.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="moments">
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              05
            </span>
            <h2>
              Mirage, Moment by Moment
            </h2>
            <span className="tag">
              Storyboard
            </span>
          </div>
          <p className="body-text" style={{"margin": "1.25rem 0 2rem"}}>
            Three ordinary moments, and what changes in each when the mirror is Mirage. Nothing here asks the person to do anything differently. That is the design.
          </p>
          <div className="story vz-home fade-up">
            <div className="sc-head">
              <div className="tg">
                Private · Home
              </div>
              <h4>
                7:40 a.m., the Bathroom Mirror
              </h4>
              <p>
                A minute nobody scheduled, before the day starts asking for things.
              </p>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  0 s
                </b>
                Hands resting on the sink, half awake, looking at their own face. Mirage stays invisible.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  25 s
                </b>
                Still no movement. The idle count completes.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0.8"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  +10 s
                </b>
                The reflection softens into slow, drifting colour.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Exit
                </b>
                They leave. The mirror is clear again instantly.
              </div>
            </div>
          </div>
          <div className="story vz-hotel fade-up">
            <div className="sc-head">
              <div className="tg">
                Private · Hotel
              </div>
              <h4>
                11:15 p.m., a Hotel Room
              </h4>
              <p>
                A wind-down that didn&apos;t come from a screen.
              </p>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  0 s
                </b>
                Back from a long day of travel. Too tired to read, too wired to sleep. The usual reflex is the phone.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  25 s
                </b>
                Stillness registers. Nothing has been tapped, opened or asked for.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0.85"} as CSSProperties}>
                <i className="p a s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  +10 s
                </b>
                Slow ripples fade in over the reflection, like light on water.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Exit
                </b>
                They head to bed. The room is a room with a mirror in it again.
              </div>
            </div>
          </div>
          <div className="story vz-lift fade-up">
            <div className="sc-head">
              <div className="tg">
                Shared · Lift
              </div>
              <h4>
                A 40-Second Lift Ride
              </h4>
              <p>
                The same mirror in a busy reception runs a touch quicker, because people are moving through.
              </p>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <i className="p l s">
                </i>
                <i className="p m s">
                </i>
                <i className="p r s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Step in
                </b>
                Four strangers, eyes on phones or on the floor numbers. Mirage registers the group, not individuals.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0.4"} as CSSProperties}>
                <i className="p l s">
                </i>
                <i className="p m s">
                </i>
                <i className="p r s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Blend
                </b>
                Low-intensity visuals blend softly over the mirrored wall. Motion is slow, because nobody is going anywhere.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0.75"} as CSSProperties}>
                <i className="p l s">
                </i>
                <i className="p m s">
                </i>
                <i className="p r s">
                </i>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Ride
                </b>
                Some glances drift up from phones. Nobody has to look; the wall is simply calmer than the screen.
              </div>
            </div>
            <div>
              <div className="th" style={{"--o": "0"} as CSSProperties}>
                <div className="vz">
                </div>
              </div>
              <div className="fr-cap">
                <b>
                  Doors
                </b>
                Everyone leaves. The mirror clears.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="boundaries" style={{"background": "var(--bg2)"}}>
        <div className="wrap">
          <div className="sh">
            <span className="num" aria-hidden="true">
              06
            </span>
            <h2>
              What Mirage Is Not
            </h2>
            <span className="tag">
              Boundaries
            </span>
          </div>
          <p className="body-text" style={{"marginTop": "1.25rem"}}>
            A product that gives boredom back has to be defined as much by what it refuses to do as by what it does.
          </p>
          <div className="contrast fade-up">
            <div className="cr">
              <span className="no">
                A screen
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                A mirror first. The visuals appear only once you&apos;ve stopped using it, and vanish when you leave.
              </p>
            </div>
            <div className="cr">
              <span className="no">
                Content
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                No objects, no stories, no characters. Nothing to interpret, follow or finish.
              </p>
            </div>
            <div className="cr">
              <span className="no">
                An app
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                No touch, no account, no notifications. It never asks for a gesture.
              </p>
            </div>
            <div className="cr">
              <span className="no">
                A goal
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                No streaks, no scores, no &quot;mindful minutes&quot;. There is no right way to use it.
              </p>
            </div>
            <div className="cr">
              <span className="no">
                A fix
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                It doesn&apos;t make you calm. It makes room. What the mind does with that room is its own business.
              </p>
            </div>
            <div className="cr">
              <span className="no">
                Compulsory
              </span>
              <span className="ar">
                ›
              </span>
              <p>
                A manual switch turns it off. By default it only suggests.
              </p>
            </div>
          </div>
          <div className="subhead" style={{"marginTop": "4rem"}}>
            <h3>
              Honest edges of the idea
            </h3>
            <span>
            </span>
          </div>
          <div className="edges fade-up">
            <div className="edge">
              <span className="n" aria-hidden="true">
                01
              </span>
              <div>
                <h5>
                  Desensitisation effect
                </h5>
                <p>
                  Repeated exposure could normalise abstract visuals, reducing the zoning-out impact over time.
                </p>
              </div>
            </div>
            <div className="edge">
              <span className="n" aria-hidden="true">
                02
              </span>
              <div>
                <h5>
                  Accessibility gaps
                </h5>
                <p>
                  Visually impaired or colour-blind individuals may not perceive the intended calming effect.
                </p>
              </div>
            </div>
            <div className="edge">
              <span className="n" aria-hidden="true">
                03
              </span>
              <div>
                <h5>
                  Space behaviour alteration
                </h5>
                <p>
                  People might unconsciously linger longer in certain areas due to the nature of the visuals.
                </p>
              </div>
            </div>
            <div className="edge">
              <span className="n" aria-hidden="true">
                04
              </span>
              <div>
                <h5>
                  Ambiguous first impression
                </h5>
                <p>
                  Without context, someone may not read abstract visuals as calming, and could simply find them odd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="closing">
        <p className="cquote">
          &quot;Boredom becomes beautiful when it&apos;s framed as exploration; beyond and within.&quot;
        </p>
      </div>
      <MirageBehaviors />
    </ProjectPage>
  )
}
