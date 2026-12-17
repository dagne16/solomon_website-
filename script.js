// =====================================================================
//  EDIT HERE: every number, contact detail and link on the website.
//  Change a value, save, refresh. Nothing else needs touching.
// =====================================================================
const SITE={
 // Counters ("value" counts up to this number, "suffix" is shown after it)
 years:     {value:4,         suffix:'+'},   // Years in social media
 campaigns: {value:100,       suffix:'+'},   // Campaigns managed
 platforms: {value:4,         suffix:''},    // Platforms managed
 platformsList:'Facebook · Instagram · TikTok · Telegram',
 views:     {value:100000000, suffix:'+'},   // Grow: total views
 likes:     {value:200000,    suffix:'+'},   // Grow: total likes
 comments:  {value:25000,     suffix:''},    // Grow: total comments
 // Grow graph: any list of numbers (the line is drawn from these, left to right)
 graph:[10,720,30,25,45,730,255,160,285,75,70,75,240,530,135,105,205,100,105,330,970],
 // Contact details (the phone, email and Telegram buttons everywhere use these)
 phone:'+251 91 069 4202',
 email:'Solomontibebu6942@gmail.com',
 telegram:'Solomonious',
 instagram:'https://www.instagram.com/mikesolo.jr/',
 facebook:'https://facebook.com/',
 tiktok:'https://www.tiktok.com/@solojr101',
 year:'auto',  // footer year: 'auto' or a number such as 2026
 intro:true     // fog opening on Home: true = on, false = off
};
// =====================================================================
//  WORK PAGE PROJECTS: this is where the Work page text is edited.
//  Each project has:
//    title   the name shown under the picture and in the details
//    image   the picture file inside the assets folder
//    about   the text under "ABOUT THE PROJECT"
//    role    the text under "WHAT I DID"
//    result  the text under "RESULT"
//  Keep the quotes and the commas. To add a project, copy one block and paste it at the end.
//  (The three small headings themselves are in WORK_LABELS just below.)
// =====================================================================
const WORK_LABELS={about:'About the project',role:'What I did',result:'Result'};
const PROJECTS=[
 {
  title:'Lion’s Pride Van Branding',
  image:'assets/project-9.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'M-PESA All-in-One App',
  image:'assets/project-1.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'M-PESA Merchant Payments',
  image:'assets/project-2.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'M-PESA Merchant Rewards',
  image:'assets/project-3.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'PayPal × M-PESA Announcement',
  image:'assets/project-4.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'Safaricom 07 to 09 (Amharic)',
  image:'assets/project-5.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'Safaricom 07 to 09 (English)',
  image:'assets/project-6.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'Gold Outlets Grocery Visual',
  image:'assets/project-7.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 },
 {
  title:'M-PESA × Dala Studio',
  image:'assets/project-8.webp',
  about:'Write about the project here: the client, the goal and the idea.',
  role:'Write what you designed or managed.',
  result:'Write the outcome here.'
 }
];

(()=>{
 // counters
 document.querySelectorAll('[data-key]').forEach(el=>{
  const v=SITE[el.dataset.key];if(v===undefined)return;
  if(typeof v==='string'){el.textContent=v;return}
  el.dataset.to=el.dataset.total=v.value;el.dataset.suf=v.suffix||'';
  el.textContent=el.classList.contains('n')?v.value.toLocaleString('en-US')+(v.suffix||''):'0';
 });
 // graph
 const g=document.querySelector('.grow svg polyline'),dot=document.querySelector('.grow svg circle');
 if(g&&SITE.graph.length>1){const m=Math.max(...SITE.graph,1),n=SITE.graph.length-1,
  pts=SITE.graph.map((v,i)=>[10+i*580/n,205-v/m*184]);
  g.setAttribute('points',pts.map(p=>p.map(c=>c.toFixed(1)).join(',')).join(' '));
  dot.setAttribute('cx',pts[n][0]);dot.setAttribute('cy',pts[n][1])}
 // contact links and text
 const digits=SITE.phone.replace(/[^+\d]/g,''),tg=SITE.telegram.replace('@',''),
  href={phone:'tel:'+digits,email:'mailto:'+SITE.email,telegram:'https://t.me/'+tg,instagram:SITE.instagram,facebook:SITE.facebook,tiktok:SITE.tiktok},
  text={phone:SITE.phone,email:SITE.email,telegram:'@'+tg};
 document.querySelectorAll('[data-site]').forEach(a=>{const k=a.dataset.site;a.href=href[k];if('text' in a.dataset&&text[k])a.textContent=text[k]});
 const y=SITE.year==='auto'?new Date().getFullYear():SITE.year;
 document.querySelectorAll('.copyright').forEach(c=>c.textContent=c.textContent.replace(/\d{4}/,y));
})();


(() => {
 const root=document.documentElement, toggle=document.getElementById('themeToggle');
 const label=document.getElementById('themeLabel'), icon=document.getElementById('themeIcon');
 function apply(theme){
  const dark=theme==='dark'; root.dataset.theme=theme;
  label.textContent=dark?'LIGHT MODE':'DARK MODE';
  icon.textContent=dark?'☼':'☾';
  toggle.setAttribute('aria-pressed',String(dark));
  toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content=dark?'#20212a':'#f8f5ec';
  try{localStorage.setItem('solomon-social-theme',theme)}catch(e){}
 }
 let initial='light'; try{initial=localStorage.getItem('solomon-social-theme')||'light'}catch(e){}
 apply(initial);
 toggle.addEventListener('click',()=>apply(root.dataset.theme==='light'?'dark':'light'));
})();

// Water fill: wrap every text block; click keeps it filled
document.querySelectorAll('h1,h2,h3,p,a,strong,small:not(.footer-logo small),.brand-track span,.footer-logo').forEach(el=>{
 if(el.matches('.logo,.social a')||el.parentElement.closest('a')||el.querySelector('.water'))return;
 const w=document.createElement('span');w.className='water';
 w.append(...el.childNodes);el.append(w);
 el.addEventListener('click',()=>w.classList.toggle('filled'));
});
// Opening: the fog clears by itself, spreading out from the centre. Plays when the site opens and every time you return to Home.
const playFog=()=>{
 const hero=document.querySelector('.hero');
 if(!SITE.intro||document.querySelector('.frost')||!hero||!hero.offsetParent||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const f=document.createElement('div');f.className='frost';f.setAttribute('aria-hidden','true');
 // car-window fog: fine mist, dense tiny beads, bigger drops and short wet trails
 const dpr=Math.min(1.5,devicePixelRatio||1),CW=Math.round(innerWidth*dpr),CH=Math.round(innerHeight*dpr),area=CW*CH;
 const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const x=cv.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
 // uneven mist: soft light and dark patches
 for(let i=0;i<46;i++){const px=R(0,CW),py=R(0,CH),r=R(.08,.3)*Math.max(CW,CH),g=x.createRadialGradient(px,py,0,px,py,r),l=Math.random()<.6;
  g.addColorStop(0,l?'rgba(255,255,255,.10)':'rgba(70,60,45,.08)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2)}
 // beads gather in patches
 const dens=[...Array(7)].map(()=>[R(0,CW),R(0,CH),R(.15,.4)*Math.max(CW,CH)]);
 const thick=(px,py)=>dens.reduce((s,[cx,cy,r])=>s+Math.exp(-((px-cx)**2+(py-cy)**2)/(r*r)),.35);
 const bead=(px,py,r,spec)=>{
  x.beginPath();x.ellipse(px,py,r,r*R(.95,1.2),0,0,7);x.fillStyle='rgba(35,32,28,.26)';x.fill();           // shaded top edge
  x.beginPath();x.ellipse(px+r*.22,py+r*.28,r*.72,r*.74,0,0,7);x.fillStyle='rgba(255,252,240,.34)';x.fill(); // light gathers low
  if(spec){x.beginPath();x.arc(px-r*.32,py-r*.35,Math.max(.6,r*.2),0,7);x.fillStyle='rgba(255,255,255,.85)';x.fill()}};
 for(let i=0,n=area/260;i<n;i++){const px=R(0,CW),py=R(0,CH);if(Math.random()<thick(px,py)/1.6)bead(px,py,R(.7,2.1)*dpr,false)}
 for(let i=0,n=area/5200;i<n;i++)bead(R(0,CW),R(0,CH),R(2.4,5.5)*dpr,true);
 for(let i=0,n=area/16000;i<n;i++){const px=R(0,CW),py=R(0,CH*.85),len=R(30,150)*dpr,w=R(1.2,2.6)*dpr,dx=R(-5,5)*dpr;
  const g=x.createLinearGradient(0,py,0,py+len);g.addColorStop(0,'rgba(40,36,30,.30)');g.addColorStop(1,'rgba(40,36,30,0)');
  x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+dx,py+len*.5,px+dx*1.4,py+len);x.lineWidth=w;x.lineCap='round';x.strokeStyle=g;x.stroke();
  x.lineWidth=w*.35;x.strokeStyle='rgba(255,255,255,.28)';x.stroke();bead(px,py,R(3,6)*dpr,true)}
 f.style.backgroundImage=`url(${cv.toDataURL()})`;
 document.body.append(f);
 const max=Math.hypot(innerWidth,innerHeight)/2,t0=performance.now();
 (function draw(now){
  const k=Math.min(1,Math.max(0,(now-t0-500)/2000)),r=k*k*(3-2*k)*max*1.25,soft=Math.max(1,r*.35);
  f.style.webkitMaskImage=f.style.maskImage=`radial-gradient(circle at 50% 50%,transparent ${Math.max(0,r-soft)}px,#000 ${r}px)`;
  if(k<1)requestAnimationFrame(draw);else f.remove();
 })(t0);
};
setTimeout(playFog,0);
let page=location.hash.slice(1)||'home';
addEventListener('hashchange',()=>{const to=location.hash.slice(1)||'home';if(to==='home'&&page!=='home')setTimeout(playFog,30);page=to});
// Brand slider: loops by itself, arrows jump one logo
const move=document.querySelector('.brand-move');
if(move){
 const loop=move.animate([{transform:'translateX(0)'},{transform:'translateX(-50%)'}],{duration:24000,iterations:Infinity});
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)loop.pause();
 const jump=d=>loop.currentTime=((Number(loop.currentTime)+d*2400)%24000+24000)%24000;
 document.querySelector('.brand-arrow.prev').onclick=()=>jump(-1);
 document.querySelector('.brand-arrow.next').onclick=()=>jump(1);
}
// Home: stat numbers count again and again by themselves
document.querySelectorAll('.stat .n').forEach((n,i)=>{
 const to=Number(n.dataset.to),suf=n.dataset.suf||'';
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const play=()=>{const t0=performance.now();(function tick(now){const k=Math.min(1,(now-t0)/1800);n.textContent=Math.round(to*(1-(1-k)**3)).toLocaleString('en-US')+(k>=1?suf:'');if(k<1)requestAnimationFrame(tick)})(t0)};
 setTimeout(()=>{play();setInterval(play,6000)},i*300);
});
// Home: Grow counters and graph play by themselves, again and again while on screen
const grow=document.querySelector('.grow');
if(grow){
 const fmt=v=>Math.round(v).toLocaleString('en-US'),bar=grow.querySelector('.bar i');
 const items=['.count','.likes','.comments'].map(q=>grow.querySelector(q));
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let seen=false,running=false;
 const label=(e,v,done)=>e.textContent=fmt(v)+(done?(e.dataset.suf||''):'');
 const finish=()=>{items.forEach(e=>label(e,e.dataset.total,true));bar.style.width='100%'};
 // lock each number to its final width so the labels beside it never shift while counting
 const lock=()=>items.forEach(e=>{e.style.minWidth='0';label(e,e.dataset.total,true);e.style.minWidth=Math.ceil(e.getBoundingClientRect().width)+'px'});
 const relock=()=>{if(grow.offsetParent&&!running){lock();items.forEach(e=>label(e,0,false))}};
 addEventListener('resize',relock);addEventListener('hashchange',()=>setTimeout(relock,60));setTimeout(relock,300);
 const cycle=()=>{
  if(!seen){running=false;return}
  running=true;lock();
  grow.classList.add('reset');grow.classList.remove('go');items.forEach(e=>label(e,0,false));bar.style.width='0';
  void grow.offsetWidth;grow.classList.remove('reset');
  requestAnimationFrame(()=>grow.classList.add('go'));
  const t0=performance.now();let shown=0;
  (function tick(now){const k=Math.min(1,(now-t0)/3000);
   if(k<1&&now-shown<45){requestAnimationFrame(tick);return}     // about 22 updates a second: steady, no flicker
   shown=now;const e=1-(1-k)**2.5;
   items.forEach(el=>label(el,el.dataset.total*e,k>=1));bar.style.width=e*100+'%';
   if(k<1)requestAnimationFrame(tick);else setTimeout(cycle,4500)})(t0);
 };
 if(still){grow.classList.add('go');finish()}
 else new IntersectionObserver(l=>{seen=l.some(x=>x.isIntersecting);if(seen&&!running)cycle()},{threshold:.15}).observe(grow);
}
// ================= Work page =================
const vr=document.querySelector('.vr');
if(vr){
 document.querySelectorAll('.flow-detail h4').forEach((h,i)=>h.textContent=Object.values(WORK_LABELS)[i]);
 const panel=document.querySelector('.flow-detail'),n=PROJECTS.length;
 const get=i=>PROJECTS[i];
 const paint=(el,p,fit)=>{el.style.background=p.image?`url("${p.image}") center/${fit} no-repeat #fff`:'#5b1420'};
 const refresh=i=>vr.querySelectorAll(`.tile[data-i="${i}"]`).forEach(t=>{const p=get(i);t.querySelector('b').textContent=p.title;t.setAttribute('aria-label',p.title);paint(t.querySelector('.pic'),p,'cover')});
 let cur=0;
 const show=i=>{cur=i;const p=get(i);paint(panel.querySelector('.shot'),p,'contain');panel.querySelector('h3').textContent=p.title;panel.querySelectorAll('[data-k]').forEach(e=>e.textContent=p[e.dataset.k]);panel.hidden=false};
 const tile=i=>{const t=document.createElement('button');t.type='button';t.className='tile';t.dataset.i=i;
  t.innerHTML=`<span class="pic"></span><span class="cap"><b></b><i>${String(i+1).padStart(2,'0')}</i></span>`;
  t.onclick=()=>{show(i);panel.scrollIntoView({behavior:'smooth',block:'nearest'})};return t};
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const rows=[...vr.querySelectorAll('.vr-row')].map((row,r)=>{
  const track=row.firstElementChild,order=PROJECTS.map((p,i)=>i);if(r)order.push(...order.splice(0,3));
  for(let c=0;c<4;c++)order.forEach(i=>track.append(tile(i)));
  return {row,track,tiles:[...track.children],pos:0,vel:0,dir:r?1:-1,hold:false,spots:[],half:1,W:1};
 });
 PROJECTS.forEach((p,i)=>refresh(i));
 const measure=()=>rows.forEach(o=>{o.W=o.row.clientWidth;o.half=o.track.offsetWidth/2;o.spots=o.tiles.map(t=>t.offsetLeft+t.offsetWidth/2)});
 const bend=o=>{
  const off=-(((-o.pos)%o.half)+o.half)%o.half;
  o.track.style.transform=`translateX(${off}px)`;
  o.tiles.forEach((t,k)=>{const nx=(o.spots[k]+off-o.W/2)/(o.W/2),c=Math.max(-1.4,Math.min(1.4,nx));
   t.style.transform=`translateZ(${c*c*150}px) rotateY(${-c*42}deg)`});
 };
 let last=performance.now();
 const frame=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
  if(vr.offsetParent&&rows.some(o=>o.row.clientWidth!==o.W||o.half<20))measure();
  rows.forEach(o=>{if(o.half<20)return;if(!o.hold)o.pos+=o.dir*(reduce?8:28)*dt;o.pos+=o.vel*dt;o.vel*=.92;bend(o)});requestAnimationFrame(frame)};
 measure();addEventListener('resize',measure);addEventListener('load',measure);requestAnimationFrame(frame);
 const nudge=d=>rows.forEach(o=>o.vel+=d*o.dir*1100);
 vr.querySelector('.prev').onclick=()=>nudge(-1);vr.querySelector('.next').onclick=()=>nudge(1);
 rows.forEach(o=>{o.row.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)rows.forEach(x=>x.hold=true)});
  o.row.addEventListener('mouseleave',()=>rows.forEach(x=>x.hold=false))});
 panel.querySelector('.close').onclick=()=>panel.hidden=true;
}

