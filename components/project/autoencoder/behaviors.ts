          label: 'Dice Coefficient',
          data: [0.41, 0.55, 0.68, 0.742, 0.71, 0.58, 0.38],
          backgroundColor: [PF.grey,PF.grey,PF.grey,PF.blue,PF.grey,PF.grey,PF.grey],
          borderColor:     [PF.grey,PF.grey,PF.grey,PF.blue,PF.grey,PF.grey,PF.grey],
          borderWidth: 1,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color:'#555B6E', font:{size:11} }, grid: { color:'rgba(35,42,59,0.08)' }, title: { display:true, text:'Learning Rate', color:'#232A3B', font:{size:12} } },
          y: { ticks: { color:'#555B6E', font:{size:11} }, grid: { color:'rgba(35,42,59,0.08)' }, min:0, max:1, title: { display:true, text:'Dice Coefficient', color:'#232A3B', font:{size:12} } }
        }
      }
    });
  }
  // Dice animated bars
  animateBars();
}

function animateBars() {
  document.querySelectorAll('.prog-fill').forEach(el => {
    const target = el.style.width;
    el.style.width = '0%';
    raf(() => {
      later(() => { el.style.width = target; }, 200);
    });
  });
}


// ---- flipbook ----

  const tex = (source, block = false) => katex.renderToString(source, { displayMode: block, throwOnError: false })

  const FP_STEPS = [
    {
      title: 'Step 1: Input encoding (64×64×5)',
      color: '#1E4E9C',
      shape: '64 × 64 × 5',
      operation: 'Channel concatenation of load (Fx,Fy) and constraint (PF₀,PF₁,PF₂) arrays',
      detail: 'The 5-channel tensor is constructed by concatenating the 2-channel load array and the 3-channel prescribed fraction array along the channel axis. All values are float32. No normalization is applied at this stage; the load values are already normalized to [−1, 1] during dataset construction.',
      math: 'X = [F_x; F_y; \\text{PF}_0; \\text{PF}_1; \\text{PF}_2] \\in \\mathbb{R}^{64 \\times 64 \\times 5}',
    },
    {
      title: 'Step 2: Encoder Conv-1 + ReLU (64×64×32)',
      color: '#5B7DB8',
      shape: '64 × 64 × 32',
      operation: 'Conv2D(32, 3×3, same, ReLU) · 1,472 parameters',
      detail: 'The first convolutional layer applies 32 learnable 3×3 filters to the input, extracting local spatial features such as load magnitude gradients, sharp boundary conditions, and low-level geometric cues. Same padding preserves the 64×64 spatial dimensions. ReLU introduces non-linearity by zero-ing negative activations.',
      math: 'h_1 = \\text{ReLU}(X * W_1 + b_1)',
    },
    {
      title: 'Step 3: MaxPool-1 (32×32×32)',
      color: '#555B6E',
      shape: '32 × 32 × 32',
      operation: 'MaxPooling2D(2×2) · spatial halving',
      detail: 'Max-pooling selects the maximum activation in each 2×2 spatial window, halving both height and width from 64 to 32. This achieves two things: (1) translational invariance to small spatial shifts in load application, and (2) increasing the effective receptive field of subsequent layers.',
      math: '\\text{Pool}(H)_{i,j} = \\max_{\\Delta i, \\Delta j \\in \\{0,1\\}} H_{2i+\\Delta i,\\; 2j+\\Delta j}',
    },
    {
      title: 'Step 4: Encoder Conv-2 + MaxPool-2 (16×16×64)',
      color: '#5B7DB8',
      shape: '16 × 16 × 64',
      operation: 'Conv2D(64, 3×3, same, ReLU) + MaxPool · 18,496 params',
      detail: 'The second encoder stage doubles the channel count to 64, learning mid-level structural features. At this resolution, each activation covers a 4×4 region of the original input, large enough to capture the shape of support regions and multi-point load distributions. After max-pooling, the spatial resolution is 16×16.',
      math: 'h_3 = \\text{MaxPool}(\\text{ReLU}(h_2 * W_3 + b_3)) \\in \\mathbb{R}^{16 \\times 16 \\times 64}',
    },
    {
      title: 'Step 5: Encoder Conv-3 + Bottleneck (8×8×128)',
      color: '#A8861A',
      shape: '8 × 8 × 128',
      operation: 'Conv2D(128, 3×3, same, ReLU) + MaxPool · 73,856 params → bottleneck',
      detail: 'The deepest encoder layer at 16×16×128, followed by max-pooling to produce the 8×8×128 bottleneck (8,192 activations). Each 8×8 spatial position now covers an 8×8 region of the original domain. The 128-channel depth allows the encoder to express complex high-level concepts like principal stress paths, force flow topology, and material budget allocation.',
      math: 'z = E_\\phi(X) \\in \\mathbb{R}^{8 \\times 8 \\times 128}, \\quad \\text{Compression: } 20480 \\to 8192',
    },
    {
      title: 'Step 6: Decoder ConvT-1 (16×16×128)',
      color: '#2E7D4F',
      shape: '16 × 16 × 128',
      operation: 'Conv2DTranspose(128, 2×2, stride=2, same, ReLU) · 65,664 params',
      detail: 'The first transposed convolution doubles spatial resolution from 8×8 to 16×16. Unlike max-pool unpooling (which simply inserts zeros), ConvTranspose2D learns the optimal upsampling kernel: it inserts learned values in between existing activations and applies a convolution. This allows the decoder to reconstruct spatial detail from the compressed bottleneck.',
      math: 'h_6 = \\text{ReLU}(z \\circledast W_6 + b_6) \\in \\mathbb{R}^{16 \\times 16 \\times 128}',
    },
    {
      title: 'Step 7: Decoder ConvT-2 + ConvT-3 (64×64×32)',
      color: '#2E7D4F',
      shape: '64 × 64 × 32',
      operation: 'Two ConvTranspose2D layers progressively restoring 64×64 resolution',
      detail: 'ConvT-2 restores to 32×32×64 (32,832 params) and ConvT-3 to 64×64×32 (8,224 params). The decoder learns to map the high-level structural encoding back to the spatial topology domain. Channel count decreases (128→64→32) as spatial resolution increases (16→32→64), mirroring the encoder.',
      math: 'h_8 = \\text{ReLU}(\\text{ReLU}(h_6 \\circledast W_7) \\circledast W_8) \\in \\mathbb{R}^{64 \\times 64 \\times 32}',
    },
    {
      title: 'Step 8: Output Conv + Sigmoid (64×64×1)',
      color: '#B3382C',
      shape: '64 × 64 × 1',
      operation: 'Conv2D(1, 3×3, same, sigmoid) · 289 params',
      detail: `A final 1-filter convolution collapses the 32-channel feature map to a single channel. The sigmoid activation maps each pre-activation logit to a probability ${tex(String.raw`\hat{y} \in [0,1]`)}, where ${tex(String.raw`\hat{y} \approx 1`)} indicates predicted solid material and ${tex(String.raw`\hat{y} \approx 0`)} indicates void. At inference, a threshold of 0.5 produces the binary topology.`,
      math: '\\hat{y} = \\sigma(h_8 * W_{\\text{out}} + b_{\\text{out}}) \\in [0,1]^{64 \\times 64}',
    },
    {
      title: 'Step 9: Loss Computation and Backpropagation',
      color: '#8E4FB0',
      shape: 'scalar',
      operation: `Dice Loss ${tex(String.raw`\mathcal{L} = 1 - \text{DSC}(y, \hat{y})`)}, then ${tex(String.raw`\nabla_\theta \mathcal{L}`)} via backpropagation`,
      detail: 'The Dice loss is computed between the predicted map ŷ and ground-truth y. Gradients flow backwards through the entire network: output → ConvT layers → bottleneck → encoder convolutions. The Adam optimizer uses gradient first and second moments to adaptively update all 200,833 parameters. This completes one training step.',
      math: '\\mathcal{L} = 1 - \\frac{2\\sum_{i,j} y_{ij}\\hat{y}_{ij} + \\varepsilon}{\\sum y + \\sum \\hat{y} + \\varepsilon}',
    },
  ];

  let fpCurrent = 0;

  function renderFP() {
    const s = FP_STEPS[fpCurrent];
    const content = document.getElementById('fp-content');
    content.style.opacity = 0;
    later(() => {
      content.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.25rem;">
          <div>
            <div style="font-size:16px; font-weight:600; color:${s.color}; margin-bottom:10px;">${s.title}</div>
            <div style="display:flex; gap:10px; margin-bottom:14px; flex-wrap:wrap;">
              <span style="font-family: 'Hanken Grotesk', system-ui, sans-serif; font-size:11px; background:rgba(30,78,156,0.1); border:1px solid rgba(30,78,156,0.25); padding:3px 10px; border-radius:3px; color:var(--accent2);">Shape: ${s.shape}</span>
            </div>
            <div style="font-size:13px; color:var(--text2); line-height:1.75; margin-bottom:12px;"><strong style="color:var(--text);">Operation:</strong> ${s.operation}</div>
            <div style="font-size:13px; color:var(--text2); line-height:1.75;">${s.detail}</div>
          </div>
          <div style="background:var(--bg4); border:1px solid var(--border); border-left:3px solid ${s.color}; border-radius:0 6px 6px 0; padding:1.25rem; display:flex; flex-direction:column; justify-content:center;">
            <div style="font-size:10px; letter-spacing:0.1em; text-transform:uppercase; color:${s.color}; margin-bottom:8px;">Mathematical form</div>
            <div style="overflow-x:auto; overflow-y:hidden;">${tex(s.math, true)}</div>
          </div>
        </div>
      `;
      content.style.opacity = 1;
    }, 200);

    document.getElementById('fp-step-label').textContent = `Step ${fpCurrent+1} / ${FP_STEPS.length}`;

    // Update dots
    const dots = document.getElementById('fp-dots');
    dots.innerHTML = FP_STEPS.map((_, i) => `<div data-fpgoto="${i}" style="width:${i===fpCurrent?24:8}px; height:8px; border-radius:4px; background:${i===fpCurrent?s.color:'rgba(85,91,110,0.3)'}; transition:all 0.3s; cursor:pointer;"></div>`).join('');
  }

  function fpNext() { fpCurrent = (fpCurrent+1) % FP_STEPS.length; renderFP(); }
  function fpPrev() { fpCurrent = (fpCurrent-1+FP_STEPS.length) % FP_STEPS.length; renderFP(); }
  function fpGoto(n) { fpCurrent = n; renderFP(); }

  later(renderFP, 300);
  
  const onClick = (e) => {
    const t = e.target
    if (!t.closest) return
    const tab = t.closest(".tab-btn")
    if (tab) { const i = [...document.querySelectorAll(".tab-btn")].indexOf(tab); switchTab(TAB_IDS[i], i); return }
    const lb = t.closest(".arch-layer-btn")
    if (lb) { showLayerDetail(lb.dataset.id); return }
    const dot = t.closest("[data-fpgoto]")
    if (dot) { fpGoto(+dot.dataset.fpgoto); return }
    const nav = t.closest("[data-fp]")
