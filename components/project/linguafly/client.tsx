"use client"

import { useEffect } from "react"

/**
 * Behaviour for the LinguaFly case study: competitor tabs, the interactive onboarding demo,
 * the bar chart widths and the hero counters. The page markup is rendered on the server with the
 * original class names; this component only toggles those classes after hydration.
 */
export function LinguaflyBehaviors() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pg-linguafly")
    if (!root) return
    const total = 7
    let step = 1

    const paint = () => {
      root.querySelectorAll(".flow-step").forEach((s) => s.classList.remove("active"))
      const el = step > total ? root.querySelector("#fs-result") : root.querySelector(`#fs-${step}`)
      el?.classList.add("active")
      const bar = root.querySelector<HTMLElement>("#flow-progress")
      if (bar) bar.style.width = `${(step / (total + 1)) * 100}%`
      const counter = root.querySelector("#step-counter")
      if (counter) counter.textContent = step <= total ? `Step ${step} of ${total}` : "Complete"
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const tab = target.closest<HTMLElement>(".ctab")
      if (tab && root.contains(tab)) {
        const p = tab.dataset.p
        root.querySelectorAll(".ctab").forEach((x) => x.classList.remove("active"))
        root.querySelectorAll(".cpanel").forEach((x) => x.classList.remove("active"))
        tab.classList.add("active")
        root.querySelector(`#panel-${p}`)?.classList.add("active")
        return
      }
      const opt = target.closest<HTMLElement>(".flow-opt")
      if (opt && root.contains(opt)) {
        const secondary = (opt.textContent || "").includes("Notify me")
        opt.parentElement?.querySelectorAll(".flow-opt").forEach((s) => s.classList.remove("selected", "selected2"))
        opt.classList.add(secondary ? "selected2" : "selected")
        return
      }
      const btn = target.closest<HTMLElement>(".flow-nav-btn")
      if (btn && root.contains(btn)) {
        if (btn.classList.contains("restart")) step = 1
        else if (btn.classList.contains("back")) step = Math.max(1, step - 1)
        else if ((btn.textContent || "").includes("Start Learning")) step = total + 1
        else step = Math.min(total + 1, step + 1)
        paint()
      }
    }

    root.addEventListener("click", onClick)
    root.querySelectorAll<HTMLElement>(".hbf").forEach((b) => {
      if (b.dataset.pct) b.style.width = `${b.dataset.pct}%`
    })
    root.querySelectorAll<HTMLElement>("[data-d]").forEach((el) => {
      el.textContent = el.dataset.d ?? ""
    })
    paint()
    return () => root.removeEventListener("click", onClick)
  }, [])

  return null
}
