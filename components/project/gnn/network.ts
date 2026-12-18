 
// Interactive hub network for the GNN case study (drawing code unchanged from the original page script).
type Risk='high'|'med'|'low';
type Hub={id:string;bt:number;delay:number;risk:Risk};
type GraphNode=Hub&{x:number;y:number;r:number};
type Edge={s:number;t:number;breach:boolean};

export function initNetwork() {
  const cvEl=document.getElementById('networkCanvas') as HTMLCanvasElement|null;
  const ctxEl=cvEl?.getContext('2d');
  if(!cvEl||!ctxEl)return;
  const cv:HTMLCanvasElement=cvEl,ctx:CanvasRenderingContext2D=ctxEl;
  let W=0,H=0,nodes:GraphNode[]=[],edges:Edge[]=[],hov:number|null=null;

  const topHubs:Hub[]=[
    {id:'IND712311AAA',bt:0.148,delay:3.0,risk:'high'},
    {id:'IND562132AAA',bt:0.175,delay:2.0,risk:'high'},
    {id:'IND000000ACB',bt:0.153,delay:2.0,risk:'high'},
    {id:'IND421302AAG',bt:0.141,delay:2.0,risk:'high'},
    {id:'IND781018AAB',bt:0.104,delay:2.0,risk:'med'},
    {id:'IND110037AAM',bt:0.133,delay:1.55,risk:'med'},
    {id:'IND501359AAE',bt:0.108,delay:1.77,risk:'med'},
    {id:'IND160002AAC',bt:0.134,delay:1.24,risk:'med'},
    {id:'IND131028AAB',bt:0.047,delay:2.0,risk:'med'},
    {id:'IND600056AAB',bt:0.061,delay:1.54,risk:'low'},
  ];

  // Size the backing store for the screen's pixel density; drawing code keeps using CSS pixels
  function fit(){
    const dpr=window.devicePixelRatio||1;
    W=cv.offsetWidth; H=cv.offsetHeight;
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }

  function init(){
    fit();
    nodes=[];edges=[];
    const cx=W/2,cy=H/2;
    // place top hubs near centre
    topHubs.forEach((h,i)=>{
      const a=(i/topHubs.length)*Math.PI*2;
      const r=60+Math.random()*80;
      nodes.push({...h,x:cx+Math.cos(a)*r+(Math.random()-0.5)*40,y:cy+Math.sin(a)*r+(Math.random()-0.5)*40,r:Math.max(h.bt*200+6,7)});
    });
    // add peripheral nodes
    for(let i=0;i<60;i++){
      const a=Math.random()*Math.PI*2,r=140+Math.random()*160;
      const del=1+Math.random()*1.2;
      nodes.push({id:'H'+i,bt:Math.random()*0.025,delay:del,risk:del>2?'med':'low',x:cx+Math.cos(a)*r+(Math.random()-0.5)*60,y:cy+Math.sin(a)*r+(Math.random()-0.5)*60,r:Math.max(Math.random()*8+3,3)});
    }
    // edges from top hubs to others
    nodes.forEach((n,i)=>{
      if(i<10){
        nodes.forEach((_,j)=>{if(j!==i&&Math.random()<(i<4?0.45:0.2))edges.push({s:i,t:j,breach:n.risk==='high'&&Math.random()>0.45});});
      } else if(i<30){
        const c=Math.floor(Math.random()*3)+1;
        for(let k=0;k<c;k++)edges.push({s:i,t:Math.floor(Math.random()*i),breach:false});
      }
    });
    render();
  }

  function clr(risk:Risk){return risk==='high'?'#C0392B':risk==='med'?'#C98A1B':'#2E7D4F';}

  function render(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle='#232A3B';ctx.fillRect(0,0,W,H);
    edges.forEach(e=>{
      const s=nodes[e.s],t=nodes[e.t];
      if(!s||!t)return;
      ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(t.x,t.y);
      ctx.strokeStyle=e.breach?'rgba(192,57,43,0.55)':'rgba(100,116,139,0.2)';
      ctx.lineWidth=e.breach?1.5:0.7;ctx.stroke();
    });
    nodes.forEach((n,i)=>{
      const ih=hov===i;
      const r=ih?n.r*1.35:n.r;
      if(n.bt>0.08){
        ctx.beginPath();ctx.arc(n.x,n.y,r+7,0,Math.PI*2);
        const g=ctx.createRadialGradient(n.x,n.y,r,n.x,n.y,r+9);
        g.addColorStop(0,n.risk==='high'?'rgba(192,57,43,0.25)':'rgba(201,138,27,0.18)');
        g.addColorStop(1,'transparent');
        ctx.fillStyle=g;ctx.fill();
      }
      ctx.beginPath();ctx.arc(n.x,n.y,r,0,Math.PI*2);
      ctx.fillStyle=clr(n.risk);ctx.globalAlpha=0.88;ctx.fill();ctx.globalAlpha=1;
      ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.lineWidth=1;ctx.stroke();
      if(n.bt>0.07||ih){
        ctx.fillStyle='#fff';ctx.font=`10px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign='center';ctx.textBaseline='top';
        ctx.fillText(n.id.slice(3,11)||n.id,n.x,n.y+r+4);
      }
    });
    if(hov!==null){
      const n=nodes[hov];
      const lines=[n.id,`Betweenness: ${n.bt.toFixed(4)}`,`Delay Factor: ${n.delay.toFixed(2)}×`,`Risk: ${n.risk.toUpperCase()}`];
      const pw=168,ph=lines.length*17+14;
      const bx=Math.min(n.x+n.r+10,W-pw-8),by=Math.max(8,Math.min(n.y-ph/2,H-ph-8));
      ctx.fillStyle='rgba(35,42,59,0.97)';ctx.strokeStyle='rgba(46,117,182,0.9)';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.roundRect(bx,by,pw,ph,6);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.font="bold 10px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif";ctx.textAlign='left';ctx.textBaseline='top';
      ctx.fillText(lines[0],bx+9,by+7);
      ctx.fillStyle='rgba(200,215,230,0.85)';ctx.font="9.5px 'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif";
      lines.slice(1).forEach((l,k)=>ctx.fillText(l,bx+9,by+23+k*15));
    }
  }

  const onMove=(e:MouseEvent)=>{
    const rc=cv.getBoundingClientRect(),mx=e.clientX-rc.left,my=e.clientY-rc.top;
    let f:number|null=null;
    nodes.forEach((n,i)=>{if(Math.hypot(n.x-mx,n.y-my)<n.r+4)f=i;});
    if(f!==hov){hov=f;render();}
    cv.style.cursor=f!==null?'pointer':'crosshair';
  };
  cv.addEventListener('mousemove',onMove);
  const onLeave=()=>{hov=null;render();};
  cv.addEventListener('mouseleave',onLeave);
  // Keep the same layout on resize: stretch node positions instead of generating new ones
  const onResize=()=>{
    if(!nodes.length)return;
    const oldW=W,oldH=H;
    fit();
    if(oldW&&oldH)nodes.forEach(n=>{n.x*=W/oldW;n.y*=H/oldH;});
    render();
  };
  window.addEventListener('resize',onResize);
  const t=setTimeout(init,250);
  return ()=>{clearTimeout(t);window.removeEventListener('resize',onResize);cv.removeEventListener('mousemove',onMove);cv.removeEventListener('mouseleave',onLeave)}

}
