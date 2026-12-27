{
const D=s=>Date.UTC(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8))/864e5,iso=n=>new Date(n*864e5).toISOString().slice(0,10),REPORT=D(FB.report);
// Working days after one date, up to and including another. Day 0 of the count is a Thursday (1 January 1970).
const work=(from,to)=>{let n=0;for(let d=from+1;d<=to;d++){const w=(d+4)%7;if(w>0&&w<6)n++}return n};
const read=o=>({id:o[0],type:o[1],product:o[2],stage:o[3],since:D(o[4]),visit:o[5]?D(o[5]):null,start:D(o[6]),reason:o[7]});
const check=(o,now)=>{const s=FB.stages[o.stage-1],late=o.stage===4?work(o.visit,now):Math.max(0,work(o.since,now)-s.lim),r=FB.reasons[o.reason];
  const missed=o.start<now&&o.stage<=5&&o.type!=='Disconnect';
  return{...o,at:s.n,late,missed,why:r?r[0]:'Needs a reason',owner:r?r[1]:s.own,credit:missed&&o.reason!=='R3'?(now-o.start)*FB.daily:0}};
const queue=(list,now)=>list.map(o=>check(o,now)).filter(o=>o.late>0).sort((a,b)=>b.missed-a.missed||b.late-a.late||a.start-b.start);
const all=FB.orders.map(read),days=n=>n+(n===1?' day':' days'),wd=n=>'Thu Fri Sat Sun Mon Tue Wed'.split(' ')[n%7];
const draw=()=>{const now=REPORT+ +ahead.value,q=queue(all,now),mine=q.filter(o=>!team.value||o.owner===team.value);
  dateLab.textContent=`${wd(now)} ${day(iso(now))}`;
  const sum=f=>all.map(o=>check(o,now)).reduce((a,o)=>a+f(o),0);
  kpis.innerHTML=[[all.length,'open orders'],[q.length,'past their limit'],[sum(o=>o.missed),'missed start dates'],[gbp(sum(o=>o.credit),2),'credits due so far']].map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
  rows.innerHTML=mine.map(o=>`<tr><td><strong>${o.id}</strong><br><span class="small">${esc(o.type)}</span></td><td>${esc(o.at)}</td><td>${days(o.late)}</td><td>${o.missed?`<span class="tag Red">Missed ${day(iso(o.start))}</span>`:day(iso(o.start))}</td><td>${o.reason?esc(o.why):'<span class="tag Amber">Needs a reason</span>'}</td><td>${esc(o.owner)}</td></tr>`).join('')||'<tr><td colspan="6">Nothing in the queue for this team.</td></tr>';
  const n=FB.stages.map((s,i)=>q.filter(o=>o.stage===i+1).length),m=Math.max(...n,1);
  where.innerHTML=FB.stages.map((s,i)=>barRow(s.n,n[i]/m,n[i])).join('')};
team.innerHTML='<option value="">All teams</option>'+[...new Set([...FB.stages.map(s=>s.own),...Object.values(FB.reasons).map(r=>r[1])])].map(t=>`<option>${esc(t)}</option>`).join('');
ahead.oninput=draw;team.onchange=draw;back.onclick=()=>{ahead.value=0;team.value='';draw()};draw();
stages.innerHTML=FB.stages.map((s,i)=>`<tr><td><strong>${i+1}. ${esc(s.n)}</strong></td><td>${esc(s.sys)}<br><span class="small">${s.side}</span></td><td>${esc(s.own)}</td><td>${s.lim?days(s.lim):'Visit date'}</td><td>${s.st}</td><td>${esc(s.etom)}</td><td>${esc(s.api)}</td></tr>`).join('');
types.innerHTML=FB.macd.map(m=>`<tr><td><strong>${m[0]}</strong></td><td>${m[1].includes(3)?'Yes':'No'}</td><td>${esc(m[2])}</td><td>${esc(m[4])}</td><td>${esc(m[5])}</td></tr>`).join('');
// Tests: the cases from the UAT sheet that this screen can check
const T=(stage,since,x={})=>({id:'T',type:'New line',stage,since:D(since),visit:null,start:D('2026-12-31'),reason:'R2',...x}),inQ=(o,now)=>{const q=queue([o],D(now));return q.length?`In the queue, ${days(q[0].late)} late`:'Not in the queue'};
const steps=t=>{const s=FB.macd.find(m=>m[0]===t)[1];return`${s.includes(3)?'Line order':'No line order'}, ${s.includes(4)?'visit':'no visit'}`};
const q0=queue(all,REPORT),none=check(T(3,'2026-12-01',{reason:''}),REPORT);
showTests([
  ['UT-01 Exactly on its 2-day limit','Not in the queue',inQ(T(3,'2026-12-08'),'2026-12-10')],
  ['UT-02 One day past its limit','In the queue, 1 day late',inQ(T(3,'2026-12-07'),'2026-12-10')],
  ["UT-03 A weekend doesn't count",'Not in the queue',inQ(T(2,'2026-12-04'),'2026-12-07')],
  ['UT-04 Visit is today','Not in the queue',inQ(T(4,'2026-12-01',{visit:D('2026-12-10')}),'2026-12-10')],
  ['UT-05 Visit was two days ago','In the queue, 2 days late',inQ(T(4,'2026-12-01',{visit:D('2026-12-08')}),'2026-12-10')],
  ['UT-06 Late order with no reason','Needs a reason, Order desk',`${none.why}, ${none.owner}`],
  ['UT-07 Missed start dates first, then most days late','Yes',q0.every((o,i)=>!i||q0[i-1].missed>o.missed||q0[i-1].missed===o.missed&&q0[i-1].late>=o.late)?'Yes':'No'],
  ['UT-08 Promised Wednesday, live on Friday','£12.92',gbp(check(T(5,'2026-12-09',{start:D('2026-12-09')}),D('2026-12-11')).credit,2)],
  ['UT-09 Customer missed the visit','£0.00',gbp(check(T(4,'2026-12-02',{visit:D('2026-12-08'),start:D('2026-12-08'),reason:'R3'}),REPORT).credit,2)],
  ['UT-10 Speed change','Line order, no visit',steps('Change')],
  ['UT-11 Extra added to a live service','No line order, no visit',steps('Add')]]);
}
