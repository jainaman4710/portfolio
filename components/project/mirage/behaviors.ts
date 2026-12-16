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
