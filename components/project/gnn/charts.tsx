"use client"

// Chart settings for the Graph-Based ETA page. Edit values here.
// Charts that sit inside a .chart-box use maintainAspectRatio:false, so they fill the box
// (and the box resizes with the screen) instead of keeping a fixed aspect ratio.
import { PF, withAlpha, highlight } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

/** Draws a value at the end of every bar: right of horizontal bars, above vertical bars. */
function valueLabels(fmt: (value: number, datasetIndex: number, index: number) => string) {
  return {
    id: "valueLabels",
    afterDatasetsDraw(chart: any) {
      const { ctx } = chart
      const horizontal = chart.options.indexAxis === "y"
      ctx.save()
      ctx.font = `600 11px ${PF.font}`
      ctx.fillStyle = PF.text
      chart.data.datasets.forEach((ds: any, di: number) => {
        const meta = chart.getDatasetMeta(di)
        if (meta.hidden || meta.type !== "bar") return
        meta.data.forEach((bar: any, i: number) => {
          const v = ds.data[i]
          if (v == null) return
          if (horizontal) {
            ctx.textAlign = "left"
            ctx.textBaseline = "middle"
            ctx.fillText(fmt(v, di, i), bar.x + 6, bar.y)
          } else {
            ctx.textAlign = "center"
            ctx.textBaseline = "bottom"
            ctx.fillText(fmt(v, di, i), bar.x, bar.y - 4)
          }
        })
      })
      ctx.restore()
    },
  }
}

const kfmt = (v: any) => (v >= 1000 ? v / 1000 + "K" : v)

// ---- Delivery factor distribution: a true histogram ----------------------------------
// The bins have different widths (0.5, 1 and 2), so the bar height is trips per 1.0x of
// factor (count / bin width). The last bin (6x and above, 398 trips) is open-ended and is
// stated in the card text instead of being drawn.
const factorBins: [number, number][] = [
  [0.5, 420 / 0.5],
  [1, 4800 / 0.5],
  [1.5, 8200 / 0.5],
  [2, 6100 / 0.5],
  [2.5, 3200 / 0.5],
  [3, 2100 / 1],
  [4, 900 / 2],
  [6, 900 / 2],
]
const factorDist = defineChart({
  type: "line",
  data: {
    datasets: [
      { label: "Other ranges", order: 2, data: factorBins.map(([x, y]) => ({ x, y })), stepped: "after", borderColor: PF.grey, backgroundColor: withAlpha(PF.grey, 0.5), borderWidth: 1.5, pointRadius: 0, fill: true },
      { label: "Most common range (1.5–2.0×)", order: 1, data: [{ x: 1.5, y: 8200 / 0.5 }, { x: 2, y: 8200 / 0.5 }], borderColor: PF.blue, backgroundColor: withAlpha(PF.blue, 0.85), borderWidth: 1.5, pointRadius: 0, fill: true },
      { label: "Peak ≈ 1.7×", order: 0, data: [{ x: 1.69, y: 0 }, { x: 1.69, y: 18000 }], borderColor: PF.orange, borderDash: [5, 4], borderWidth: 1.5, pointRadius: 0, fill: false },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" }, tooltip: { enabled: false } },
    scales: {
      x: { type: "linear", min: 0.5, max: 6, ticks: { stepSize: 1, callback: (v: any) => v + "×" }, grid: { display: false } },
      y: { min: 0, max: 20000, title: { display: true, text: "Trips per 1.0× of factor" }, ticks: { callback: kfmt }, grid: { color: PF.line } },
    },
  },
})

export function FactorDistChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={factorDist} width={width} height={height} />
}

// ---- FTL vs Carting: volume and OSRM profile (each metric scaled to its larger value) ----
const routeRaw = [[98, 68, 89], [163, 28, 35]]
const routeMax = [0, 1, 2].map((i) => Math.max(routeRaw[0][i], routeRaw[1][i]))
const routeChart = defineChart({
  type: "bar",
  data: {
    labels: ["Trips (hundreds)", "Median OSRM time (min)", "Median distance (km)"],
    datasets: [
      { label: "FTL", data: routeRaw[0].map((v, i) => (v / routeMax[i]) * 100), backgroundColor: PF.hues[0], borderRadius: 4 },
      { label: "Carting", data: routeRaw[1].map((v, i) => (v / routeMax[i]) * 100), backgroundColor: PF.hues[1], borderRadius: 4 },
    ],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      tooltip: { callbacks: { label: (d: any) => `${d.dataset.label}: ${routeRaw[d.datasetIndex][d.dataIndex]}` } },
    },
    scales: { x: { display: false, min: 0, max: 125 }, y: { grid: { display: false } } },
  },
  plugins: [valueLabels((_v, di, i) => String(routeRaw[di][i]))],
})

