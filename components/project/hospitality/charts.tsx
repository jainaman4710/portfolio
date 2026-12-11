"use client"

import type { ChartOptions } from "chart.js"
import { Bar, Doughnut, Line, Scatter } from "react-chartjs-2"
import { PF, highlight, withAlpha } from "@/lib/chart-theme"
import { setupCharts } from "../chart-setup"

setupCharts()

const GRID = { color: PF.line }
const NOGRID = { display: false }
const pct = (v: string | number) => `${v}%`
const times = (v: string | number) => `${Number(v).toFixed(2)}×`

// Platform chart: one series, every bar blue
export function PlatformChart() {
  return (
    <Bar
      data={{
        labels: ["Other", "loginn", "journey", "direct online", "tripster", "direct offline"],
        datasets: [{ data: [38, 19, 16, 13, 10, 4], backgroundColor: PF.blue }],
      }}
      options={{
        responsive: true,
        aspectRatio: 3.3,
        plugins: { legend: { display: false } },
        scales: { y: { grid: GRID, ticks: { callback: pct } }, x: { grid: NOGRID } },
      }}
    />
  )
}

// Status donut: three subject series, fixed hue order
export function StatusChart() {
  return (
    <div style={{ maxWidth: 360, margin: "0 auto" }}>
    <Doughnut
      data={{
        labels: ["Checked Out", "Cancelled", "No Show"],
        datasets: [{ data: [67, 25, 8], backgroundColor: [PF.hues[0], PF.hues[1], PF.hues[2]], hoverOffset: 8 }],
      }}
      options={{ responsive: true, cutout: "65%", plugins: { legend: { position: "bottom" } } }}
    />
    </div>
  )
}

// Advance booking: the 0 and 1 day bars are the point, the rest is context
export function AdvanceChart() {
  return (
    <Bar
      data={{
        labels: ["0", "1", "2", "3", "4", "5", "6", "7", "8–14", "15–30", "31+"],
        datasets: [{ data: [18, 12, 9, 8, 6, 6, 5, 5, 14, 12, 5], backgroundColor: highlight(11, [0, 1]) }],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { display: false } },
        scales: {
          y: { grid: GRID, ticks: { callback: pct } },
          x: { grid: NOGRID, title: { display: true, text: "Days booked in advance" } },
        },
      }}
    />
  )
}

// Revenue ratio by status: cancelled is the point
export function RevenueRatioChart() {
  return (
    <Bar
      data={{
        labels: ["Checked Out", "No Show", "Cancelled"],
        datasets: [{ label: "Revenue ratio (realised/generated)", data: [1.0, 1.0, 0.4], backgroundColor: highlight(3, [2]) }],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `Ratio: ${ctx.raw}` } } },
        scales: { y: { max: 1.3, grid: GRID, ticks: { callback: (v) => Number(v).toFixed(1) } }, x: { grid: NOGRID } },
      }}
    />
  )
}

// City cancellation rates: bookings are context (grey), cancellation rate is the point (blue)
export function CityChart() {
  return (
    <Bar
      data={{
        labels: ["Mumbai", "Bangalore", "Hyderabad", "Pune", "Delhi"],
        datasets: [
          { label: "Bookings (relative)", data: [100, 88, 75, 68, 52], backgroundColor: PF.grey },
          { label: "Cancellation rate (%)", data: [24.8, 25.3, 24.6, 25.1, 25.5], backgroundColor: PF.blue, yAxisID: "y1" },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { position: "bottom" } },
        scales: {
          y: { grid: GRID, title: { display: true, text: "Relative bookings" } },
          y1: { position: "right", grid: NOGRID, title: { display: true, text: "Cancellation rate (%)" }, min: 20, max: 30 },
        },
      }}
    />
  )
}

