// Store sales and waste: the numbers behind the home page and the case study
const Store=fetch((document.body.dataset.root||'')+'data/stores.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
  const S=d.stores.length,P=d.products.length,W=d.weeks.length;
  // f: {week, store, area, product, cat}. Leave a field out to include everything.
  const sum=(f={})=>{let s=0,w=0,su=0,wu=0;
    for(let a=0;a<W;a++){if(f.week!=null&&f.week!==a)continue;
      for(let b=0;b<S;b++){if(f.store!=null&&f.store!==b||f.area&&d.stores[b][1]!==f.area)continue;
        for(let c=0;c<P;c++){if(f.product!=null&&f.product!==c||f.cat&&d.products[c][1]!==f.cat)continue;
          const i=(a*S+b)*P+c,p=d.products[c][2];s+=d.sold[i]*p;w+=d.waste[i]*p;su+=d.sold[i];wu+=d.waste[i]}}}
    return{sales:s,waste:w,units:su,wasted:wu,pct:s?w/s:0}};
  const cats=[...new Set(d.products.map(p=>p[1]))].sort();
  const league=(f={})=>d.stores.map((s,i)=>({name:s[0],area:s[1],i,...sum({...f,store:i})})).filter(s=>s.sales>0).sort((a,b)=>b.pct-a.pct);
  const top=(f={},n=10)=>d.products.map((p,i)=>({name:p[0],...sum({...f,product:i})})).sort((a,b)=>b.waste-a.waste).slice(0,n);
  const change=(f)=>{if(!f.week)return null;const a=sum(f).sales,b=sum({...f,week:f.week-1}).sales;return(a-b)/b};
  return{d,W,cats,sum,league,top,change}});
