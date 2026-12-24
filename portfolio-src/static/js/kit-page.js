{
const D=s=>Date.UTC(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8))/864e5,iso=n=>new Date(n*864e5).toISOString().slice(0,10),REPORT=D('2026-04-24'),START=D('2026-03-02');
// name, planned, forecast at week 8, actual, moves with go-live
const M=[['Project charter approved','2026-03-06','2026-03-06','2026-03-06'],['Requirements signed off','2026-03-20','2026-03-20','2026-03-20'],['Tool set up and configured','2026-04-10','2026-04-15','2026-04-15'],['Open requests moved to test','2026-04-17','2026-04-22','2026-04-22'],['UAT signed off','2026-05-01','2026-05-08','',1],['Staff training complete','2026-05-08','2026-05-08',''],['Go or no-go decision','2026-05-08','2026-05-15','',1],['Go-live','2026-05-15','2026-05-22','',1],['Hypercare ends','2026-05-29','2026-06-05','',1],['Project closed','2026-05-29','2026-06-05','',1]];
const mile=(p,f,a)=>a!=null?'Done':f-p>14||f<REPORT?'Red':f>p?'Amber':'Green';
const budget=(s,plan=33000)=>s<=plan?'Green':s<=Math.round(plan*1.1)?'Amber':'Red';
const raid=(risks,issue)=>issue==='overdue'?'Red':risks.some(r=>r>=6)||issue==='open'?'Amber':'Green';
const worst=a=>a.includes('Red')?'Red':a.includes('Amber')?'Amber':'Green';
const audit=(filed,due)=>{const v=filed/due;return[Math.round(v*100)+'%',v>=.9?'Green':v>=.75?'Amber':'Red']};
const W8={slip:7,spend:34800,late:false,backout:false,minutes:false};
const work=x=>{const ms=M.map(([n,p,f,a,mv])=>{p=D(p);f=mv?p+x.slip:D(f);a=a?D(a):null;return{n,p,f,a,s:mile(p,f,a)}});
  const sch=worst(ms.map(m=>m.s)),b=budget(x.spend),r=raid([9,6,6],x.late?'overdue':'open'),e=audit(10+x.backout+x.minutes,12);
  return{ms,sch,b,r,e,all:worst([sch,b,'Green','Amber',r])}};
const tag=c=>`<span class="tag ${c}">${c}</span>`,days=n=>n+(n===1?' day':' days');
const read=()=>({slip:+slip.value,spend:+spend.value,late:late.checked,backout:backout.checked,minutes:minutes.checked});
const draw=()=>{const x=read(),o=work(x),v=(x.spend-33000)/330,miss=2-x.backout-x.minutes,live=o.ms[7];
  slipLab.textContent=x.slip?days(x.slip)+' late':'on time';spendLab.textContent=gbp(x.spend);
  report.innerHTML=[['Overall',o.all,'The worst area below, not counting audit evidence'],['Schedule',o.sch,`Go-live forecast ${day(iso(live.f))}, planned ${day(iso(live.p))}`],['Budget',o.b,v===0?'Exactly on plan':`${gbp(Math.abs(x.spend-33000))} ${v>0?'over':'under'} plan to date (${Math.abs(v).toFixed(1)}%)`],['Scope','Green','One change approved, one moved to phase 2'],['Resources','Amber','Key users only partly free for UAT'],['Risks and issues',o.r,x.late?'The single sign-on fix is overdue':'Single sign-on fix due 29 April'],['Audit evidence',o.e[1],`${o.e[0]} filed, ${miss?miss+' missing':'nothing missing'}`]].map((r,i)=>`<tr><td>${i?r[0]:'<strong>'+r[0]+'</strong>'}</td><td>${tag(r[1])}</td><td>${r[2]}</td></tr>`).join('');
  const pos=d=>Math.min(99,(d-START)/98*100);
  gantt.innerHTML=o.ms.map(m=>{const e=m.a??m.f;return `<div class="g"><span>${m.n}</span><span class="tk"><s style="left:${pos(REPORT)}%"></s><i style="left:${pos(m.p)}%"></i><i class="f ${m.s}" style="left:${pos(e)}%" title="${day(iso(e))}"></i></span><span>${tag(m.s)}</span></div>`}).join('')};
[slip,spend].forEach(e=>e.oninput=draw);[late,backout,minutes].forEach(e=>e.onchange=draw);
const back=()=>{slip.value=W8.slip;spend.value=W8.spend;late.checked=backout.checked=minutes.checked=false;draw()};reset.onclick=back;back();
const w=x=>work({...W8,...x}),p=D('2026-05-15');
showTests([
  ['A milestone with an actual date','Done',mile(p,p+7,p+7)],
  ['Forecast on the planned date','Green',mile(p,p,null)],
  ['14 days late','Amber',mile(p,p+14,null)],
  ['Go-live 15 days late','Red, overall Red',`${w({slip:15}).sch}, overall ${w({slip:15}).all}`],
  ['Forecast date has passed, no actual date','Red',mile(D('2026-04-20'),D('2026-04-20'),null)],
  ['Week 8 as reported','Amber, 83%',`${w({}).all}, ${w({}).e[0]}`],
  ['No risk of 6 or more and no open issue','Green',raid([4,3],'')],
  ['High-impact issue overdue','Red, overall Red',`${w({late:true}).r}, overall ${w({late:true}).all}`],
  ['Spend of £36,300, then £36,400','Amber, Red',`${budget(36300)}, ${budget(36400)}`],
  ['Backout plan filed','92%, Green',w({backout:true}).e.join(', ')]]);
}
