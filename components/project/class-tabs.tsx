"use client"

import { useState, type ReactNode } from "react"

/**
 * Tab buttons plus panels for the ported project pages. It keeps the original page's class names
 * (for example `sol-tabs`, `sol-tab`, `sol-pane`, `active`) so the page's own styles still apply.
 */
export function ClassTabs({
  label,
  ids,
  labels,
  panes,
  barClass,
  tabClass,
  paneClass,
  paneIdPrefix = "pane-",
  activeClass = "active",
  hideInactive = false,
}: {
  label: string
  ids: string[]
  labels: ReactNode[]
  panes: ReactNode[]
  barClass: string
  tabClass: string
  paneClass: string
  paneIdPrefix?: string
  activeClass?: string
  /** Render only the selected panel instead of hiding the others with the active class. */
  hideInactive?: boolean
}) {
  const [index, setIndex] = useState(0)
  const move = (to: number) => {
    const next = (to + ids.length) % ids.length
    setIndex(next)
    document.getElementById(`tab-${ids[next]}`)?.focus()
  }
  return (
    <>
      <div className={barClass} role="tablist" aria-label={label}>
        {ids.map((id, i) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${paneIdPrefix}${id}`}
            tabIndex={i === index ? 0 : -1}
            className={i === index ? `${tabClass} ${activeClass}` : tabClass}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); move(i + 1) }
              if (e.key === "ArrowLeft") { e.preventDefault(); move(i - 1) }
            }}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      {panes.map((pane, i) => (hideInactive && i !== index ? null : (
        <div
          key={ids[i]}
          id={`${paneIdPrefix}${ids[i]}`}
          role="tabpanel"
          aria-labelledby={`tab-${ids[i]}`}
          className={i === index ? `${paneClass} ${activeClass}` : paneClass}
        >
          {pane}
        </div>
      )))}
    </>
  )
}
