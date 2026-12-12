"use client"

// Chart settings captured from the original page. Edit values here.
import { PfChart, defineChart } from "../pf-chart"

const marketChart = defineChart({type:"bar",data:{labels:["2025","2026","2027","2028","2029","2030","2031","2032","2033","2034"],datasets:[{label:"Premium",data:[725,782,850,925,1010,1105,1210,1330,1460,1559],backgroundColor:"#1E4E9C",stack:"s",borderRadius:2},{label:"Mass",data:[525,557,594,633,675,720,768,818,873,440],backgroundColor:"#B9C8E3",stack:"s",borderRadius:2}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{font:{size:9}},grid:{display:false}},y:{ticks:{callback:v=>v+'M',font:{size:9}},grid:{color:"#F3E3E6"}}}}})

export function MarketChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={marketChart} width={width} height={height} />
}

const priceChart = defineChart({type:"line",data:{labels:["Month 0","Month 2","Month 4","Month 6"],datasets:[{label:"Target MRP",data:[2499,2099,1699,1499],borderColor:"#1E4E9C",backgroundColor:"rgba(30,78,156,0.06)",tension:0.35,fill:true,pointRadius:5,pointBackgroundColor:"#1E4E9C",pointBorderColor:"#FFF9FA",pointBorderWidth:2,borderWidth:2},{label:"Effective Selling Price",data:[1249,1364,1444,1499],borderColor:"#2E7D4F",backgroundColor:"rgba(46,125,79,0.06)",tension:0.35,fill:true,pointRadius:5,pointBackgroundColor:"#2E7D4F",pointBorderColor:"#FFF9FA",pointBorderWidth:2,borderWidth:2,borderDash:[5,4]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{min:1000,ticks:{callback:v=>'₹'+v.toLocaleString(),font:{size:9}},grid:{color:"#F3E3E6"}},x:{ticks:{font:{size:10}},grid:{display:false}}}}})

export function PriceChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={priceChart} width={width} height={height} />
}

const channelChart = defineChart({type:"bar",data:{labels:["WhatsApp Business","Email Marketing","Paid Retargeting"],datasets:[{label:"Open Rate %",data:[87,20,0],backgroundColor:"#1E4E9C",borderRadius:3,barPercentage:0.45},{label:"CTR %",data:[30,3,1.5],backgroundColor:"#2E7D4F",borderRadius:3,barPercentage:0.45}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{font:{size:9}},grid:{display:false}},y:{ticks:{callback:v=>v+'%',font:{size:9}},grid:{color:"#F3E3E6"}}}}})

export function ChannelChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={channelChart} width={width} height={height} />
}

const mixChart = defineChart({type:"doughnut",data:{labels:["D2C Direct","Marketplace / Q-Commerce","Offline Retail"],datasets:[{data:[50,30,20],backgroundColor:["#1E4E9C","#4C73B3","#D6E0F2"],borderWidth:0,hoverOffset:6}]},options:{responsive:true,maintainAspectRatio:false,cutout:"68%",plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx => ctx.label+': '+ctx.parsed+'%'}}}}})

export function MixChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={mixChart} width={width} height={height} />
}

const finChart = defineChart({type:"bar",data:{labels:["CAC","AOV","LTV"],datasets:[{label:"Current",data:[550,750,820],backgroundColor:"#1E4E9C",borderRadius:4,barPercentage:0.45},{label:"Year 3 Target",data:[500,1100,1925],backgroundColor:"#2E7D4F",borderRadius:4,barPercentage:0.45}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{ticks:{callback:v=>'₹'+v.toLocaleString(),font:{size:9}},grid:{color:"#F3E3E6"}},x:{ticks:{font:{size:11}},grid:{display:false}}}}})

export function FinChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={finChart} width={width} height={height} />
}
