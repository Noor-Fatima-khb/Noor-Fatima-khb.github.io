
try{history.scrollRestoration='manual'}catch(e){}if(!/^#(who|p[123])$/.test(location.hash)){if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}scrollTo(0,0);addEventListener('load',()=>scrollTo(0,0))}
(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- device scaling ---------- */
const SafeRO=function(cb){let q=null;const m=new Map();const ro=new ResizeObserver((es,o)=>{es.forEach(e=>m.set(e.target,e));if(q)return;q=requestAnimationFrame(()=>{q=null;const l=[...m.values()];m.clear();cb(l,o)})});return ro};
const ro=new SafeRO(es=>es.forEach(e=>{const d=e.target,s=d.clientWidth/421;d.style.setProperty('--s',s);d.style.height=(880*s)+'px'}));
$$('.device').forEach(d=>ro.observe(d));

/* ---------- lens ---------- */
let lensTarget=0;
function setLens(l){
  document.documentElement.dataset.lens=l;
  $('#lensU').setAttribute('aria-pressed',l==='user');
  $('#lensA').setAttribute('aria-pressed',l==='attacker');
  lensTarget=l==='attacker'?1:0;
}
$('#lensU').onclick=()=>setLens('user');
$('#lensA').onclick=()=>setLens('attacker');
setLens('user');

const SB=(dark)=>`<div class="island"></div><div class="sbar"><span>${dark?'2:14':'9:41'}</span><span class="ic">
<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
<svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.4l1.2-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.6 1.9l1.2 1.3A4.8 4.8 0 0 1 8 5.8zm0 3.4c-.6 0-1.1.2-1.5.6L8 11.5l1.5-1.7c-.4-.4-.9-.6-1.5-.6z"/></svg>
<svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="22" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="9" rx="2" fill="currentColor"/><path d="M24.5 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".5"/></svg>
</span></div><div class="homebar"></div>`;

/* ---------- typed terminal ---------- */
function Term(el,cmd){let q=[],busy=false,t,clk=Date.now();
  const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
  const tag={bad:'[!]',ok:'[+]',warn:'[*]',dim:'[-]'};
  const stamp=()=>{clk+=300+Math.random()*900;const d=new Date(clk);return d.toTimeString().slice(0,8)};
  const PR='<span class="pr"><span class="u">attacker@kali</span>:<span class="h">~</span>$ </span>';
  function curOff(){const c=el.querySelector('.cur');if(c)c.classList.remove('cur')}
  function header(){curOff();const d=document.createElement('div');d.innerHTML=PR;const c=document.createElement('span');d.appendChild(c);el.appendChild(d);
    busy=true;let i=0;d.classList.add('cur');
    (function ty(){c.textContent=cmd.slice(0,i);if(i++<cmd.length){t=setTimeout(ty,reduce?0:18+Math.random()*30)}else{t=setTimeout(next,reduce?0:320)}})()}
  const api={clear(){q=[];clearTimeout(t);busy=false;el.innerHTML='';clk=Date.now();if(cmd)header()},
    push(lines){q.push(...lines);if(!busy)next()}};
  function next(){curOff();
    if(!q.length){busy=false;const d=document.createElement('div');d.className='cur';el.appendChild(d);el.scrollTop=el.scrollHeight;return}
    busy=true;const [txt,cls]=q.shift();const k=cls||'dim';const d=document.createElement('div');d.className='l-'+k;
    d.innerHTML=`<span class="k-ts">${stamp()}</span> <span class="k-tg">${tag[k]||'[-]'}</span> ${esc(txt)}`;
    el.appendChild(d);el.scrollTop=el.scrollHeight;t=setTimeout(next,reduce?0:140+Math.random()*220)}
  if(cmd)api.clear();
  return api}

/* =====================================================
   CASE 01 — OAuth consent
===================================================== */
const P=[
 {id:'profile',grp:'Basic profile',label:'See your name & photo',risk:1,need:true,lock:true,ax:'Profile'},
 {id:'files',grp:'Files',label:'Open files you pick',risk:1,need:true,ax:'Files'},
 {id:'read',grp:'Your email',label:'Read all your emails',risk:3,need:false,ax:'Read mail'},
 {id:'send',grp:'Your email',label:'Send email as you',risk:3,need:false,ax:'Send mail'},
 {id:'del',grp:'Your email',label:'Delete your emails',risk:3,need:false,ax:'Delete mail'},
 {id:'contacts',grp:'Contacts',label:'See all your contacts',risk:2,need:false,ax:'Contacts'}
];
const TOTAL=P.reduce((a,p)=>a+p.risk,0);
const c1={mode:'today',on:{},done:false};
const t1=Term($('#c1term'),'python3 oauth_phish.py --app "PDF Wizard" --scope mail.full');
function c1defaults(){P.forEach(p=>c1.on[p.id]=p.need)}
c1defaults();
const ico={
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
 ppl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.6c2.6.2 4.6 1.9 5.3 5.4"/></svg>',
 file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/></svg>'
};
function exposure(){
  if(c1.mode==='today') return 1;
  return P.reduce((a,p)=>a+(c1.on[p.id]?p.risk:0),0)/TOTAL;
}
function c1Today(){
  return `<div class="view">
  <div class="cs-top">Sign in with your Account</div>
  <div class="cs-body">
    <div class="appico">P</div>
    <div class="cs-h">PDF Wizard wants to access your Account</div>
    <div class="acct"><i>M</i>maya.k@school.edu</div>
    <p class="cs-lead">This will allow PDF Wizard to:</p>
    <ul class="scopes">
      <li>${ico.mail}<span>Read, compose, send, and permanently delete all your email</span></li>
      <li>${ico.ppl}<span>See and download your contacts</span></li>
      <li>${ico.file}<span>See, edit, create and delete files you use with this app</span></li>
    </ul>
    <p class="fine">Make sure you trust PDF Wizard. You may be sharing sensitive info with this site or app. <u>Learn about the risks</u></p>
  </div>
  <div class="cs-btns"><button class="ib" data-a="cancel">Cancel</button><button class="ib pri" data-a="allow">Allow</button></div>
  </div>
  <div class="pin" style="top:120px;left:140px"><span class="dot"></span><span class="bub">Name = disguise. Anyone can call an app "PDF Wizard".</span></div>
  <div class="pin" style="top:625px;left:28px"><span class="dot"></span><span class="bub">↑ That first line hides 3 powers: read, send, delete.</span></div>
  <div class="pin r" style="top:700px;right:30px"><span class="dot"></span><span class="bub">Brightest button = fastest yes.</span></div>`;
}
function c1Redesign(){
  const groups=[...new Set(P.map(p=>p.grp))];
  const n=P.filter(p=>c1.on[p.id]).length;
  const rows=groups.map(g=>{
    const ps=P.filter(p=>p.grp===g);const r=Math.max(...ps.map(p=>p.risk));
    return `<div class="grp"><div class="grp-h"><span>${g}</span><span class="risk r${r}">${r===3?'High risk':r===2?'Medium':'Low risk'}</span></div>
    ${ps.map(p=>`<div class="row ${p.need?'':'mis'}"><div><div class="l">${p.label}</div>${p.need?'':'<div class="why">Doesn\'t match a PDF tool</div>'}</div>
      <button class="tg" role="switch" aria-label="${p.label}" aria-checked="${!!c1.on[p.id]}" data-p="${p.id}" ${p.lock?'disabled':''}></button></div>`).join('')}</div>`}).join('');
  return `<div class="view">
  <div class="cs-top">Sign in with your Account</div>
  <div class="cs-body">
    <div class="rd-app"><div class="appico">P</div><div><b>PDF Wizard</b><div class="who">● Unverified developer · created 3 days ago</div></div></div>
    <div class="purpose">Says it: <b>converts files to PDF</b></div>
    ${rows}
    <div style="height:14px"></div>
  </div>
  <div class="cs-btns"><button class="ib" data-a="cancel">Cancel</button><button class="ib pri" data-a="allow">Allow ${n} permission${n===1?'':'s'}</button></div>
  </div>
  <div class="pin" style="top:120px;left:150px"><span class="dot"></span><span class="bub">A nice name can't hide a 3-day-old developer.</span></div>
  <div class="pin r" style="top:395px;right:20px"><span class="dot"></span><span class="bub">Over-asking is now visible and off by default.</span></div>`;
}
function c1Done(){
  const today=c1.mode==='today';
  const granted=today?P:P.filter(p=>c1.on[p.id]);
  const risky=granted.some(p=>p.risk===3);
  return `<div class="view"><div class="done">
    <div class="check" style="background:${risky?'#ff3b30':'#34c759'}">${risky?'!':'✓'}</div>
    <h4>${risky?'PDF Wizard is connected':'Connected safely'}</h4>
    <p>${today?'Looks normal. Your PDF is ready.':'PDF Wizard can only:'}</p>
    ${today?'':`<ul>${granted.map(p=>`<li>${p.risk===3?'⚠️':'✓'} ${p.label}</li>`).join('')}</ul>`}
    <button class="ib" style="flex:none;padding:12px 28px;margin-top:10px" data-a="back">Back</button>
  </div></div>
  ${today?'<div class="pin" style="top:300px;left:40px"><span class="dot"></span><span class="bub">The user sees success. The attacker sees an inbox.</span></div>':''}`;
}
function c1Render(){
  const s=$('#s1');
  s.innerHTML=SB(false)+(c1.done?c1Done():c1.mode==='today'?c1Today():c1Redesign());
  $$('[data-a]',s).forEach(b=>b.onclick=()=>c1Act(b.dataset.a));
  $$('.tg',s).forEach(b=>b.onclick=()=>{c1.on[b.dataset.p]=!c1.on[b.dataset.p];
    const p=P.find(x=>x.id===b.dataset.p);
    t1.push([[c1.on[p.id]?`scope ${p.ax.toLowerCase()} requested… user ALLOWED`:`scope ${p.ax.toLowerCase()} → switched off`,c1.on[p.id]&&p.risk===3?'bad':'dim']]);
    c1Render()});
  c1Panel();
}
function c1Act(a){
  if(a==='allow'){c1.done=true;t1.clear();
    if(c1.mode==='today'){t1.push([
      ['token granted: mail.full contacts files','bad'],['reading inbox… 2,184 messages'],['search "reset your password" → 14 hits','warn'],
      ['sending from maya.k@school.edu → 212 contacts','bad'],['deleting the security alert emails…'],['account takeover: complete','bad']]);}
    else{t1.push(P.map(p=>c1.on[p.id]?[`${p.ax.toLowerCase()}: granted`,p.risk===3?'bad':'ok']:[`${p.ax.toLowerCase()}: DENIED`,'dim']));
      const hi=P.some(p=>p.risk===3&&c1.on[p.id]);
      t1.push([[hi?'partial foothold. user chose to allow risky access.':'nothing worth stealing. moving on.',hi?'warn':'ok']]);}
  }else if(a==='cancel'){t1.push([['user cancelled. no token.','ok']])}
  else if(a==='back'){c1.done=false;t1.clear();c1Intro()}
  c1Render();
}
function c1Intro(){t1.push(c1.mode==='today'
  ?[['app registered as "PDF Wizard"','dim'],['link posted in class group chat','dim'],['waiting for victim to tap Allow…','warn']]
  :[['same app, same request','dim'],['screen now shows developer age + purpose','dim'],['waiting…','warn']])}
function c1Panel(){
  const e=exposure();const pct=Math.round(e*100);
  const granted=c1.done;
  $('#c1pct').textContent=pct+'%';
  const col=e>.6?'var(--red)':e>.3?'var(--amber)':'var(--green)';
  $('#c1pct').style.color=col;$('#c1bar').style.width=pct+'%';$('#c1bar').style.background=col;
  $('#c1lab').textContent=granted?'Granted to the app':c1.mode==='today'?'At stake if you tap Allow':'Exposure with your choices';
  drawRadar(c1.mode==='today'?Object.fromEntries(P.map(p=>[p.id,1])):c1.on);
}
let radarCur=P.map(()=>0),radarOn={},radarFrom=P.map(()=>0),radarTarget=P.map(()=>0),radarT0=0;
const R3={yaw:-0.62,pitch:0.5,vy:0,drag:null,idle:0,hover:-1,vis:true,run:false,last:0};
function drawRadar(on){
  radarOn=on;radarFrom=radarCur.slice();
  radarTarget=P.map(p=>on[p.id]?(0.32+0.68*p.risk/3):0.05);
  radarT0=performance.now();r3Kick();
}
(function(){
  const svg=$('#radar');if(!svg)return;
  svg.setAttribute('viewBox','0 0 300 280');svg.style.touchAction='pan-y';svg.style.cursor='grab';
  svg.setAttribute('aria-label','3D access map: permissions plotted by sensitivity. Drag to rotate.');
  const io=new IntersectionObserver(es=>{R3.vis=es[0].isIntersecting;if(R3.vis)r3Kick()});io.observe(svg);
  const toLocal=e=>{const b=svg.getBoundingClientRect();return[(e.clientX-b.left)*300/b.width,(e.clientY-b.top)*280/b.height]};
  svg.addEventListener('pointerdown',e=>{R3.drag={x:e.clientX,y:e.clientY,yaw:R3.yaw,pitch:R3.pitch};svg.setPointerCapture(e.pointerId);svg.style.cursor='grabbing';r3Kick()});
  svg.addEventListener('pointermove',e=>{
    if(R3.drag){const b=svg.getBoundingClientRect(),k=Math.PI/b.width*1.4;
      R3.yaw=R3.drag.yaw+(e.clientX-R3.drag.x)*k;
      R3.pitch=Math.max(.12,Math.min(1.25,R3.drag.pitch+(e.clientY-R3.drag.y)*k));
      R3.idle=performance.now();r3Kick();return}
    const[mx,my]=toLocal(e);let best=-1,bd=16*16;
    (R3.pts||[]).forEach((q,i)=>{const d=(q[0]-mx)**2+(q[1]-my)**2;if(d<bd){bd=d;best=i}});
    if(best!==R3.hover){R3.hover=best;r3Kick()}});
  const up=()=>{if(R3.drag){R3.drag=null;R3.idle=performance.now();svg.style.cursor='grab';setTimeout(r3Kick,2300)}};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('pointerleave',()=>{if(R3.hover!==-1){R3.hover=-1;r3Kick()}});
})();
function r3Kick(){if(!R3.run){R3.run=true;R3.last=performance.now();requestAnimationFrame(r3Frame)}}
function r3Frame(ts){
  const svg=$('#radar');const dt=Math.min(64,ts-R3.last);R3.last=ts;
  const k=reduce?1:Math.min(1,(ts-radarT0)/650),ek=1-Math.pow(1-k,3);
  radarCur=radarFrom.map((f,i)=>f+(radarTarget[i]-f)*ek);
  const auto=!reduce&&!R3.drag&&R3.hover<0&&ts-R3.idle>2200;
  if(auto)R3.yaw+=dt*0.00018;
  r3Render(svg);
  R3.run=R3.vis&&(auto||k<1||!!R3.drag);
  if(R3.run)requestAnimationFrame(r3Frame);
}
function r3Render(svg){
  const n=P.length,S=92,cx=150,cy=150,D=4.2;
  const cyw=Math.cos(R3.yaw),syw=Math.sin(R3.yaw),cp=Math.cos(R3.pitch),sp=Math.sin(R3.pitch);
  // world: x right, y up, z toward viewer. returns [sx,sy,depth]
  const pr=(x,y,z)=>{const x1=x*cyw-z*syw,z1=x*syw+z*cyw;const y2=y*cp-z1*sp,z2=y*sp+z1*cp;const f=D/(D-z2);return[cx+x1*S*f,cy-y2*S*f,z2]};
  const P2=(a)=>a.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ');
  const ang=i=>-Math.PI/2+i*2*Math.PI/n;
  const F='font-family="SF Mono,Menlo,Consolas,monospace"',FS='font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Inter,sans-serif"';
  let g='<defs><radialGradient id="r3fl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1b1e26"/><stop offset="1" stop-color="#121318" stop-opacity="0"/></radialGradient></defs>';
  // floor disc + square grid
  const disc=[];for(let i=0;i<=48;i++){const a=i/48*2*Math.PI;disc.push(pr(Math.cos(a)*1.12,0,Math.sin(a)*1.12))}
  g+=`<polygon points="${P2(disc)}" fill="url(#r3fl)"/>`;
  for(let v=-1;v<=1.001;v+=.25){const s=Math.sqrt(Math.max(0,1.12*1.12-v*v));
    const a=pr(v,0,-s),b=pr(v,0,s),c=pr(-s,0,v),d=pr(s,0,v);
    g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1d2028" stroke-width=".7"/><line x1="${c[0]}" y1="${c[1]}" x2="${d[0]}" y2="${d[1]}" stroke="#1d2028" stroke-width=".7"/>`}
  // sensitivity rings
  [.33,.66,1].forEach((l,j)=>{const ring=P.map((_,i)=>pr(Math.cos(ang(i))*l,0,Math.sin(ang(i))*l));
    g+=`<polygon points="${P2(ring)}" fill="none" stroke="${j===2?'#3a3e49':'#2b2e36'}" stroke-width="${j===2?1:.8}"/>`});
  // spokes
  P.forEach((p,i)=>{const a=pr(0,0,0),b=pr(Math.cos(ang(i)),0,Math.sin(ang(i)));
    g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#2b2e36" stroke-dasharray="2 3"/>`});
  // world axes with ticks
  const AX=[[[1.3,0,0],'X','#ff7b7b'],[[0,1.15,0],'Y','#5fd068'],[[0,0,1.3],'Z','#6aa8ff']];
  AX.forEach(([e,l,c])=>{const o=pr(0,0,0),t=pr(...e);
    g+=`<line x1="${o[0]}" y1="${o[1]}" x2="${t[0]}" y2="${t[1]}" stroke="${c}" stroke-opacity=".55" stroke-width="1"/>`;
    [.5,1].forEach(v=>{const q=pr(e[0]?v:0,e[1]?v:0,e[2]?v:0);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="1.4" fill="${c}" fill-opacity=".7"/><text x="${q[0]+4}" y="${q[1]-3}" ${F} font-size="7" fill="${c}" fill-opacity=".6">${v.toFixed(1)}</text>`});
    g+=`<text x="${t[0]+3}" y="${t[1]+3}" ${F} font-size="8.5" font-weight="700" fill="${c}">${l}</text>`});
  // 3D data: vertex i at radius r, height r
  const V=radarCur.map((r,i)=>[Math.cos(ang(i))*r,r*.95,Math.sin(ang(i))*r]);
  const hot=P.some(p=>radarOn[p.id]&&p.risk===3);const c=hot?'#ff6b6b':'#5fd068';
  const O=[0,0,0],items=[];
  // tent faces (apex at origin) and outer walls down to floor
  for(let i=0;i<n;i++){const j=(i+1)%n,a=V[i],b=V[j];
        [[[O,a,b],.16],[[a,b,[b[0],0,b[2]],[a[0],0,a[2]]],.07]].forEach(([poly,op])=>{
      const pp=poly.map(v=>pr(...v));items.push({z:pp.reduce((s,q)=>s+q[2],0)/pp.length,s:`<polygon points="${P2(pp)}" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-opacity="${op*2.4}" stroke-width=".6" stroke-linejoin="round"/>`})})}
  items.sort((x,y)=>x.z-y.z).forEach(it=>g+=it.s);
  // drop lines + floor footprint
  const foot=V.map(v=>pr(v[0],0,v[2]));
  g+=`<polygon points="${P2(foot)}" fill="none" stroke="${c}" stroke-opacity=".35" stroke-dasharray="3 2"/>`;
  const top=V.map(v=>pr(...v));
  g+=`<polygon points="${P2(top)}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
  V.forEach((v,i)=>{g+=`<line x1="${top[i][0]}" y1="${top[i][1]}" x2="${foot[i][0]}" y2="${foot[i][1]}" stroke="${c}" stroke-opacity=".45" stroke-width=".8"/>`});
  // labels at spoke ends, depth-faded
  P.forEach((p,i)=>{const q=pr(Math.cos(ang(i))*1.24,0,Math.sin(ang(i))*1.24);const fade=.55+.45*Math.max(0,Math.min(1,(q[2]+1.2)/2.4));
    g+=`<text x="${q[0]}" y="${q[1]+4}" text-anchor="middle" ${FS} font-size="10.5" font-weight="500" fill="${radarOn[p.id]&&p.risk===3?'#ff7b7b':'#a9adb8'}" fill-opacity="${fade.toFixed(2)}">${p.ax}</text>`});
  // vertices (back to front)
  const order=top.map((q,i)=>i).sort((a,b)=>top[a][2]-top[b][2]);
  let sel=R3.hover>=0?R3.hover:radarCur.reduce((m,r,i)=>r>radarCur[m]+1e-6?i:m,0);
  order.forEach(i=>{const q=top[i];g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${i===sel?4.2:3}" fill="#121318" stroke="${c}" stroke-width="1.6"/>`});
  R3.pts=top;
  // coordinate tag for selected vertex
  if(radarCur[sel]>.06){const q=top[sel],v=V[sel],right=q[0]<190,tx=right?q[0]+10:q[0]-10,ty=Math.max(14,q[1]-16);
    const t1=P[sel].ax.toUpperCase(),t2=`x ${v[0].toFixed(2)}  y ${v[1].toFixed(2)}  z ${v[2].toFixed(2)}`;
    const w=Math.max(t1.length*5.6,t2.length*4.75)+12,bx=right?tx:tx-w;
    g+=`<line x1="${q[0]}" y1="${q[1]}" x2="${right?bx:bx+w}" y2="${ty+9}" stroke="${c}" stroke-opacity=".6" stroke-width=".8"/>`;
    g+=`<rect x="${bx}" y="${ty-4}" width="${w}" height="26" rx="3" fill="#0b0c10" fill-opacity=".92" stroke="${c}" stroke-opacity=".5"/>`;
    g+=`<text x="${bx+6}" y="${ty+6}" ${F} font-size="7.5" font-weight="700" fill="${c}" letter-spacing=".06em">${t1}</text>`;
    g+=`<text x="${bx+6}" y="${ty+17}" ${F} font-size="7.5" fill="#c9ccd4">${t2}</text>`}
  // HUD: rotation readout + mini gizmo
  const deg=r=>((r*180/Math.PI)%360+360)%360;
  g+=`<text x="10" y="14" ${F} font-size="7.5" fill="#6b707c" letter-spacing=".06em">YAW ${deg(R3.yaw).toFixed(1).padStart(5,'0')}°  PITCH ${deg(R3.pitch).toFixed(1)}°</text>`;
  g+=`<text x="290" y="14" text-anchor="end" ${F} font-size="7.5" fill="#6b707c" letter-spacing=".06em">${R3.drag?'ORBIT':reduce?'DRAG TO ROTATE':'AUTO · DRAG'}</text>`;
  const gx=24,gy=258,gs=13;
  AX.forEach(([e,l,col])=>{const x1=e[0]*cyw-e[2]*syw,z1=e[0]*syw+e[2]*cyw,y2=e[1]*cp-z1*sp;const m=Math.hypot(...e);
    const ex=gx+x1/m*gs,ey=gy-y2/m*gs;g+=`<line x1="${gx}" y1="${gy}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="1.4"/><text x="${ex+(ex-gx)*.3-2}" y="${ey+(ey-gy)*.3+3}" ${F} font-size="7" fill="${col}">${l.toLowerCase()}</text>`});
  svg.innerHTML=g;
}
$$('[data-c1]').forEach(b=>b.onclick=()=>{c1.mode=b.dataset.c1;c1.done=false;c1defaults();
  $$('[data-c1]').forEach(x=>x.setAttribute('aria-pressed',x===b));t1.clear();c1Intro();c1Render()});
$('#c1reset').onclick=()=>{c1.done=false;c1defaults();t1.clear();c1Intro();c1Render()};
c1Intro();c1Render();

/* =====================================================
   CASE 02 — MFA fatigue
===================================================== */
const c2={mode:'today',run:false,n:0,live:[],code:0,it:false,entry:'',out:null,timer:null,id:0};
const t2=Term($('#c2term'),'./mfa_flood.sh --user contractor@corp --interval 1s');
const shield='<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/></svg>';
const chat='<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.6 1.4 4.9 3.6 6.5L5 22l4.3-2.3c.9.2 1.8.3 2.7.3 5.5 0 10-3.8 10-8.5S17.5 3 12 3z"/></svg>';
function c2Reset(){clearInterval(c2.timer);Object.assign(c2,{run:false,n:0,live:[],it:false,entry:'',out:null,code:10+Math.floor(Math.random()*89)});t2.clear();
  t2.push([['password bought from a leak: valid','dim'],['MFA: push notification','dim'],['ready. start the attack on the phone.','warn']]);c2Render()}
function c2Start(){if(c2.run)return;c2Reset();c2.run=true;t2.clear();t2.push([['signing in as contractor…'],['push #1 sent','bad']]);c2.timer=setInterval(c2Tick,reduce?400:900);c2Tick();c2Render()}
function c2Tick(){
  c2.n++;c2.live.unshift(++c2.id);
  if(c2.mode==='today'){
    if(c2.n>1)t2.push([[`denied or ignored. push #${c2.n} sent`,'bad']]);
    if(c2.n===6&&!c2.it){c2.it=true;t2.push([['messaging victim as "IT Support"…','warn']])}
  }else{
    if(c2.n===4){t2.push([['push throttled: account in protect mode','ok']])}
    else if(c2.n<4&&c2.n>1)t2.push([[`push #${c2.n} sent (batched on phone)`,'bad']]);
    if(c2.n===5&&!c2.it){c2.it=true;t2.push([[`messaging victim: "the code is ${c2.code}"`,'warn']])}
  }
  if(c2.n>=22){clearInterval(c2.timer);t2.push([['attacker will just keep trying…','warn']])}
  c2Render();
}
function c2End(o){c2.out=o;c2.run=false;clearInterval(c2.timer);
  const L={breach:[['APPROVED. session opened.','bad'],['internal chat, wiki, admin tools: reachable','bad'],['posting "I am in" to company chat…','bad']],
   blocked:[['request denied by user + reported','ok'],['password invalidated. session dead.','ok'],['attack over.','ok']],
   held:[['code accepted… sign-in HELD for review','warn'],['new device + 12 attempts = high risk','warn'],['security team calling the real user…','ok']]};
  t2.push(L[o]);c2Render()}
function c2Idle(){
  const cap=t=>`<div class="idle-cap">${t}</div>`;
  const card=c2.mode==='today'
    ?cap('Every attempt sends this:')+`<div class="nt idle-pv"><div class="ai" style="background:#6b3a55">${shield}</div><div><div class="top">Sign-in request<span>now</span></div><div class="bd">Are you trying to sign in?</div><div class="acts"><button class="ap" tabindex="-1">Approve</button><button tabindex="-1">Deny</button></div></div></div><div class="idle-note">Same card, every time. Approving is the only way to make it stop.</div>`
    :cap('Every attempt lands here:')+`<div class="banner">Your IT team will never ask you to approve a sign-in.</div><div class="big idle-pv"><div class="hd"><div class="ai" style="width:38px;height:38px;border-radius:9px;display:grid;place-items:center;background:#ff3b30">${shield}</div><div><b>Sign-in attempt</b><div style="font-size:13px;opacity:.7">Windows PC · ~900 km away</div></div></div><div class="ent">Enter the number shown on your sign-in screen</div><div class="dg"><span></span><span></span></div><button class="notme" tabindex="-1">This wasn't me</button></div><div class="idle-note">No Approve button. You need the code from the real sign-in screen.</div>`;
  return `<div class="idle">${card}<button class="idle-run" data-run>▶ Start the attack</button></div>`;
}
function c2Lock(){
  const now=new Date();const d=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  let notes='';
  if(c2.mode==='today'){
    const vis=c2.live.slice(0,c2.it?4:5);
    if(c2.it)notes+=`<div class="nt"><div class="ai" style="background:#34c759">${chat}</div><div><div class="top">IT Support<span>now</span></div><div class="bd">Hi, IT here. We see errors on your account. Approve the sign-in and the alerts will stop.</div></div></div>`;
    notes+=vis.map(id=>`<div class="nt"><div class="ai" style="background:#6b3a55">${shield}</div><div><div class="top">Sign-in request<span>now</span></div><div class="bd">Are you trying to sign in?</div>
      <div class="acts"><button class="ap" data-ap="${id}">Approve</button><button data-dn="${id}">Deny</button></div></div></div>`).join('');
    if(c2.live.length>vis.length)notes+=`<div class="more">+ ${c2.live.length-vis.length} more</div>`;
  }else if(c2.n>0){
    notes+=`<div class="banner">Your IT team will never ask you to approve a sign-in.</div>`;
    if(c2.it)notes+=`<div class="nt"><div class="ai" style="background:#34c759">${chat}</div><div><div class="top">IT Support<span>now</span></div><div class="bd">Hi, IT here. Approve it so the alerts stop. The code is ${c2.code}.</div></div></div>`;
    const digits=[0,1].map(i=>`<span>${c2.entry[i]||''}</span>`).join('');
    notes+=`<div class="big"><div class="hd"><div class="ai" style="width:38px;height:38px;border-radius:9px;display:grid;place-items:center;background:#ff3b30">${shield}</div><div><b>${c2.n} sign-in attempt${c2.n>1?'s':''}</b><div style="font-size:13px;opacity:.75">in the last ${Math.max(1,Math.ceil(c2.n*0.9))} min</div></div></div>
      ${c2.n>=3?'<span class="atk-chip">Looks like an attack</span>':''}
      <div class="kv"><span>Device</span><span>Windows PC · never seen</span><span>Where</span><span>~900 km from you</span></div>
      <div class="ent">Enter the number shown on your sign-in screen</div>
      <div class="dg">${digits}</div>
      <div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-k="${k}">${k}</button>`).join('')}</div>
      <button class="notme" data-nm>This wasn't me</button></div>`;
  }
  const pins=c2.mode==='today'
    ?`<div class="pin" style="top:250px;left:30px"><span class="dot"></span><span class="bub">Every prompt looks identical. Approve = make it stop.</span></div>
      <div class="pin r" style="top:120px;right:24px"><span class="dot"></span><span class="bub">2 a.m. + flood + fake IT = pressure.</span></div>`
    :`<div class="pin" style="top:380px;left:24px"><span class="dot"></span><span class="bub">No code on my screen. Nothing to approve.</span></div>`;
  const outs={breach:['!','Signed in','You approved it. The prompts stopped… because the attacker is in.'],
    blocked:['✓','Attack blocked','Password reset sent. Security team notified. Prompts stopped.'],
    held:['II','Sign-in held','New device + many attempts. Security will call you before anything opens.']};
  const o=c2.out?`<div class="out ${c2.out}"><div class="o-ic">${outs[c2.out][0]}</div><h4>${outs[c2.out][1]}</h4><p>${outs[c2.out][2]}</p><button class="ib" style="flex:none;padding:12px 26px;color:#111" data-again>Try again</button></div>`:'';
  return `<div class="view lock"><div class="clock"><div class="d">${d}</div><div class="t">2:14</div></div><div class="notes">${notes||(c2.out?'':c2Idle())}</div></div>${pins}${o}`;
}
function c2Render(){
  const s=$('#s2');s.innerHTML=SB(true)+c2Lock();
  $$('[data-ap]',s).forEach(b=>b.onclick=()=>c2End('breach'));
  $$('[data-dn]',s).forEach(b=>b.onclick=()=>{c2.live=c2.live.filter(x=>x!=b.dataset.dn);c2Render()});
  $$('[data-k]',s).forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(k==='⌫')c2.entry=c2.entry.slice(0,-1);else if(c2.entry.length<2)c2.entry+=k;
    if(c2.entry.length===2){const v=+c2.entry;c2Render();setTimeout(()=>c2End(v===c2.code?'held':'blocked'),350);return}
    c2Render()});
  const nm=$('[data-nm]',s);if(nm)nm.onclick=()=>c2End('blocked');
  const ag=$('[data-again]',s);if(ag)ag.onclick=c2Reset;
  const rn=$('[data-run]',s);if(rn)rn.onclick=c2Start;
  // panel
  const shown=c2.mode==='today'?c2.live.length:Math.min(c2.n,1);
  $('#c2pct').textContent=c2.mode==='today'?shown:c2.n;
  $('#c2lab').textContent=c2.mode==='today'?'Pressure on the user':'Attempts, batched into';
  $('#c2sub').textContent=c2.mode==='today'?'prompts on screen':(c2.n?'1 card on screen':'no attempts yet');
  const pr=c2.mode==='today'?Math.min(1,shown/10):Math.min(1,c2.n/30);
  const col=pr>.6?'var(--red)':pr>.3?'var(--amber)':'var(--green)';
  $('#c2bar').style.width=(pr*100)+'%';$('#c2bar').style.background=col;$('#c2pct').style.color=c2.n?col:'var(--ink)';
  $('#c2ticks').innerHTML=Array.from({length:c2.n},(_,i)=>`<i class="${c2.mode==='redesign'&&i>=3?'blk':''}"></i>`).join('');
  $('#c2code').innerHTML=c2.mode==='redesign'&&c2.run?`<span class="mono" style="color:var(--dim)">Sign-in screen shows</span><b>${c2.code}</b><span class="mono" style="color:var(--dim)">victim can't see this</span>`
    :`<span class="mono" style="color:var(--dim)">${c2.run?'Waiting for the victim to tap Approve…':c2.out?'Run finished':'Idle'}</span>`;
  
}
$$('[data-c2]').forEach(b=>b.onclick=()=>{c2.mode=b.dataset.c2;$$('[data-c2]').forEach(x=>x.setAttribute('aria-pressed',x===b));c2Reset()});
$('#c2reset').onclick=c2Reset;
c2Reset();

/* =====================================================
   THREAT LAB
===================================================== */
const R=[
 {k:'Login page',ui:`<div style="font-size:13px;color:#8a8a8e">You clicked a link in an email</div><div class="url">https://accounts.google.com.<b>secure-login.co</b>/signin</div>`,a:'trap',w:'The real domain is the last part: secure-login.co. Everything before it is decoration.'},
 {k:'Text message',ui:`<div class="sms-from">+1 (628) 555-0193</div><div class="sms">USPS: Your package is held. Pay the $1.99 redelivery fee within 12h: usps-redeliver.top</div>`,a:'trap',w:'Tiny fee, short deadline, odd domain. Urgency is the tell.'},
 {k:'Sign-in prompt',ui:`<div style="font-weight:600">You're signing in on your laptop right now.</div><div>Phone shows: <b>Enter 38</b>. Your laptop screen shows <b>38</b>.</div>`,a:'legit',w:'You started it, and the numbers match. This is the system working.'},
 {k:'App permission',ui:`<div style="font-weight:600">"Calendar Sync" is asking to:</div><div>✓ See your calendar events</div><div style="font-size:13px;color:#8a8a8e">Verified developer · 4 years old</div>`,a:'legit',w:'The access matches the purpose. Proportional asks are fine.'},
 {k:'Direct message',ui:`<div class="sms-from">IT Helpdesk (new contact)</div><div class="sms">Hey! We're fixing a sync bug. You'll get a sign-in prompt, just hit Approve 👍</div>`,a:'trap',w:'Real IT never asks you to approve a prompt. This is exactly the Uber playbook.'},
 {k:'Password manager',ui:`<div style="font-weight:600">You're on what looks like your bank's login.</div><div>Your password manager <b>won't autofill</b> here.</div>`,a:'trap',w:'Password managers match the exact domain. If it won\'t fill, the site isn\'t what it claims.'}
];
const L={i:0,score:0,res:[],ans:null};
function labRender(){
  const el=$('#spec');if(!el)return;
  if(L.i>=R.length){
    const rank=L.score>=6?'Lead detective':L.score>=4?'Investigator':'Rookie analyst';
    el.innerHTML=`<p class="mono"><span>Result</span><span>${L.score}/6</span></p>
    <div style="display:grid;gap:10px;place-content:center;text-align:center;min-height:260px">
      <div class="pct" style="color:var(--acc)">${L.score}/6</div><div style="font-family:var(--f-display);font-size:1.4rem">${rank}</div>
      <p style="color:var(--dim)">Every trap here exploits a screen, not a bug.</p></div>
    <div class="dots">${L.res.map(r=>`<i class="${r?'ok':'bad'}"></i>`).join('')}</div>
    <button class="btn go" id="lagain">Play again</button>`;
    $('#lagain').onclick=()=>{Object.assign(L,{i:0,score:0,res:[],ans:null});labRender()};
    $('#lsc').textContent=L.score;$('#lrd').textContent='6/6';return}
  const r=R[L.i];
  el.innerHTML=`<p class="mono"><span>Specimen ${L.i+1} · ${r.k}</span><span>${L.ans?'':'Legit or trap?'}</span></p>
   <div class="spec-ui">${r.ui}</div>
   <div class="verdict">${L.ans?`<button class="btn go" id="lnext" style="flex:1">${L.i===R.length-1?'See result':'Next →'}</button>`:
     `<button class="btn l" data-v="legit">Legit</button><button class="btn t" data-v="trap">Trap</button>`}</div>
   <p class="reveal">${L.ans?`<b class="${L.ans===r.a?'ok':'bad'}">${L.ans===r.a?'Correct.':'Not quite.'}</b> ${r.w}`:''}</p>
   <div class="dots">${R.map((_,j)=>`<i class="${j<L.res.length?(L.res[j]?'ok':'bad'):j===L.i?'now':''}"></i>`).join('')}</div>`;
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{L.ans=b.dataset.v;const ok=L.ans===r.a;L.res.push(ok);if(ok)L.score++;labRender()});
  const nx=$('#lnext');if(nx)nx.onclick=()=>{L.i++;L.ans=null;labRender()};
  $('#lsc').textContent=L.score;$('#lrd').textContent=(L.i+1)+'/6';
}
labRender();


/* mobile menu */
const burger=$('#burger'),mm=$('#mmenu');
function setMenu(o){mm.hidden=!o;burger.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('menu-open',o)}
burger.onclick=()=>setMenu(mm.hidden);
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>900)setMenu(false)});

/* =====================================================
   WHO AM I page
===================================================== */
const who=$('#who');let lastFocus=null;
function syncLensBtns(){const a=document.documentElement.dataset.lens==='attacker';
  $$('.lu').forEach(b=>b.setAttribute('aria-pressed',!a));$$('.la').forEach(b=>b.setAttribute('aria-pressed',a))}
$$('.lu').forEach(b=>b.onclick=()=>{setLens('user');syncLensBtns()});
$$('.la').forEach(b=>b.onclick=()=>{setLens('attacker');syncLensBtns()});
$('#lensU').addEventListener('click',syncLensBtns);$('#lensA').addEventListener('click',syncLensBtns);
function openWho(){if(!who.hidden)return;lastFocus=document.activeElement;who.hidden=false;who.scrollTop=0;document.body.style.overflow='hidden';syncLensBtns();$('#whoClose').focus();if(window.__skWake)setTimeout(window.__skWake,50)}
function closeWho(){if(who.hidden)return;who.hidden=true;document.body.style.overflow='';
  if(location.hash==='#who'){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}}
  const t=$('#about');if(t)t.scrollIntoView({block:'start'});if(lastFocus&&lastFocus.focus)lastFocus.focus()}
$$('a[href="#who"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();try{history.pushState(null,'','#who')}catch(_){}openWho()}));
addEventListener('hashchange',()=>location.hash==='#who'?openWho():closeWho());
addEventListener('popstate',()=>location.hash==='#who'?openWho():closeWho());
$('#whoClose').onclick=closeWho;$('#whoBack').onclick=closeWho;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!who.hidden)closeWho()});
if(location.hash==='#who')openWho();

