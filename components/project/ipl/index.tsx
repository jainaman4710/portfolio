import { ProjectPage } from "../project-page"
import { DashboardStage } from "./client"
import "./ipl.css"

export const iplMeta = {
  title: "IPL Player Evaluation Dashboard",
  description:
    "Measuring IPL player performance from 34,812 ball-by-ball deliveries, with seven independent evaluation axes and no blended score.",
}

const DASHBOARD_URL = "https://ipl-player-analysis.amantater026.workers.dev/"
const CODE_URL = "https://github.com/jainaman4710/IPL_Player_Analysis"

const steps = [
  { t: "Who is the player?", d: "Role, status and context before output" },
  { t: "How good, in what conditions?", d: "Filter by phase, venue, opponent type" },
  { t: "What separates close cases?", d: "Fielding, as a tiebreaker only" },
]

const sources = [
  {
    t: "Ball-by-ball records",
    d: "Every delivery from the 2025 and 2026 seasons, from Cricsheet: batter, bowler, runs, extras, wicket type, over and innings.",
  },
  {
    t: "Player profiles",
    d: "All 315 players matched to ESPNcricinfo for batting hand, bowling style, role and date of birth. Six matches are flagged as moderate confidence so they stay visible.",
  },
  {
    t: "Captain and keeper, per match",
    d: "Captaincy and keeping rotate with injuries and tactics, so I researched 596 team-match records instead of assuming a usual role.",
  },
  {
    t: "Contracts and rosters",
    d: "497 contracts across both seasons, with franchise, salary and contract type, anchoring each player to a team and season.",
  },
]

const issues = [
  ["No captain or keeper flags", "The source data had no per-match captain or keeper information.", "Researched and built flags for each team, match and season."],
  ["Traded players marked as retained", "Ten players who changed franchise between seasons were still labelled retained.", "Checked each against public trade reports and added a trade contract type."],
  ["Date of birth mismatch", "One player's date of birth read 1985 instead of 2011.", "Corrected against the player's public profile."],
  ["Missing secondary role details", "45 players had no secondary role specification, such as batting hand or bowling style.", "Confirmed six from credible sources; the rest are logged, not guessed."],
  ["Officials listed as players", "Match officials had slipped into the player list.", "Removed them, so every row is a real player."],
  ["Missing replacement contracts", "Replacement signings had no contract rows.", "Added them from research, so every player maps to a team and season."],
  ["Matches with no winner", "Seven matches had no recorded winner.", "Logged as such rather than filled in."],
]

const axes = [
  ["Batting", "Strike rate, average and dismissals, split by phase, pace or spin, and home or away. A batter's role comes from where they actually walk in (median entry position), not a nominal label."],
  ["Bowling", "Economy, strike rate and average with the same splits, plus two usage flags: engagement band (how much of the team's bowling they carry) and phase trust (powerplay or death overs). Great numbers from only safe overs show up as exactly that."],
  ["Fielding", "Catches, stumpings and run-outs at 2.5 points each, percentile-ranked within keepers or fielders only. A tiebreaker, never a lead reason."],
  ["MVP points", "The visible output, as a fantasy-style points count that follows the IPL's publicly reported system. The real formula is unpublished, so this is an attempt to replicate it."],
  ["Role scarcity", "How rare is the role a player fills? Scores wicketkeeper-batters, all-rounders and pace-leaning all-rounders from 1 to 10. An all-rounder must actually bowl regularly to count."],
  ["Aura", "An openly subjective flag for ten players whose reputational value numbers cannot capture, each with a written reason. Stored apart so it never leaks into computed numbers."],
  ["Situation-Aware Value", "Credits each ball against what a typical team scores in that exact over and wickets-in-hand situation. Covered in detail below."],
]

const next = [
  ["More seasons of data", "Only 2025 and 2026 are in, as they were the focus of the analysis. More seasons would allow more rigorous analysis."],
  ["Wicket credit for bowlers in SAV", "A wicket is currently scored like any other ball, so the bowler gets no credit for the wicket itself."],
  ["A pressure-situation metric", "SAV reads the over and wickets in hand, but not match pressure such as the target or required run rate."],
  ["Team synergy and gap analysis", "Nothing yet looks at how players fit together in a squad or where a team has holes."],
]

