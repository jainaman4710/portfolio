// @ts-nocheck
/* eslint-disable */
// Interactions for the Mirage page. Returns a cleanup function.
export function initMirage() {
  let alive = true
  const listeners = [], observers = [], intervals = []
  const requestAnimationFrame = (f) => (alive ? window.requestAnimationFrame(f) : 0)
  const setInterval = (f, ms) => { const id = window.setInterval(f, ms); intervals.push(id); return id }
  const IntersectionObserver = function (f, o) { const x = new window.IntersectionObserver(f, o); observers.push(x); return x }
  const listen = (type, f) => { window.addEventListener(type, f); listeners.push([type, f]) }

/* SCROLL PROGRESS */
listen('scroll',()=>{
  const h=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('prog').style.width=Math.min(100,window.scrollY/h*100)+'%';
});

/* ACTIVE NAV */
const navLinks=document.querySelectorAll('.nav-links a');
const navObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle('active-link',a.getAttribute('href')==='#'+e.target.id));
    }
  });
},{threshold:0.25});
document.querySelectorAll('section[id]').forEach(s=>navObs.observe(s));

/* STAT COUNTERS */
function countUp(el,target,suffix){
  let cur=0;const step=Math.ceil(target/55);
  const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur+(suffix||'');if(cur>=target)clearInterval(t);},18);
}
new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.stat-num[data-target]').forEach(el=>{
      countUp(el,+el.dataset.target,el.dataset.suffix||'');el.removeAttribute('data-target');
    });
  }
},{threshold:.5}).observe(document.querySelector('.stat-strip'));