/* sketch reveal */
$$('[data-draw]').forEach(r=>r.addEventListener('input',()=>$('#'+r.dataset.draw).style.setProperty('--p',r.value+'%')));


/* sketch particles — grid of tiles */
(function(){
  const tiles=$$('.skt.pts');if(!tiles.length)return;
  const pi=$$('.skt.paper-t img'),srcs=[pi[0].src,pi[2].src,pi[1].src],N=1500,CH=300;
  function load(src){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.src=src})}
  function sample(im){
    const w=200,h=Math.round(w*im.naturalHeight/im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
    const s2=document.createElement('canvas');s2.width=Math.ceil(w/10);s2.height=Math.ceil(h/10);const sx=s2.getContext('2d',{willReadFrequently:true});
    sx.drawImage(im,0,0,s2.width,s2.height);const bd=sx.getImageData(0,0,s2.width,s2.height).data;
    const L=new Float32Array(w*h),hist=[];for(let i=0;i<w*h;i++){L[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];if(i%7===0)hist.push(L[i])}
    hist.sort((a,b)=>a-b);const paper=hist[Math.floor(hist.length*.9)],cand=[];
    for(let y=2;y<h-2;y++)for(let xx=2;xx<w-2;xx++){const i=y*w+xx,bi=(Math.min(s2.height-1,y/10|0)*s2.width+Math.min(s2.width-1,xx/10|0))*4;
      const bg=.3*bd[bi]+.59*bd[bi+1]+.11*bd[bi+2],loc=bg-L[i],glob=paper-L[i];if(bg<paper-70&&loc<12)continue;
      const sc=Math.max(loc,0)+.35*Math.max(glob,0);if(sc>26)cand.push([xx/w,y/h,Math.min(1,sc/110)])}
    const pts=[];for(let k=0;k<N;k++){const q=cand[(Math.random()*cand.length)|0];pts.push({x:q[0]+(Math.random()-.5)/w,y:q[1]+(Math.random()-.5)/h,d:q[2]})}
    const left=pts.slice(0,CH).map((p,i)=>i),ch=[left.pop()];
    while(left.length){const a=pts[ch[ch.length-1]];let bi=0,bb=1e9;for(let j=0;j<left.length;j++){const b=pts[left[j]],dd=(a.x-b.x)**2+(a.y-b.y)**2;if(dd<bb){bb=dd;bi=j}}ch.push(left.splice(bi,1)[0])}
    return {pts,ar:im.naturalWidth/im.naturalHeight,chain:ch};
  }
  function Tile(el,S,mode){
    const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');let W=0,H=0,vis=false,run=false,ry=0,rx=0,uy=0,drag=null,mouse=null,t0=performance.now(),scat=mode==='scatter';
    const P=[];function sph(){const u=Math.random()*2-1,t=Math.random()*Math.PI*2,r=Math.min(W||300,H||375)*(.3+Math.random()*.2),q=Math.sqrt(1-u*u);return[Math.cos(t)*q*r,u*r,Math.sin(t)*q*r]}
    function size(){const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    size();for(let i=0;i<N;i++){const s=sph();P.push({x:s[0],y:s[1],z:s[2],vx:0,vy:0,vz:0,sx:s[0],sy:s[1],sz:s[2],a:Math.random()<.1})}
    function tgt(i){let rw=W*.84,rh=rw/S.ar;if(rh>H*.84){rh=H*.84;rw=rh*S.ar}const p=S.pts[i];return[(p.x-.5)*rw,(p.y-.5)*rh,(p.d-.5)*Math.min(W,H)*.25]}
    if(reduce){P.forEach((p,i)=>{const t=tgt(i);p.x=t[0];p.y=t[1];p.z=t[2]})}
    let lastFlip=0;
    function frame(now){
      if(!vis||who.hidden||reduce){run=false;draw(now);return}
      const t=(now-t0)/1000;
      if(mode==='spin')ry+=.009;
      else if(mode==='scatter'){if(now-lastFlip>3200){scat=!scat;lastFlip=now;if(scat)P.forEach(p=>{const s=sph();p.sx=s[0];p.sy=s[1];p.sz=s[2]})}ry=Math.sin(t*.5)*.4}
      else ry=Math.sin(t*.6)*.45;
      if(!drag)uy*=.96;
      const rad=Math.min(W,H)*.16;
      for(let i=0;i<N;i++){const p=P[i];let tx,ty,tz;if(scat){tx=p.sx;ty=p.sy;tz=p.sz}else[tx,ty,tz]=tgt(i);
        p.vx+=(tx-p.x)*.04;p.vy+=(ty-p.y)*.04;p.vz+=(tz-p.z)*.04;
        if(mouse&&!drag){const dx=p.x-mouse[0],dy=p.y-mouse[1],dd=dx*dx+dy*dy;if(dd<rad*rad){const l=Math.sqrt(dd)||1,f=(1-l/rad)*3;p.vx+=dx/l*f;p.vy+=dy/l*f;p.vz+=f*.6}}
        p.vx*=.85;p.vy*=.85;p.vz*=.85;p.x+=p.vx;p.y+=p.vy;p.z+=p.vz}
      draw(now);requestAnimationFrame(frame)}
    function draw(){
      const lensA=document.documentElement.dataset.lens==='attacker',a=ry+uy,cr=Math.cos(a),sr=Math.sin(a),cx=W/2,cy=H/2,F=800,pr=new Float32Array(N*2);
      for(let i=0;i<N;i++){const p=P[i],x=p.x*cr-p.z*sr,z=p.x*sr+p.z*cr,k=F/(F+z);pr[i*2]=cx+x*k;pr[i*2+1]=cy+p.y*k}
      ctx.clearRect(0,0,W,H);
      ctx.lineWidth=.7;ctx.strokeStyle=lensA?'rgba(207,74,95,1)':'rgba(201,164,106,1)';ctx.globalAlpha=mode==='lines'?.55:.2;ctx.beginPath();
      const ch=S.chain;for(let j=1;j<ch.length;j++){const A=ch[j-1],B=ch[j],ax=pr[A*2],ay=pr[A*2+1],bx=pr[B*2],by=pr[B*2+1];if((ax-bx)**2+(ay-by)**2<2500){ctx.moveTo(ax,ay);ctx.lineTo(bx,by)}}ctx.stroke();
      for(let i=0;i<N;i++){const p=P[i];ctx.globalAlpha=.3+.7*S.pts[i].d;ctx.fillStyle=p.a?(lensA?'#cf4a5f':'#e2a3b2'):(lensA?'#f2c9cf':'#f3e7d8');const z=p.a?1.8:1.3;ctx.fillRect(pr[i*2]-z/2,pr[i*2+1]-z/2,z,z)}
      ctx.globalAlpha=1}
    function wake(){if(!run&&vis&&!who.hidden){run=true;requestAnimationFrame(frame)}}
    new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)wake()},{threshold:.15}).observe(el);
    new SafeRO(()=>{size();draw()}).observe(el);
    const loc=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left-W/2,e.clientY-r.top-H/2]};
    el.addEventListener('pointerdown',e=>{drag={x:e.clientX,u:uy};el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',e=>{if(drag)uy=drag.u+(e.clientX-drag.x)*.01;else mouse=loc(e)});
    el.addEventListener('pointerup',()=>drag=null);el.addEventListener('pointercancel',()=>drag=null);
    el.addEventListener('pointerleave',()=>{mouse=null});
    return {wake};
  }
  Promise.all(srcs.map(load)).then(ims=>{const sets=ims.map(sample);const T=tiles.map(el=>Tile(el,sets[+el.dataset.set],el.dataset.mode));window.__skWake=()=>T.forEach(t=>t.wake())});
})();

