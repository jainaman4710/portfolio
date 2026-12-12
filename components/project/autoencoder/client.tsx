"use client"

import { useEffect } from "react"
import { initAutoencoder } from "./behaviors"

type MathJaxWindow = Window & {
  MathJax?: {
    typesetPromise?: (els?: Element[]) => Promise<void>
    tex?: unknown
    svg?: unknown
  }
}

/** Starts the report's interactions and loads MathJax (self-hosted at /vendor/mathjax) to typeset the formulas. */
export function AutoencoderBehaviors() {
  useEffect(() => {
    const stop = initAutoencoder()
    const w = window as MathJaxWindow
    if (w.MathJax?.typesetPromise) {
      void w.MathJax.typesetPromise()
    } else if (!document.getElementById("mathjax-script")) {
      w.MathJax = {
        tex: { inlineMath: [["$", "$"], ["\\(", "\\)"]], displayMath: [["$$", "$$"], ["\\[", "\\]"]] },
        svg: { fontCache: "global" },
      }
      const s = document.createElement("script")
      s.src = "/vendor/mathjax/tex-svg.js"
      s.id = "mathjax-script"
      s.async = true
      document.head.appendChild(s)
    }
    return stop
  }, [])
  return null
}
