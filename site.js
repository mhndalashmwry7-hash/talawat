/* تلاوات: متابعة الفاتحة، المقارنة بين المظهرين، اختبار الحفظ، والزجاج. بلا أي طلب خارج الموقع. */
(()=>{
const R=document.documentElement,$=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* عند نزول التطبيق: نضع رابط المتجر في data-store، فيصير «قريباً» زراً، وجوال أندرويد ينتقل للمتجر مباشرة (إلا مع ?stay) */
const store=R.dataset.store;
if(store){
 if(/Android/i.test(navigator.userAgent)&&!/[?&]stay\b/.test(location.search)&&!sessionStorage.getItem('went')){try{sessionStorage.setItem('went','1')}catch(e){}location.href=store}
 document.querySelectorAll('.soon').forEach(e=>{const a=document.createElement('a');a.className=e.className;a.href=store;a.textContent=e.dataset.get;e.replaceWith(a)});
}

const D=$('#data')&&JSON.parse($('#data').textContent);   /* صفحة الخصوصية: زجاج الشريط فقط */
const put=(e,o)=>{for(const k in o)e.style.setProperty('--'+k,o[k])};
const add=(c,p)=>{const e=document.createElement('i');e.className=c;p.append(e);return e};
/* كل كلمة قطعة من صورة الكلمات: مكانها في الصفحة، ومكانها في الصورة */
const words=(box,d)=>d.w.map(([x,y,iw,ih,sx,sy,bx,by,bw,bh,n])=>{const e=add(n?'wd n':'wd',box);put(e,{x,y,iw,ih,sx,sy,ox:bx+bw/2-x,oy:by+bh/2-y});e.b=[bx,by,bw,bh];return e});
const load=u=>new Promise(ok=>{const i=new Image();i.onload=i.onerror=ok;i.src=u});
const seen=(e,f,o)=>new IntersectionObserver(x=>f(x[x.length-1].isIntersecting),o).observe(e);

/* ===== متابعة التلاوة ===== */
if(D){
 const demo=$('#demo'),live=$('.live',demo),btn=$('.play',demo),txt=$('span',btn),say=[...document.querySelectorAll('[data-s]')];
 const BAD=8,tell=n=>say.forEach(e=>e.classList.toggle('hit',+e.dataset.s===n));
 let W,ring,Q,at=0,timer=0,run=false,want=false,shown=false;
 const go=k=>{const [x,y,w,h]=W[k].b,rh=(h+6)*.86;put(ring,{rx:x-5,ry:y+(h-rh)/2,rw:w+10,rh});W.forEach((e,i)=>e.classList.toggle('on',i===k))};
 /* مدة كل كلمة على قدر طولها، ووقفة عند رأس كل آية */
 const len=k=>300+W[k].b[2]*4.4+(D.fat.w[k+1]&&D.fat.w[k+1][10]?420:0);
 const steps=()=>{const s=[];Q.forEach((k,i)=>{
  if(k===BAD){s.push([()=>{go(k)},420],[()=>{W[k].classList.add('bad');tell(2);if(!calm){for(const e of [W[k],ring]){e.classList.remove('shk');void e.offsetWidth;e.classList.add('shk')}}},2100],[()=>tell(3),900]);return}
  s.push([()=>{go(k);if(i===0||k===BAD+6)tell(1)},len(k)])});
  s.push([()=>{ring.classList.remove('up');W.forEach(e=>e.classList.remove('on'));tell(0)},900]);return s};
 let S=[];
 const next=()=>{if(at>=S.length){stop();at=0;return}const [f,ms]=S[at++];f();timer=setTimeout(next,ms)};
 const face=()=>{btn.classList.toggle('run',run);const t=run?btn.dataset.stop:btn.dataset.start;txt.textContent=t;btn.setAttribute('aria-label',t)};
 const start=()=>{if(run)return;run=true;face();if(at===0)W.forEach(e=>e.classList.remove('bad'));ring.classList.add('up');next()};
 const stop=()=>{run=false;clearTimeout(timer);face()};
 const auto=()=>{if(shown&&!document.hidden){if(want)start()}else if(run)stop()};
 load('img/fat-words.webp').then(()=>{
  add('cover',live);ring=add('ring',live);W=words(live,D.fat);Q=W.map((e,i)=>i).filter(i=>!D.fat.w[i][10]);S=steps();go(Q[0]);W[Q[0]].classList.remove('on');
  btn.hidden=false;want=!calm;
  btn.addEventListener('click',()=>{if(run){want=false;stop()}else{want=true;start()}});
  const end=S.length;S.push([()=>{want=false},0]);
  seen(demo,v=>{shown=v;setTimeout(auto,v?700:0)},{threshold:.3});document.addEventListener('visibilitychange',auto)});
}

/* ===== ليلي ونهاري ===== */
if(D){
 const c=$('.cmp'),r=$('input',c),at=v=>{v=Math.max(0,Math.min(100,v));c.style.setProperty('--at',v+'%');r.value=v};let id=null;
 const mv=e=>{const q=c.getBoundingClientRect();at((e.clientX-q.left)/q.width*100)};
 r.addEventListener('input',()=>at(+r.value));
 c.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;c.setPointerCapture(id);mv(e)});
 c.addEventListener('pointermove',e=>{if(e.pointerId===id){c.classList.add('drag');mv(e)}});
 for(const t of ['pointerup','pointercancel'])c.addEventListener(t,()=>{id=null;c.classList.remove('drag')});
 /* حركة واحدة عند أول ظهور تبيّن أن الخط يُسحب */
 if(!calm){let once=false;at(88);seen(c,v=>{if(v&&!once){once=true;setTimeout(()=>{if(id===null)at(50)},250)}},{threshold:.45})}
}

