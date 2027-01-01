// Small helpers shared by every page
const gbp=(n,d=0)=>'£'+n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(n,d=1)=>(n*100).toFixed(d)+'%';
const day=s=>+s.slice(8)+' '+'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[s.slice(5,7)-1];
const rag=p=>p<.05?'Green':p<=.07?'Amber':'Red';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const barRow=(name,share,value,cls='')=>`<div class="bar ${cls}"><span class="n">${esc(name)}</span><span class="tr"><span class="fi" style="width:${(share*100).toFixed(1)}%"></span></span><span class="v">${value}</span></div>`;
// Top menu on phones: opens from the button, closes on a link, a tap outside or Escape
{const b=document.querySelector('.mbtn'),open=v=>b.setAttribute('aria-expanded',v),isOpen=()=>b.getAttribute('aria-expanded')==='true';
b.onclick=()=>open(!isOpen());
document.getElementById('menu').onclick=e=>{if(e.target.closest('a'))open(false)};
document.addEventListener('pointerdown',e=>{if(isOpen()&&!e.target.closest('header.top'))open(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){open(false);b.focus()}})}