/* day / night */
$$('[data-fly]').forEach(b=>b.onclick=()=>{$('#fly').dataset.t=b.dataset.fly;$$('[data-fly]').forEach(x=>x.setAttribute('aria-pressed',x===b))});



/* ---- static screenshots for the process pages, rendered from the live prototype ---- */
function renderShots(){
  const s1=JSON.parse(JSON.stringify({mode:c1.mode,on:c1.on,done:c1.done}));
  const s2={mode:c2.mode,n:c2.n,live:c2.live.slice(),it:c2.it,entry:c2.entry,out:c2.out,code:c2.code};
  const def=()=>Object.fromEntries(P.map(p=>[p.id,p.need]));
  const S={
    'c1-today':()=>{Object.assign(c1,{mode:'today',done:false});return[false,c1Today()]},
    'c1-redesign':()=>{Object.assign(c1,{mode:'redesign',done:false,on:def()});return[false,c1Redesign()]},
    'c1-toggle':()=>{Object.assign(c1,{mode:'redesign',done:false,on:{...def(),read:true}});return[false,c1Redesign()]},
    'c1-done-safe':()=>{Object.assign(c1,{mode:'redesign',done:true,on:def()});return[false,c1Done()]},
    'c1-done-today':()=>{Object.assign(c1,{mode:'today',done:true});return[false,c1Done()]},
    'c2-today':()=>{Object.assign(c2,{mode:'today',n:12,live:[12,11,10,9,8,7,6,5,4,3,2,1],it:true,entry:'',out:null,code:47});return[true,c2Lock()]},
    'c2-redesign':()=>{Object.assign(c2,{mode:'redesign',n:6,it:true,entry:'4',out:null,code:47});return[true,c2Lock()]},
    'c2-n2':()=>{Object.assign(c2,{mode:'redesign',n:2,it:false,entry:'',out:null,code:47});return[true,c2Lock()]},
    'c2-n6':()=>{Object.assign(c2,{mode:'redesign',n:6,it:true,entry:'',out:null,code:47});return[true,c2Lock()]},
    'c2-held':()=>{Object.assign(c2,{mode:'redesign',n:6,it:true,entry:'47',out:'held',code:47});return[true,c2Lock()]},
    'c2-blocked':()=>{Object.assign(c2,{mode:'redesign',n:6,it:true,entry:'',out:'blocked',code:47});return[true,c2Lock()]},
    'c2-breach':()=>{Object.assign(c2,{mode:'today',n:9,live:[9,8,7,6,5],it:true,entry:'',out:'breach',code:47});return[true,c2Lock()]},
  };
  $$('[data-shot]').forEach(f=>{
    const fn=S[f.dataset.shot];if(!fn)return;const [dark,html]=fn();
    const cap=f.querySelector('figcaption');
    f.innerHTML=`<div class="device"><div class="phone"><div class="screen${dark?' dark':''}">${SB(dark)}${html}</div></div></div>`;
    if(cap)f.appendChild(cap);ro.observe(f.querySelector('.device'));
  });
  Object.assign(c1,s1);Object.assign(c2,s2);
}
renderShots();


