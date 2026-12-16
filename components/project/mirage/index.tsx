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
