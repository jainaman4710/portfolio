"use client"

// Chart settings captured from the original page. Edit values here.
import { PF, withAlpha, highlight } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

const factorDist = defineChart({type:"bar",data:{labels:["0.5–1.0","1.0–1.5","1.5–2.0","2.0–2.5","2.5–3.0","3.0–4.0","4.0–6.0","6.0+"],datasets:[{label:"Trip Count",data:[420,4800,8200,6100,3200,2100,900,398],backgroundColor:PF.blue,borderRadius:4}]},options:{plugins:{legend:{display:false}},scales:{y:{grid:{color:PF.line},ticks:{callback:(v:any)=>v>=1000?v/1000+'K':v}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function FactorDistChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={factorDist} width={width} height={height} />
}

const routeChart = defineChart({type:"bar",data:{labels:["Trip Count (hundreds)","Median OSRM Time (mins)","Median Distance (km)"],datasets:[{label:"FTL",data:[98,68,89],backgroundColor:PF.hues[0],borderRadius:4},{label:"Carting",data:[163,28,35],backgroundColor:PF.hues[1],borderRadius:4}]},options:{plugins:{legend:{position:"top"},title:{display:true,text:"Volume and OSRM Characteristics",font:{size:11}}},scales:{y:{grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function RouteChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={routeChart} width={width} height={height} />
}

const routeFactorChart = defineChart({type:"bar",data:{labels:["Median Delay Factor","P75 Delay Factor","P90 Delay Factor"],datasets:[{label:"FTL",data:[1.73,2.45,3.6],backgroundColor:PF.hues[0],borderRadius:4},{label:"Carting",data:[2.14,3.2,5.1],backgroundColor:PF.hues[1],borderRadius:4}]},options:{plugins:{legend:{position:"top"},title:{display:true,text:"Delay Factor Distribution",font:{size:11}}},scales:{y:{title:{display:true,text:"Delivery Factor"},grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function RouteFactorChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={routeFactorChart} width={width} height={height} />
}

const osrmActual = defineChart({type:"bar",data:{labels:["P25","P50 (Median)","P75","P90"],datasets:[{label:"OSRM Estimate (mins)",data:[18,35,72,130],backgroundColor:PF.grey,borderRadius:4},{label:"Actual Time (mins)",data:[32,68,145,285],backgroundColor:PF.blue,borderRadius:4}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"Minutes"},grid:{color:PF.line}},x:{grid:{display:false}}}}})

export function OsrmActualChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={osrmActual} width={width} height={height} />
}

const hourlyFactor = defineChart({type:"line",data:{labels:["00","02","04","06","08","10","12","14","16","18","20","22"],datasets:[{label:"Median Delivery Factor",data:[2.8,3.1,2.9,1.85,1.72,1.8,1.92,1.88,2.05,2.35,2.55,2.72],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:PF.blue,borderWidth:2.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:(d:any)=> 'Factor: ' + d.raw.toFixed(2) + 'x'}}},scales:{y:{title:{display:true,text:"Delivery Factor (Actual / OSRM)"},min:1.5,max:3.4,grid:{color:PF.line}},x:{title:{display:true,text:"Hour of Day"},grid:{color:PF.line}}}}})

export function HourlyFactorChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={hourlyFactor} width={width} height={height} />
}

const stateChart = defineChart({type:"bar",data:{labels:["Maharashtra","Karnataka","Gujarat","Haryana","Tamil Nadu","Delhi NCR","Rajasthan","Telangana","Uttar Pradesh","West Bengal"],datasets:[{label:"Trip Volume",data:[5200,3800,3100,2400,2100,1800,1500,1300,1100,900],backgroundColor:PF.blue,borderRadius:4}]},options:{indexAxis:"y",plugins:{legend:{display:false}},scales:{x:{grid:{color:PF.line},ticks:{callback:(v:any)=>v>=1000?v/1000+'K':v}},y:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function StateChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={stateChart} width={width} height={height} />
}

const corrChart = defineChart({type:"bar",data:{labels:["median_time_factor","segment_variance","route_type","is_night","osrm_time","is_weekend","osrm_dist"],datasets:[{label:"|Correlation with Factor|",data:[0.68,0.41,0.31,0.22,0.12,0.08,0.09],backgroundColor:highlight(7,0),borderRadius:4}]},options:{plugins:{legend:{display:false}},scales:{y:{min:0,max:0.8,title:{display:true,text:"|Correlation|"},grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function CorrChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={corrChart} width={width} height={height} />
}

const degreeChart = defineChart({type:"bar",data:{labels:["1","2","3","4","5","6–10","11–20","21+"],datasets:[{label:"Hub Count",data:[310,280,220,180,150,280,130,89],backgroundColor:PF.blue,borderRadius:4}]},options:{plugins:{legend:{display:false}},scales:{y:{title:{display:true,text:"Number of Hubs"},grid:{color:PF.line}},x:{title:{display:true,text:"Out-Degree (corridors served)"},grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function DegreeChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={degreeChart} width={width} height={height} />
}

const bottleneckChart = defineChart({type:"bar",data:{labels:["IND712311AAA","IND562132AAA","IND000000ACB","IND421302AAG","IND781018AAB","IND110037AAM","IND501359AAE","IND160002AAC","IND131028AAB","IND600056AAB"],datasets:[{label:"Risk Score",data:[0.443,0.349,0.306,0.282,0.207,0.206,0.191,0.166,0.095,0.094],backgroundColor:highlight(10,0),borderRadius:4}]},options:{indexAxis:"y",plugins:{legend:{display:false}},scales:{x:{title:{display:true,text:"Risk Score"},grid:{color:PF.line}},y:{grid:{display:false},ticks:{font:{size:9}}}},responsive:true,maintainAspectRatio:true}})

export function BottleneckChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={bottleneckChart} width={width} height={height} />
}

const scatterChart = defineChart({type:"scatter",data:{datasets:[{label:"Hubs",data:[{x:0.148,y:3},{x:0.175,y:2},{x:0.153,y:2},{x:0.141,y:2},{x:0.104,y:2},{x:0.133,y:1.55},{x:0.108,y:1.77},{x:0.134,y:1.24},{x:0.047,y:2},{x:0.061,y:1.54},{x:0.085,y:1.3},{x:0.072,y:1.8},{x:0.035,y:1.1},{x:0.041,y:1.6},{x:0.055,y:1.2},{x:0.022,y:2.2},{x:0.018,y:1},{x:0.092,y:1.4},{x:0.063,y:1.9},{x:0.029,y:1.3},{x:0.011,y:1.5},{x:0.008,y:2.5},{x:0.044,y:1.1},{x:0.016,y:1.7}],backgroundColor:(d:any)=>{const r=d.raw.x*d.raw.y;return r>0.25?PF.bad:r>0.15?PF.gold:PF.grey},pointRadius:7,pointHoverRadius:10}]},options:{plugins:{legend:{display:false},tooltip:{callbacks:{label:(d:any)=>`BT: ${d.raw.x.toFixed(3)}, Delay: ${d.raw.y.toFixed(2)}×`}}},scales:{x:{title:{display:true,text:"Betweenness Centrality"},grid:{color:PF.line}},y:{title:{display:true,text:"Source Delay Factor"},grid:{color:PF.line}}},responsive:true,maintainAspectRatio:true}})

export function ScatterChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={scatterChart} width={width} height={height} />
}

const bfeChart = defineChart({type:"line",data:{labels:["11 feats","10 feats","9 feats","8 feats (opt)","7 feats","6 feats"],datasets:[{label:"Test MAE",data:[0.784,0.775,0.742,0.713,0.731,0.756],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),fill:true,tension:0.3,pointRadius:(d:any)=>d.dataIndex===3?9:5,pointBackgroundColor:(d:any)=>d.dataIndex===3?PF.blue:PF.grey,pointBorderColor:(d:any)=>d.dataIndex===3?PF.blue:PF.grey}]},options:{plugins:{legend:{display:false}},scales:{y:{title:{display:true,text:"Test MAE"},min:0.68,grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function BfeChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={bfeChart} width={width} height={height} />
}

const trainingChart = defineChart({type:"line",data:{labels:[20,40,60,80,100,120,140,160,180,200],datasets:[{label:"Train MAE",data:[0.745,0.728,0.71,0.677,0.645,0.597,0.586,0.591,0.583,0.573],borderColor:PF.grey,backgroundColor:"transparent",tension:0.3,pointRadius:3,borderWidth:2},{label:"Test MAE",data:[0.83,0.811,0.789,0.76,0.737,0.72,0.711,0.716,0.71,0.713],borderColor:PF.blue,backgroundColor:"transparent",tension:0.3,pointRadius:3,borderWidth:2,borderDash:[5,3]}]},options:{plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"MAE"},min:0.5,grid:{color:PF.line}},x:{title:{display:true,text:"Epoch"},grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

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

const maeDeltaChart = defineChart({type:"bar",data:{labels:["vs Lin. Reg","vs Random Forest","vs XGBoost"],datasets:[{label:"ST-GAT Iter.3",data:[37.57,43.77,37.04],backgroundColor:PF.hues[0],borderRadius:4},{label:"ST-GAT+BFE",data:[39.47,45.44,38.88],backgroundColor:PF.hues[1],borderRadius:4}]},options:{plugins:{legend:{position:"top"}},scales:{y:{title:{display:true,text:"MAE Reduction (%)"},grid:{color:PF.line}},x:{grid:{display:false}}},responsive:true,maintainAspectRatio:true}})

export function MaeDeltaChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={maeDeltaChart} width={width} height={height} />
}