$$('a[data-proc]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

/* =====================================================
   BOOT LOADER: 0 -> 100%, then ACCESS GRANTED
===================================================== */
(function(){
  const boot=$('#boot');if(!boot)return;
  const N=$('#btN'),bar=$('#btBar'),log=$('#btLog'),ok=$('#btOk'),stage=$('#btStage');
  const lines=['handshake · tls 1.3','checking clearance','rendering two sides'];
  let seen=false;try{seen=sessionStorage.getItem('nfBoot')==='1';sessionStorage.setItem('nfBoot','1')}catch(e){}
  if(seen){boot.remove();return}
  document.documentElement.classList.add('booting');
  let done=false,t0=performance.now();const D=reduce?300:1100;
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  let shown=0;
  function tick(now){
    if(done)return;
    let k=Math.min(1,(now-t0)/D);
    // human-feeling stutter
    const v=Math.floor(ease(k)*100 - (k<1?Math.max(0,Math.sin(now/90))*1.2:0));
    const n=Math.max(0,Math.min(100,v));
    N.textContent=String(n);bar.style.width=n+'%';
    const li=Math.min(lines.length,Math.floor(k*lines.length+.2));
    while(shown<li){const d=document.createElement('div');d.textContent='› '+lines[shown];log.appendChild(d);shown++;stage.textContent=lines[shown-1]}
    if(k<1)requestAnimationFrame(tick);else grant();
  }
  function grant(){
    if(done)return;done=true;
    N.textContent='100';bar.style.width='100%';stage.textContent='Clearance confirmed';
    const el=ok.firstElementChild,target='ACCESS GRANTED',chars='!<>-_\\/[]{}—=+*^?#01';
    boot.classList.add('granted');
    let f=0;const F=reduce?1:12;
    (function scr(){
      f++;el.textContent=target.split('').map((c,i)=>c===' '?' ':(f/F>i/target.length?c:chars[(Math.random()*chars.length)|0])).join('');
      if(f<F)requestAnimationFrame(scr);
      else setTimeout(()=>{boot.classList.add('open');document.documentElement.classList.remove('booting');
        setTimeout(()=>boot.remove(),1100)},reduce?60:380);
    })();
  }
  boot.addEventListener('click',()=>{t0=-1e9});
  addEventListener('keydown',function sk(e){if(e.key==='Escape'||e.key==='Enter'){t0=-1e9;removeEventListener('keydown',sk)}});
  requestAnimationFrame(tick);
})();


/* =====================================================
   OFF-THE-CLOCK STRIP: drag with inertia, velocity skew, no scroll hijack
===================================================== */
(function(){
  const st=$('#strip');if(!st)return;const cards=$$('.sc',st),cur=$('#cur');
  let drag=null,moved=0,x=st.scrollLeft,tgt=x,vx=0,hover=false,lastNative=x,idleT=0;
  const half=()=>st.scrollWidth/2;
  st.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;e.preventDefault();drag={x:e.clientX,t:tgt,lx:e.clientX};moved=0;vx=0;st.classList.add('grab')});
  addEventListener('pointermove',e=>{
    if(cur)cur.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
    if(!drag)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));
    vx=(drag.lx-e.clientX)*.9;drag.lx=e.clientX;tgt=drag.t-dx});
  addEventListener('pointerup',()=>{if(!drag)return;drag=null;st.classList.remove('grab')});
  st.addEventListener('click',e=>{if(moved>5){e.preventDefault();e.stopPropagation()}},true);
  st.addEventListener('pointerenter',()=>{hover=true;if(cur&&matchMedia('(hover:hover)').matches)cur.classList.add('show')});
  st.addEventListener('pointerleave',()=>{hover=false;cur&&cur.classList.remove('show')});
  // native scroll (touch / trackpad) takes over smoothly
  st.addEventListener('scroll',()=>{if(Math.abs(st.scrollLeft-x)>1.5){x=tgt=st.scrollLeft;idleT=performance.now()}},{passive:true});
  let vis=true;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(st);
  let prev=x;
  (function loop(now){
    requestAnimationFrame(loop);if(!vis)return;
    if(!drag){tgt+=vx;vx*=.93;if(Math.abs(vx)<.05)vx=0;
      if(!reduce&&!hover&&now-idleT>1500)tgt+=.35;}
    x+=(tgt-x)*.085;
    const H=half();if(H>0){if(x>=H){x-=H;tgt-=H;if(drag)drag.t-=H}else if(x<0){x+=H;tgt+=H;if(drag)drag.t+=H}}
    st.scrollLeft=x;x=st.scrollLeft===Math.round(x)?x:x;
    const v=x-prev;prev=x;if(reduce)return;
    const sk=Math.max(-5,Math.min(5,v*-.25)),sc=1-Math.min(.04,Math.abs(v)/300);
    st.style.setProperty('--sk',sk);
    
  })(performance.now());
})();

