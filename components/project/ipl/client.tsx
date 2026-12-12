"use client"

import { useState } from "react"

const DASHBOARD_URL = "https://ipl-player-analysis.amantater026.workers.dev/"

export function DashboardStage() {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="embed-stage" id="stage">
      {loaded ? (
        <iframe src={DASHBOARD_URL} title="IPL player performance dashboard" />
      ) : (
        <div className="embed-start">
          <p>The dashboard runs its own query engine in the browser, so it loads only when you ask for it.</p>
          <button type="button" id="loadDash" onClick={() => setLoaded(true)}>
            Load the dashboard here
          </button>
        </div>
      )}
    </div>
  )
}