export function IplPage() {
  return (
    <ProjectPage className="pg-ipl">
      <header className="hero px-page-tight">
        <h1>IPL Player Evaluation Dashboard</h1>
        <p className="lede">
          Two seasons of ball-by-ball data turned into seven independent ways to judge a player: how good, in
          what conditions, and in what role.
        </p>
        <div className="cta">
          <a className="btn primary" href={DASHBOARD_URL} target="_blank" rel="noopener">
            Open live dashboard
          </a>
          <a className="btn" href={CODE_URL} target="_blank" rel="noopener">
            View code
          </a>
        </div>
      </header>

      <div className="statband px-page-tight">
        <div className="stats">
          <div>
            <b>34,812</b>
            <span>deliveries across 148 matches</span>
          </div>
          <div>
            <b>315</b>
            <span>players, each matched to a public profile</span>
          </div>
          <div>
            <b>7</b>
            <span>evaluation axes, deliberately not combined</span>
          </div>
          <div>
            <b>2</b>
            <span>seasons: IPL 2025 and 2026</span>
          </div>
        </div>
      </div>

      <div className="sections">
        <section id="dashboard" className="sec tint px-page-tight">
          <h2>The dashboard</h2>
          <p className="intro">
            Read it in order: who the player is, how good they are and in what conditions, then fielding to
            separate close cases. Everything is computed in SQL views, so any number can be checked in the
            database. The site only filters and displays.
          </p>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s.t}>
                <i>{i + 1}</i>
                <b>{s.t}</b>
                <span>{s.d}</span>
              </div>
            ))}
          </div>
          <div className="embed">
            <div className="embed-bar">
              <span>Live dashboard</span>
              <a href={DASHBOARD_URL} target="_blank" rel="noopener">
                Open in a new tab
              </a>
            </div>
            <DashboardStage />
          </div>
        </section>

        <section id="question" className="sec px-page-tight">
          <h2>The question behind it</h2>
          <p className="pull">A strike rate of 150 means different things in the powerplay and at the death.</p>
          <div className="cols">
            <p>
              League tables rank who accumulated the most. They do not say how a player performs in the
              conditions they face, whether a bowler&apos;s role is real or nominal, or whether a batter
              delivered when the situation demanded it.
            </p>
            <p>
              I set out to measure performance in context, with the reasoning behind every number visible.
              Each axis answers a question the others can&apos;t.
            </p>
          </div>
        </section>

        <section id="design" className="sec surface px-page-tight">
          <h2>Why there is no overall rating</h2>
          <p>
            A composite always hides a judgment call, such as how much a death-overs economy rate is worth
            against a batting average. That call belongs to the reader, so each axis is shown on its own and
            the trade-offs sit side by side.
          </p>
          <p>
            A powerplay hitter and a middle-overs anchor can both be excellent in completely different ways,
            and any single weighting would quietly favour one. The Compare page follows the same rule: two or
            three players, all seven axes, no &ldquo;wins 4 of 7&rdquo; tally.
          </p>
        </section>

        <section id="data" className="sec px-page-tight">
          <h2>Building the dataset</h2>
          <p className="intro">
            Ball-by-ball records only give names. Making them usable meant adding context from other sources
            and checking it by hand where they disagreed.
          </p>
          <div className="spec">
            {sources.map((s, i) => (
              <div className="row" key={s.t}>
                <span className="n">{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <h3 className="subhead">Data issues and how I handled them</h3>
          <div className="scroll">
            <table className="issues">
              <thead>
                <tr>
                  <th>Issue</th>
                  <th>What was wrong</th>
                  <th>What I did</th>
                </tr>
              </thead>
              <tbody>
                {issues.map(([a, b, c]) => (
                  <tr key={a}>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="axes" className="sec surface px-page-tight">
          <h2>The seven axes</h2>
          <p className="intro">
            Each encodes an assumption about what a reader wants to know. Here is what each measures and why it
            earns a place.
          </p>
          <div className="spec">
            {axes.map(([t, d], i) => (
              <div className="row" key={t}>
                <span className="n">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="sav" className="sec px-page-tight">
          <h2>Situation-Aware Value (SAV)</h2>
          <p>
            The axis I iterated on most. A boundary in over 19 with two wickets in hand is worth more than the
            same boundary in over 3 with nine in hand. SAV compares every ball with the baseline for that
            situation. Beating it earns credit; falling short costs a quarter as much.
          </p>
          <div className="cols top">
            <figure className="chart">
              <h3>Why the situation matters</h3>
              <p className="sub">Expected runs per ball, by wickets still in hand</p>
              <div className="legend" aria-hidden="true">
                <span>
                  <i className="dot" style={{ background: "var(--bat)" }}></i>
                  10 wickets in hand
                </span>{" "}
                <span>
                  <i className="dot" style={{ background: "var(--ball)" }}></i>
                  1 wicket in hand
                </span>
              </div>
              <svg viewBox="0 0 520 250" role="img" aria-labelledby="dbD" width="100%">
                <desc id="dbD">
                  Over 1: 1.59 runs per ball with 10 wickets in hand, 0.63 with 1 wicket. Over 20: 2.12 with 10
                  wickets, 1.73 with 1 wicket.
                </desc>
                <g stroke="#EBD5DA" strokeWidth={1}>
                  <line x1={90} y1={30} x2={90} y2={200}></line>
                  <line x1={170} y1={30} x2={170} y2={200}></line>
                  <line x1={250} y1={30} x2={250} y2={200}></line>
                  <line x1={330} y1={30} x2={330} y2={200}></line>
                  <line x1={410} y1={30} x2={410} y2={200}></line>
                  <line x1={490} y1={30} x2={490} y2={200}></line>
                </g>
                <g fontSize="12" fill="#555B6E" textAnchor="middle">
                  <text x={90} y={220}>0</text>
                  <text x={170} y={220}>0.5</text>
                  <text x={250} y={220}>1.0</text>
                  <text x={330} y={220}>1.5</text>
                  <text x={410} y={220}>2.0</text>
                  <text x={490} y={220}>2.5</text>
                </g>
                <text x={290} y={242} fontSize="12" fill="#555B6E" textAnchor="middle">Expected runs per ball</text>
                <text x={4} y={78} fontSize="14" fontWeight="600" fill="#232A3B">Over 1</text>
                <line x1={190.8} y1={72} x2={344.4} y2={72} stroke="#232A3B" strokeWidth={3} strokeLinecap="round"></line>
                <circle cx={190.8} cy={72} r={8} fill="#B3382C" stroke="#FFF9FA" strokeWidth={2}></circle>
                <circle cx={344.4} cy={72} r={8} fill="#1E4E9C" stroke="#FFF9FA" strokeWidth={2}></circle>
                <text x={190.8} y={52} fontSize="13" fontWeight="600" textAnchor="middle" fill="#232A3B">0.63</text>
                <text x={344.4} y={52} fontSize="13" fontWeight="600" textAnchor="middle" fill="#232A3B">1.59</text>
                <text x={267} y={98} fontSize="12.5" textAnchor="middle" fill="#555B6E">gap: 0.96 runs per ball</text>
                <text x={4} y={168} fontSize="14" fontWeight="600" fill="#232A3B">Over 20</text>
                <line x1={366.8} y1={162} x2={429.2} y2={162} stroke="#232A3B" strokeWidth={3} strokeLinecap="round"></line>
                <circle cx={366.8} cy={162} r={8} fill="#B3382C" stroke="#FFF9FA" strokeWidth={2}></circle>
                <circle cx={429.2} cy={162} r={8} fill="#1E4E9C" stroke="#FFF9FA" strokeWidth={2}></circle>
                <text x={366.8} y={142} fontSize="13" fontWeight="600" textAnchor="middle" fill="#232A3B">1.73</text>
                <text x={429.2} y={142} fontSize="13" fontWeight="600" textAnchor="middle" fill="#232A3B">2.12</text>
                <text x={398} y={188} fontSize="12.5" textAnchor="middle" fill="#555B6E">gap: 0.39</text>
              </svg>
              <figcaption>
                Smoothed from 16,451 non-wicket deliveries. Over 20 with 10 wickets in hand almost never
                happens, so that value is smoothed from neighbouring situations.
              </figcaption>
            </figure>
            <div>
              <h3>Four attempts at the baseline</h3>
              <div className="scroll">
                <table className="vers">
                  <thead>
                    <tr>
                      <th>Try</th>
                      <th>Method</th>
                      <th>Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Flat run rate per venue</td>
                      <td>No sense of phase</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>3 phases × 3 wicket buckets</td>
                      <td>Too coarse</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>Linear regression</td>
                      <td>Negative expected runs</td>
                    </tr>
                    <tr className="win">
                      <td>4</td>
                      <td>Kernel-smoothed over × wickets</td>
                      <td>Kept</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="after">
                Early designs failed in instructive ways. Mirroring every ball made a bowler lose whatever the
                batter gained, and an extra per-wicket penalty double-counted wickets and produced a
                bowlers-only top ten. A generic fixed-points formula gave a top 15 with no bowlers. I settled
                on asymmetric credit in a shared runs currency, adjusted for how high-scoring each ground is
                and reported per season, since pooling hid consistency.
              </p>
              <p>
                As a sanity check, Vaibhav Suryavanshi ranks first in 2026, a season in which he won the Orange
                Cap and set a record 72 sixes.
              </p>
            </div>
          </div>
        </section>

        <section id="next" className="sec tint px-page-tight">
          <h2>Still working on</h2>
          <p className="intro">
            The current version answers the questions I set out with. These are the gaps I&apos;m working to
            close next.
          </p>
          <ol className="todo">
            {next.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </ProjectPage>
  )
}