/* =====================================================
   PROCESS PAGES
===================================================== */
let procOpen=null,procFrom=null;
function openProc(id){const el=$('#'+id);if(!el)return;procFrom=document.activeElement;el.hidden=false;el.scrollTop=0;document.body.style.overflow='hidden';procOpen=el;const x=el.querySelector('.xbtn');if(x)x.focus()}
function closeProc(){if(!procOpen)return;procOpen.hidden=true;procOpen=null;document.body.style.overflow='';if(procFrom&&procFrom.focus)procFrom.focus()}
$$('[data-proc]').forEach(b=>b.onclick=()=>openProc(b.dataset.proc));
$$('.procpage [data-close]').forEach(b=>b.onclick=closeProc);
addEventListener('keydown',e=>{if(e.key==='Escape'&&procOpen)closeProc()});

/* =====================================================
   HERO FINGERPRINT SCANNER (canvas 2D, light)
===================================================== */
function fingerprint(){
  const cv=$('#fp');if(!cv)return;const ctx=cv.getContext('2d');
  let W=0,H=0,dpr=1,pts=[],mx=0,my=0,vis=true,t0=performance.now();
  // deterministic noise
  const hash=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
  function build(){
    pts=[];const R=Math.min(W,H)*.42,rings=30,sp=R/rings;
    for(let k=2;k<=rings;k++){
      const r=k*sp, n=Math.floor(r*2*Math.PI/3.2);
      const ph=hash(k)*6.28;
      for(let i=0;i<n;i++){
        const a=i/n*Math.PI*2;
        // ridge breaks
        const br=Math.sin(a*3+ph)+Math.sin(a*7+k*.9);
        if(br>1.55)continue;
        // whorl: slight spiral + oval + loop pull at the bottom
        const wob=1+.06*Math.sin(2*a+k*.25)+.03*Math.sin(5*a+ph);
        let x=Math.cos(a)*r*.82*wob, y=Math.sin(a)*r*1.05*wob;
        const pull=Math.max(0,Math.sin(a))**3*k*sp*.18; y+=pull;
        x+=Math.sin(k*.35)*sp*1.2;
        const edge=r/R;
        pts.push({x,y,k,e:edge,j:hash(k*999+i)});
      }
    }
  }
  function size(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;if(!W)return;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);build()}
  new SafeRO(size).observe(cv);size();
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)requestAnimationFrame(f)}).observe(cv);
  let lx=0,ly=0;
  function f(now){
    if(!vis)return;
    const t=reduce?1.2:(now-t0)/1000, atk=document.documentElement.dataset.lens==='attacker';
    lx+=(mx-lx)*.06;ly+=(my-ly)*.06;
    ctx.clearRect(0,0,W,H);
    const cx=W/2,cy=H/2, scanY=((t*.28)%1)*(H*1.1)-H*.05;
    for(const p of pts){
      const depth=1-p.e;
      let x=cx+p.x+lx*28*depth, y=cy+p.y+ly*28*depth;
      if(atk&&p.j>.92){x+=Math.sin(t*40+p.j*99)*3}
      const d=Math.abs(y-scanY), hot=Math.max(0,1-d/38);
      const base=.22+.5*(1-p.e)*(1-p.e);
      let col;
      if(atk) col=hot>.05?`rgba(255,${120-hot*60},${120-hot*60},${base+hot*.7})`:`rgba(207,74,95,${base*.9})`;
      else col=hot>.05?`rgba(${226-hot*120},${163+hot*80},${178+hot*77},${base+hot*.75})`:`rgba(226,163,178,${base})`;
      ctx.fillStyle=col;const s=1.25+hot*1.1;ctx.fillRect(x-s/2,y-s/2,s,s);
    }
    // scan beam
    const g=ctx.createLinearGradient(0,scanY-30,0,scanY+2);
    g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,atk?'rgba(255,77,94,.16)':'rgba(120,230,255,.12)');
    ctx.fillStyle=g;ctx.fillRect(W*.08,scanY-30,W*.84,32);
    ctx.fillStyle=atk?'rgba(255,77,94,.85)':'rgba(140,235,255,.75)';ctx.fillRect(W*.08,scanY,W*.84,1);
    if(!reduce)requestAnimationFrame(f);
  }
  requestAnimationFrame(f);
}

