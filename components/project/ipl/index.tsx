import { ProjectPage } from "../project-page"
import { DashboardStage } from "./client"
import "./ipl.css"

export const iplMeta = {
  title: "IPL player performance analysis | Analytics case study",
  description: "An analytics case study: measuring IPL player performance from 34,812 ball-by-ball deliveries, with seven independent evaluation axes and no blended score.",
}

export function IplPage() {
  return (
    <ProjectPage accent="#2D5A7B" className="pg-ipl">
      <header className="hero">
        <div className="wrap">
          <p className="meta">Analytics case study · Sports analytics · SQL, Postgres, dashboard design</p>
          <div className="hero-grid">
            <div>
              <h1>Measuring IPL player performance beyond runs and wickets</h1>
              <p className="lede" style={{ marginTop: '1.5rem' }}>
                Two seasons of ball-by-ball data turned into seven independent ways to look at a player, so
                you can see how good they are, in what conditions, and in what role.
              </p>
            </div>
            <figure className="ladder">
              <p className="ladder-title">How a player gets read</p>
              <div className="rung">
                <div className="n">1</div>
                <div>
                  <b>Who is the player?</b>
                  <span className="q">Role, status and context before output.</span>
                  <div className="chips">
                    <i>Role scarcity</i>
                    <i>Overseas</i>
                    <i>Captain, keeper</i>
                    <i>Contract type</i>
                  </div>
                </div>
              </div>
              <div className="rung">
                <div className="n">2</div>
                <div>
                  <b>How good, and in what conditions?</b>
                  <span className="q">Filter by phase, venue, opponent type.</span>
                  <div className="chips">
                    <i className="b">Batting</i>
                    <i className="r">Bowling</i>
                    <i>SAV</i>
                    <i>MVP points</i>
                  </div>
                </div>
              </div>
              <div className="rung">
                <div className="n">3</div>
                <div>
                  <b>What separates close cases?</b>
                  <span className="q">Used as a tiebreaker, never as the main reason.</span>
                  <div className="chips">
                    <i>Fielding</i>
                  </div>
                </div>
              </div>
              <figcaption>
                Aura, a small subjective flag, is stored apart from all of this so it can never leak into
                the numbers. None of the axes are averaged into a single score.
              </figcaption>
            </figure>
          </div>
          <div className="facts">
            <div>
              <b>34,812</b>
              <span>deliveries analysed across 148 matches</span>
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
              <b>24</b>
              <span>SQL views holding every metric</span>
            </div>
          </div>
        </div>
      </header>
      <div>
        <section id="question">
          <div className="wrap">
            <h2>The question behind it</h2>
            <div className="cols">
              <div>
                <p>
                  League tables rank who accumulated the most. They do not say how a player performs in the
                  conditions they face, whether a bowler&apos;s role is real or nominal, or whether a batter
                  delivered when the situation demanded it. A strike rate of 150 means different things in
                  the powerplay and at the death.
                </p>
                <p>
                  I set out to measure performance in context, with the reasoning behind every number
                  visible.
                </p>
              </div>
              <div>
                <p>
                  This is a personal project. There is no team or client behind it, so there is no
                  stakeholder validation to report. What I can show is how each choice was made, including
                  the versions I built, tested and threw away.
                </p>
                <p>
                  Every axis was built to answer a question the others can&apos;t. None is a restatement of
                  another.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="design">
          <div className="wrap">
            <h2>Why there is no overall rating</h2>
            <p>
              The most important decision in the project is a refusal. A composite always hides a judgment
              call, such as how much a death-overs economy rate is worth against a batting average. That
              call belongs to the reader, so each axis is shown on its own and the trade-offs sit side by
              side.
            </p>
            <div className="callout">
              <p>
                A powerplay hitter and a middle-overs anchor can both be excellent in completely different
                ways. Any single weighting would quietly favour one kind of value over the other.
              </p>
            </div>
            <p>
              The same rule shapes the Compare page: pick two or three players and see all seven axes in one
              table, with no “player A wins 4 of 7” tally.
            </p>
          </div>
        </section>
        <section id="data">
          <div className="wrap">
            <h2>Building the dataset</h2>
            <p className="intro">
              Ball-by-ball records only give names. Making them usable for performance analysis meant adding
              context from several other sources, and checking it by hand where the sources disagreed.
            </p>
            <div className="tiles">
              <div className="tile plain">
                <h3>Ball-by-ball records</h3>
                <p>
                  Every delivery from the 2025 and 2026 seasons from Cricsheet: batter, bowler, runs,
                  extras, wicket type, over and innings. This is the grain every metric is built from.
                </p>
              </div>
              <div className="tile plain">
                <h3>Player profiles</h3>
                <p>
                  All 315 players matched to ESPNcricinfo for batting hand, bowling style, role and date of
                  birth. The match needed three rounds of bug fixes, and six matches are flagged as moderate
                  confidence so they stay visible.
                </p>
              </div>
              <div className="tile plain">
                <h3>Captain and keeper, per match</h3>
                <p>
                  Captaincy and keeping rotate with injuries and tactics, so a usual-role guess would be
                  wrong. I researched 596 team-match records, upgrading about two thirds from defaults to
                  match-specific facts.
                </p>
              </div>
              <div className="tile plain">
                <h3>Contracts and rosters</h3>
                <p>
                  497 contracts across both seasons with franchise, salary and contract type, which anchor
                  each player to a team and season. A research pass resolved 31 missing rows and removed 11
                  match officials who had slipped into the player list.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="axes">
          <div className="wrap">
            <h2>The seven axes</h2>
            <p className="intro">
              Each one encodes an assumption about what a reader wants to know. Here is what each measures
              and why it earns a place.
            </p>
            <div className="tiles three">
              <div className="tile bat">
                <span className="tag">Axis 1 · Batting</span>
                <h3>Strike rate, average, dismissals in context</h3>
                <p>
                  Every ball a batter faces is tagged with phase (powerplay, middle, death), opposition type
                  (pace or spin) and home or away. A batter&apos;s role comes from where they actually walk
                  in, using their median entry position, not a nominal label.
                </p>
                <p>Top order is position 1 to 3, middle 4 to 6, finisher 7 to 8, tail below.</p>
              </div>
              <div className="tile bowl">
                <span className="tag">Axis 2 · Bowling</span>
                <h3>Economy, strike rate and average, plus how trusted the bowler is</h3>
                <p>
                  The same splits as batting, plus left or right-hand batter. Two usage flags show whether
                  the role is real. Engagement band says how much of a team&apos;s bowling the player
                  carries. Phase trust says whether they are given powerplay or death overs.
                </p>
                <p>A bowler with great numbers who is only handed safe overs shows up as exactly that.</p>
              </div>
              <div className="tile plain">
                <span className="tag">Axis 3 · Fielding</span>
                <h3>Catches, stumpings and run-outs</h3>
                <p>
                  Each fielding event is worth 2.5 points. Keepers and other fielders have very different
                  opportunities, so players are percentile-ranked within their own group only.
                </p>
                <p>It is positioned as a tiebreaker, not a lead reason.</p>
              </div>
              <div className="tile plain">
                <span className="tag">Axis 4 · MVP points</span>
                <h3>The visible output</h3>
                <p>
                  A fantasy-style points count: 2.5 for a four, 3.5 for a six, 3.5 for a wicket, 1.0 for a
                  dot ball and 2.5 for a fielding play. It follows the IPL&apos;s publicly reported system.
                  The real formula is unpublished, so the page calls it an attempt to replicate, not a
                  reconstruction.
                </p>
              </div>
              <div className="tile plain">
                <span className="tag">Axis 5 · Role scarcity</span>
                <h3>How rare is the role this player fills?</h3>
                <p>
                  Tracks three rare roles: wicketkeeper-batters, all-rounders and pace-leaning all-rounders.
                  Each gets a 1 to 10 score from how few qualifying players exist, and an all-rounder must
                  actually bowl regularly to count, not just carry the tag.
                </p>
              </div>
              <div className="tile plain">
                <span className="tag">Axis 6 · Aura</span>
                <h3>An openly subjective flag</h3>
                <p>
                  Ten players are flagged for reputational value the numbers cannot capture, each with a
                  written reason. It is the one hand-judged axis, so it lives separately from every computed
                  number.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="sav">
          <div className="wrap">
            <h2>Axis 7: Situation-Aware Value</h2>
            <p>
              The axis I iterated on most. A boundary in over 19 with two wickets in hand is worth more than
              the same boundary in over 3 with nine in hand. SAV compares every ball with what a typical
              team scores in that exact situation, defined by the over and the wickets in hand. Beating the
              baseline earns credit; falling short costs a quarter as much.
            </p>
            <div className="cols" style={{ marginTop: '2rem', alignItems: 'start' }}>
              <figure className="chart">
                <h3>Why the situation matters</h3>
                <p className="sub">Expected runs per ball, by wickets still in hand</p>
                <div className="legend" aria-hidden="true">
                  <span>
                    <i className="dot" style={{ background: 'var(--bat)' }}></i>
                    10 wickets in hand
                  </span>
                  {" "}
                  <span>
                    <i className="dot" style={{ background: 'var(--ball)' }}></i>
                    1 wicket in hand
                  </span>
                </div>
                <svg viewBox="0 0 520 250" role="img" aria-labelledby="dbT dbD" width="100%">
                  {" "}
                  <desc id="dbD">
                    Over 1: 1.59 runs per ball with 10 wickets in hand, 0.63 with 1 wicket. Over 20: 2.12
                    with 10 wickets, 1.73 with 1 wicket.
                  </desc>
                  {" "}
                  <g stroke="#C9D2C4" strokeWidth={1}>
                    <line x1={90} y1={30} x2={90} y2={200}></line>
                    <line x1={170} y1={30} x2={170} y2={200}></line>
                    <line x1={250} y1={30} x2={250} y2={200}></line>
                    {" "}
                    <line x1={330} y1={30} x2={330} y2={200}></line>
                    <line x1={410} y1={30} x2={410} y2={200}></line>
                    <line x1={490} y1={30} x2={490} y2={200}></line>
                  </g>
                  {" "}
                  <g fontSize="12" fill="#4A5A52" textAnchor="middle">
                    <text x={90} y={220}>0</text>
                    <text x={170} y={220}>0.5</text>
                    <text x={250} y={220}>1.0</text>
                    {" "}
                    <text x={330} y={220}>1.5</text>
                    <text x={410} y={220}>2.0</text>
                    <text x={490} y={220}>2.5</text>
                  </g>
                  {" "}
                  <text x={290} y={242} fontSize="12" fill="#4A5A52" textAnchor="middle">Expected runs per ball</text>
                  {" "}
                  <text x={4} y={78} fontSize="14" fontWeight="600" fill="#13211B">Over 1</text>
                  {" "}
                  <line x1={190.8} y1={72} x2={344.4} y2={72} stroke="#13211B" strokeWidth={3} strokeLinecap="round"></line>
                  {" "}
                  <circle cx={190.8} cy={72} r={8} fill="#A8262C" stroke="#F7F9F5" strokeWidth={2}></circle>
                  {" "}
                  <circle cx={344.4} cy={72} r={8} fill="#2D5A7B" stroke="#F7F9F5" strokeWidth={2}></circle>
                  {" "}
                  <text x={190.8} y={52} fontSize="13" fontWeight="600" textAnchor="middle" fill="#13211B">0.63</text>
                  {" "}
                  <text x={344.4} y={52} fontSize="13" fontWeight="600" textAnchor="middle" fill="#13211B">1.59</text>
                  {" "}
                  <text x={267} y={98} fontSize="12.5" textAnchor="middle" fill="#4A5A52">gap: 0.96 runs per ball</text>
                  {" "}
                  <text x={4} y={168} fontSize="14" fontWeight="600" fill="#13211B">Over 20</text>
                  {" "}
                  <line x1={366.8} y1={162} x2={429.2} y2={162} stroke="#13211B" strokeWidth={3} strokeLinecap="round"></line>
                  {" "}
                  <circle cx={366.8} cy={162} r={8} fill="#A8262C" stroke="#F7F9F5" strokeWidth={2}></circle>
                  {" "}
                  <circle cx={429.2} cy={162} r={8} fill="#2D5A7B" stroke="#F7F9F5" strokeWidth={2}></circle>
                  {" "}
                  <text x={366.8} y={142} fontSize="13" fontWeight="600" textAnchor="middle" fill="#13211B">1.73</text>
                  {" "}
                  <text x={429.2} y={142} fontSize="13" fontWeight="600" textAnchor="middle" fill="#13211B">2.12</text>
                  {" "}
                  <text x={398} y={188} fontSize="12.5" textAnchor="middle" fill="#4A5A52">gap: 0.39</text>
                </svg>
                <figcaption>
                  Smoothed baseline from 16,451 non-wicket deliveries. Over 20 with 10 wickets in hand
                  almost never happens, so that value comes from smoothing neighbouring situations.
                </figcaption>
              </figure>
              <div>
                <h3>Four attempts at the baseline</h3>
                <div className="scroll">
                  <div style={{ overflowX: "auto" }}>
                    <table className="vers" style={{ marginTop: '.5rem' }}>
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
                </div>
                <p style={{ marginTop: '1.25rem', fontSize: '1rem' }}>
                  The first design mirrored every ball exactly, so whatever a batter gained the bowler lost.
                  That wrongly dragged down elite wicket-takers who also conceded runs. Fixed-point MVP
                  scoring and a blend of the two scores both failed by favouring batters, so I settled on
                  asymmetric credit in a shared runs currency.
                </p>
                <p style={{ fontSize: '1rem' }}>
                  The metric also needed adjusting for how high-scoring each ground is, and it is reported
                  per season rather than pooled, because pooling hid which players were consistent.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="rigor">
          <div className="wrap">
            <h2>How solid is each decision?</h2>
            <p className="intro">
              Not every choice was validated the same way. I sorted them by how much testing stands behind
              them, so the strong ones are not diluted by the weak ones.
            </p>
            <div className="tiers">
              <div className="tier">
                <h3>Tested through iteration</h3>
                <p>Arrived at by hitting a real problem and trying fixes.</p>
                <ul>
                  <li>SAV&apos;s baseline shape and asymmetric credit</li>
                  <li>Reporting SAV per season, not pooled</li>
                  <li>Rebuilding captain and keeper flags per team and season</li>
                </ul>
              </div>
              <div className="tier">
                <h3>Reasoned, with heuristic parameters</h3>
                <p>Sound call, numbers not independently tuned.</p>
                <ul>
                  <li>
                    Bowler engagement cut-offs (80, 60, 40, 25%) and phase trust (30%), set by inspecting
                    distributions
                  </li>
                  <li>
                    Three rare roles for scarcity, chosen from cricket knowledge, so an unexpected scarce
                    role could not be discovered
                  </li>
                </ul>
              </div>
              <div className="tier">
                <h3>Stated judgment</h3>
                <p>Deliberate positions, not tested in this project.</p>
                <ul>
                  <li>Aura flags</li>
                  <li>
                    No blended score, a prior carried in from earlier analysis, at the cost of leaving the
                    weighing to the viewer
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="findings">
          <div className="wrap">
            <h2>What checking the numbers turned up</h2>
            <p className="intro">Much of the useful work was testing results against reality and fixing what was wrong.</p>
            <div className="finds">
              <div className="find">
                <h3>Ten “retained” players had been traded</h3>
                <p>
                  Players who changed franchise between seasons were still labelled retained. I found ten,
                  checked each against public trade reporting (salaries matched exactly), and added a proper
                  trade contract type.
                </p>
              </div>
              <div className="find">
                <h3>Captain flags covered a whole career, not a season</h3>
                <p>
                  Anyone who ever captained showed as captain on every row. Sanju Samson appeared as CSK
                  captain despite never leading them. Flags are now scoped to player, team and season, which
                  also showed MS Dhoni was not CSK captain in 2026.
                </p>
              </div>
              <div className="find">
                <h3>A generic points formula failed a reality check</h3>
                <p>
                  A web-researched fixed-points system gave a top 15 with no bowlers. ESPNcricinfo&apos;s
                  impact standings, by contrast, had a credible mix, including Bhuvneshwar Kumar at second
                  with 34 runs and 28 wickets. That mismatch is what pushed me to rethink how batting and
                  bowling are put on one scale.
                </p>
              </div>
              <div className="find">
                <h3>The top SAV ranking matched the real season</h3>
                <p>
                  Vaibhav Suryavanshi ranked first. I checked it against reality: he won the Orange Cap and
                  set a single-tournament record of 72 sixes. The metric reflected a historic season, not an
                  artefact.
                </p>
              </div>
              <div className="find">
                <h3>A double-counted wicket gave a bowlers-only top ten</h3>
                <p>
                  An early version charged a separate penalty per wicket on top of the baseline comparison.
                  The all-bowler result was the immediate sign something was counted twice.
                </p>
              </div>
              <div className="find">
                <h3>Gaps and errors in the source data</h3>
                <p>
                  One date of birth was 1985 instead of 2011. 45 players were missing a role, batting hand
                  or bowling style, and I confirmed six from credible sources. Seven matches had no recorded
                  winner. Each is logged rather than guessed.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="dashboard">
          <div className="wrap">
            <h2>What a reader sees</h2>
            <p>
              The dashboard has nine pages that follow the reading order above. Filters and tables lead each
              page, with method notes at the bottom.
            </p>
            <ul className="pages">
              <li>
                <b>Home</b>
                <span>
                  The reading guide: what each axis answers, in what order, and why there is no blended
                  score.
                </span>
              </li>
              <li>
                <b>Teams</b>
                <span>Rosters by season with contract type, role scarcity, overseas, captain and keeper flags.</span>
              </li>
              <li>
                <b>Batting, bowling</b>
                <span>
                  Filter by season, team, phase, opponent type and home or away, with MVP and SAV alongside.
                </span>
              </li>
              <li>
                <b>Fielding, MVP, SAV</b>
                <span>Rankings and full tables per axis, with the method written on the page.</span>
              </li>
              <li>
                <b>Compare</b>
                <span>Two or three players across all seven axes side by side, for a direct head-to-head.</span>
              </li>
            </ul>
            <p style={{ marginTop: '1.5rem' }}>
              All logic lives in SQL views in Postgres, so any number can be checked directly in the
              database. The site only filters and displays.
            </p>
            <div className="embed">
              <div className="embed-bar">
                <span>Live dashboard</span>
                <a href="https://ipl-player-analysis.amantater026.workers.dev/" target="_blank" rel="noopener">Open in a new tab</a>
              </div>
              <DashboardStage />
            </div>
            <div className="links">
              <a href="https://ipl-player-analysis.amantater026.workers.dev/">View the live dashboard</a>
              {" "}
              <a href="https://github.com/jainaman4710/IPL_Player_Analysis">See the code</a>
            </div>
          </div>
        </section>
        <section id="limits">
          <div className="wrap">
            <h2>What is still open</h2>
            <p>Not everything is settled, and I would rather say so.</p>
            <ul className="plain">
              <li>
                <b>Two seasons only.</b>
                {" "}
                Extending the data is straightforward, but every conclusion rests on a small sample.
              </li>
              <li>
                <b>Wickets in SAV are scored like any other ball.</b>
                {" "}
                A better design that prices a wicket by the drop in expected remaining runs is not yet in
                the live metric.
              </li>
            </ul>
          </div>
        </section>
      </div>
      <footer>
        <div className="wrap">
          <p style={{ margin: '0' }}>
            Built with Cricsheet ball-by-ball data, ESPNcricinfo profiles, Postgres views and Evidence.dev.
            Personal project, IPL 2025 and 2026 seasons.
          </p>
        </div>
      </footer>
    </ProjectPage>
  )
}
