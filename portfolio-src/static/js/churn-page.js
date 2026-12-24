fetch(document.body.dataset.root+'data/telco.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(({dims,rows})=>{
  const score=g=>(g.contract==='Month-to-month'?3:0)+(g.tenure==='0-12'?2:0)+(g.net==='Fiber optic'?1:0)+(g.support==='No'?1:0)+(g.echeck?1:0);
  const offer=g=>{if(g.left)return'';const p=g.pts,m=g.contract==='Month-to-month',hm=p>=3;
    if(g.contract==='Two year')return'R1';if(p>=5&&m&&g.tenure==='0-12')return'R2';if(hm&&g.net==='Fiber optic'&&g.support==='No')return'R3';if(hm&&g.echeck)return'R4';
    if(hm&&p<5&&m&&(g.tenure==='25-48'||g.tenure==='49-72'))return'R5';return'R6'};
  const G=rows.map(r=>{const g={contract:dims[0][r[0]],tenure:dims[1][r[1]],net:dims[2][r[2]],support:dims[3][r[3]],echeck:dims[4][r[4]],left:dims[5][r[5]]==='Yes',src:dims[6][r[6]],n:r[7],usd:r[8]/100};g.pts=score(g);g.offer=offer(g);return g});
  const add=(f,k='n')=>G.reduce((a,g)=>f(g)?a+g[k]:a,0),rate=f=>add(g=>f(g)&&g.left)/add(f),n=x=>x.toLocaleString('en-GB'),usd=x=>'$'+Math.round(x).toLocaleString('en-GB');
  const by=[...Array(9)].map((_,p)=>rate(g=>g.pts===p)),cur=add(g=>!g.left),gone=add(g=>g.left),mx=Math.max(...by);
  const names={R1:'No offer (two-year)',R2:'12 months, 10% off',R3:'Free tech support',R4:'$5 credit',R5:'Fixed price',R6:'No offer'};
  const at=c=>({calls:add(g=>!g.left&&g.pts>=c),caught:add(g=>g.left&&g.pts>=c)/gone,rate:rate(g=>g.pts>=c),usd:add(g=>!g.left&&g.pts>=c,'usd')});
  axis.innerHTML=by.map((_,p)=>`<span>${p}</span>`).join('');
  const draw=()=>{const c=+cut.value,a=at(c);cutLab.textContent=c===8?'8 points':c+' points or more';
    kpis.innerHTML=[[n(a.calls),`to call, ${pct(a.calls/cur,0)} of current customers`],[pct(a.rate),'of customers with these scores had left'],[pct(a.caught),'of all leavers would have been on the list'],[usd(a.usd),'a month paid by the people on the list']].map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
    bars.innerHTML=by.map((v,p)=>`<div class="${p>=c?'on':''}"><span>${(v*100).toFixed(0)}%</span><i style="height:${(v/mx*195).toFixed(0)}px"></i></div>`).join('');
    const o=['R2','R3','R4','R5','R1','R6'].map(r=>[r,add(g=>g.offer===r&&g.pts>=c)]).filter(x=>x[1]),m=Math.max(...o.map(x=>x[1]));
    offers.innerHTML=o.map(x=>barRow(names[x[0]],x[1]/m,n(x[1]))).join('')};
  cut.oninput=draw;draw();
  const grp=[['Contract','contract',['Month-to-month','One year','Two year']],['Time as a customer','tenure',['0-12','13-24','25-48','49-72'],t=>t.replace('-',' to ')+' months'],['Internet','net',['Fiber optic','DSL','No'],t=>({'Fiber optic':'Fibre',DSL:'DSL',No:'No internet'})[t]],['Tech support, for internet customers','support',['No','Yes'],t=>t==='No'?'Without':'With'],['Payment','echeck',[true,false],t=>t?'Electronic check':'Any other way']];
  drivers.innerHTML=grp.map(([t,k,v,l=x=>x])=>`<div><h3 style="margin-bottom:12px">${t}</h3><div class="bars nt">${v.map(x=>{const r=rate(g=>g[k]===x);return barRow(l(x),r/.5,pct(r))}).join('')}</div></div>`).join('');
  drivers.querySelectorAll('.tr').forEach(e=>e.style.background='#fff');
  const T=(contract,tenure,net,support,echeck,left=false)=>{const g={contract,tenure,net,support,echeck,left};g.pts=score(g);g.offer=offer(g);return g};
  const max=T('Month-to-month','0-12','Fiber optic','No',true),edge=T('Month-to-month','0-12','DSL','Yes',false);
  showTests([
    ['Customers match the source file','7,043',n(add(()=>true))],
    ['Overall share who left','26.5%',pct(rate(()=>true))],
    ['Two-year contracts, share who left','2.8%',pct(rate(g=>g.contract==='Two year'))],
    ['Highest possible score, first offer rule wins','8 points, R2',`${max.pts} points, ${max.offer}`],
    ['New month-to-month customer on DSL with support','5 points, R2',`${edge.pts} points, ${edge.offer}`],
    ['Two-year customers never get an offer','R1 only',[...new Set(G.filter(g=>!g.left&&g.contract==='Two year').map(g=>g.offer))].join()+' only'],
    ['Customers who already left get no offer','0',add(g=>g.left&&g.offer!=='')],
    ['Call list at 5 points','1,669 customers, $106,738',`${n(at(5).calls)} customers, ${usd(at(5).usd)}`],
    ['Call list at 7 points','366 customers',n(at(7).calls)+' customers'],
    ['Offers match a second calculation, customer by customer','0 differences',add(g=>g.offer!==g.src)+' differences']]);
}).catch(e=>{console.error(e);kpis.innerHTML='<p>The data did not load. Please refresh the page.</p>'});
