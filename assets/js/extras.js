
/* ===== Dec 2026 pass: shipped demos, case-study viewer ===== */
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Snare mini demo ---- */
  const sn=$('#sn');
  if(sn){
    const btn=$('#snBtn'),T=$('#snT');let auto=false,sec=597;
    setInterval(()=>{sec=sec>0?sec-1:597;T.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')},1000);
    function scan(){sn.style.setProperty('--h',sn.querySelector('.sn-win').offsetHeight+'px');sn.classList.remove('on');sn.classList.add('scanning');
      setTimeout(()=>{sn.classList.remove('scanning');sn.classList.add('on')},reduce?0:950)}
    btn.addEventListener('click',()=>{if(sn.classList.contains('on'))sn.classList.remove('on');else scan()});
    new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!auto){auto=true;setTimeout(scan,500);o.disconnect()}},{threshold:.6}).observe(sn);
  }

  /* ---- Unipsum mini demo ---- */
  const UNI=[{"l":"ja-JP","country":"日本","name":"山本 健太","latin":"Yamamoto Kenta","phone":"070-8529-7321","addr":"〒220-0012 神奈川県横浜市西区みなとみらい5-20-4 パークハウスみなとみらい 503","email":"kyamamoto@example.com","ini":"山","col":"#EF4444"},{"l":"ar-EG","country":"مصر","name":"مريم طارق رمضان","latin":"Mariam Tarek Ramadan","phone":"+20 10 2903 3098","addr":"٦٠ شارع التحرير، شقة ١٦، الدقي، الجيزة","email":"mariam.ramadan35@example.org","ini":"MR","col":"#EC4899"},{"l":"en-PK","country":"Pakistan","name":"Hina Soomro","latin":"Hina Soomro","phone":"0347-0274670","addr":"Flat A-501, Rufi Heights, Gulshan-e-Iqbal Block 13-D, Karachi 75300","email":"hina.soomro@example.com","ini":"HS","col":"#6366F1"},{"l":"es-MX","country":"México","name":"Jorge Cruz González","latin":"Jorge Cruz González","phone":"+52 222 552 9059","addr":"Calle Hidalgo 776, Int. 9, Col. La Paz, 72160 Puebla, Pue.","email":"jorge.cruz24@example.net","ini":"JG","col":"#A855F7"},{"l":"ko-KR","country":"대한민국","name":"윤시우","latin":"Yoon Si-woo","phone":"010-6877-3323","addr":"서울특별시 마포구 와우산로 235, 1907호 (04936)","email":"siwoo1589@example.com","ini":"윤","col":"#0EA5E9"},{"l":"de-DE","country":"Germany","name":"Noah Wagner","latin":"Noah Wagner","phone":"0152 45506963","addr":"Rosenweg 18, 80797 München","email":"noahwagner@example.net","ini":"NW","col":"#EF4444"},{"l":"en-NG","country":"Nigeria","name":"Shehu Sani","latin":"Shehu Sani","phone":"0805 970 4625","addr":"50 Race Course Road, Nassarawa GRA, Kano 700233","email":"shehu.sani@example.org","ini":"SS","col":"#0EA5E9"},{"l":"pt-BR","country":"Brasil","name":"Valentina Pereira Lima","latin":"Valentina Pereira Lima","phone":"(31) 91891-4171","addr":"Rua Harmonia, 1072 – Savassi, Belo Horizonte – MG, 30140-986","email":"valentinalima@example.net","ini":"VL","col":"#F97316"}];
  const un=$('#un');
  if(un){
    const locs=$('#unLocs'),card=$('#unCard');let i=0,hover=false,vis=false;
    const short={'ja-JP':'JP','ar-EG':'EG','en-PK':'PK','es-MX':'MX','ko-KR':'KR','de-DE':'DE','en-NG':'NG','pt-BR':'BR'};
    UNI.forEach((p,k)=>{const b=document.createElement('button');b.type='button';b.textContent=short[p.l]||p.l;b.title=p.l;b.onclick=()=>{show(k)};locs.appendChild(b)});
    function fill(p){
      $('#unName').textContent=p.name;$('#unLatin').textContent=p.latin!==p.name?p.latin:p.email.split('@')[0];
      $('#unPhone').textContent=p.phone;$('#unAddr').textContent=p.addr;$('#unMail').textContent=p.email;
      const av=$('#unAv');av.textContent=p.ini;av.style.background=p.col;$('#unCC').textContent=p.l;
    }
    function show(k){i=k;$$('button',locs).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)));
      if(reduce){fill(UNI[k]);return}card.classList.add('swap');setTimeout(()=>{fill(UNI[k]);card.classList.remove('swap')},220)}
    show(0);
    un.addEventListener('pointerenter',()=>hover=true);un.addEventListener('pointerleave',()=>hover=false);
    new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(un);
    if(!reduce)setInterval(()=>{if(vis&&!hover&&!document.hidden)show((i+1)%UNI.length)},2600);
  }

  /* ---- viewer overlay (live demos + case studies) ---- */
  const D=$('#demo'),F=$('#demoF'),title=$('#demoT'),gh=$('#demoGh'),nt=$('#demoOpen'),load=$('#demoLoad');let from=null;
  function open(src,t,g){from=document.activeElement;title.textContent=t||'';nt.href=src;
    if(g){gh.href=g;gh.hidden=false}else gh.hidden=true;
    load.style.display='grid';F.src=src;D.hidden=false;document.body.style.overflow='hidden';$('#demoClose').focus()}
  function close(){if(D.hidden)return;D.hidden=true;F.src='about:blank';document.body.style.overflow='';if(from&&from.focus)from.focus()}
  F.addEventListener('load',()=>{load.style.display='none'});
  $('#demoClose').onclick=close;
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!D.hidden)close()});
  $$('[data-demo]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.demo,b.dataset.title,b.dataset.gh)));
  const CS={};
  $$('[data-cs]').forEach(a=>{CS[a.dataset.cs]=a;a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;e.preventDefault();open(a.getAttribute('href'),a.dataset.title)})});
  addEventListener('message',e=>{
    if(D.hidden||e.source!==F.contentWindow)return;const d=e.data||{};
    if(d.nfLink){window.open(d.nfLink,'_blank','noopener');return}
    const k=d.nfOpen;if(!k)return;
    if(CS[k]){open(CS[k].getAttribute('href'),CS[k].dataset.title);return}
    close();
    if(k==='amfh'){const t=$('[data-proc="p3"]');t&&t.click();return}
    const go={work:'#more',about:'#about',contact:'#contact'}[k];
    if(go){const el=$(go);el&&el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
  });
})();
/* hide prototype hints once someone interacts */
document.querySelectorAll('.stage').forEach(st=>{
  const done=()=>st.classList.add('used');
  st.querySelectorAll('.device,.seg').forEach(el=>el.addEventListener('pointerdown',done,{once:true}));
});