// Tier scatter: three subject series, fixed hue order, surface ring on points
export function TierScatterChart() {
  const pts = (arr: [number, number][]) => arr.map(([x, y]) => ({ x, y }))
  return (
    <Scatter
      data={{
        datasets: [
          {
            label: "Top Tier (12)",
            data: pts([[4.1, 62], [4.3, 67], [4.0, 65], [4.5, 71], [4.2, 68], [4.1, 63], [4.4, 70], [4.0, 64], [4.6, 73], [4.2, 66], [4.3, 69], [4.1, 65]]),
            backgroundColor: PF.hues[0],
            pointRadius: 8,
          },
          {
            label: "Mid Tier (9)",
            data: pts([[2.9, 52], [3.0, 55], [3.1, 58], [2.9, 51], [3.0, 54], [3.1, 57], [3.0, 53], [2.9, 56], [3.1, 59]]),
            backgroundColor: PF.hues[1],
            pointRadius: 8,
          },
          {
            label: "Bottom Tier (4)",
            data: pts([[2.3, 44], [2.5, 47], [2.2, 43], [2.4, 46]]),
            backgroundColor: PF.hues[2],
            pointRadius: 8,
          },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 2.2,
        elements: { point: { borderColor: PF.surface, borderWidth: 2 } },
        plugins: {
          legend: { position: "bottom" },
          tooltip: { callbacks: { label: (ctx) => `Rating: ${ctx.parsed.x} | Occ: ${ctx.parsed.y}%` } },
        },
        scales: {
          x: { title: { display: true, text: "Average Guest Rating" }, min: 2, max: 5, grid: GRID },
          y: { title: { display: true, text: "Average Occupancy Rate (%)" }, min: 35, max: 80, grid: GRID },
        },
      }}
    />
  )
}

// Room category donut: four subject series
export function RoomCatChart() {
  return (
    <div style={{ maxWidth: 360, margin: "0 auto" }}>
    <Doughnut
      data={{
        labels: ["Elite (RT2)", "Standard (RT1)", "Premium (RT3)", "Presidential (RT4)"],
        datasets: [{ data: [33, 28, 24, 15], backgroundColor: [PF.hues[0], PF.hues[1], PF.hues[2], PF.hues[3]], hoverOffset: 8 }],
      }}
      options={{ responsive: true, cutout: "60%", plugins: { legend: { position: "bottom" } } }}
    />
    </div>
  )
}

// Weekly trend: one series
export function WeeklyChart() {
  return (
    <Line
      data={{
        labels: ["W1 May", "W2 May", "W3 May", "W4 May", "W1 Jun", "W2 Jun", "W3 Jun", "W4 Jun", "W1 Jul", "W2 Jul", "W3 Jul", "W4 Jul"],
        datasets: [
          {
            label: "Weekly bookings (indexed)",
            data: [100, 108, 82, 103, 79, 105, 112, 88, 104, 110, 107, 102],
            borderColor: PF.blue,
            backgroundColor: withAlpha(PF.blue, 0.1),
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 7,
            pointBackgroundColor: PF.blue,
          },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { display: false } },
        scales: { y: { grid: GRID, title: { display: true, text: "Relative volume" } }, x: { grid: GRID } },
      }}
    />
  )
}

// Policy comparison: revenue uplift is the point (blue), satisfaction is context (grey)
export function PolicyCompareChart() {
  // On phones the two axis titles take too much width; the tick labels already carry the units (+8%, 6/10) and the legend names the series.
  const phone = typeof window !== "undefined" && window.innerWidth < 600
  const options: ChartOptions<"bar"> = {
    responsive: true,
    aspectRatio: 2,
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        callbacks: {
          label: (ctx) => (ctx.datasetIndex === 0 ? `Revenue uplift: +${ctx.raw}%` : `Satisfaction: ${ctx.raw}/10`),
        },
      },
    },
    scales: {
      y: { position: "left", grid: GRID, ticks: { callback: (v) => `+${v}%` }, title: { display: !phone, text: "Revenue uplift" }, min: 0, max: 12 },
      y1: { position: "right", grid: NOGRID, ticks: { callback: (v) => `${v}/10` }, title: { display: !phone, text: "Satisfaction score (/10)" }, min: 0, max: 10 },
      x: { grid: NOGRID, ticks: { maxRotation: 0, autoSkip: false, font: { size: phone ? 11 : 12 } } },
    },
  }
  return (
    <Bar
      data={{
        labels: [["Current policy", "(baseline)"], ["Policy 1", "Strict"], ["Policy 2 ✓", "Balanced"], ["Policy 3", "Guest-first"]],
        datasets: [
          { label: "Revenue uplift (%)", data: [0, 9.24, 7.65, 7.43], backgroundColor: PF.blue, yAxisID: "y" },
          { label: "Satisfaction score (/10)", data: [null, 4.72, 5.21, 4.94], backgroundColor: PF.grey, yAxisID: "y1" },
        ],
      }}
      options={options}
    />
  )
}

