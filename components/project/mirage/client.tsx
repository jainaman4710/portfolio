"use client"

import { useEffect } from "react"
import { initMirage } from "./behaviors"

export function MirageBehaviors() {
  useEffect(() => initMirage(), [])
  return null
}
