// @ts-nocheck
 
// Behaviour for the autoencoder report: tab switching, the layer explorer, the hyper-parameter chart, the
// training curves and the forward/backward-pass flipbook. Ported from the original page scripts (data and
// chart settings unchanged). Inline handlers of the old page are replaced by one delegated click handler.
import katex from "katex"
import { Chart } from "chart.js/auto"
import { PF } from "@/lib/chart-theme"
import { setupCharts } from "../chart-setup"

export function initAutoencoder() {
  setupCharts()
  let alive = true
  const timers = []
  // Every delayed call goes through here so that cleanup can cancel it
  const later = (f, ms) => { timers.push(setTimeout(() => { if (alive) f() }, ms)) }
  const raf = (f) => requestAnimationFrame((t) => { if (alive) f(t) })
  const root = document.querySelector(".pg-autoencoder")
  const charts = []
  class TrackedChart extends Chart { constructor(...a) { super(...a); charts.push(this) } }

// ---- Tab switching (click only) ----
const TAB_IDS = ['standard','vae','denoising','sparse','unet'];

function switchTab(id, idx) {
  if (idx === undefined) idx = TAB_IDS.indexOf(id);
  document.querySelectorAll('.tab-btn').forEach((b,i) => {
    b.classList.toggle('active', i === idx);
  });
  TAB_IDS.forEach(tid => {
    const pane = document.getElementById('tab-' + tid);
    if (pane) pane.style.display = (tid === id) ? 'block' : 'none';
  });
}


// ---- Chart.js: Loss Curves ----
const lossCtx = document.getElementById('lossChart').getContext('2d');
const epochs = [1,2,3,4,5];
// Real training logs, Fold 1 (primary display)
const trainLoss = [0.2993, 0.2585, 0.2585, 0.2585, 0.2585];
const valLoss   = [0.2580, 0.2580, 0.2580, 0.2580, 0.2580];
new TrackedChart(lossCtx, {
  type: 'line',
  data: {
    labels: epochs,
    datasets: [
      {
        label: 'Train Dice Loss',
        data: trainLoss,
        borderColor: PF.grey,
        borderWidth: 2,
        pointRadius: 4,
        tension: 0.3,
        fill: false,
        borderDash: []
      },
      {
        label: 'Val Dice Loss',
        data: valLoss,
        borderColor: PF.blue,
        borderWidth: 2,
        pointRadius: 4,
        tension: 0.3,
        fill: false,
        borderDash: [5,3]
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#232A3B', font: { size: 11 } } } },
    scales: {
      x: {
        ticks: { color: '#555B6E', font: { size: 11 } },
        grid: { color: PF.line },
        title: { display: true, text: 'Epoch', color: '#232A3B', font: { size: 12 } }
      },
      y: {
        ticks: { color: '#555B6E', font: { size: 11 } },
        grid: { color: PF.line },
        min: 0.24, max: 0.32,
        title: { display: true, text: 'Dice Loss', color: '#232A3B', font: { size: 12 } }
      }
    }
  }
});

// ---- Chart.js: Dice Coefficient ----
const diceCtx = document.getElementById('diceChart').getContext('2d');
// Real training logs, Fold 1 (primary display)
const trainDice = [0.7007, 0.7415, 0.7415, 0.7415, 0.7415];
const valDice   = [0.7420, 0.7420, 0.7420, 0.7420, 0.7420];
new TrackedChart(diceCtx, {
  type: 'line',