export function RouteChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={routeChart} width={width} height={height} />
}

// ---- FTL vs Carting: delay factor ---------------------------------------------------------
const routeFactorChart = defineChart({
  type: "bar",
  data: {
    labels: ["Median", "P75", "P90"],
    datasets: [
      { label: "FTL", data: [1.73, 2.45, 3.6], backgroundColor: PF.hues[0], borderRadius: 4 },
      { label: "Carting", data: [2.14, 3.2, 5.1], backgroundColor: PF.hues[1], borderRadius: 4 },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
    scales: { y: { title: { display: true, text: "Delivery factor" }, grace: "12%", grid: { color: PF.line } }, x: { grid: { display: false } } },
  },
  plugins: [valueLabels((v) => v.toFixed(2))],
})

export function RouteFactorChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={routeFactorChart} width={width} height={height} />
}

const osrmActual = defineChart({type:"bar",data:{labels:["P25","P50 (Median)","P75","P90"],datasets:[{label:"OSRM Estimate (mins)",data:[18,35,72,130],backgroundColor:PF.grey,borderRadius:4},{label:"Actual Time (mins)",data:[32,68,145,285],backgroundColor:PF.blue,borderRadius:4}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"Minutes"},grid:{color:PF.line}},x:{grid:{display:false}}}}})

export function OsrmActualChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={osrmActual} width={width} height={height} />
}

// ---- How often OSRM is close to the actual time (all 144,867 records) ---------------------
const osrmHit = defineChart({
  type: "bar",
  data: {
    labels: ["Within ±10%", "Within ±15%", "Within ±20%", "Within ±25%", "Within ±50%"],
    datasets: [{ label: "Share of records (%)", data: [2.29, 3.45, 4.88, 6.29, 17.67], backgroundColor: highlight(5, 1), borderRadius: 4 }],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { min: 0, max: 22, ticks: { callback: (v: any) => v + "%" }, grid: { color: PF.line } }, y: { grid: { display: false } } },
  },
  plugins: [valueLabels((v) => v + "%")],
})

export function OsrmHitChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={osrmHit} width={width} height={height} />
}

// ---- Top states by trip volume ---------------------------------------------------------------
const stateChart = defineChart({
  type: "bar",
  data: {
    labels: ["Maharashtra", "Karnataka", "Gujarat", "Haryana", "Tamil Nadu", "Delhi NCR", "Rajasthan", "Telangana", "Uttar Pradesh", "West Bengal"],
    datasets: [{ label: "Trip Volume", data: [5200, 3800, 3100, 2400, 2100, 1800, 1500, 1300, 1100, 900], backgroundColor: PF.blue, borderRadius: 4 }],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { grid: { color: PF.line }, ticks: { callback: kfmt } }, y: { grid: { display: false } } },
  },
})

export function StateChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={stateChart} width={width} height={height} />
}

// ---- Feature correlations with the delivery factor (absolute Pearson r, from the notebook heatmap) ----
const corrChart = defineChart({
  type: "bar",
  data: {
    labels: ["median_time_factor", "segment_variance", "route_type", "start_hour_sin", "start_hour_cos", "osrm_time", "osrm_distance", "is_night"],
    datasets: [{ label: "|Correlation|", data: [0.41, 0.28, 0.11, 0.08, 0.08, 0.06, 0.06, 0.04], backgroundColor: highlight(8, [0, 1]), borderRadius: 4 }],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { min: 0, max: 0.5, title: { display: true, text: "Absolute correlation with delivery factor" }, grid: { color: PF.line } }, y: { grid: { display: false } } },
  },
  plugins: [valueLabels((v) => v.toFixed(2))],
})

export function CorrChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={corrChart} width={width} height={height} />
}

// ---- Hub out-degree distribution ---------------------------------------------------------------
const degreeChart = defineChart({
  type: "bar",
  data: {
    labels: ["1", "2", "3", "4", "5", "6–10", "11–20", "21+"],
    datasets: [{ label: "Hub Count", data: [310, 280, 220, 180, 150, 280, 130, 89], backgroundColor: PF.blue, borderRadius: 4 }],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { title: { display: true, text: "Number of Hubs" }, grace: "10%", grid: { color: PF.line } },
      x: { title: { display: true, text: "Out-Degree (corridors served)" }, grid: { display: false } },
    },
  },
  plugins: [valueLabels((v) => String(v))],
})

export function DegreeChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={degreeChart} width={width} height={height} />
}

