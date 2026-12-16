"use client"

// Chart settings captured from the original page. Edit values here.
import { PF, withAlpha } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

const emissionsChart = defineChart({type:"bar",data:{labels:["2020 (actual)","2025 (est.)","2030 (projected)"],datasets:[{label:"CO2 (M metric tons)",data:[580,716,852],backgroundColor:PF.blue,borderRadius:4,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>ctx.parsed.y+'M metric tons'}}},scales:{x:{grid:{display:false},ticks:{font:{size:12},color:"#555B6E"}},y:{grid:{color:PF.line},ticks:{font:{size:11},color:PF.soft,callback:v=>v+'M'},beginAtZero:true}}}})

export function EmissionsChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={emissionsChart} width={width} height={height} />
}

const policyChart = defineChart({type:"bar",data:{labels:["2025","2026","2027","2028","2029"],datasets:[{label:"Baseline",data:[160,180,200,220,240],backgroundColor:PF.grey,borderRadius:3,borderSkipped:false},{label:"With scheme",data:[172.5,205,242.5,280,325],backgroundColor:PF.blue,borderRadius:3,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:"top",labels:{font:{size:11},color:"#555B6E",boxWidth:10,boxHeight:10}}},scales:{x:{grid:{display:false},ticks:{font:{size:11},color:"#555B6E"}},y:{grid:{color:PF.line},ticks:{font:{size:10},color:PF.soft,callback:v=>'Rs '+v},beginAtZero:false,min:120}}}})

export function PolicyChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={policyChart} width={width} height={height} />
}

const rc0 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[90,95,90,70,85,88],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc0Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc0} width={width} height={height} />
}

const rc1 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[88,70,75,72,90,80],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc1Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc1} width={width} height={height} />
}

const rc2 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[75,80,72,90,70,78],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc2Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc2} width={width} height={height} />
}

const rc3 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[80,72,75,69,80,85],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc3Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc3} width={width} height={height} />
}

const rc4 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[78,85,70,65,88,72],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc4Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc4} width={width} height={height} />
}

const rc5 = defineChart({type:"radar",data:{labels:["Labour\nethics","Renewable\nenergy","GHG\nreduction","Circular\neconomy","Supplier\ntraining","Transparency"],datasets:[{data:[85,78,98,80,75,82],borderColor:PF.blue,backgroundColor:withAlpha(PF.blue,0.12),pointBackgroundColor:PF.blue,pointRadius:2,borderWidth:1.5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,grid:{color:PF.line},ticks:{display:false},pointLabels:{font:{size:8},color:"#555B6E"}}}}})

export function Rc5Chart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={rc5} width={width} height={height} />
}
