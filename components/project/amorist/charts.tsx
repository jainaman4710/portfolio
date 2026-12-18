"use client"

// Chart settings captured from the original page. Edit values here.
import { PF, withAlpha } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

const marketChart = defineChart({type:"bar",data:{labels:["2025","2026","2027","2028","2029","2030","2031","2032","2033","2034"],datasets:[{label:"Premium",data:[725,782,850,925,1010,1105,1210,1330,1460,1559],backgroundColor:PF.blue,stack:"s",borderRadius:2},{label:"Mass",data:[525,557,594,633,675,720,768,818,873,440],backgroundColor:PF.grey,stack:"s",borderRadius:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{font:{size:11}},grid:{display:false}},y:{ticks:{callback:v=>v+'M',font:{size:11}},grid:{color:PF.line}}}}})

export function MarketChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={marketChart} width={width} height={height} />
}

const priceChart = defineChart({type:"line",data:{labels:["Month 0","Month 2","Month 4","Month 6"],datasets:[{label:"Target MRP",data:[2499,2099,1699,1499],borderColor:PF.hues[0],backgroundColor:withAlpha(PF.hues[0],0.06),tension:0.35,fill:true,pointRadius:5,pointBackgroundColor:PF.hues[0],pointBorderColor:"#FFF9FA",pointBorderWidth:2,borderWidth:2},{label:"Effective Selling Price",data:[1249,1364,1444,1499],borderColor:PF.hues[1],backgroundColor:withAlpha(PF.hues[1],0.06),tension:0.35,fill:true,pointRadius:5,pointBackgroundColor:PF.hues[1],pointBorderColor:"#FFF9FA",pointBorderWidth:2,borderWidth:2,borderDash:[5,4]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{min:1000,ticks:{callback:v=>'₹'+v.toLocaleString(),font:{size:11}},grid:{color:PF.line}},x:{ticks:{font:{size:12}},grid:{display:false}}}}})

export function PriceChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={priceChart} width={width} height={height} />
}

const channelChart = defineChart({type:"bar",data:{labels:["WhatsApp Business","Email Marketing","Paid Retargeting"],datasets:[{label:"Open Rate %",data:[87,20,0],backgroundColor:PF.hues[0],borderRadius:3,barPercentage:0.45},{label:"CTR %",data:[30,3,1.5],backgroundColor:PF.hues[1],borderRadius:3,barPercentage:0.45}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{font:{size:11}},grid:{display:false}},y:{ticks:{callback:v=>v+'%',font:{size:11}},grid:{color:PF.line}}}}})

export function ChannelChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={channelChart} width={width} height={height} />
}

const mixChart = defineChart({type:"doughnut",data:{labels:["D2C Direct","Marketplace / Q-Commerce","Offline Retail"],datasets:[{data:[50,30,20],backgroundColor:[PF.hues[0],PF.hues[1],PF.hues[2]],borderWidth:0,hoverOffset:6}]},options:{responsive:true,maintainAspectRatio:false,cutout:"68%",plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx => ctx.label+': '+ctx.parsed+'%'}}}}})

export function MixChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={mixChart} width={width} height={height} />
}

const finChart = defineChart({type:"bar",data:{labels:["CAC","AOV","LTV"],datasets:[{label:"Current",data:[550,750,820],backgroundColor:PF.grey,borderRadius:4,barPercentage:0.45},{label:"Year 3 Target",data:[500,1100,1925],backgroundColor:PF.blue,borderRadius:4,barPercentage:0.45}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{ticks:{callback:v=>'₹'+v.toLocaleString(),font:{size:11}},grid:{color:PF.line}},x:{ticks:{font:{size:13}},grid:{display:false}}}}})

export function FinChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={finChart} width={width} height={height} />
}
