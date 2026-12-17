const t=document.getElementById('title'),spans=[...t.children];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(){ // shrink headline until the widest line fits
  t.style.fontSize='';spans.forEach(s=>s.style.setProperty('--w',100));
  const need=Math.max(...spans.map(s=>{const r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().width}));
  const have=t.clientWidth;
  if(need>have)t.style.fontSize=parseFloat(getComputedStyle(t).fontSize)*have/need+'px';
  spans.forEach(s=>s.style.setProperty('--w',85));
}
document.fonts.ready.then(fit);addEventListener('resize',fit);
if(!still)t.closest('.hero').addEventListener('pointermove',e=>{
  spans.forEach((s,i)=>{const r=s.getBoundingClientRect();
    const d=Math.min(1,Math.abs(e.clientY-(r.top+r.height/2))/300);
    s.style.setProperty('--w',(75+25*(1-d)*(e.clientX/innerWidth)+(1-d)*0).toFixed(1));});
});
document.getElementById('yr').textContent=new Date().getFullYear();
/* loader */
const loader=document.getElementById('loader'),cnt=document.getElementById('cnt');
function finish(){loader.classList.add('done');setTimeout(()=>loader.hidden=true,1100)}
if(still||!window.gsap){cnt.textContent=100;finish()}
else{const n={v:0};gsap.to(n,{v:100,duration:1.8,ease:'power2.inOut',onUpdate:()=>cnt.textContent=Math.round(n.v),onComplete:finish})}
/* full-screen menu */
const menu=document.getElementById('menu'),mb=document.getElementById('menuBtn');
function setMenu(o){menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''}
mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* generated hero background */
const cv=document.getElementById('bg'),cx=cv.getContext('2d');
const dots=[...Array(7)].map((_,i)=>({x:Math.random(),y:Math.random(),r:.14+Math.random()*.2,vx:(Math.random()-.5)*.00025,vy:(Math.random()-.5)*.00025,c:i%2?'255,111,181':'255,210,63'}));
function paint(){const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight;cx.clearRect(0,0,w,h);
  dots.forEach(d=>{if(!still){d.x=(d.x+d.vx*16+1)%1;d.y=(d.y+d.vy*16+1)%1}
    const R=d.r*Math.max(w,h),g=cx.createRadialGradient(d.x*w,d.y*h,0,d.x*w,d.y*h,R);
    g.addColorStop(0,`rgba(${d.c},.8)`);g.addColorStop(1,`rgba(${d.c},0)`);cx.fillStyle=g;cx.fillRect(0,0,w,h)});
  if(!still)requestAnimationFrame(paint)}
paint();
/* scroll animations */
if(window.gsap&&window.ScrollTrigger&&!still){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('.head,figure,ol li,form').forEach(el=>gsap.from(el,{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
  gsap.to('.hero',{scale:.9,opacity:.35,ease:'none',scrollTrigger:{trigger:'.over',start:'top bottom',end:'top top',scrub:true}});
  gsap.utils.toArray('.art span').forEach(el=>gsap.fromTo(el,{yPercent:-25},{yPercent:25,ease:'none',scrollTrigger:{trigger:el.parentElement,scrub:true}}));
}
const out=document.getElementById('out'),copy=document.getElementById('copy');
document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  out.textContent=`Hi, I'm ${v('name')}. I'm looking for: ${v('need').toLowerCase()}.\n\n${v('msg')}`;
  out.hidden=copy.hidden=false;copy.textContent='Copy message';
});
copy.addEventListener('click',()=>{
  const fail=()=>{getSelection().selectAllChildren(out);copy.textContent='Selected, now copy it'};
  navigator.clipboard?navigator.clipboard.writeText(out.textContent).then(()=>copy.textContent='Copied',fail):fail();
});