/* CONCEPT SCENE */
(function(){
  const c=document.getElementById('mirage-illus');if(!c)return;
  const ctx=c.getContext('2d');let t=0,visible=false,raf=0;
  function init(){c.width=c.offsetWidth||900;c.height=c.offsetHeight||440;}
  init();listen('resize',init);
  function draw(){
    const W=c.width,H=c.height;t+=0.005;
    ctx.clearRect(0,0,W,H);
    const sky=ctx.createLinearGradient(0,0,0,H*.62);
    sky.addColorStop(0,'#0a1020');sky.addColorStop(0.5,'#1a2540');sky.addColorStop(1,'#243555');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H*.62);
    const ground=ctx.createLinearGradient(0,H*.6,0,H);
    ground.addColorStop(0,'#1a2c1e');ground.addColorStop(1,'#0d1a10');
    ctx.fillStyle=ground;ctx.fillRect(0,H*.6,W,H*.4);
    const hg=ctx.createLinearGradient(0,H*.5,0,H*.72);
    hg.addColorStop(0,'rgba(201,168,76,0.15)');hg.addColorStop(1,'transparent');
    ctx.fillStyle=hg;ctx.fillRect(0,H*.5,W,H*.22);
    for(let i=0;i<40;i++){
      const sx=((i*97)%100)/100,sy=((i*53)%55)/100;
      const tw=0.3+0.7*Math.abs(Math.sin(t*1.5+i));
      ctx.beginPath();ctx.arc(W*sx,H*sy,1.1,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,220,${tw})`;ctx.fill();
    }
    for(let i=0;i<4;i++){
      const cx=(W*.1+W*.3*i+(t*18*(i+1))%(W*.9))%W,cy=H*(.2+i*.08);
      ctx.globalAlpha=0.08+i*.02;
      for(let k=0;k<4;k++){ctx.beginPath();ctx.arc(cx+k*28,cy+Math.sin(k)*10,22+k*5,0,Math.PI*2);ctx.fillStyle='#8AB0C8';ctx.fill();}
      ctx.globalAlpha=1;
    }
    const mw=Math.min(W*.2,240),mh=H*.78,mx=W*.68,my=(H-mh)/2;
    ctx.save();ctx.beginPath();ctx.rect(mx,my,mw,mh);ctx.clip();
    ctx.globalAlpha=0.4;
    const rsky=ctx.createLinearGradient(0,0,0,H*.6);rsky.addColorStop(0,'#0d1828');rsky.addColorStop(1,'#2a3f60');
    ctx.fillStyle=rsky;ctx.fillRect(mx,0,mw,H*.62);ctx.fillStyle='#1f3522';ctx.fillRect(mx,H*.6,mw,H*.4);
    ctx.globalAlpha=0.55+0.2*Math.sin(t*.8);
    for(let band=0;band<5;band++){
      const bandY=my+mh*(0.2+band*.14)+Math.sin(t*0.7+band)*mh*.06,bandH=mh*.12;
      const hue=160+band*25+Math.sin(t+band)*15;
      const grad=ctx.createLinearGradient(mx,bandY,mx+mw,bandY+bandH);
      grad.addColorStop(0,`hsla(${hue},40%,55%,0)`);grad.addColorStop(0.5,`hsla(${hue},40%,55%,0.22)`);grad.addColorStop(1,`hsla(${hue},40%,55%,0)`);
      ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(mx,bandY);
      for(let px=0;px<=mw;px+=8){ctx.lineTo(mx+px,bandY+Math.sin((px/mw)*Math.PI*3+t*1.2+band)*bandH*.4);}
      ctx.lineTo(mx+mw,bandY+bandH);ctx.lineTo(mx,bandY+bandH);ctx.closePath();ctx.fill();
    }
    ctx.globalAlpha=1;ctx.restore();
    ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.lineWidth=2;ctx.strokeRect(mx,my,mw,mh);
    ctx.strokeStyle='rgba(201,168,76,0.35)';ctx.lineWidth=1;ctx.strokeRect(mx-6,my-6,mw+12,mh+12);
    ctx.fillStyle='rgba(201,168,76,0.8)';ctx.font="600 13px 'Source Serif 4',serif";
    ctx.textAlign='center';ctx.textBaseline='top';ctx.fillText('the zone-out feeling',mx+mw/2,my+mh+14);
    if(visible)raf=requestAnimationFrame(draw);
  }
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;cancelAnimationFrame(raf);if(visible)draw();},{threshold:.1}).observe(c);
})();

/* SIMULATOR */
let simMode='particles',simRaf=null;
document.querySelectorAll('.sbtn').forEach(b=>b.addEventListener('click',()=>{
  simMode=b.dataset.mode;
  document.querySelectorAll('.sbtn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');launchSim();
}));
function launchSim(){
  if(simRaf)cancelAnimationFrame(simRaf);
  const c=document.getElementById('mc');if(!c)return;
  const ctx=c.getContext('2d');c.width=c.offsetWidth;c.height=c.offsetHeight||340;
  const W=c.width,H=c.height;let t=0;
  const pts=Array.from({length:110},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.35,r:Math.random()*2.2+.6,h:150+Math.random()*120,a:Math.random()*.55+.15,phase:Math.random()*Math.PI*2}));
  const bands=Array.from({length:6},(_,i)=>({yBase:H*(0.15+i*.13),hue:150+i*22,phase:Math.random()*Math.PI*2,amp:H*.07,freq:2.5+i*.4,speed:.4+i*.1}));
  const stars=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*.9+.2,a:Math.random()}));
  const ripples=[];let rt=0;
  function addRipple(){ripples.push({x:W*.2+Math.random()*W*.6,y:H*.2+Math.random()*H*.6,r:0,a:0.5,speed:0.5+Math.random()*.4});}
  for(let i=0;i<4;i++)addRipple();
  function frame(){
    t+=0.008;
    if(simMode==='particles'){
      ctx.fillStyle='rgba(6,8,18,0.22)';ctx.fillRect(0,0,W,H);
      for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
        const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<90){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(140,180,220,${(1-d/90)*0.12})`;ctx.lineWidth=0.8;ctx.stroke();}
      }
      pts.forEach(p=>{
        p.x+=p.vx+Math.sin(t*0.8+p.phase+p.y*.008)*.28;p.y+=p.vy+Math.cos(t*0.6+p.phase+p.x*.008)*.18;
        if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
        const hs=p.h+Math.sin(t+p.phase)*25,br=55+Math.sin(t*.7+p.phase)*15;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`hsla(${hs},45%,${br}%,${p.a})`;ctx.fill();
        if(p.r>1.5){const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);g.addColorStop(0,`hsla(${hs},45%,${br}%,${p.a*.3})`);g.addColorStop(1,'transparent');ctx.beginPath();ctx.arc(p.x,p.y,p.r*3,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();}
      });
    }
    if(simMode==='aurora'){
      ctx.fillStyle='#050d18';ctx.fillRect(0,0,W,H);
      stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,220,${s.a*(0.3+0.4*Math.abs(Math.sin(t+s.x)))})`;ctx.fill();});
      bands.forEach(b=>{
        const hue=b.hue+Math.sin(t*.3+b.phase)*30;
        for(let pass=0;pass<2;pass++){
          ctx.beginPath();ctx.moveTo(0,b.yBase);
          for(let x=0;x<=W;x+=6){ctx.lineTo(x,b.yBase+Math.sin((x/W)*Math.PI*b.freq+t*b.speed+b.phase)*b.amp+Math.sin((x/W)*Math.PI*(b.freq+1)+t*(b.speed*.7)+b.phase+1)*b.amp*.4);}
          ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();
          const bh=b.amp*2.5,grad=ctx.createLinearGradient(0,b.yBase-bh,0,b.yBase+bh),op=pass===0?0.12:0.07;
          grad.addColorStop(0,`hsla(${hue},55%,60%,0)`);grad.addColorStop(.4,`hsla(${hue},55%,60%,${op})`);grad.addColorStop(.6,`hsla(${hue+20},50%,65%,${op*.8})`);grad.addColorStop(1,`hsla(${hue+20},50%,65%,0)`);
          ctx.fillStyle=grad;ctx.fill();
        }
      });
    }
    if(simMode==='ripple'){
      const wbg=ctx.createLinearGradient(0,0,0,H);wbg.addColorStop(0,'#0a1a25');wbg.addColorStop(1,'#0f2535');ctx.fillStyle=wbg;ctx.fillRect(0,0,W,H);
      for(let row=0;row<H;row+=4){ctx.fillStyle=`rgba(100,160,200,${0.02+0.01*Math.sin(row*.1+t)})`;ctx.fillRect(0,row,W,1);}
      for(let cp=0;cp<6;cp++){
        const cpx=W*(0.1+cp*.16)+Math.sin(t*.5+cp*1.3)*W*.05,cpy=H*(0.3+Math.sin(t*.4+cp*.8)*.2);
        const cg=ctx.createRadialGradient(cpx,cpy,0,cpx,cpy,40+Math.sin(t+cp)*10);cg.addColorStop(0,'rgba(100,200,220,0.06)');cg.addColorStop(1,'transparent');
        ctx.beginPath();ctx.arc(cpx,cpy,50,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();
      }
      rt++;if(rt>80){rt=0;if(ripples.length<8)addRipple();}
      for(let i=ripples.length-1;i>=0;i--){
        const rp=ripples[i];rp.r+=rp.speed;rp.a-=0.004;
        if(rp.a<=0){ripples.splice(i,1);continue;}
        for(let ring=0;ring<3;ring++){const rr=rp.r-ring*12;if(rr<0)continue;ctx.beginPath();ctx.arc(rp.x,rp.y,rr,0,Math.PI*2);ctx.strokeStyle=`rgba(120,190,210,${rp.a*(1-ring*.3)})`;ctx.lineWidth=1-ring*.25;ctx.stroke();}
      }
    }
    simRaf=requestAnimationFrame(frame);
  }
  frame();
}
const _sb=document.querySelector('.simband');if(_sb)new IntersectionObserver(entries=>{if(entries[0].isIntersecting)launchSim();else cancelAnimationFrame(simRaf);},{threshold:.3}).observe(_sb);

/* SETTINGS TABS */
document.querySelectorAll('.tab').forEach(tb=>tb.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===tb));
  document.querySelectorAll('.tp').forEach(p=>p.classList.toggle('active',p.dataset.t===tb.dataset.t));
}));

/* STATE WALKTHROUGH (compact) */
(function(){
  const rows=document.querySelectorAll('.sx');if(!rows.length)return;
  const vis=document.getElementById('sm-visual'),per=document.getElementById('sm-person'),hud=document.getElementById('sm-hud'),play=document.getElementById('sm-play');
  let cur=0,timer=null;
  function act(i){
    cur=i;const el=rows[i];
    rows.forEach(s=>s.classList.toggle('active',s===el));
    vis.style.transition=el.dataset.fast?'opacity .15s':'opacity 3s ease';
    vis.style.opacity=el.dataset.o;
    per.classList.toggle('on',el.dataset.p==='1');
    hud.textContent='State 0'+(i+1)+' · '+el.dataset.n;
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}play.textContent='▶ Play sequence';}
  function start(){stop();act(0);play.textContent='■ Stop';timer=setInterval(()=>{if(cur>=rows.length-1){stop();return;}act(cur+1);},4200);}
  rows.forEach((r,i)=>r.addEventListener('click',()=>{stop();act(i);}));
  play.addEventListener('click',()=>{timer?stop():start();});
  act(0);
})();

/* FADE-UP */
const fo=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.07});
document.querySelectorAll('.fade-up').forEach(el=>fo.observe(el));

  return () => {
    alive = false
    intervals.forEach(clearInterval)
    observers.forEach((o) => o.disconnect())
    listeners.forEach(([type, f]) => window.removeEventListener(type, f))
  }
}
