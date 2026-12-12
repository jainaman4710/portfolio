"use client"

import { Chart as ChartJS, registerables, type ChartConfiguration, type ChartType } from "chart.js"
import { Chart } from "react-chartjs-2"
import { setupCharts } from "./chart-setup"

ChartJS.register(...registerables)

/**
 * Renders a Chart.js configuration as a canvas. Used by the ported project pages: each page keeps its chart
 * settings in a `charts.tsx` file next to it, and this component draws them with the site chart theme.
 * `width` and `height` mirror the canvas attributes of the original page (they set the shape of charts that keep
 * their aspect ratio).
 */
export function PfChart({ config, width, height }: { config: ChartConfiguration; width?: number; height?: number }) {
  setupCharts()
  const c = config as any
  return <Chart type={c.type} data={c.data} options={c.options} plugins={c.plugins} width={width} height={height} />
}

/** Type-checks a chart configuration against its own chart type (bar, line, doughnut...) and returns it. */
export function defineChart<T extends ChartType>(config: ChartConfiguration<T>): ChartConfiguration {
  return config as unknown as ChartConfiguration
}
