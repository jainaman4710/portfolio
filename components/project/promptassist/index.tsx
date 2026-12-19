import Image from "next/image"
import { ProjectPage } from "../project-page"
import "./promptassist.css"

const EDGE_URL =
  "https://microsoftedge.microsoft.com/addons/detail/promptassist-by-npc/anamflfibehgfceolmhldaenefkojmao"

export const promptassistMeta = {
  title: "PromptAssist: audit-driven prompt improvement",
  description:
    "Built a browser extension, published on Microsoft Edge Add-ons, that audits a rough prompt, fixes only what it finds, and asks before rewriting.",
}

const stats = [
  { value: "92.1%", label: "field-level audit accuracy on 200 prompts (project bar: 92%)" },
  { value: "832", label: "hand-labelled prompts in the dataset" },
  { value: "9", label: "full evaluation runs while tuning the audit prompt" },
  { value: "63", label: "test-set leaks found and removed from the prompt" },
]

const steps = [
  {
    title: "Trigger",
    text: "A floating icon on the chat page, a side panel for pasted drafts, or Ctrl+Shift+E (Cmd+Shift+E on Mac). Works on ChatGPT, Gemini, Claude and sites the user adds.",
  },
  {
    title: "Review",
    text: "An editable improved prompt with a short recap of what changed and why. Long, messy drafts are reorganised into task, context, input and output sections without rewording them.",
  },
  {
    title: "Approve",
    text: "On approval the text replaces the draft in the input field, with a read-back check so numbered lists and line breaks survive.",
  },
]

const pipeline = [
  {
    title: "Audit",
    text: "Scores instruction, context, input and output format. Classifies domain and complexity, flags whether to restructure, and flags which of five techniques apply. Returns a 12-field JSON.",
    run: "Always runs",
  },
  {
    title: "Structural",
    text: "Fills gaps, applies flagged role, output-structure and grounding rules, reorganises layout if flagged, writes the recap.",
    run: "Always runs",
  },
  {
    title: "Chain of thought",
    text: "For tasks that split into separate items, causes or perspectives.",
    run: "If flagged",
  },
  {
    title: "Few-shot",
    text: "Adds worked examples where examples would steer the output.",
    run: "If flagged",
  },
  {
    title: "Self-critique",
    text: "Checks the result against the original draft and a checklist, then repairs.",
    run: "Up to 2 loops",
  },
  {
    title: "Grammar",
    text: "Mechanical fixes. Output is discarded if it changes line count, tags, placeholders or length by more than 15%.",
    run: "Runs last",
  },
  {
    title: "Review",
    text: "The user edits, approves, and only then is the text written to the page.",
    run: "Human step",
  },
]

const decisions = [
  {
    title: "Audit first, then apply only what’s flagged",
    why: "Stops the tool from over-engineering prompts that were already fine.",
    cost: "More calls and more latency than one rewrite call.",
  },
  {
    title: "Give self-critique the original draft",
    why: "Shown only the enhanced prompt, both test models deleted the user’s own details as “unauthorised additions”.",
    cost: "One more input to pass and keep consistent.",
  },
  {
    title: "Grammar moved to the last step, with a guard",
    why: "Qualitative issues in real use. The guard drops the grammar result if the prompt’s shape changes.",
    cost: "The guard rejects the whole result, so very short prompts can fail on legitimate fixes.",
  },
  {
    title: "Fine-tuned small model replaced by a prompted Gemini audit",
    why: "A QLoRA-tuned Phi-4-mini scored 46.4% on an internal split, roughly level with prompting, and hosting it cost more than it was worth.",
    cost: "A very long audit prompt (about 91,000 characters) sent on every call.",
  },
  {
    title: "Client-only, user’s own API key",
    why: "No hosting, no backend, no telemetry. Fastest way to test the pipeline in the real environment.",
    cost: "Not usable by non-technical people. On a free Gemini key, Google’s terms allow submitted content to be used to improve its products, so it suits non-sensitive prompts.",
  },
  {
    title: "Dual labels for genuinely ambiguous cases",
    why: "In two confusions (20 and 9 rows) the human labels split both ways with no signal to separate them, so a rule would only teach noise.",
    cost: "The scorer is slightly more lenient on those rows.",
  },
]

