"use client"

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js"
import { PF } from "@/lib/chart-theme"

let ready = false

/** Registers Chart.js parts and applies the portfolio chart theme once per page load. */
export function setupCharts() {
  if (ready) return
  ready = true

  ChartJS.register(ArcElement, BarElement, CategoryScale, Filler, Legend, LineElement, LinearScale, PointElement, Tooltip)

  const d = ChartJS.defaults
  d.font.family = PF.font
  d.font.size = 13
  d.color = PF.soft
  d.borderColor = PF.line
  d.plugins.legend.labels.usePointStyle = true
  d.plugins.legend.labels.boxWidth = 8
  d.plugins.legend.labels.boxHeight = 8
  d.plugins.legend.labels.padding = 16
  d.plugins.legend.labels.color = PF.text
  d.plugins.tooltip.backgroundColor = PF.text
  d.plugins.tooltip.titleColor = PF.surface
  d.plugins.tooltip.bodyColor = PF.surface
  d.plugins.tooltip.cornerRadius = 6
  d.plugins.tooltip.padding = 10
  d.elements.bar.borderRadius = 4
  d.elements.bar.borderSkipped = false
  d.elements.line.borderWidth = 2
  d.elements.point.radius = 4
  d.elements.arc.borderColor = PF.surface
  d.elements.arc.borderWidth = 2

  // Phones: give non-circular charts a squarer plot so axis titles and labels have room.
  ChartJS.register({
    id: "pfPhone",
    beforeInit(chart) {
      const type = (chart.config as { type?: string }).type
      if (typeof window !== "undefined" && window.innerWidth < 600 && type !== "doughnut" && type !== "pie") {
        chart.options.aspectRatio = 1
      }
    },
  })
}