// Pricing curves: two subject series
export function PricingChart() {
  return (
    <Line
      data={{
        labels: ["-40%", "-30%", "-20%", "-10%", "0%", "+10%", "+20%", "+30%", "+40%"],
        datasets: [
          {
            label: "Weekday price multiplier",
            data: [0.75, 0.8, 0.87, 0.93, 0.95, 1.02, 1.08, 1.14, 1.2],
            borderColor: PF.hues[0],
            backgroundColor: withAlpha(PF.hues[0], 0.08),
            pointBackgroundColor: PF.hues[0],
            fill: true,
            tension: 0.4,
            pointRadius: 4,
          },
          {
            label: "Weekend price multiplier",
            data: [0.83, 0.88, 0.95, 1.02, 1.1, 1.18, 1.25, 1.32, 1.38],
            borderColor: PF.hues[1],
            backgroundColor: withAlpha(PF.hues[1], 0.08),
            pointBackgroundColor: PF.hues[1],
            fill: true,
            tension: 0.4,
            pointRadius: 4,
          },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { position: "bottom" } },
        scales: {
          y: { grid: GRID, ticks: { callback: times }, min: 0.6, max: 1.5 },
          x: { title: { display: true, text: "Occupancy deviation from historical avg" }, grid: GRID },
        },
      }}
    />
  )
}

// Lead time factor: one series
export function LeadTimeChart() {
  return (
    <Bar
      data={{
        labels: ["0–3 days\n(Last-minute)", "4–14 days\n(Standard)", "15+ days\n(Early-bird)"],
        datasets: [{ label: "Price factor", data: [1.15, 1.0, 0.9], backgroundColor: PF.blue }],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `Factor: ${ctx.raw}×` } } },
        scales: { y: { grid: GRID, ticks: { callback: times }, min: 0.7, max: 1.3 }, x: { grid: NOGRID } },
      }}
    />
  )
}

// Revenue stacked: base is context (grey), the two levers are subjects. 2px surface gap between segments.
export function RevenueChart() {
  const seg = { borderColor: PF.surface, borderWidth: 2 }
  return (
    <Bar
      data={{
        labels: ["Baseline (Current Policy)", "Policy 2 Only (+7.65%)", "Dynamic Pricing Only (+12.55%)", "Both Combined (+20.86%)"],
        datasets: [
          { label: "Base Revenue (indexed)", data: [100, 100, 100, 100], backgroundColor: PF.grey, ...seg },
          { label: "Cancellation Policy Uplift", data: [0, 7.65, 0, 7.65], backgroundColor: PF.hues[0], ...seg },
          { label: "Dynamic Pricing Uplift", data: [0, 0, 12.55, 12.55], backgroundColor: PF.hues[1], ...seg },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 2,
        indexAxis: "y",
        plugins: { legend: { position: "bottom" } },
        scales: { x: { stacked: true, grid: GRID, ticks: { callback: pct } }, y: { stacked: true, grid: NOGRID } },
      }}
    />
  )
}

// Retention ratio: current policy is context (grey), Policy 2 is the point (blue)
export function RatioChart() {
  return (
    <Bar
      data={{
        labels: ["0–1 days before check-in", "2–7 days before check-in", "8+ days before check-in"],
        datasets: [
          { label: "Current policy (revenue retained)", data: [40, 40, 40], backgroundColor: PF.grey },
          { label: "Policy 2 (revenue retained)", data: [80, 50, 20], backgroundColor: PF.blue },
        ],
      }}
      options={{
        responsive: true,
        aspectRatio: 1.9,
        plugins: { legend: { position: "bottom" } },
        scales: { y: { grid: GRID, max: 100, ticks: { callback: pct } }, x: { grid: NOGRID } },
      }}
    />
  )
}
