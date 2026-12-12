// @ts-nocheck
 
// Behaviour for the Mirage case study: the hero particles, the product illustrations, the calm-screen simulator,
// the metrics ring and the small scroll-triggered animations. Ported from the original page script (drawing code
// unchanged); animation frames, resize listeners and observers are tracked so they stop when the page unmounts.
export function initMirage() {
  let alive = true
  const rafs = new Set()
  const raf = (f) => { const id = requestAnimationFrame((t) => { rafs.delete(id); if (alive) f(t) }); rafs.add(id); return id }
  const caf = (id) => { cancelAnimationFrame(id); rafs.delete(id) }
  const offs = []
  const on = (ev, fn) => { window.addEventListener(ev, fn); offs.push(() => window.removeEventListener(ev, fn)) }
  const mkIO = (cb, opts) => { const io = new IntersectionObserver(cb, opts); offs.push(() => io.disconnect()); return io }

/* ============ STAT COUNTERS ============ */
function countUp(el,target,suffix){
  let cur=0;const step=Math.ceil(target/55);
  const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur+(suffix||'');if(cur>=target)clearInterval(t);},18);
}
mkIO(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.stat-num[data-target]').forEach(el=>{
      countUp(el,+el.dataset.target,el.dataset.suffix||'');el.removeAttribute('data-target');
    });
  }
},{threshold:.5}).observe(document.querySelector('.stat-strip'));

/* ============ HERO PARTICLES ============ */
(function(){
  const c=document.getElementById('hero-canvas');
  if(!c)return;
  const ctx=c.getContext('2d');
  let W,H,pts=[];
  function resize(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;}
  resize();on('resize',resize);
  for(let i=0;i<80;i++)pts.push({x:Math.random()*3000,y:Math.random()*2000,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.12,r:Math.random()*1.5+.3,a:Math.random()*.6+.1});
  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(30,78,156,${p.a*.4})`;ctx.fill();});
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(30,78,156,${(1-d/120)*.08})`;ctx.stroke();}
    }
    raf(draw);
  }
  draw();
})();

/* ============ PILLS CANVAS ============ */
(function(){
  const c=document.getElementById('pills-canvas');
  if(!c)return;
  // Force parent height then set canvas dimensions
  const parent=c.closest('.scenario-card-art');
  if(parent){parent.style.height='140px';}
  c.width=c.offsetWidth||400;c.height=140;
  const ctx=c.getContext('2d');
  const W=()=>c.width,H=()=>140;
  const pills=[];
  const colors=['#1E4E9C','#E74C3C','#8B1A0F','#A93226','#F0A8A0','#7B241C'];
  for(let i=0;i<14;i++){
    pills.push({
      x:Math.random()*400,y:-20-Math.random()*200,
      vx:(Math.random()-.5)*0.4,vy:0.4+Math.random()*0.5,
      w:22+Math.random()*14,h:10+Math.random()*6,
      rot:Math.random()*Math.PI*2,vrot:(Math.random()-.5)*0.03,
      col:colors[Math.floor(Math.random()*colors.length)],
      opacity:0.7+Math.random()*0.3
    });
  }
  // Ensure canvas has correct width after layout
  setTimeout(()=>{ if(c.offsetWidth>0)c.width=c.offsetWidth; },50);
  let t2=0;
  function drawPills(){
    const w=c.width,h=140;
    // bg gradient: clinical white to soft red
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#FFF5F5');bg.addColorStop(1,'#FFE0DE');
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    // subtle cross/plus symbols
    ctx.strokeStyle='rgba(30,78,156,0.1)';ctx.lineWidth=1;
    for(let x=20;x<w;x+=35)for(let y=20;y<h;y+=35){
      ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x+6,y);ctx.moveTo(x,y-6);ctx.lineTo(x,y+6);ctx.stroke();
    }
    t2+=0.012;
    pills.forEach(p=>{
      p.x+=p.vx+Math.sin(t2+p.y*.02)*.15;
      p.y+=p.vy;
      p.rot+=p.vrot;
      if(p.y>h+30){p.y=-30;p.x=Math.random()*w;}
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=p.opacity;
      // capsule shape
      const rr=p.h/2;
      ctx.beginPath();
      ctx.moveTo(-p.w/2+rr,- p.h/2);
      ctx.lineTo(p.w/2-rr,-p.h/2);
      ctx.arc(p.w/2-rr,0,rr,-Math.PI/2,Math.PI/2);
      ctx.lineTo(-p.w/2+rr,p.h/2);
      ctx.arc(-p.w/2+rr,0,rr,Math.PI/2,Math.PI*1.5);
      ctx.closePath();
      // half/half colouring
      ctx.fillStyle=p.col;ctx.fill();
      ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,0.45)';ctx.fillRect(-p.w/2,-p.h/2,p.w/2,p.h);ctx.restore();
      ctx.strokeStyle='rgba(0,0,0,0.1)';ctx.lineWidth=0.5;ctx.stroke();
      ctx.restore();
    });
    raf(drawPills);
  }
  drawPills();
})();

