"use client"

// Chart settings captured from the original page. Edit values here.
import { PF } from "@/lib/chart-theme"
import { PfChart, defineChart } from "../pf-chart"

const gmvChart = defineChart({type:"bar",data:{labels:["Jul-23","Aug-23","Sep-23","Oct-23","Nov-23","Dec-23","Jan-24","Feb-24","Mar-24","Apr-24","May-24","Jun-24"],datasets:[{label:"GMV (₹ Cr)",data:[17.42,0.04,42.18,50.27,33.14,43.58,38.72,33.16,40.4,33.97,40.95,30.59],backgroundColor:"rgba(30,78,156,0.75)",borderColor:"#1E4E9C",borderWidth:1,borderRadius:4,yAxisID:"y"},{label:"Media Spend (₹ Cr)",data:[17.06,5.06,96.25,170.16,51.22,106.75,74.2,48.6,81.58,63.19,53.04,32.83],type:"line",borderColor:"#0F7D74",backgroundColor:"rgba(20,149,138,0.08)",borderWidth:2,pointRadius:3,tension:0.35,fill:true,yAxisID:"y1"}]},options:{responsive:true,interaction:{mode:"index",intersect:false},plugins:{legend:{labels:{color:"#555B6E",font:{size:11,family: PF.font}}},tooltip:{backgroundColor:"#F3E3E6",borderColor:"#EBD5DA",borderWidth:1,titleColor:"#232A3B",bodyColor:"#555B6E",padding:10}},scales:{x:{ticks:{color:"#555B6E",font:{size:10}},grid:{color:"#EBD5DA"}},y:{ticks:{color:"#1E4E9C",font:{size:10}},grid:{color:"#EBD5DA"},title:{display:true,text:"GMV (₹ Cr)",color:"#1E4E9C",font:{size:10}}},y1:{position:"right",ticks:{color:"#0F7D74",font:{size:10}},grid:{drawOnChartArea:false},title:{display:true,text:"Spend (₹ Cr)",color:"#0F7D74",font:{size:10}}}}}})

export function GmvChartChart({ width, height }: { width?: number; height?: number }) {
  return <PfChart config={gmvChart} width={width} height={height} />
}
