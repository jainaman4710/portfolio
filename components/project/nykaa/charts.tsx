"use client"

// Chart settings captured from the original page. Edit values here.
import { PF, withAlpha } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

const sentimentDonut = defineChart({type:"doughnut",data:{labels:["Negative (46.7%)","Positive (30.8%)","Neutral (22.5%)"],datasets:[{data:[825,544,399],backgroundColor:[PF.bad,PF.good,PF.grey],borderWidth:0,hoverOffset:8}]},options:{responsive:true,maintainAspectRatio:false,cutout:"72%",plugins:{legend:{position:"bottom",labels:{font:{family: PF.font,size:12},padding:16,boxWidth:12}}}}})

export function SentimentDonutChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={sentimentDonut} width={width} height={height} />
}

const themeBar = defineChart({type:"bar",data:{labels:["App UX","Delivery","Returns","Customer\nService","Coupons","Pricing","Fake/\nExpired"],datasets:[{label:"Reviews mentioning theme",data:[1120,948,592,472,287,158,121],backgroundColor:PF.blue,borderRadius:6,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{font:{family: PF.font,size:11}}},y:{grid:{color:PF.line},ticks:{font:{family: PF.font,size:11}}}}}})

export function ThemeBarChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={themeBar} width={width} height={height} />
}

const monthlyLine = defineChart({type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Negative %",data:[8.3,59.3,53.6,50.7,55.9,51.9,39.4,47.4,12.5,29.4,37.5,17.6],borderColor:PF.bad,backgroundColor:withAlpha(PF.bad,0.08),fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:PF.bad,borderWidth:2.5},{label:"Positive %",data:[66.7,21.3,27.3,23.2,19,28.3,38.7,15.8,50,29.4,37.5,41.2],borderColor:PF.good,backgroundColor:withAlpha(PF.good,0.06),fill:true,tension:0.4,pointRadius:5,pointBackgroundColor:PF.good,borderWidth:2.5,borderDash:[4,4]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"top",labels:{font:{family: PF.font,size:12},boxWidth:12}},tooltip:{callbacks:{label:ctx=>` ${ctx.dataset.label}: ${ctx.parsed.y}%`}}},scales:{x:{grid:{display:false},ticks:{font:{family: PF.font,size:11}}},y:{max:80,min:0,grid:{color:PF.line},ticks:{font:{family: PF.font,size:11},callback:v=>v+'%'}}}}})

export function MonthlyLineChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={monthlyLine} width={width} height={height} />
}
