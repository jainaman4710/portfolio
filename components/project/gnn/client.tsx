"use client"

import { useEffect } from "react"
import { initNetwork } from "./network"

export function NetworkCanvas() {
  useEffect(() => initNetwork(), [])
  return (
    <canvas
      id="networkCanvas"
      width={1200}
      height={700}
      role="img"
      aria-label="Network of the top hubs by betweenness centrality; hover a node for its details"
      style={{ width: "100%", height: 700, borderRadius: 12, background: "#232A3B", cursor: "crosshair", display: "block" }}
    />
  )
}
