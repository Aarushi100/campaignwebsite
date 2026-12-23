const $=s=>document.querySelectorAll(s),menu=document.querySelector('header button'),nav=document.querySelector('nav');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
$('[role=tab]').forEach((t,i,all)=>t.onclick=()=>{all.forEach(x=>x.setAttribute('aria-selected',x===t));$('.panel').forEach((p,j)=>p.hidden=i!==j)});
function count(el){const end=+el.dataset.n,t0=performance.now();(function step(t){const k=Math.max(0,Math.min((t-t0)/1200,1));el.textContent=Math.round(end*k).toLocaleString();if(k<1)requestAnimationFrame(step)})(t0)}
if('IntersectionObserver'in window&&!calm){
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)}),{threshold:.05});
$('section>*').forEach(el=>io.observe(el))}
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
$('section,.hero').forEach(s=>spy.observe(s));