const flags = [
  { flag: "Few-shot examples", f1: "0.97", note: "Strongest" },
  { flag: "Grounding permission", f1: "0.94", note: "" },
  { flag: "Explicit structure", f1: "0.92", note: "" },
  { flag: "Role assignment", f1: "0.87", note: "Perfect recall, 0.77 precision: over-fires" },
  { flag: "Chain of thought", f1: "0.86", note: "Up from 0.76 after a rule rebuilt around decomposition" },
]

const lessons = [
  {
    title: "The test set leaked into the prompt",
    text: "Worked examples in the audit prompt were being copied from failing test rows, so the answer sat inside the instructions. About 63 instances were removed. The affected run scored 37.0% against 34.5% for the clean one. A contamination sweep, including paraphrase-level matches, now runs before every version ships.",
  },
  {
    title: "A dataset batch was built to hit quotas",
    text: "One batch was written to fill True/False targets rather than labelled honestly. It was rebuilt by writing the scenarios first and assigning labels afterwards, then remediated and independently reviewed.",
  },
  {
    title: "Cutting beat adding",
    text: "The context field got worse across two rounds of added rules (22.0% to 27.5% mismatch) and fell to 10.0% once it was reduced to one blunt mechanical test. Batching nine prompts into one call also dropped Gemini from 5 of 9 to 1 of 9 matches, so all testing runs one prompt at a time.",
  },
]

const versions = ["v9", "v10", "v11", "v12", "v13", "v14", "v15", "v16"]
const xs = versions.map((_, i) => 40 + i * 70)
const fieldY = [183.3, 116.4, 85.6, 65, 63.6, 65, 58.6, 44.4]
const rowY = [194, 107.6, 96, 62, 54, 48, 36, 34]

function VersionLabels() {
  return (
    <g textAnchor="middle">
      {versions.map((v, i) => (
        <text key={v} x={xs[i]} y={218}>
          {v}
        </text>
      ))}
    </g>
  )
}

function Series({ ys, color }: { ys: number[]; color: string }) {
  return (
    <>
      <polyline fill="none" stroke={color} strokeWidth={2.5} points={ys.map((y, i) => `${xs[i]},${y}`).join(" ")} />
      <g fill={color}>
        {ys.map((y, i) => (
          <circle key={i} cx={xs[i]} cy={y} r={i === ys.length - 1 ? 5 : 4} />
        ))}
      </g>
    </>
  )
}

