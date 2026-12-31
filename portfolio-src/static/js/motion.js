// Motion on the home page. Everything is readable without it, and it stays still when the visitor's device asks for less motion.
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg',$=id=>document.getElementById(id);
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};

/* 1. A process map: three things a client said, each taking its own way through it */
(()=>{
  const box=$('pm'),map=$('pmMap'),btn=$('pmBtn');if(!box)return;
  const LANES=['Client','AI agent','Manali','Team'];
  // name, short name for a phone, lane, place along the process, shape, side the words rest on
  const N=[['Draft the story','Draft',1,0,'',1],['Clear?','Clear?',2,1,'q',1],['Ask the client','Question',0,1,'',-1],['In scope?','In scope?',2,2,'q',-1],['Keep for later','Later',3,2,'',1],
    ['Approve','Approve',2,3,'',-1],['Build','Build',3,3,'',1],['UAT','UAT',0,4,'',-1],['Live','Live',0,5,'end',1]];
  const E=[[0,1],[1,2,'No'],[1,3,'Yes'],[3,4,'No'],[3,5,'Yes'],[5,6],[6,7],[7,8],[2,0]];              // the last one is the answer coming back
  // per quote: line to travel (-1 = straight from the quote), stop, rest in ms, what happens there. The last stop shows the text already on the page
  const WAY=[[[-1,0,1500,'AI agent drafts: As a customer, I want to see the stage my order is at.'],[0,1,1200,"Manali checks it against the call. It's clear."],[2,3,900,"It's needed in this release."],[4,5,900,'Manali approves the story.'],[5,6,700,'The team builds it.'],[6,7,800,'The client tests it.'],[7,8,1100]],
    [[-1,0,1500,'AI agent drafts: As a customer, I want to be told before my engineer visit moves.'],[0,1,1700,'How long before? The two managers gave different answers.'],[1,2,1900]],
    [[-1,0,1300,'AI agent notes it: customers do all this in an app.'],[0,1,900,"It's clear."],[2,3,1500,'Does the client need it now? "Next year maybe."'],[3,4,1500]]];
  const S=WAY.flatMap((w,k)=>w.map(([e,n,rest,say])=>({k,e,n,rest,say})));
  const quotes=[...box.querySelectorAll('.asks li')],says=quotes.map(q=>q.querySelector('.now')),LAST=says.map(s=>s.textContent),K=['#e3c794','#efb9cd','#b9d0b4'];
  const chips=quotes.map((q,k)=>{const c=document.createElement('span');c.className='word';c.setAttribute('aria-hidden','true');c.textContent=q.dataset.word;c.style.background=K[k];box.append(c);return c});
  let nodes,edges,spot,dock,from,up,i=calm?S.length:0,t=0,play=false,only=-1,inView=false,last=0,raf=0,fresh=calm;
  box.classList.add('ready');

  const draw=()=>{
    const W=map.clientWidth,H=map.clientHeight;if(!W)return;up=W<560;                                 // up: lanes become columns on a phone
    map.textContent='';const s=el('svg',{width:W,height:H},map),head=up?30:34;
    const cut=up?[0,.25,.46,.74,1]:[0,.25,.5,.75,1],L=up?W:H,T=(up?H-22:W-6)-head,xy=(a,l)=>up?[l,a]:[a,l];   // a: along the process, l: across the lanes
    LANES.forEach((n,k)=>{
      const a=L*cut[k]+(k?2:0),d=L*(cut[k+1]-cut[k])-(k?2:0);
      el('rect',{...(up?{x:a,y:0,width:d,height:H}:{x:0,y:a,width:W,height:d}),class:'lane'+(k===2?' me':'')},s);
      const x=el('text',up?{x:a+d/2,y:21,'text-anchor':'middle',class:'ln'}:{x:14,y:a+23,class:'ln'},s);x.textContent=n});
    const size=n=>{const f=N[n][4];return f==='end'?[13,13]:f?(up?[Math.min(36,L*.14-5),24]:[48,33]):up?[Math.min(37,L*(cut[N[n][2]+1]-cut[N[n][2]])/2-6),16]:[N[n][0].length<8?42:Math.min(58,T/12-6),21]};   // half width, half height
    const mid=n=>[head+T*(N[n][3]+.5)/6,L*(cut[N[n][2]]+cut[N[n][2]+1])/2+(up?0:5)];
    edges=E.map(([a,b,yes],k)=>{
      const [aa,al]=mid(a),[ba,bl]=mid(b),h=n=>{const z=size(n);return up?[z[1],z[0]]:z},A=h(a),B=h(b),sg=Math.sign;let pts;
      if(al===bl)pts=[[aa+A[0],al],[ba-B[0],bl]];
      else if(aa===ba)pts=[[aa,al+sg(bl-al)*A[1]],[ba,bl-sg(bl-al)*B[1]]];
      else if(k===0)pts=[[aa,al+A[1]],[aa,bl],[ba-B[0],bl]];                                          // leaves across the lane, arrives along it
      else pts=[[aa+sg(ba-aa)*A[0],al],[ba,al],[ba,bl-sg(bl-al)*B[1]]];
      const P=pts.map(p=>xy(...p)),p=el('path',{d:'M'+P.map(q=>q.join(' ')).join('L'),class:'edge'+(k===8?' back':'')},s);
      const [x,y]=P.at(-1),[u,v]=P.at(-2),dx=sg(Math.round(x-u)),dy=sg(Math.round(y-v));
      p.tip=el('path',{d:`M${x-dx*7-dy*5} ${y-dy*7-dx*5}L${x} ${y}L${x-dx*7+dy*5} ${y-dy*7+dx*5}`,class:'edge'},s);
      if(yes){const [mx,my]=[(P[0][0]+x)/2,(P[0][1]+y)/2],m=el('text',dy?{x:mx+8,y:my+5,class:'yn'}:{x:mx,y:my-(up&&p.getTotalLength()<40?20:8),'text-anchor':'middle',class:'yn'},s);m.textContent=yes}
      p.len=p.getTotalLength();return p});
    spot=[];dock=[];const ox=map.offsetLeft+map.clientLeft,oy=map.offsetTop+map.clientTop;
    nodes=N.map((n,k)=>{
      const [x,y]=xy(...mid(k)),[w,h]=size(k),g=el('g',{class:'node '+(n[4]||'task')},s);
      if(n[4]==='q')el('path',{d:`M${x-w} ${y}L${x} ${y-h}L${x+w} ${y}L${x} ${y+h}Z`},g);
      else if(n[4])el('circle',{cx:x,cy:y,r:13},g);else el('rect',{x:x-w,y:y-h,width:2*w,height:2*h,rx:8},g);
      const m=el('text',n[4]==='end'?(up?{x:x+19,y:y+5}:{x,y:y-22,'text-anchor':'middle'}):{x,y:y+5,'text-anchor':'middle'},g);m.textContent=n[up?1:0];
      const half=chips.map(c=>c.offsetWidth/2+3);
      dock[k]=chips.map((c,j)=>[ox+Math.max(half[j],Math.min(W-half[j],x)),oy+y+(up?1:n[5])*(h+(n[4]==='end'?15:up?10:11))]);return g});
    const b=box.getBoundingClientRect();
    from=quotes.map(q=>{const r=q.querySelector('mark').getBoundingClientRect();return [r.left-b.left+r.width/2,r.top-b.top+r.height/2]});
    edges.forEach(p=>p.at=u=>{const q=p.getPointAtLength(p.len*u);return [ox+q.x,oy+q.y]});paint()};

  const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],soft=u=>u<.5?2*u*u:1-(2-2*u)**2/2,time=c=>c.e<0?950:360+edges[c.e].len*.9;
  const paint=()=>{
    if(!nodes)return;const c=S[i],mv=c&&t<time(c),wasN=new Set(),wasE=new Set();
    S.forEach((s,j)=>{if(!c||j<i||(only>=0&&s.k!==c.k)){wasN.add(s.n);if(s.e>=0)wasE.add(s.e)}});
    box.classList.toggle('playing',!!c);if(c)map.style.setProperty('--k',K[c.k]);
    nodes.forEach((g,n)=>{g.classList.toggle('on',!!c&&!mv&&n===c.n);g.classList.toggle('done',wasN.has(n))});
    edges.forEach((p,n)=>[p,p.tip].forEach(q=>{q.classList.toggle('on',!!mv&&n===c.e);q.classList.toggle('done',wasE.has(n)||(!!c&&!mv&&n===c.e))}));
    quotes.forEach((q,k)=>{
      const cur=!!c&&c.k===k,fin=!c||(only>=0?!cur:k<c.k),st=cur?(mv?S[i-1]&&S[i-1].k===k?S[i-1]:null:c):null;
      q.classList.toggle('cur',cur);q.classList.toggle('wait',!cur&&!fin);
      const say=fin?LAST[k]:st?st.say||LAST[k]:'';if(says[k].textContent!==say){says[k].textContent=say;if(say&&cur)says[k].animate({opacity:[0,1]},250)}
      const w=chips[k];w.style.visibility=fin||cur?'visible':'hidden';if(!fin&&!cur)return;
      let p;if(fin)p=dock[WAY[k].at(-1)[1]][k];
      else if(!mv)p=dock[c.n][k];
      else{const u=soft(t/time(c)),d=dock[c.n][k];
        if(c.e<0){p=mix(from[k],d,u);if(!up)p[1]-=Math.sin(u*Math.PI)*24}
        else{p=edges[c.e].at(u);const a=dock[S[i-1].n][k];if(u<.3)p=mix(a,p,soft(u/.3));else if(u>.7)p=mix(p,d,soft((u-.7)/.3))}}
      w.style.transform=`translate(${p[0]}px,${p[1]}px) translate(-50%,-50%)`})};
  const tick=now=>{
    raf=0;if(!play||!inView)return;t+=Math.min(400,now-last);last=now;const c=S[i];
    if(t>=time(c)+c.rest){i++;t=0;if(!S[i]||(only>=0&&S[i].k!==only)){i=S.length;only=-1;fresh=false;set(false);paint();return}}
    paint();raf=requestAnimationFrame(tick)};
  const wake=()=>{if(play&&inView&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
  const set=v=>{play=v;btn.textContent=v?'Pause':S[i]||fresh?'Play':'Play again';wake()};
  const start=(n,k)=>{i=n;t=0;only=k;paint();draw();set(true);if(!inView)map.scrollIntoView({block:'center',behavior:calm?'instant':'smooth'})};
  btn.hidden=false;btn.onclick=()=>play?set(false):S[i]?set(true):start(0,-1);
  quotes.forEach((q,k)=>{const b=document.createElement('button');b.type='button';b.append(...q.childNodes);q.append(b);b.onclick=()=>start(S.findIndex(s=>s.k===k),k)});
  new ResizeObserver(draw).observe(map);draw();document.fonts&&document.fonts.ready.then(draw);
  new IntersectionObserver(es=>{inView=es.at(-1).isIntersecting;wake()},{threshold:.7}).observe(map);
  set(!calm);
})();

/* 2. Kolam lines around the dots: they cross the first screen once, then follow the mouse */
(()=>{
  const cv=$('kolam');if(!cv||calm)return cv&&cv.remove();
  const hero=cv.parentElement,text=hero.querySelector('.say'),c=cv.getContext('2d'),G=46;
  let W,H,cells=[],cols,sweep=-1,last=0,raf=0;
  const build=()=>{
    const d=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
    cols=Math.ceil(W/G/2)*2;const rows=Math.ceil(H/G/2)*2,ox=(W-cols*G)/2,oy=(H-rows*G)/2,o=hero.getBoundingClientRect(),s=text.getBoundingClientRect();
    const quiet=getComputedStyle(text).display!=='contents'?[s.left-o.left-10,s.right-o.left,s.top-o.top,s.bottom-o.top]:[0,W,0,H];
    cells=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const l=x<cols/2,u=y<rows/2,a=l?cols/2-1-x:x-cols/2,b=u?rows/2-1-y:y-rows/2;                // the same tile in all four quarters, mirrored
      const px=ox+x*G,py=oy+y*G,mx=px+G/2,my=py+G/2;
      cells.push({x:px,y:py,mx,my,f:((a+b)%2^(a*b%3===1?1:0)^(l?1:0)^(u?1:0)),v:0,k:mx>quiet[0]&&mx<quiet[1]&&my>quiet[2]&&my<quiet[3]?.3:.8})}
  };
  const arc=(x,y,a)=>{c.moveTo(x+Math.cos(a)*G/2,y+Math.sin(a)*G/2);c.arc(x,y,G/2,a,a+Math.PI/2)};
  const frame=now=>{
    raf=0;const dt=Math.min(.05,(now-last)/1000);last=now;let live=false;
    if(sweep>=0){sweep+=dt*W*.85;for(const q of cells)if(Math.abs(q.mx+q.my*.25-sweep)<G)q.v=Math.max(q.v,.95);if(sweep>W+H*.25+G)sweep=-1;live=true}
    c.clearRect(0,0,W,H);c.lineCap='round';c.lineWidth=2;
    for(const q of cells){if(q.v<.02){q.v=0;continue}live=true;
      c.strokeStyle=c.fillStyle=`rgba(227,199,148,${(q.v*q.k).toFixed(3)})`;c.beginPath();const {x,y}=q;
      if(q.f){arc(x,y,0);arc(x+G,y+G,Math.PI)}else{arc(x+G,y,Math.PI/2);arc(x,y+G,-Math.PI/2)}c.stroke();
      c.beginPath();c.arc(x,y,2.4,0,7);c.fill();q.v*=Math.exp(-dt*1.25)}
    if(live)raf=requestAnimationFrame(frame);else c.clearRect(0,0,W,H)};
  const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
  build();let rs;new ResizeObserver(()=>{clearTimeout(rs);rs=setTimeout(build,120)}).observe(hero);
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const o=hero.getBoundingClientRect(),x=e.clientX-o.left,y=e.clientY-o.top;
    for(const q of cells){const d=1-Math.hypot(q.mx-x,q.my-y)/118;if(d>0)q.v=Math.max(q.v,Math.min(1,d*1.5))}wake()},{passive:true});
  setTimeout(()=>{build();sweep=0;wake()},450);
})();

