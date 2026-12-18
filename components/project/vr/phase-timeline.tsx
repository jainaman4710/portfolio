"use client"

import { useId, useState, type CSSProperties } from "react"
import { PHASES, VR_FLAG } from "./phases"

/**
 * One clickable timeline per technology: a rail of phases, with the selected phase's summary below.
 * Arrow keys move between phases. Markup is plain buttons and panels, styled in vr.css.
 */
export function PhaseTimeline({ tech }: { tech: "pc" | "ev" | "ai" }) {
  const phases = PHASES[tech]
  const flag = VR_FLAG[tech]
  const [index, setIndex] = useState(0)
  const uid = useId()
  const move = (to: number) => {
    const next = (to + phases.length) % phases.length
    setIndex(next)
    document.getElementById(`${uid}-t${next}`)?.focus()
  }
  return (
    <div className="pt" data-pt>
      <div className="pt-rail" role="tablist" aria-label="Adoption phases" style={{ "--n": phases.length } as CSSProperties}>
        {phases.map((p, i) => (
          <button
            key={p[0]}
            id={`${uid}-t${i}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${uid}-p${i}`}
            tabIndex={i === index ? 0 : -1}
            className="pt-stop"
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); move(i + 1) }
              if (e.key === "ArrowLeft") { e.preventDefault(); move(i - 1) }
            }}
          >
            <span className="pt-dot" aria-hidden="true" />
            <span className="pt-name">{p[1]}</span>
            <span className="pt-yr">{p[2]}</span>
            {flag && flag.at === i ? <span className="pt-flag">{flag.text}</span> : null}
          </button>
        ))}
      </div>
      {phases.map((p, i) => (
        <div key={p[0]} id={`${uid}-p${i}`} role="tabpanel" aria-labelledby={`${uid}-t${i}`} className="pt-panel" hidden={i !== index}>
          <p className="pt-meta">{p[0]}, {p[2]}</p>
          <h4 className="pt-title">{p[3]}</h4>
          <p className="pt-body">{p[4]}</p>
        </div>
      ))}
    </div>
  )
}