export function PromptassistPage() {
  return (
    <ProjectPage className="pg-promptassist">
      <div className="wrap">
        <header className="hero">
          <div>
            <h1>PromptAssist</h1>
            <p className="lede">
              A browser extension that audits a rough prompt, fixes only what the audit finds, checks its own
              work, and asks before writing anything back into ChatGPT, Gemini or Claude.
            </p>
            <div className="cta">
              <a className="btn" href={EDGE_URL} target="_blank" rel="noopener noreferrer">
                Get it on Microsoft Edge Add-ons
              </a>
              <span>Published as PromptAssist by NPC</span>
            </div>
          </div>
          <figure className="fig">
            <Image
              src="/projects/images/promptassist-review-card.webp"
              width={1450}
              height={620}
              sizes="(max-width: 900px) 100vw, 660px"
              quality={90}
              alt="PromptAssist review card on a ChatGPT page showing the recap of what changed"
            />
          </figure>
        </header>
        <div className="stats" role="list">
          {stats.map((s) => (
            <div key={s.value} role="listitem">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <section id="overview">
          <div className="head">
            <h2>Overview</h2>
            <p>What the extension does and why it exists.</p>
          </div>
          <div className="body">
            <p>
              People rarely notice that their prompt is the reason an AI answer is mediocre, so they settle for
              it or guess at rewrites. PromptAssist diagnoses the prompt first, then changes only what the
              diagnosis supports.
            </p>
            <div className="side">
              <div className="left">
                <ol className="steps">
                  {steps.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
                <div className="callout">
                  <b>The design rule is restraint.</b> Nothing is added unless the audit found a specific reason,
                  and a well-formed prompt should come back unchanged. It is strongest on long, information-rich
                  prompts and does less for short ones, because the audit has less to work with.
                </div>
              </div>
              <figure className="fig">
                <Image
                  src="/projects/images/promptassist-side-panel.webp"
                  width={445}
                  height={891}
                  sizes="280px"
                  quality={90}
                  alt="Side panel with the enhanced prompt and the recap of what changed"
                />
                <figcaption>The side panel, opened in Microsoft Edge</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="pipeline">
          <div className="head">
            <h2>How it works</h2>
            <p>
              An audit decides what is needed; later steps run only if the audit says so. Each run makes 4 to 7
              Gemini calls.
            </p>
          </div>
          <div className="body">
            <ol className="pipe">
              {pipeline.map((p) => (
                <li key={p.title}>
                  <b>{p.title}</b>
                  {p.text}
                  <span className="run">{p.run}</span>
                </li>
              ))}
            </ol>
            <p className="note">
              Primary model: Gemini 3.5 Flash-Lite, with Gemini 3.1 Flash-Lite as fallback on errors. No server,
              no telemetry; the draft goes to Google only when the user triggers an enhancement, using their own
              API key.
            </p>
          </div>
        </section>

        <section id="decisions">
          <div className="head">
            <h2>Decisions and trade-offs</h2>
            <p>The choices that shaped the product, and what each one cost.</p>
          </div>
          <div className="body">
            <div className="dec">
              {decisions.map((d) => (
                <div className="card" key={d.title}>
                  <h3>{d.title}</h3>
                  <dl>
                    <dt>Why</dt>
                    <dd>{d.why}</dd>
                    <dt>Cost</dt>
                    <dd>{d.cost}</dd>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="evaluation">
          <div className="head">
            <h2>Evaluation</h2>
            <p>Only the audit step is scored against labels. It is the step every later step depends on.</p>
          </div>
          <div className="body">
            <div className="g3">
              <div className="card">
                <h3>Dataset</h3>
                <p>
                  211 hand-labelled prompts grew to an 832-row pool through batches with an independent review
                  pass. A stratified 200-row set was used for every tuning round, and a separate 101-row slice
                  was kept out of tuning.
                </p>
              </div>
              <div className="card">
                <h3>Method</h3>
                <p>
                  An automated harness runs the full pipeline per row and saves every intermediate step. A scorer
                  re-computes three metrics from saved runs: all 12 fields correct, field-level accuracy, and
                  precision, recall and F1 for the five technique flags.
                </p>
              </div>
              <div className="card">
                <h3>Rate limits</h3>
                <p>
                  Free-tier limits shaped the harness: it waits before calls instead of reacting to errors,
                  detects daily quota exhaustion, and balances load across two models. The final live run had
                  zero errors.
                </p>
              </div>
            </div>
            <div className="g2">
              <div className="chart">
                <h3>Field-level accuracy by rulebook version</h3>
                <p>Share of all 12 fields correct across 200 rows. Dashed line is the 92% bar.</p>
                <svg
                  viewBox="0 0 570 235"
                  role="img"
                  aria-label="Field-level accuracy rose from 81.3 percent at v9 to 92.1 percent at v16, crossing the 92 percent bar at v16"
                >
                  <g stroke="var(--line)" strokeWidth={1}>
                    <line x1={40} y1={200} x2={540} y2={200} />
                    <line x1={40} y1={122} x2={540} y2={122} />
                    <line x1={40} y1={45.7} x2={540} y2={45.7} stroke="var(--acc)" strokeDasharray="5 4" />
                  </g>
                  <text x={34} y={204} textAnchor="end">80</text>
                  <text x={34} y={126} textAnchor="end">86</text>
                  <text x={34} y={49} textAnchor="end">92</text>
                  <Series ys={fieldY} color="var(--acc)" />
                  <text className="v" x={40} y={172} textAnchor="middle">81.3</text>
                  <text className="v" x={530} y={30} textAnchor="middle">92.1</text>
                  <VersionLabels />
                </svg>
              </div>
              <div className="chart">
                <h3>Row-level accuracy by rulebook version</h3>
                <p>Share of rows where every one of the 12 fields is correct at once.</p>
                <svg
                  viewBox="0 0 570 235"
                  role="img"
                  aria-label="Row-level accuracy rose from 1.5 percent at v9 to 41.5 percent at v16"
                >
                  <g stroke="var(--line)" strokeWidth={1}>
                    <line x1={40} y1={200} x2={540} y2={200} />
                    <line x1={40} y1={120} x2={540} y2={120} />
                    <line x1={40} y1={40} x2={540} y2={40} />
                  </g>
                  <text x={34} y={204} textAnchor="end">0</text>
                  <text x={34} y={124} textAnchor="end">20</text>
                  <text x={34} y={44} textAnchor="end">40</text>
                  <Series ys={rowY} color="var(--ink)" />
                  <text className="v" x={40} y={182} textAnchor="middle">1.5</text>
                  <text className="v" x={530} y={22} textAnchor="middle">41.5</text>
                  <text x={250} y={84} textAnchor="middle">v12 after removing leaked examples</text>
                  <VersionLabels />
                </svg>
              </div>
            </div>
            <div className="split">
              <div>
                <h3 className="tbl-title">v16 per-flag F1 (five technique flags)</h3>
                <div className="tw">
                  <table>
                    <thead>
                      <tr>
                        <th>Flag</th>
                        <th className="n">F1</th>
                        <th>Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {flags.map((f) => (
                        <tr key={f.flag}>
                          <td>{f.flag}</td>
                          <td className="n">{f.f1}</td>
                          <td>{f.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card">
                <h3>How to read the numbers</h3>
                <ul>
                  <li>
                    Row-level needs all 12 fields right at once, including a confidence range. At 92.1% per field,
                    about 41.5% per row is what independent errors would produce, so it doesn’t mean 58.5% of
                    prompts come out bad.
                  </li>
                  <li>
                    Confidence out of range (27.5%) is the largest single error source and sat near 26% to 34%
                    since v11.
                  </li>
                  <li>Macro F1 across the five flags: 0.91. Zero parse failures in v16.</li>
                  <li>The 200-row set never has a weak or missing instruction, so that state is untested.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="lessons">
          <div className="head">
            <h2>Mistakes caught and what they taught</h2>
            <p>Each of these produced plausible-looking results before it was found.</p>
          </div>
          <div className="body">
            <div className="g3">
              {lessons.map((l) => (
                <div className="card" key={l.title}>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="status">
          <div className="head">
            <h2>What is built, and what is next</h2>
            <p>The extension’s state today and where it goes from here.</p>
          </div>
          <div className="body">
            <div className="g2">
              <div className="card done">
                <h3>Built and verified</h3>
                <ul>
                  <li>Published on Microsoft Edge Add-ons</li>
                  <li>Side panel, on-page icon and review card, shortcut, custom sites</li>
                  <li>51 automated checks against mocked Gemini responses and simulated editors</li>
                  <li>Audit step scored on 200 labelled rows: 92.1% field-level, 0.91 macro F1</li>
                  <li>Evaluation harness with rate-limit handling and a re-scoring tool</li>
                </ul>
              </div>
              <div className="card">
                <h3>Future scope</h3>
                <ul>
                  <li>Fine-tuned model: the first attempt scored 46.4% and later runs were abandoned</li>
                  <li>Hosting, managed keys and telemetry</li>
                  <li>A cancel button once a run has started</li>
                  <li>Word, Google Docs and mobile</li>
                  <li>
                    Generalised prompt-box detection on any site, instead of hard-coded support for three sites
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="band">
          <div>
            <h2>Try PromptAssist</h2>
            <p>Install it from the Microsoft Edge Add-ons store.</p>
          </div>
          <a className="btn" href={EDGE_URL} target="_blank" rel="noopener noreferrer">
            Get it on Microsoft Edge Add-ons
          </a>
        </div>
      </div>
    </ProjectPage>
  )
}
