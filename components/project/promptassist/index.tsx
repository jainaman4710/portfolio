import { ProjectPage } from "../project-page"
import "./promptassist.css"

export const promptassistMeta = {
  title: "PromptAssist: audit-driven prompt improvement",
  description: "Built a Chrome extension that audits a rough prompt, fixes only what it finds, and asks before rewriting.",
}

export function PromptassistPage() {
  return (
    <ProjectPage accent="#0B8A6C" className="pg-promptassist">
      <div className="wrap">
        <header className="hero">
          <div>
            <h1>PromptAssist</h1>
            <p className="lede">
              A Chrome extension that audits a rough prompt, fixes only what the audit finds, checks its own
              work, and asks before writing anything back into ChatGPT, Gemini or Claude.
            </p>
            <dl className="meta">
              <dt>Role</dt>
              <dd>Product definition, PRD, evaluation design and build</dd>
              <dt>Timeline</dt>
              <dd>August to October 2026</dd>
              <dt>Stack</dt>
              <dd>Chrome Manifest V3, Gemini API called from the browser, Python evaluation harness</dd>
              <dt>Status</dt>
              <dd>Private prototype (extension v19, audit rulebook v16). Not released.</dd>
            </dl>
          </div>
          <div className="shot tall">
            <div>
              <b>Screenshot: review card</b>
              Add the on-page review card showing the improved prompt and the recap of what changed.
            </div>
          </div>
        </header>
        <div className="stats" role="list">
          <div role="listitem">
            <strong>92.1%</strong>
            <span>field-level audit accuracy on 200 prompts (project bar: 92%)</span>
          </div>
          <div role="listitem">
            <strong>832</strong>
            <span>hand-labelled prompts in the dataset</span>
          </div>
          <div role="listitem">
            <strong>9</strong>
            <span>full evaluation runs while tuning the audit prompt</span>
          </div>
          <div role="listitem">
            <strong>63</strong>
            <span>test-set leaks found and removed from the prompt</span>
          </div>
        </div>
        <section id="problem">
          <div className="head">
            <h2>The problem</h2>
            <p>
              People rarely notice that their prompt is the reason an AI answer is mediocre, so they settle
              for it or guess at rewrites.
            </p>
          </div>
          <div className="body">
            <div className="g2">
              <div className="box">
                <h3>Four frictions</h3>
                <ul>
                  <li>
                    <b>Incomplete prompts.</b>
                    {" "}
                    Missing instruction, context, input or output format, and the writer can’t tell.
                  </li>
                  <li>
                    <b>Information buried.</b>
                    {" "}
                    Everything is there but as one block, so the model weighs it unevenly.
                  </li>
                  <li>
                    <b>Iteration fatigue.</b>
                    {" "}
                    Without a diagnosis, each re-prompt is a guess.
                  </li>
                  <li>
                    <b>No continuity.</b>
                    {" "}
                    Follow-ups repeat context the AI already has.
                  </li>
                </ul>
              </div>
              <div className="box">
                <h3>Who it’s for</h3>
                <ul>
                  <li>
                    <b>Aryan, engineering student.</b>
                    {" "}
                    Short, plain prompts; can’t tell if a weak answer is the AI’s limit or his phrasing.
                  </li>
                  <li>
                    <b>Priya, freelance writer.</b>
                    {" "}
                    Long, dense briefs with no structure; often attaches a file instead of pasting.
                  </li>
                  <li>
                    <b>Margaret, secondary-school teacher.</b>
                    {" "}
                    Refines lesson plans over many messages and restates context each time.
                  </li>
                </ul>
              </div>
            </div>
            <p className="note">
              V1 is a private tool with the builder as the only user. These personas define the long-term
              product, which would live inside a writing-assistant extension with managed keys.
            </p>
          </div>
        </section>
        <section id="product">
          <div className="head">
            <h2>The product</h2>
            <p>
              Write naturally, trigger it, review, approve. Nothing reaches the chat box without a click.
            </p>
          </div>
          <div className="body">
            <div className="split">
              <div>
                <ol className="steps">
                  <li>
                    <div>
                      <h3>Trigger</h3>
                      <p>
                        Floating icon on the chat page, a side panel for pasted drafts, or Ctrl+Shift+E
                        (Cmd+Shift+E on Mac). Works on ChatGPT, Gemini, Claude and sites you add.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>Review</h3>
                      <p>
                        An editable improved prompt with a short recap of what changed and why. Long, messy
                        drafts are reorganised into task, context, input and output sections without
                        rewording them.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <h3>Approve</h3>
                      <p>
                        On approval the text replaces the draft in the input field, with a read-back check
                        so numbered lists and line breaks survive.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
              <div style={{ display: 'grid', gap: '14px' }}>
                <div className="shot mid">
                  <div>
                    <b>Screenshot: side panel</b>
                    Paste a draft, run the audit, copy the result.
                  </div>
                </div>
                <div className="shot mid">
                  <div>
                    <b>Screenshot: before and after</b>
                    A rough draft next to its improved version.
                  </div>
                </div>
              </div>
            </div>
            <div className="callout">
              <p>
                <b>The design rule is restraint.</b>
                {" "}
                Nothing is added unless the audit found a specific reason, and a well-formed prompt should
                come back unchanged. It is strongest on long, information-rich prompts and does less for
                short ones, because the audit has less to work with.
              </p>
            </div>
          </div>
        </section>
        <section id="pipeline">
          <div className="head">
            <h2>How it works</h2>
            <p>
              An audit decides what is needed; later steps run only if the audit says so. Each run makes 4
              to 7 Gemini calls.
            </p>
          </div>
          <div className="body">
            <ol className="pipe">
              <li>
                <span className="tag">always</span>
                <b>Audit</b>
                Scores instruction, context, input and output format. Classifies domain and complexity,
                flags whether to restructure, and flags which of five techniques apply. Returns a 12-field
                JSON.
              </li>
              <li>
                <span className="tag">always</span>
                <b>Structural</b>
                Fills gaps, applies flagged role, output-structure and grounding rules, reorganises layout
                if flagged, writes the recap.
              </li>
              <li>
                <span className="tag opt">if flagged</span>
                <b>Chain of thought</b>
                For tasks that split into separate items, causes or perspectives.
              </li>
              <li>
                <span className="tag opt">if flagged</span>
                <b>Few-shot</b>
                Adds worked examples where examples would steer the output.
              </li>
              <li>
                <span className="tag">up to 2 loops</span>
                <b>Self-critique</b>
                Checks the result against the original draft and a checklist, then repairs.
              </li>
              <li>
                <span className="tag">last</span>
                <b>Grammar</b>
                Mechanical fixes. Output is discarded if it changes line count, tags, placeholders or length
                by more than 15%.
              </li>
              <li>
                <span className="tag">human step</span>
                <b>Review</b>
                User edits, approves, and only then is the text written to the page.
              </li>
            </ol>
            <p className="note">
              Primary model: Gemini 3.5 Flash-Lite, with Gemini 3.1 Flash-Lite as fallback on errors. No
              server, no telemetry; the draft goes to Google only when the user triggers an enhancement,
              using their own API key.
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
              <div className="box">
                <h3>Audit first, then apply only what’s flagged</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>Stops the tool from over-engineering prompts that were already fine.</dd>
                  <dt>Cost</dt>
                  <dd>More calls and more latency than one rewrite call.</dd>
                </dl>
              </div>
              <div className="box">
                <h3>Give self-critique the original draft</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>
                    Shown only the enhanced prompt, both test models deleted the user’s own details as
                    “unauthorised additions”.
                  </dd>
                  <dt>Cost</dt>
                  <dd>One more input to pass and keep consistent.</dd>
                </dl>
              </div>
              <div className="box">
                <h3>Grammar moved to the last step, with a guard</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>
                    Qualitative issues in real use. The guard drops the grammar result if the prompt’s shape
                    changes.
                  </dd>
                  <dt>Cost</dt>
                  <dd>The guard rejects the whole result, so very short prompts can fail on legitimate fixes.</dd>
                </dl>
              </div>
              <div className="box">
                <h3>Fine-tuned small model replaced by a prompted Gemini audit</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>
                    A QLoRA-tuned Phi-4-mini scored 46.4% on an internal split, roughly level with
                    prompting, and hosting it cost more than it was worth.
                  </dd>
                  <dt>Cost</dt>
                  <dd>A very long audit prompt (about 91,000 characters) sent on every call.</dd>
                </dl>
              </div>
              <div className="box">
                <h3>Client-only, user’s own API key</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>
                    No hosting, no backend, no telemetry. Fastest way to test the pipeline in the real
                    environment.
                  </dd>
                  <dt>Cost</dt>
                  <dd>
                    Not usable by non-technical people. On a free Gemini key, Google’s terms allow submitted
                    content to be used to improve its products, so it suits non-sensitive prompts.
                  </dd>
                </dl>
              </div>
              <div className="box">
                <h3>Dual labels for genuinely ambiguous cases</h3>
                <dl>
                  <dt>Why</dt>
                  <dd>
                    In two confusions (20 and 9 rows) the human labels split both ways with no signal to
                    separate them, so a rule would only teach noise.
                  </dd>
                  <dt>Cost</dt>
                  <dd>The scorer is slightly more lenient on those rows.</dd>
                </dl>
              </div>
            </div>
          </div>
        </section>
        <section id="evidence">
          <div className="head">
            <h2>Evidence</h2>
            <p>Only the audit step is scored against labels. It is the step every later step depends on.</p>
          </div>
          <div className="body">
            <div className="g3">
              <div className="box">
                <h3>Dataset</h3>
                <p>
                  211 hand-labelled prompts grew to an 832-row pool through batches with an independent
                  review pass. A stratified 200-row set was used for every tuning round, and a separate
                  101-row slice was kept out of tuning.
                </p>
              </div>
              <div className="box">
                <h3>Method</h3>
                <p>
                  An automated harness runs the full pipeline per row and saves every intermediate step. A
                  scorer re-computes three metrics from saved runs: all 12 fields correct, field-level
                  accuracy, and precision, recall and F1 for the five technique flags.
                </p>
              </div>
              <div className="box">
                <h3>Rate limits</h3>
                <p>
                  Free-tier limits shaped the harness: it waits before calls instead of reacting to errors,
                  detects daily quota exhaustion, and balances load across two models. The final live run
                  had zero errors.
                </p>
              </div>
            </div>
            <div className="charts">
              <div className="chart">
                <h3>Field-level accuracy by rulebook version</h3>
                <p>Share of all 12 fields correct across 200 rows. Dashed line is the 92% bar.</p>
                <svg viewBox="0 0 570 235" role="img" aria-label="Field-level accuracy rose from 81.3 percent at v9 to 92.1 percent at v16, crossing the 92 percent bar at v16">
                  <g stroke="var(--line)" strokeWidth={1}>
                    <line x1={40} y1={200} x2={540} y2={200}></line>
                    <line x1={40} y1={122} x2={540} y2={122}></line>
                    <line x1={40} y1={45.7} x2={540} y2={45.7} stroke="var(--acc)" strokeDasharray="5 4"></line>
                  </g>
                  {" "}
                  <text x={34} y={204} textAnchor="end">80</text>
                  <text x={34} y={126} textAnchor="end">86</text>
                  <text x={34} y={49} textAnchor="end">92</text>
                  {" "}
                  <polyline fill="none" stroke="var(--acc)" strokeWidth={2.5} points="40,183.3 110,116.4 180,85.6 250,65 320,63.6 390,65 460,58.6 530,44.4"></polyline>
                  {" "}
                  <g fill="var(--acc)">
                    <circle cx={40} cy={183.3} r={4}></circle>
                    <circle cx={110} cy={116.4} r={4}></circle>
                    <circle cx={180} cy={85.6} r={4}></circle>
                    <circle cx={250} cy={65} r={4}></circle>
                    <circle cx={320} cy={63.6} r={4}></circle>
                    <circle cx={390} cy={65} r={4}></circle>
                    <circle cx={460} cy={58.6} r={4}></circle>
                    <circle cx={530} cy={44.4} r={5}></circle>
                  </g>
                  {" "}
                  <text className="v" x={40} y={172} textAnchor="middle">81.3</text>
                  <text className="v" x={530} y={30} textAnchor="middle">92.1</text>
                  {" "}
                  <g textAnchor="middle">
                    <text x={40} y={218}>v9</text>
                    <text x={110} y={218}>v10</text>
                    <text x={180} y={218}>v11</text>
                    <text x={250} y={218}>v12</text>
                    <text x={320} y={218}>v13</text>
                    <text x={390} y={218}>v14</text>
                    <text x={460} y={218}>v15</text>
                    <text x={530} y={218}>v16</text>
                  </g>
                </svg>
              </div>
              <div className="chart">
                <h3>Row-level accuracy by rulebook version</h3>
                <p>Share of rows where every one of the 12 fields is correct at once.</p>
                <svg viewBox="0 0 570 235" role="img" aria-label="Row-level accuracy rose from 1.5 percent at v9 to 41.5 percent at v16">
                  <g stroke="var(--line)" strokeWidth={1}>
                    <line x1={40} y1={200} x2={540} y2={200}></line>
                    <line x1={40} y1={120} x2={540} y2={120}></line>
                    <line x1={40} y1={40} x2={540} y2={40}></line>
                  </g>
                  {" "}
                  <text x={34} y={204} textAnchor="end">0</text>
                  <text x={34} y={124} textAnchor="end">20</text>
                  <text x={34} y={44} textAnchor="end">40</text>
                  {" "}
                  <polyline fill="none" stroke="var(--ink)" strokeWidth={2.5} points="40,194 110,107.6 180,96 250,62 320,54 390,48 460,36 530,34"></polyline>
                  {" "}
                  <g fill="var(--ink)">
                    <circle cx={40} cy={194} r={4}></circle>
                    <circle cx={110} cy={107.6} r={4}></circle>
                    <circle cx={180} cy={96} r={4}></circle>
                    <circle cx={250} cy={62} r={4}></circle>
                    <circle cx={320} cy={54} r={4}></circle>
                    <circle cx={390} cy={48} r={4}></circle>
                    <circle cx={460} cy={36} r={4}></circle>
                    <circle cx={530} cy={34} r={5}></circle>
                  </g>
                  {" "}
                  <text className="v" x={40} y={182} textAnchor="middle">1.5</text>
                  <text className="v" x={530} y={22} textAnchor="middle">41.5</text>
                  {" "}
                  <text x={250} y={84} textAnchor="middle">v12 after removing leaked examples</text>
                  {" "}
                  <g textAnchor="middle">
                    <text x={40} y={218}>v9</text>
                    <text x={110} y={218}>v10</text>
                    <text x={180} y={218}>v11</text>
                    <text x={250} y={218}>v12</text>
                    <text x={320} y={218}>v13</text>
                    <text x={390} y={218}>v14</text>
                    <text x={460} y={218}>v15</text>
                    <text x={530} y={218}>v16</text>
                  </g>
                </svg>
              </div>
            </div>
            <div className="split">
              <div>
                <h3 style={{ marginBottom: '6px' }}>v16 per-flag F1 (five technique flags)</h3>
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
                      <tr>
                        <td>Few-shot examples</td>
                        <td className="n">0.97</td>
                        <td>Strongest</td>
                      </tr>
                      <tr>
                        <td>Grounding permission</td>
                        <td className="n">0.94</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td>Explicit structure</td>
                        <td className="n">0.92</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td>Role assignment</td>
                        <td className="n">0.87</td>
                        <td>Perfect recall, 0.77 precision: over-fires</td>
                      </tr>
                      <tr>
                        <td>Chain of thought</td>
                        <td className="n">0.86</td>
                        <td>Up from 0.76 after a rule rebuilt around decomposition</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="box">
                <h3>How to read the numbers</h3>
                <ul>
                  <li>
                    Row-level needs all 12 fields right at once, including a confidence range. At 92.1% per
                    field, about 41.5% per row is what independent errors would produce, so it doesn’t mean
                    58.5% of prompts come out bad.
                  </li>
                  <li>
                    Confidence out of range (27.5%) is the largest single error source and sat near 26% to
                    34% since v11.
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
              <div className="box">
                <h3>The test set leaked into the prompt</h3>
                <p>
                  Worked examples in the audit prompt were being copied from failing test rows, so the
                  answer sat inside the instructions. About 63 instances were removed. The affected run
                  scored 37.0% against 34.5% for the clean one. A contamination sweep, including
                  paraphrase-level matches, now runs before every version ships.
                </p>
              </div>
              <div className="box">
                <h3>A dataset batch was built to hit quotas</h3>
                <p>
                  One batch was written to fill True/False targets rather than labelled honestly. It was
                  rebuilt by writing the scenarios first and assigning labels afterwards, then remediated
                  and independently reviewed.
                </p>
              </div>
              <div className="box">
                <h3>Cutting beat adding</h3>
                <p>
                  The context field got worse across two rounds of added rules (22.0% to 27.5% mismatch) and
                  fell to 10.0% once it was reduced to one blunt mechanical test. Batching nine prompts into
                  one call also dropped Gemini from 5 of 9 to 1 of 9 matches, so all testing runs one prompt
                  at a time.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="status">
          <div className="head">
            <h2>What’s built, and what’s next</h2>
            <p>The prototype’s state today and where it goes from here.</p>
          </div>
          <div className="body">
            <div className="g2 status">
              <div className="box s-ok">
                <h3>Built and verified</h3>
                <ul>
                  <li>Extension v19: side panel, on-page icon and review card, shortcut, custom sites</li>
                  <li>51 automated checks against mocked Gemini responses and simulated editors</li>
                  <li>Tested live in Chrome</li>
                  <li>Audit step scored on 200 labelled rows: 92.1% field-level, 0.91 macro F1</li>
                  <li>Evaluation harness with rate-limit handling and a re-scoring tool</li>
                </ul>
              </div>
              <div className="box s-no">
                <h3>Future scope</h3>
                <ul>
                  <li>Fine-tuned model: the first attempt scored 46.4% and later runs were abandoned</li>
                  <li>Hosting, managed keys, telemetry and a public release</li>
                  <li>A cancel button once a run has started</li>
                  <li>Word, Google Docs and mobile</li>
                  <li>
                    Generalised prompt-box detection on any site, instead of hard-coded support for three
                    sites
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <div className="foot">
          PromptAssist is a personal project and portfolio work sample. Figures were re-computed from saved
          evaluation runs on 19 October 2026.
        </div>
      </div>
    </ProjectPage>
  )
}
