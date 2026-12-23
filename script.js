const $=s=>document.querySelectorAll(s),one=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=one('header button'),nav=one('nav');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
function count(el){const end=+el.dataset.n,t0=performance.now();(function step(t){const k=Math.max(0,Math.min((t-t0)/1200,1));el.textContent=Math.round(end*k)+el.dataset.s;if(k<1)requestAnimationFrame(step)})(t0)}
if(!calm){$('.mini b').forEach(count);
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.02});$('section>*').forEach(el=>io.observe(el))}}
// polaroids: one swaps at a time, and a photo is never on screen twice
const album={stage:'Tri-Valley Minicon',pair:'Amador Valley Minicon',dublin:'Dublin HS Conference',present:'Silicon Valley Conference',house:'Mountain House Minicon',banquet:'Amador Valley Banquet',crowd:'Tri-Valley Minicon',talk:'Dublin HS Conference'};
const pols=[...$('.pol')],queue=Object.keys(album);
const nameOf=i=>i.getAttribute('src').replace('.webp','');
pols.forEach((p,k)=>{const i=p.querySelector('img'),f=document.createElement('span');f.className='frame';i.before(f);f.append(i);i.src=queue[k]+'.webp';i.alt=p.querySelector('figcaption').textContent=album[queue[k]]});
let turn=0,busy=false;
if(pols.length&&!calm)setInterval(()=>{if(busy)return;const p=pols[turn++%pols.length],f=p.querySelector('.frame'),old=f.querySelector('img');
const shown=pols.map(x=>nameOf(x.querySelector('.frame img:last-child')));
queue.push(queue.shift());const name=queue.find(n=>!shown.includes(n));queue.splice(queue.indexOf(name),1);queue.push(name);
busy=true;const img=new Image();img.src=name+'.webp';img.alt=album[name];
img.decode().then(()=>{f.append(img);p.querySelector('figcaption').textContent=album[name];img.animate([{opacity:0,transform:'scale(1.12)'},{opacity:1,transform:'none'}],{duration:600}).onfinish=()=>{old.remove();busy=false}}).catch(()=>busy=false)},1500);
// home goat race
const race=one('.race');
if(race){const marks=$('.track b');const goat=p=>{race.style.setProperty('--p',p);race.style.setProperty('--y',-Math.abs(Math.sin(p*Math.PI*7))*26+'px');marks.forEach((m,i)=>m.classList.toggle('lit',p>=(i+.6)/4.4));race.classList.toggle('done',p===1);race.querySelector('span').textContent=p===1?'GOAT status unlocked!':'GOAT status'};
if(calm)goat(1);else requestAnimationFrame(function loop(t){goat(Math.min((t%7000)/5000,1));requestAnimationFrame(loop)})}
// plan path: goat follows the scroll
const path=one('.path');
if(path){const walk=()=>{const r=path.getBoundingClientRect(),y=Math.max(0,Math.min(innerHeight*.5-r.top,r.height-130));one('.walker').style.top=y+'px';$('.stop').forEach(s=>s.classList.toggle('lit',y>=s.offsetTop-40))};addEventListener('scroll',walk,{passive:true});walk()}
// reference letters: paste each link into data-letter="" in references.html
$('.letter-link').forEach(a=>{if(a.dataset.letter){a.href=a.dataset.letter;a.target='_blank';a.rel='noopener'}else a.onclick=e=>{e.preventDefault();a.textContent='Letter coming soon'}});
// portfolio pop-up
if(one('.peek')){const d=document.createElement('dialog');document.body.append(d);d.onclick=()=>d.close();$('.peek').forEach(b=>b.onclick=()=>{const i=b.querySelector('img');d.innerHTML=`<img src="${i.getAttribute('src')}" alt="${i.alt}">`;d.showModal()})}

