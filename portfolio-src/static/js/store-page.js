Store.then(({d,W,cats,sum,league,top,change})=>{
  const last=W-1,opt=(v,t)=>`<option value="${esc(v)}">${esc(t)}</option>`;
  fStore.innerHTML=opt('','All stores')+d.stores.map((s,i)=>opt(i,s[0])).join('');
  fArea.innerHTML=opt('','All areas')+[...new Set(d.stores.map(s=>s[1]))].map(a=>opt(a,a)).join('');
  fWeek.innerHTML=opt('','All 26 weeks')+d.weeks.map((w,i)=>opt(i,day(w)+(i===last?' (latest)':''))).reverse().join('');
  tCat.innerHTML=cats.map(c=>opt(c,c)).join('');tCat.value='Fruit & Veg';fWeek.value=last;
  const end=new Date(d.weeks[last]+'T12:00:00Z');end.setUTCDate(end.getUTCDate()+6);
  upTo.textContent='Data up to '+day(end.toISOString().slice(0,10))+' 2026';
  const F=()=>({store:fStore.value===''?null:+fStore.value,area:fArea.value||null,week:fWeek.value===''?null:+fWeek.value});
  const chg=c=>c==null?'':`${c>0?'+':''}${(c*100).toFixed(1)}%`;
  const draw=()=>{const f=F(),t=sum(f),c=change(f),when=f.week==null?'all 26 weeks':'week starting '+day(d.weeks[f.week]);
    kpis.innerHTML=[[gbp(t.sales),'Sales'],[gbp(t.waste),'Waste'],[`${pct(t.pct)} <span class="tag ${rag(t.pct)}">${rag(t.pct)}</span>`,'Waste as % of sales'],[c==null?'n/a':chg(c),c==null?'Sales change (pick one week)':'Sales against the week before']].map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
    const l=league({area:f.area,week:f.week}),mx=l[0].pct;
    document.getElementById('league').innerHTML=l.map(s=>barRow(s.name,s.pct/mx,`${pct(s.pct)} <span class="tag ${rag(s.pct)}">${rag(s.pct)}</span>`,rag(s.pct))).join('');
    topNote.textContent=(f.store==null?(f.area?f.area+' area':'All stores'):d.stores[f.store][0])+', '+when;
    document.getElementById('top').innerHTML=top(f).map(p=>`<tr><td>${esc(p.name)}</td><td class="num">${p.wasted.toLocaleString('en-GB')}</td><td class="num">${gbp(p.waste,2)}</td><td class="num">${pct(p.pct)}</td></tr>`).join('');
    chgNote.textContent=f.week?'Red when sales are down by more than 5%':f.week===0?'There is no week before the first one':'Pick one week to see the change';
    document.getElementById('chg').innerHTML=cats.map(k=>{const g={...f,cat:k},v=change(g);return `<tr><td>${esc(k)}</td><td class="num">${gbp(sum(g).sales)}</td><td class="num ${v<-.05?'bad':''}">${v==null?'n/a':chg(v)}</td></tr>`}).join('');
    line()};
  let pts=[],geo;
  const line=()=>{const f=F(),w=trend.clientWidth,h=270,L=42,R=10,T=14,B=30;if(!w)return;
    pts=d.weeks.map((_,i)=>sum({store:f.store,area:f.area,week:i,cat:tCat.value}));
    const mx=Math.max(.05,Math.ceil(Math.max(...pts.map(p=>p.pct))*20)/20),x=i=>L+(w-L-R)*i/(W-1),y=v=>T+(h-T-B)*(1-v/mx);geo={x,y,w};
    const step=mx>.2?.1:mx>.1?.05:.025,ticks=[];for(let v=0;v<=mx+1e-9;v+=step)ticks.push(v);
    const lab=w<420?[0,13,25]:[0,5,10,15,20,25];
    trend.setAttribute('viewBox',`0 0 ${w} ${h}`);
    trend.innerHTML=ticks.map(v=>`<line x1="${L}" x2="${w-R}" y1="${y(v)}" y2="${y(v)}" stroke="#d9dccf"/><text x="${L-7}" y="${y(v)+5}" text-anchor="end">${(v*100).toFixed(step<.05?1:0)}%</text>`).join('')+
      lab.map(i=>`<text x="${x(i)}" y="${h-8}" text-anchor="${i===0?'start':i===25?'end':'middle'}">${day(d.weeks[i])}</text>`).join('')+
      `<polyline fill="none" stroke="#185844" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p,i)=>x(i)+','+y(p.pct)).join(' ')}"/><circle id="dot" r="6" fill="#102f27" stroke="#fff" stroke-width="2"/>`;
    const pk=pts.reduce((a,p,i)=>p.pct>pts[a].pct?i:a,0);mark(pk,'Highest: ')};
  const mark=(i,pre='')=>{const c=document.getElementById('dot');c.setAttribute('cx',geo.x(i));c.setAttribute('cy',geo.y(pts[i].pct));tNote.textContent=`${pre}week starting ${day(d.weeks[i])}, ${pct(pts[i].pct)} wasted, ${gbp(pts[i].waste)} of ${gbp(pts[i].sales)} sales`};
  trend.addEventListener('pointermove',e=>{const r=trend.getBoundingClientRect(),i=Math.round((e.clientX-r.left-42)/(geo.w-52)*(W-1));mark(Math.max(0,Math.min(W-1,i)))});
  fStore.onchange=()=>{if(fStore.value!=='')fArea.value='';draw()};fArea.onchange=()=>{if(fArea.value)fStore.value='';draw()};fWeek.onchange=draw;tCat.onchange=line;
  fClear.onclick=()=>{fStore.value=fArea.value=fWeek.value='';draw()};
  const opened={week:fWeek.value};
  draw();const ro=new ResizeObserver(line);ro.observe(trend);
  // tests
  const l=league(),lk=d.stores.findIndex(s=>s[0]==='Lakeside'),t10=top({store:lk,week:last}),fv=i=>sum({cat:'Fruit & Veg',week:i}).pct,jul=d.weeks.indexOf('2026-07-13');
  const reds=[];for(let s=0;s<8;s++)for(const k of cats)for(let w=1;w<W;w++){const v=change({store:s,cat:k,week:w});reds.push([v<-.05,v])}
  showTests([
    ['Total sales match the source file','£873,059',gbp(sum().sales)],
    ['Waste % for Lakeside, all weeks','10.4%',pct(sum({store:lk}).pct)],
    ['Lakeside top 10: ten rows, highest waste first','10, in order',t10.length+', '+(t10.every((p,i)=>!i||t10[i-1].waste>=p.waste)?'in order':'out of order')],
    ['Opens on the latest week','28 Sep 2026',day(d.weeks[opened.week])+' 2026'],
    ['Bakery sales, 28 Sep against 21 Sep','-1.9%',chg(change({cat:'Bakery',week:last}))],
    ['Only falls of more than 5% are red','253 of 1200',reds.filter(r=>r[0]).length+' of '+reds.length],
    ['Store order: Lakeside first, Market Street last','8 stores, Lakeside, Market Street',`${l.length} stores, ${l[0].name}, ${l[7].name}`],
    ['Colours at the edges: Hillview 4.97%, Old Town 6.43%, Canal Side 7.11%','Green, Amber, Red',['Hillview','Old Town','Canal Side'].map(n=>rag(l.find(s=>s.name===n).pct)).join(', ')],
    ['Area filter North','Market Street, Riverside, Station Road',league({area:'North'}).map(s=>s.name).sort().join(', ')],
    ['Fruit and veg waste is higher in the two hot July weeks than in the weeks either side','Yes',Math.min(fv(jul),fv(jul+1))>1.3*Math.max(fv(jul-1),fv(jul+2))?'Yes':'No'],
    ['Store waste adds up to the total','£51,433',gbp(l.reduce((a,s)=>a+s.waste,0))],
    ['Data date','Data up to 4 Oct 2026',upTo.textContent]]);
}).catch(e=>{console.error(e);kpis.innerHTML='<p>The data did not load. Please refresh the page.</p>'});