/* ============ CHEWING COMPETITION CANVAS ============ */
(function(){
  const c=document.getElementById('chew-canvas');
  if(!c)return;
  c.width=c.offsetWidth||400;c.height=140;
  const ctx=c.getContext('2d');
  let t3=0;
  const snacks=[];
  const snackColors=['#E67E22','#D35400','#F39C12','#CA6F1E','#A04000'];
  for(let i=0;i<18;i++){
    snacks.push({
      x:Math.random()*400,y:Math.random()*160,
      vx:(Math.random()-.5)*0.5,vy:(Math.random()-.5)*0.3,
      size:4+Math.random()*8,
      col:snackColors[Math.floor(Math.random()*snackColors.length)],
      shape:Math.floor(Math.random()*3)
    });
  }
  // trophy podium items
  const trophyParts=[
    {x:0.5,y:0.35,label:'1',h:0.55,col:'#F1C40F'},
    {x:0.25,y:0.5,label:'2',h:0.4,col:'#BDC3C7'},
    {x:0.75,y:0.58,label:'3',h:0.32,col:'#CD7F32'},
  ];
  function drawChew(){
    const w=c.width||400,h=140;
    t3+=0.015;
    // bg
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#FFF8F0');bg.addColorStop(1,'#FFE8CC');
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    // draw podium
    trophyParts.forEach(p=>{
      const bw=w*0.16,bh=h*p.h;
      const bx=w*p.x-bw/2,by=h-bh-10;
      // podium block
      ctx.fillStyle=p.col;ctx.globalAlpha=0.85;
      ctx.fillRect(bx,by,bw,bh);
      ctx.globalAlpha=1;
      // rank number
      ctx.fillStyle='rgba(0,0,0,0.5)';ctx.font=`'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(p.label,bx+bw/2,by+bh/2);
      // bouncing snack on top
      const bounce=Math.sin(t3*2+(trophyParts.indexOf(p)))* 4;
      ctx.font=`'Playfair Display', Georgia, serif`;
      ctx.fillText('🍿',bx+bw/2,by-16+bounce);
    });
    // floating snack particles
    snacks.forEach(s=>{
      s.x+=s.vx;s.y+=s.vy+Math.sin(t3+s.x*.02)*.3;
      if(s.x<0)s.x=w;if(s.x>w)s.x=0;if(s.y<0)s.y=h;if(s.y>h)s.y=0;
      ctx.globalAlpha=0.55;ctx.fillStyle=s.col;
      ctx.beginPath();ctx.arc(s.x,s.y,s.size,0,Math.PI*2);ctx.fill();
      ctx.globalAlpha=1;
    });
    // "FASTEST CHEWER" label
    ctx.globalAlpha=0.9;
    ctx.fillStyle='rgba(30,78,156,0.9)';
    const lw=w*0.7,lh=22;
    ctx.fillRect(w/2-lw/2,8,lw,lh);
    ctx.fillStyle='#fff';ctx.font=`bold 11px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif`;
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('FASTEST CHEWERS LEADERBOARD',w/2,8+lh/2);
    ctx.globalAlpha=1;
    raf(drawChew);
  }
  drawChew();
})();

/* ============ MIRAGE ILLUSTRATION ============ */
(function(){
  const c=document.getElementById('mirage-illus');
  if(!c)return;
  const ctx=c.getContext('2d');
  let t=0;
  function init(){c.width=c.offsetWidth||300;c.height=c.offsetHeight||360;}
  init();on('resize',init);
  function draw(){
    const W=c.width,H=c.height;t+=0.005;
    ctx.clearRect(0,0,W,H);
    // night sky gradient
    const sky=ctx.createLinearGradient(0,0,0,H*.6);
    sky.addColorStop(0,'#0a1020');sky.addColorStop(0.5,'#1a2540');sky.addColorStop(1,'#243555');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H*.6);
    // ground
    const ground=ctx.createLinearGradient(0,H*.58,0,H);
    ground.addColorStop(0,'#1a2c1e');ground.addColorStop(1,'#0d1a10');
    ctx.fillStyle=ground;ctx.fillRect(0,H*.58,W,H*.42);
    // horizon glow
    const hg=ctx.createLinearGradient(0,H*.5,0,H*.7);
    hg.addColorStop(0,'rgba(201,168,76,0.15)');hg.addColorStop(1,'transparent');
    ctx.fillStyle=hg;ctx.fillRect(0,H*.5,W,H*.2);
    // stars
    const stars=[{x:.1,y:.08},{x:.2,y:.15},{x:.35,y:.05},{x:.5,y:.12},{x:.65,y:.07},{x:.78,y:.18},{x:.9,y:.1},{x:.15,y:.28},{x:.55,y:.22},{x:.85,y:.25},{x:.4,y:.3},{x:.7,y:.32}];
    stars.forEach((s,i)=>{
      const tw=0.4+0.6*Math.abs(Math.sin(t*1.5+i));
      ctx.beginPath();ctx.arc(W*s.x,H*s.y,1.2,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,255,220,${tw})`;ctx.fill();
    });
    // moving clouds
    for(let i=0;i<3;i++){
      const cx=(W*.1+W*.4*i+(t*18*(i+1))%(W*.9))%W;
      const cy=H*(.25+i*.07);
      ctx.globalAlpha=0.08+i*.02;
      for(let k=0;k<4;k++){
        ctx.beginPath();ctx.arc(cx+k*28,cy+Math.sin(k)*10,22+k*5,0,Math.PI*2);
        ctx.fillStyle='#8AB0C8';ctx.fill();
      }
      ctx.globalAlpha=1;
    }
    // MIRROR FRAME: centred
    const mw=W*.55,mh=H*.75,mx=(W-mw)/2,my=(H-mh)/2;
    // mirror reflection: slightly lighter version of scene
    ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
    ctx.globalAlpha=0.35;
    // reflection bg
    const rsky=ctx.createLinearGradient(0,0,0,H*.6);
    rsky.addColorStop(0,'#0d1828');rsky.addColorStop(1,'#2a3f60');
    ctx.fillStyle=rsky;ctx.fillRect(0,0,W,H*.6);
    ctx.fillStyle='#1f3522';ctx.fillRect(0,H*.58,W,H*.42);
    ctx.globalAlpha=1;
    // abstract morphing visual on mirror: the Mirage state
    const fade=0.55+0.2*Math.sin(t*.8);
    ctx.globalAlpha=fade;
    // layered aurora-like bands inside the mirror
    for(let band=0;band<5;band++){
      const bandY=my+mh*(0.2+band*.14)+Math.sin(t*0.7+band)*mh*.06;
      const bandH=mh*.12;
      const grad=ctx.createLinearGradient(mx,bandY,mx+mw,bandY+bandH);
      const hue=160+band*25+Math.sin(t+band)*15;
      grad.addColorStop(0,`hsla(${hue},40%,55%,0)`);
      grad.addColorStop(0.5,`hsla(${hue},40%,55%,0.18)`);
      grad.addColorStop(1,`hsla(${hue},40%,55%,0)`);
      ctx.fillStyle=grad;
      ctx.beginPath();
      ctx.moveTo(mx,bandY);
      for(let px=0;px<=mw;px+=8){
        const wave=Math.sin((px/mw)*Math.PI*3+t*1.2+band)*bandH*.4;
        ctx.lineTo(mx+px,bandY+wave);
      }
      ctx.lineTo(mx+mw,bandY+bandH);ctx.lineTo(mx,bandY+bandH);ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha=1;
    ctx.restore();
    // mirror glass sheen
    const sheen=ctx.createLinearGradient(mx,my,mx+mw*.4,my+mh*.4);
    sheen.addColorStop(0,'rgba(255,255,255,0.08)');sheen.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=sheen;ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.fill();
    // mirror frame border
    ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.lineWidth=2;
    ctx.strokeRect(mx,my,mw,mh);
    // frame outer bevel
    ctx.strokeStyle='rgba(201,168,76,0.3)';ctx.lineWidth=1;
    ctx.strokeRect(mx-6,my-6,mw+12,mh+12);
    // person silhouette bottom-left: looking at mirror
    const px2=mx-55,py2=my+mh*.15;
    ctx.fillStyle='rgba(10,16,24,0.85)';
    // head
    ctx.beginPath();ctx.arc(px2+20,py2,14,0,Math.PI*2);ctx.fill();
    // torso
    ctx.beginPath();ctx.moveTo(px2+8,py2+13);ctx.lineTo(px2+32,py2+13);ctx.lineTo(px2+28,py2+65);ctx.lineTo(px2+12,py2+65);ctx.closePath();ctx.fill();
    // label
    ctx.fillStyle='rgba(201,168,76,0.7)';ctx.font=`italic 11px 'Playfair Display', Georgia, serif`;
    ctx.textAlign='center';ctx.textBaseline='top';
    ctx.fillText('the zone-out feeling',W/2,my+mh+10);
    raf(draw);
  }
  mkIO(entries=>{if(entries[0].isIntersecting)draw();},{threshold:.2}).observe(c);
})();

/* ============ MIRAGE SIMULATOR ============ */
const simCaptions={
  particles:'Gentle particles drift in slow undulating currents. Low-demand, naturally calming. Let your mind wander.',
  aurora:'Aurora-like colour bands flow and breathe. Organic hues that require no interpretation.',
  ripple:'Concentric ripples expand and fade like water at rest. Meditative, endlessly patient.'
};
let simMode='particles',simRaf=null;
function setMode(m,btn){
  simMode=m;
  document.querySelectorAll('.sbtn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('sim-cap').textContent=simCaptions[m];
  if(simRaf)caf(simRaf);
  launchSim();
}
function launchSim(){
  const c=document.getElementById('mc');if(!c)return;
  const ctx=c.getContext('2d');
  c.width=c.offsetWidth;c.height=240;
  const W=c.width,H=c.height;
  let t=0;

  // PARTICLES: rich flowing network with colour shifts
  const pts=Array.from({length:90},()=>({
    x:Math.random()*W,y:Math.random()*H,
    vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.35,
    r:Math.random()*2.2+.6,
    h:150+Math.random()*120,
    a:Math.random()*.55+.15,
    phase:Math.random()*Math.PI*2
  }));

  // AURORA
  const auroraBands=Array.from({length:6},(_,i)=>({
    yBase:H*(0.15+i*.13),hue:150+i*22,phase:Math.random()*Math.PI*2,
    amp:H*.07,freq:2.5+i*.4,speed:.4+i*.1
  }));

  // RIPPLE
  const ripples=[];
  let rippleTimer=0;
  function addRipple(){ripples.push({x:W*.2+Math.random()*W*.6,y:H*.2+Math.random()*H*.6,r:0,maxR:60+Math.random()*80,a:0.5,speed:0.5+Math.random()*.4});}
  for(let i=0;i<4;i++)addRipple();

  function frame(){
    t+=0.008;
    ctx.clearRect(0,0,W,H);

    if(simMode==='particles'){
      ctx.fillStyle='rgba(6,8,18,0.22)';ctx.fillRect(0,0,W,H);
      // draw connections first
      for(let i=0;i<pts.length;i++){
        for(let j=i+1;j<pts.length;j++){
          const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<90){
            const alpha=(1-d/90)*0.12;
            ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);
            ctx.strokeStyle=`rgba(140,180,220,${alpha})`;ctx.lineWidth=0.8;ctx.stroke();
          }
        }
      }
      pts.forEach(p=>{
        p.x+=p.vx+Math.sin(t*0.8+p.phase+p.y*.008)*.28;
        p.y+=p.vy+Math.cos(t*0.6+p.phase+p.x*.008)*.18;
        if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
        const hShift=p.h+Math.sin(t+p.phase)*25;
        const bright=55+Math.sin(t*.7+p.phase)*15;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`hsla(${hShift},45%,${bright}%,${p.a})`;ctx.fill();
        // soft glow
        if(p.r>1.5){
          const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);
          g.addColorStop(0,`hsla(${hShift},45%,${bright}%,${p.a*.3})`);g.addColorStop(1,'transparent');
          ctx.beginPath();ctx.arc(p.x,p.y,p.r*3,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
        }
      });
    }

    if(simMode==='aurora'){
      // deep dark bg
      ctx.fillStyle='#050d18';ctx.fillRect(0,0,W,H);
      // star layer
      if(!launchSim.stars){launchSim.stars=Array.from({length:60},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*.9+.2,a:Math.random()}));}
      launchSim.stars.forEach(s=>{
        ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,255,220,${s.a*(0.3+0.4*Math.abs(Math.sin(t+s.x)))})`;ctx.fill();
      });
      // aurora bands
      auroraBands.forEach(b=>{
        const hue=b.hue+Math.sin(t*.3+b.phase)*30;
        for(let pass=0;pass<2;pass++){
          ctx.beginPath();
          ctx.moveTo(0,b.yBase);
          for(let x=0;x<=W;x+=6){
            const y=b.yBase+Math.sin((x/W)*Math.PI*b.freq+t*b.speed+b.phase)*b.amp
                    +Math.sin((x/W)*Math.PI*(b.freq+1)+t*(b.speed*.7)+b.phase+1)*b.amp*.4;
            ctx.lineTo(x,y);
          }
          ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();
          const bandH=b.amp*2.5;
          const grad=ctx.createLinearGradient(0,b.yBase-bandH,0,b.yBase+bandH);
          const opacity=pass===0?0.12:0.07;
          grad.addColorStop(0,`hsla(${hue},55%,60%,0)`);
          grad.addColorStop(.4,`hsla(${hue},55%,60%,${opacity})`);
          grad.addColorStop(.6,`hsla(${hue+20},50%,65%,${opacity*.8})`);
          grad.addColorStop(1,`hsla(${hue+20},50%,65%,0)`);
          ctx.fillStyle=grad;ctx.fill();
        }
      });
      // vertical shimmer columns
      for(let col=0;col<5;col++){
        const cx2=W*(0.1+col*.2)+Math.sin(t*.4+col)*W*.04;
        const shimmer=ctx.createLinearGradient(cx2-15,0,cx2+15,0);
        shimmer.addColorStop(0,'transparent');
        shimmer.addColorStop(.5,`rgba(180,230,200,${0.03+0.02*Math.sin(t+col)})`);
        shimmer.addColorStop(1,'transparent');
        ctx.fillStyle=shimmer;ctx.fillRect(cx2-15,0,30,H);
      }
    }

    if(simMode==='ripple'){
      // calm water bg
      const wbg=ctx.createLinearGradient(0,0,0,H);
      wbg.addColorStop(0,'#0a1a25');wbg.addColorStop(1,'#0f2535');
      ctx.fillStyle=wbg;ctx.fillRect(0,0,W,H);
      // subtle horizontal shimmer lines (water surface texture)
      for(let row=0;row<H;row+=4){
        const shimmerA=0.02+0.01*Math.sin(row*.1+t);
        ctx.fillStyle=`rgba(100,160,200,${shimmerA})`;
        ctx.fillRect(0,row,W,1);
      }
      // caustic light patches
      for(let cp=0;cp<6;cp++){
        const cpx=W*(0.1+cp*.16)+Math.sin(t*.5+cp*1.3)*W*.05;
        const cpy=H*(0.3+Math.sin(t*.4+cp*.8)*.2);
        const cg=ctx.createRadialGradient(cpx,cpy,0,cpx,cpy,40+Math.sin(t+cp)*10);
        cg.addColorStop(0,'rgba(100,200,220,0.06)');cg.addColorStop(1,'transparent');
        ctx.beginPath();ctx.arc(cpx,cpy,50,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();
      }
      // ripple rings
      rippleTimer++;
      if(rippleTimer>80){rippleTimer=0;if(ripples.length<8)addRipple();}
      for(let i=ripples.length-1;i>=0;i--){
        const rp=ripples[i];
        rp.r+=rp.speed;rp.a-=0.004;
        if(rp.a<=0){ripples.splice(i,1);continue;}
        for(let ring=0;ring<3;ring++){
          const rr2=rp.r-ring*12;if(rr2<0)continue;
          ctx.beginPath();ctx.arc(rp.x,rp.y,rr2,0,Math.PI*2);
          ctx.strokeStyle=`rgba(120,190,210,${rp.a*(1-ring*.3)})`;
          ctx.lineWidth=1-ring*.25;ctx.stroke();
        }
      }
    }

    simRaf=raf(frame);
  }
  frame();
}
const _sw=document.querySelector('.sim-wrap');if(_sw)mkIO(entries=>{if(entries[0].isIntersecting)launchSim();},{threshold:.3}).observe(_sw);

/* timeline dot JS removed — replaced by parallel Gantt */

/* ============ METRICS RING ============ */
mkIO(entries=>{
  if(entries[0].isIntersecting){
    const c=document.getElementById('metrics-ring');if(!c)return;
    const ctx=c.getContext('2d');
    const segs=[{val:1,color:'#1E4E9C'},{val:3,color:'#5B7DB8'},{val:3,color:'#8A6D12'}];
    const total=7,cx=55,cy=55,r=42,gap=0.06;
    function anim(ts){
      if(!anim.s)anim.s=ts;
      const prog=Math.min((ts-anim.s)/900,1);
      ctx.clearRect(0,0,110,110);
      ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle='rgba(0,0,0,0.06)';ctx.lineWidth=12;ctx.stroke();
      let ang=-Math.PI/2;
      segs.forEach(s=>{
        const sl=(s.val/total)*Math.PI*2*prog;
        ctx.beginPath();ctx.arc(cx,cy,r,ang,ang+sl-gap);
        ctx.strokeStyle=s.color;ctx.lineWidth=12;ctx.lineCap='round';ctx.stroke();
        ang+=sl;
      });
      ctx.fillStyle=`rgba(26,22,20,${prog})`;ctx.font="bold 13px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif";ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('7',cx,cy-7);
      ctx.fillStyle='rgba(26,22,20,0.4)';ctx.font="9px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif";ctx.fillText('metrics',cx,cy+7);
      if(prog<1)raf(anim);
    }
    raf(anim);
  }
},{threshold:0.3}).observe(document.getElementById('metrics-ring'));

/* ============ PARALLEL TIMELINE CLICK ============ */
document.querySelectorAll('.ptl-phase').forEach(ph=>{
  ph.addEventListener('click',()=>{
    document.querySelectorAll('.ptl-phase').forEach(p=>p.style.outline='none');
    ph.style.outline='2px solid rgba(255,255,255,0.7)';
    const detail=document.getElementById('ptl-detail');
    document.getElementById('ptl-phase-label').textContent=ph.dataset.phase;
    document.getElementById('ptl-phase-detail').textContent=ph.dataset.detail;
    detail.style.display='block';
    // Match border colour to phase colour
    const col=ph.style.background;
    detail.style.borderLeftColor=col;
  });
});

/* ============ CONSEQUENCE BARS ANIMATE ============ */
mkIO(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.cq-bar').forEach((bar,i)=>{
      const w=bar.style.width;
      bar.style.width='0%';
      setTimeout(()=>{ bar.style.width=w; }, i*120);
    });
  }
},{threshold:0.3}).observe(document.querySelector('.consequence-list')||document.body);


/* ============ DATA BARS ============ */
mkIO(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.bar-fill[data-width]').forEach(bar=>{
      const w=bar.dataset.width;
      setTimeout(()=>{bar.style.width=w+'%';},100);
    });
  }
},{threshold:0.4}).observe(document.querySelector('.data-bar-wrap')||document.body);

  const sbtnClick = (e) => {
    const b = e.target.closest && e.target.closest('.sbtn')
    if (!b) return
    const m = { 'Particle Drift': 'particles', 'Aurora Flow': 'aurora', 'Water Ripple': 'ripple' }[b.textContent.trim()]
    if (m) setMode(m, b)
  }
  document.addEventListener('click', sbtnClick)
  offs.push(() => document.removeEventListener('click', sbtnClick))
  return () => { alive = false; rafs.forEach((id) => cancelAnimationFrame(id)); offs.forEach((f) => f()) }
}
