const $=s=>document.querySelectorAll(s),one=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=one('header button'),nav=one('nav');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
function count(el){const end=+el.dataset.n,t0=performance.now();(function step(t){const k=Math.max(0,Math.min((t-t0)/1200,1));el.textContent=Math.round(end*k)+el.dataset.s;if(k<1)requestAnimationFrame(step)})(t0)}
if(!calm){$('.mini b').forEach(count);
if('IntersectionObserver'in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.02});$('section>*').forEach(el=>io.observe(el))}}
// polaroids: crossfade one at a time
const spare=[['house','Mountain House Minicon'],['banquet','Amador Valley Banquet'],['crowd','Tri-Valley Minicon'],['talk','Dublin HS Leadership Conference']];
const pols=$('.pol');
pols.forEach(p=>{const i=p.querySelector('img'),f=document.createElement('span');f.className='frame';i.before(f);f.append(i);
const n=i.getAttribute('src'),c=p.querySelector('figcaption');if(n.startsWith('stage'))c.textContent='Tri-Valley Minicon';if(n.startsWith('pair'))c.textContent='Amador Valley Minicon';if(n.startsWith('dublin')||n.startsWith('talk'))c.textContent='Dublin HS Leadership Conference';if(n.startsWith('present'))c.textContent='Silicon Valley Summer Conference'});
let turn=0;
if(pols.length&&!calm)setInterval(()=>{const p=pols[turn++%pols.length],f=p.querySelector('.frame'),c=p.querySelector('figcaption'),old=f.lastElementChild;
const [name,label]=spare.shift(),img=new Image();img.src=name+'.webp';img.alt=label;
img.decode().then(()=>{spare.push([old.getAttribute('src').replace('.webp',''),c.textContent]);f.append(img);c.textContent=label;img.animate([{opacity:0,transform:'scale(1.12)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease'}).onfinish=()=>old.remove()}).catch(()=>spare.push([name,label]))},1400);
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
// footer herd
let taps=0;one('.herd').onclick=e=>{const foot=one('footer'),box=foot.getBoundingClientRect(),b=e.currentTarget.getBoundingClientRect();one('.count').textContent=++taps<5?`${5-taps} more taps to GOAT status`:'GOAT status unlocked!';
if(calm)return;for(let i=0;i<(taps===5?30:8);i++){const g=new Image();g.src='goat.webp';g.alt='';g.className='fly';g.style.cssText=`left:${b.left-box.left+b.width/2-28}px;top:${b.top-box.top+40}px;--x:${(Math.random()-.5)*700}px;--y:${-Math.random()*380}px;--t:${(Math.random()-.5)*360}deg`;foot.append(g);setTimeout(()=>g.remove(),1700)}};
$('[data-go]').forEach(b=>b.onclick=()=>one('.shelf').scrollBy({left:b.dataset.go*360,behavior:calm?'auto':'smooth'}));