// Single-page routing (#home, #services, #work, #about, #contact)
function route(){const n=location.hash.slice(1)||'home',pages=[...document.querySelectorAll('[data-page]')],
 cur=pages.find(p=>p.dataset.page===n)||pages[0];pages.forEach(p=>p.hidden=p!==cur);
 document.querySelectorAll('.nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+cur.dataset.page));
 document.querySelectorAll('.water.filled').forEach(w=>w.classList.remove('filled'));scrollTo(0,0);
 document.title=(cur.dataset.page==='home'?'':cur.dataset.page[0].toUpperCase()+cur.dataset.page.slice(1)+' | ')+'Solomon Tibebu'}
addEventListener('hashchange',route);route();
// Showreel: plays only while on screen (saves data and battery)
const reel=document.querySelector('.reel');
if(reel){reel.muted=true;reel.addEventListener('playing',()=>reel.classList.add('on'));
 new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting&&!matchMedia('(prefers-reduced-motion:reduce)').matches)reel.play().catch(()=>{});else reel.pause()}),{threshold:.25}).observe(reel)}

// Phones and tablets have no hover: a tap plays the hover effect instead (for about a second)
(()=>{
 if(!matchMedia('(hover:none)').matches)return;
 const mirror=group=>[...group.cssRules].forEach(rule=>{
  if(rule.selectorText){
   if(rule.selectorText.includes(':hover'))
    group.insertRule(rule.selectorText.replace(/:hover/g,'.hot')+'{'+rule.style.cssText+'}',group.cssRules.length);
  }else if(rule.cssRules&&rule.constructor.name!=='CSSKeyframesRule')mirror(rule);
 });
 [...document.styleSheets].forEach(s=>{try{mirror(s)}catch(e){}});   // cross-site font sheet is skipped
 let lit=[],timer;
 document.addEventListener('click',e=>{
  lit.forEach(n=>n.classList.remove('hot'));lit=[];clearTimeout(timer);
  for(let n=e.target;n&&n!==document.documentElement;n=n.parentElement){n.classList.add('hot');lit.push(n)}
  timer=setTimeout(()=>{lit.forEach(n=>n.classList.remove('hot'));lit=[]},1100);
 },true);
})();

// Mouse: a soft ring follows the arrow; over pictures it turns into a red circle with an arrow
(()=>{
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const ring=document.createElement('div');ring.className='cursor-ring';ring.setAttribute('aria-hidden','true');ring.innerHTML='<span>↗</span>';document.body.append(ring);
 let mx=-100,my=-100,x=-100,y=-100,shown=false;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(!shown){x=mx;y=my;shown=true;ring.classList.add('on')}
  const t=e.target.closest?e.target:null;
  ring.classList.toggle('view',!!(t&&t.closest('.tile,.reel-wrap,.van,.stage .fl,.shot')));
  ring.classList.toggle('big',!!(t&&t.closest('a,button,.water,.tile')&&!ring.classList.contains('view')));
 },{passive:true});
 document.addEventListener('mouseleave',()=>{shown=false;ring.classList.remove('on')});
 addEventListener('mousedown',()=>ring.classList.add('down'));addEventListener('mouseup',()=>ring.classList.remove('down'));
 (function loop(){x+=(mx-x)*.16;y+=(my-y)*.16;ring.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(loop)})();
})();
