"use client"

import type { ReactNode } from "react"
import { ClassTabs } from "./class-tabs"

type Tab = { id: string; label: string; content: ReactNode }

/** Segmented tab control with one visible panel. Same behaviour as ClassTabs (including arrow keys) with the hospitality page's styling. */
export function SolutionTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  return (
    <ClassTabs
      label={label}
      ids={tabs.map((t) => t.id)}
      labels={tabs.map((t) => t.label)}
      panes={tabs.map((t) => t.content)}
      barClass="pf-tabs"
      tabClass="pf-tab"
      paneClass="sol-panel"
      paneIdPrefix="panel-"
      hideInactive
    />
  )
}