/* 3. A rangoli that is outlined and then filled, ring by ring, around the contact card */
(()=>{
  const foot=$('contact');if(!foot)return;
  const C={gold:'#c9a86a',sage:'#78947f',pink:'#efb9cd',cream:'#f2ebdd',deep:'#0f4a39'};
  const s=el('svg',{class:'rangoli','aria-hidden':'true'});foot.prepend(s);
  const P=(r,a)=>`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;
  const petal=(r0,r1,a,w)=>{const l=r1-r0;return `M${P(r0,a)}C${P(r0+l*.22,a-w)} ${P(r0+l*.68,a-w)} ${P(r1,a)}C${P(r0+l*.68,a+w)} ${P(r0+l*.22,a+w)} ${P(r0,a)}Z`};
  // kind, how many, inner radius, outer radius, half width, fill, outline, turned by half a step
  const WIDE=[['p',40,430,486,.034,C.gold,C.gold,0],['d',40,444,4.5,0,C.cream,0,1],['p',40,456,562,.068,C.deep,C.pink,1],['p',40,488,540,.032,C.pink,C.pink,1],['c',0,578,0,0,0,C.gold,0],['p',80,588,620,.024,C.sage,C.sage,0],['d',80,632,3.5,0,C.gold,0,1],['p',40,628,722,.056,C.deep,C.gold,1],['p',40,656,702,.026,C.cream,C.cream,1]];
  const SMALL=[['d',1,0,13,0,C.gold,0,0],['p',12,24,84,.36,C.pink,C.pink,0],['p',12,60,134,.25,C.deep,C.gold,1],['p',12,82,118,.11,C.gold,C.gold,1],['c',0,146,0,0,0,C.sage,0],['d',24,160,4.5,0,C.cream,0,0],['p',24,172,238,.125,C.deep,C.pink,1],['p',24,192,224,.058,C.pink,C.pink,1],['p',24,214,264,.07,C.sage,C.sage,0],['d',24,278,4.5,0,C.gold,0,0],['p',24,250,320,.108,C.deep,C.gold,1],['p',24,272,304,.05,C.cream,C.cream,1]];
  let mode;const draw=()=>{
    const wide=foot.clientWidth>=900;if(wide===mode)return;mode=wide;s.textContent='';
    s.setAttribute('viewBox',wide?'-730 -730 1460 1460':'-324 -324 648 324');s.classList.toggle('half',!wide);
    (wide?WIDE:SMALL).forEach(([k,n,r0,r1,w,fill,line,turn],ring)=>{
      const g=el('g',{},s);
      if(k==='c'){el('circle',{r:r0,fill:'none',stroke:line,pathLength:1,style:`--d:${ring*.26}s`,class:'ink'},g);return}
      for(let q=0;q<n;q++){const a=-Math.PI/2+(q+turn/2)*2*Math.PI/n,far=Math.abs(((q+turn/2)/n+.5)%1-.5)*2,d=(ring*.26+far*.7).toFixed(2);   // each ring grows from the top, both ways round
        if(k==='d')el('circle',{cx:r0*Math.cos(a),cy:r0*Math.sin(a),r:r1,fill,style:`--d:${d}s`,class:'dot'},g);
        else el('path',{d:petal(r0,r1,a,w),fill,stroke:line,pathLength:1,style:`--d:${d}s`,class:'ink'},g)}})};
  draw();new ResizeObserver(draw).observe(foot);
  if(calm)return;s.classList.add('mwait');
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){s.classList.replace('mwait','mgo');io.disconnect()}},{threshold:.3});io.observe(foot);
})();
})();
