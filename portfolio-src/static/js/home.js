Store.then(({league})=>{
  const l=league(),mx=l[0].pct;
  heroBars.innerHTML=l.map(s=>barRow(s.name,s.pct/mx,`${pct(s.pct)} <span class="tag ${rag(s.pct)}">${rag(s.pct)}</span>`,rag(s.pct))).join('');
  const ok=l.length===8&&l[0].name==='Lakeside'&&pct(l[0].pct)==='10.4%'&&l[7].name==='Market Street'&&pct(l[7].pct)==='3.8%';
  heroTest.insertAdjacentHTML('beforeend',` <span class="tag ${ok?'Pass':'Fail'}">${ok?'Pass':'Fail'}</span>`);
}).catch(()=>{heroBars.textContent='The chart did not load. Please refresh the page.'});