/* =====================================================
   HERO ORB (three.js)
===================================================== */
function orb(){
  if(!window.THREE)return;
  const cv=$('#orb');let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){return}
  const dpr=Math.min(devicePixelRatio||1,2);renderer.setPixelRatio(dpr);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.z=8;
  const uni={uTime:{value:0},uLens:{value:0},uPx:{value:dpr}};
  const mat=new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
   vertexShader:`attribute float aRand;uniform float uTime,uLens,uPx;varying vec3 vCol;varying float vA;
   void main(){vec3 p=position;vec3 dir=normalize(p);
    float w=sin(p.y*3.0+uTime*.8+aRand*6.283)*.05;p+=dir*w;
    float burst=uLens*smoothstep(.55,1.,aRand)*(.45+.35*sin(uTime*2.2+aRand*40.));p+=dir*burst;
    p.x+=uLens*.04*sin(uTime*30.+aRand*90.)*step(.8,aRand);
    vec3 cu=mix(vec3(1.,.24,.65),vec3(.69,.55,1.),smoothstep(-.4,.4,p.x));
    cu=mix(cu,vec3(.37,.95,1.),smoothstep(.88,1.,aRand)*.9);
    vec3 ca=mix(vec3(1.,.3,.37),vec3(1.,.66,.3),aRand*aRand);
    vCol=mix(cu,ca,uLens);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=(1.5+aRand*3.0)*uPx*(9./-mv.z);
    vA=.45+.55*aRand;gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec3 vCol;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vCol,smoothstep(.5,0.,d)*vA);}`});
  function cloud(pos){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    g.setAttribute('aRand',new THREE.Float32BufferAttribute(Float32Array.from({length:pos.length/3},Math.random),1));return new THREE.Points(g,mat)}
  const N=3400,s=[],ga=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=ga*i;const R=1.75+(Math.random()-.5)*.06;s.push(Math.cos(th)*r*R,y*R,Math.sin(th)*r*R)}
  const ring=[];for(let i=0;i<1400;i++){const a=Math.random()*Math.PI*2,R=2.55+(Math.random()-.5)*.35;ring.push(Math.cos(a)*R,(Math.random()-.5)*.06,Math.sin(a)*R)}
  const core=[];for(let i=0;i<600;i++){const v=new THREE.Vector3().randomDirection?new THREE.Vector3().randomDirection():new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();v.multiplyScalar(Math.random()*.9);core.push(v.x,v.y,v.z)}
  const grp=new THREE.Group();const sph=cloud(s),rg=cloud(ring),cr=cloud(core);rg.rotation.x=1.15;rg.rotation.y=.3;grp.add(sph,rg,cr);scene.add(grp);
  /* ---- coordinate add-on (pins + coordinates + axes) ---- */
  const AV='E';
  const ob=cv.parentElement;const lay=document.createElement('div');lay.className='orbhud';ob.appendChild(lay);
  if(!document.getElementById('orbhudcss')){const st=document.createElement('style');st.id='orbhudcss';st.textContent=`
  .orbhud{position:absolute;inset:0;pointer-events:none;font:500 10px/1.3 "IBM Plex Mono","SF Mono",Menlo,monospace;letter-spacing:.04em}
  .orbhud .ohtag{position:absolute;left:0;top:0;opacity:0;white-space:nowrap;color:#e9e4ea;transition:opacity .25s}
  .orbhud .ohtag b{display:block;color:#ff4d5e;font-weight:600;letter-spacing:.08em}
  .orbhud .ohtag i{font-style:normal;color:#a9a3b3}
  .orbhud .ohtag::before{content:"";position:absolute;left:-14px;top:7px;width:10px;height:1px;background:#ff4d5e}
  .orbhud .ohhud{position:absolute;color:#7d7787;font-size:9.5px;letter-spacing:.08em}
  .orbhud .ohhud b{color:#c9c3d1;font-weight:500}
  [data-lens="attacker"] .orbhud .ohtag b{color:#ffb347}
  @media (max-width:760px){.orbhud{display:none}}`;document.head.appendChild(st)}
  const llv=(lat,lon,r)=>{const a=lat*Math.PI/180,b=lon*Math.PI/180;return new THREE.Vector3(Math.cos(a)*Math.cos(b)*r,Math.sin(a)*r,-Math.cos(a)*Math.sin(b)*r)};
  const fmt=(v,p,n)=>Math.abs(v).toFixed(4)+'°'+(v>=0?p:n);
  const PINS=[['NEW YORK',40.7128,-74.006],['LAHORE',31.5204,74.3587],['LONDON',51.5072,-0.1276],['SINGAPORE',1.3521,103.8198],['SÃO PAULO',-23.5505,-46.6333],['LAGOS',6.5244,3.3792],['TOKYO',35.6762,139.6503],['DUBAI',25.2048,55.2708],['SAN FRANCISCO',37.7749,-122.4194],['SYDNEY',-33.8688,151.2093]];
  const RED=0xff3348,pinOuter=new THREE.Group(),pinGrp=new THREE.Group();pinOuter.rotation.x=.42;pinOuter.add(pinGrp);grp.add(pinOuter);
  const pins=PINS.map(([n,la,lo])=>{const nrm=llv(la,lo,1),R0=1.75;
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.16,6),new THREE.MeshBasicMaterial({color:RED,transparent:true}));
    stem.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),nrm);stem.position.copy(nrm.clone().multiplyScalar(R0+.08));
    const head=new THREE.Mesh(new THREE.SphereGeometry(.034,16,16),new THREE.MeshBasicMaterial({color:RED,transparent:true}));head.position.copy(nrm.clone().multiplyScalar(R0+.17));
    const ring=new THREE.Mesh(new THREE.RingGeometry(.035,.045,32),new THREE.MeshBasicMaterial({color:RED,transparent:true,side:THREE.DoubleSide,depthWrite:false}));
    ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),nrm);ring.position.copy(nrm.clone().multiplyScalar(R0));
    pinGrp.add(stem,head,ring);
    const el=document.createElement('div');el.className='ohtag';el.innerHTML=`<b>${n}</b><i>${fmt(la,'N','S')}  ${fmt(lo,'E','W')}</i>`;lay.appendChild(el);
    return {head,stem,ring,el,ph:Math.random()}});
  let axes=null,hud=null;
  if(AV==='E'){
    axes=new THREE.Group();
    [[[1,0,0],0xff7b7b,'X'],[[0,1,0],0x5fd068,'Y'],[[0,0,1],0x6aa8ff,'Z']].forEach(([d,c,l])=>{
      const v=new THREE.Vector3(...d);const m=new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.55});
      axes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([v.clone().multiplyScalar(-2.05),v.clone().multiplyScalar(2.05)]),m));
      const tk=[];for(let k=-2;k<=2.01;k+=.5){if(!k)continue;const o=new THREE.Vector3(...(d[1]?[1,0,0]:[0,1,0])).multiplyScalar(.04);const p=v.clone().multiplyScalar(k);tk.push(p.clone().add(o),p.clone().sub(o))}
      axes.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk),m));
      const el=document.createElement('div');el.className='ohhud';el.style.color='#'+c.toString(16).padStart(6,'0');el.textContent=l;lay.appendChild(el);
      axes.userData[l]={el,p:v.clone().multiplyScalar(2.14)};
    });
    grp.add(axes);
    hud=document.createElement('div');hud.className='ohhud';hud.style.cssText='right:13%;bottom:22%;text-align:right';lay.appendChild(hud);
  }
  const _v=new THREE.Vector3();
  const place=(el,wp,dx=0,dy=0)=>{_v.copy(wp).project(cam);const w=cv.clientWidth,h=cv.clientHeight;
    el.style.transform=`translate(${(cv.offsetLeft+(_v.x+1)/2*w+dx).toFixed(1)}px,${(cv.offsetTop+(1-_v.y)/2*h+dy).toFixed(1)}px)`};
  window.__orbAddon=t=>{pinGrp.rotation.y=sph.rotation.y-.62;pinOuter.updateMatrixWorld(true);
    pins.forEach(p=>{const wp=p.head.getWorldPosition(new THREE.Vector3());const n=wp.clone().normalize();
      const f=Math.max(0,Math.min(1,(n.z+.05)*3));p.el.style.opacity=Math.max(0,Math.min(1,(n.z-.5)*5));p.head.material.opacity=p.stem.material.opacity=.1+.9*f;
      place(p.el,wp,18,-14);const k=(t*.5+p.ph)%1;p.ring.scale.setScalar(1+k*3);p.ring.material.opacity=.9*(1-k)*f});
    if(axes){['X','Y','Z'].forEach(l=>{const a=axes.userData[l];place(a.el,a.p.clone().applyMatrix4(axes.matrixWorld),-3,-6)});
      const deg=r=>((r*180/Math.PI)%360+360)%360;
      hud.innerHTML=`ROT Y <b>${deg(sph.rotation.y).toFixed(1).padStart(5,'0')}°</b> · X <b>${deg(grp.rotation.x).toFixed(1)}°</b><br>PINS <b>${PINS.length}</b> · R <b>1.75</b>`}
  };

  let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function size(){const w=cv.clientWidth,h=cv.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  new SafeRO(size).observe(cv);size();
  let vis=true;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
  const clk=new THREE.Clock();
  (function loop(){requestAnimationFrame(loop);if(!vis)return;const t=clk.getElapsedTime();
    uni.uTime.value=reduce?0:t;uni.uLens.value+=(lensTarget-uni.uLens.value)*.06;
    if(!reduce){sph.rotation.y=t*.12;rg.rotation.z=t*.18;cr.rotation.y=-t*.3}
    grp.rotation.x+=(my*.5-grp.rotation.x)*.04;grp.rotation.y+=(mx*.7-grp.rotation.y)*.04;
    grp.updateMatrixWorld(true);window.__orbAddon&&window.__orbAddon(t);
    renderer.render(scene,cam)})();
}
window.__orb=orb;if(window.THREE)orb();
})();
