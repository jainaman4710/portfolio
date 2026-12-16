"use client"

import { useEffect } from "react"
import { initAutoencoder } from "./behaviors"

/** Starts the report's interactions. Formulas in the page are already rendered by KaTeX (see tex.tsx). */
export function AutoencoderBehaviors() {
  useEffect(() => initAutoencoder(), [])
  return null
}