// ---- Top 10 bottleneck hubs: composite risk score -------------------------------------------------
const bottleneckChart = defineChart({
  type: "bar",
  data: {
    labels: ["IND712311AAA", "IND562132AAA", "IND000000ACB", "IND421302AAG", "IND781018AAB", "IND110037AAM", "IND501359AAE", "IND160002AAC", "IND131028AAB", "IND600056AAB"],
    datasets: [{ label: "Risk Score", data: [0.443, 0.349, 0.306, 0.282, 0.207, 0.206, 0.191, 0.166, 0.095, 0.094], backgroundColor: highlight(10, 0), borderRadius: 4 }],
  },
  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { x: { min: 0, max: 0.52, title: { display: true, text: "Risk Score" }, grid: { color: PF.line } }, y: { grid: { display: false }, ticks: { font: { size: 11 } } } },
  },
  plugins: [valueLabels((v) => v.toFixed(3))],
})

export function BottleneckChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={bottleneckChart} width={width} height={height} />
}

// ---- Training convergence ---------------------------------------------------------------------------
const trainingChart = defineChart({
  type: "line",
  data: {
    labels: [20, 40, 60, 80, 100, 120, 140, 160, 180, 200],
    datasets: [
      { label: "Train MAE", data: [0.745, 0.728, 0.71, 0.677, 0.645, 0.597, 0.586, 0.591, 0.583, 0.573], borderColor: PF.grey, backgroundColor: "transparent", tension: 0.3, pointRadius: 3, borderWidth: 2 },
      { label: "Test MAE", data: [0.83, 0.811, 0.789, 0.76, 0.737, 0.72, 0.711, 0.716, 0.71, 0.713], borderColor: PF.blue, backgroundColor: "transparent", tension: 0.3, pointRadius: 3, borderWidth: 2, borderDash: [5, 3] },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
    scales: { y: { title: { display: true, text: "MAE" }, min: 0.5, grid: { color: PF.line } }, x: { title: { display: true, text: "Epoch" }, grid: { display: false } } },
  },
})

export function TrainingChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={trainingChart} width={width} height={height} />
}

const benchmarkChart = defineChart({type:"bar",data:{labels:["Linear Reg","Random Forest","XGBoost","ST-GAT Iter.3","ST-GAT+BFE","GAT-LSTM"],datasets:[{label:"MAE (lower=better)",data:[1.142,1.268,1.133,0.713,0.692,0.789],backgroundColor:highlight(6,4),borderRadius:4,yAxisID:"y"},{label:"Hit Rate@15%",data:[24.2,29.74,29.63,52.57,51.97,44.64],type:"line",borderColor:PF.hues[1],backgroundColor:"transparent",pointBackgroundColor:PF.hues[1],pointRadius:6,borderWidth:2.5,yAxisID:"y2",tension:0.2}]},options:{plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"MAE"},position:"left",grid:{color:PF.line},max:1.6},y2:{title:{display:true,text:"Hit Rate@15% (%)"},position:"right",grid:{display:false},max:70}},responsive:true,maintainAspectRatio:false}})

export function BenchmarkChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={benchmarkChart} width={width} height={height} />
}

const hitRateChart = defineChart({type:"line",data:{labels:["@10%","@15%","@20%","@25%","@50%"],datasets:[{label:"XGBoost",data:[20,29.63,38.15,45.88,72.79],borderColor:PF.grey,backgroundColor:"transparent",pointRadius:4,tension:0.3,borderDash:[4,3]},{label:"ST-GAT Iter.3",data:[39.02,52.57,63.43,72.13,91.63],borderColor:PF.hues[0],backgroundColor:withAlpha(PF.hues[0],0.12),fill:true,pointRadius:5,tension:0.3,borderWidth:2.5},{label:"ST-GAT+BFE",data:[37.73,51.97,63.34,71.92,90.93],borderColor:PF.hues[1],backgroundColor:withAlpha(PF.hues[1],0.12),fill:true,pointRadius:5,tension:0.3,borderWidth:2}]},options:{plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"Hit Rate (%)"},grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function HitRateChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={hitRateChart} width={width} height={height} />
}

// MAE reduction of each GNN model against each baseline, from the test-set MAEs in the benchmark table
const maeDeltaChart = defineChart({type:"bar",data:{labels:["vs Lin. Reg","vs Random Forest","vs XGBoost"],datasets:[{label:"ST-GAT Iter.3",data:[37.53,43.73,37.05],backgroundColor:PF.hues[0],borderRadius:4},{label:"ST-GAT+BFE",data:[39.43,45.44,38.97],backgroundColor:PF.hues[1],borderRadius:4}]},options:{plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"MAE Reduction (%)"},grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function MaeDeltaChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={maeDeltaChart} width={width} height={height} />
}