/* ===== اختبار الحفظ ===== */
if(D){
 const box=$('.lines'),b=$('.btn'),W=words(box,D.ikh),N=W.length;let n=5;
 const show=()=>{W.forEach((e,i)=>e.classList.toggle('in',i<n));b.textContent=n>=N?b.dataset.again:b.dataset.next};
 b.hidden=false;show();
 b.addEventListener('click',()=>{if(n>=N)n=0;else{n++;if(n<N&&D.ikh.w[n][10])n++}show()});
}

/* ===== الزجاج: انكسار حقيقي للي خلفه، مثل زجاج التطبيق (كروم وما بني عليه) ===== */
if(/Chrom(e|ium)\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#a)')&&!matchMedia('(prefers-reduced-transparency:reduce)').matches){
 const NS='http://www.w3.org/2000/svg',box=document.createElementNS(NS,'svg');box.setAttribute('width','0');box.setAttribute('height','0');box.setAttribute('class','vh');box.setAttribute('aria-hidden','true');document.body.append(box);
 const map=(w,h,r,B)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h),d=m.data,hx=w/2,hy=h/2,bx=hx-r,by=hy-r;
  for(let j=0;j<h;j++){const py=j+.5-hy;for(let i=0;i<w;i++){const px=i+.5-hx,qx=Math.abs(px)-bx,qy=Math.abs(py)-by,ox=Math.max(qx,0),oy=Math.max(qy,0),l=Math.hypot(ox,oy),t=(r-l-Math.min(Math.max(qx,qy),0))/B;let nx=0,ny=0;
   if(l>0){nx=ox/l*Math.sign(px);ny=oy/l*Math.sign(py)}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
   const k=t>=1?0:t<=0?1:(1-t)**2,o=(j*w+i)*4;d[o]=127.5+127.5*nx*k;d[o+1]=127.5+127.5*ny*k;d[o+2]=128;d[o+3]=255}}
  x.putImageData(m,0,0);return c.toDataURL()};
 let n=0;const fit=e=>{const w=e.offsetWidth,h=e.offsetHeight;if(w<20||h<20||e.dataset.g===w+'x'+h)return;e.dataset.g=w+'x'+h;
  const id=e.dataset.id||(e.dataset.id='g'+n++),r=Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0,Math.min(w,h)/2),B=Math.min(16,h/2),s=Math.min(26,h*.5);
  const f=document.createElementNS(NS,'filter'),el=(t,o)=>{const q=document.createElementNS(NS,t);for(const k in o)q.setAttribute(k,o[k]);f.append(q)};
  for(const [k,v] of Object.entries({id,filterUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h,'color-interpolation-filters':'sRGB'}))f.setAttribute(k,v);
  el('feImage',{href:map(w,h,r,B),x:0,y:0,width:w,height:h,preserveAspectRatio:'none',result:'m'});el('feDisplacementMap',{in:'SourceGraphic',in2:'m',scale:s,xChannelSelector:'R',yChannelSelector:'G'});
  const old=$('#'+id,box);old?old.replaceWith(f):box.append(f);e.style.setProperty('--lg','blur('+(e.classList.contains('nav')?7:3)+'px) url(#'+id+') saturate(1.7) brightness(1.08)')};
 const ro=new ResizeObserver(x=>x.forEach(q=>fit(q.target)));document.querySelectorAll('.lg').forEach(e=>ro.observe(e));
}
})();
