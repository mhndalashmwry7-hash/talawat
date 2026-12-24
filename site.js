/* تلاوات: متابعة الفاتحة، المقارنة بين المظهرين، اختبار الحفظ، تداخل الأقسام، قائمة اللغات، والزجاج. بلا أي طلب خارج الموقع. */
(()=>{
const R=document.documentElement,$=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ما ينفتح داخل صفحة موقع ثاني (أحد يحط موقعنا داخل موقعه كأنه له): يطلع لنافذته، ولو انمنع ما يظهر شيء */
if(top!==self){R.hidden=true;try{top.location.replace(location.href)}catch(e){}return}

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
let keep=null,bend=null,hold=!!D&&!calm,stage=()=>{};   /* stage: متابعة التلاوة تقف إذا ذاب الجوال وترجع إذا رجع. hold: تنتظر أول مرة حتى تخلص العدسة من العنوان. bend: زجاج العدسة */

/* ===== متابعة التلاوة ===== */
if(D){
 const demo=$('#demo'),live=$('.live',demo),btn=$('.play',demo),txt=$('span',btn),say=[...document.querySelectorAll('[data-s]')];
 const BAD=8,tell=n=>say.forEach(e=>e.classList.toggle('hit',+e.dataset.s===n));
 let W,ring,Q,at=0,timer=0,run=false,want=false,shown=false,solid=true;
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
 const auto=()=>{if(shown&&solid&&!hold&&!document.hidden){if(want)start()}else if(run)stop()};
 load('img/fat-words.webp').then(()=>{
  add('cover',live);ring=add('ring',live);W=words(live,D.fat);Q=W.map((e,i)=>i).filter(i=>!D.fat.w[i][10]);S=steps();go(Q[0]);W[Q[0]].classList.remove('on');
  btn.hidden=false;want=!calm;
  btn.addEventListener('click',()=>{if(run){want=false;stop()}else{want=true;start()}});
  const end=S.length;S.push([()=>{want=false},0]);
  seen(demo,v=>{shown=v;setTimeout(auto,v?700:0)},{threshold:.3});document.addEventListener('visibilitychange',auto);
  stage=v=>{if(v!==solid){solid=v;auto()}else if(shown)auto()}});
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

/* ===== قائمة اللغات: تنقفل باللمس خارجها أو بزر الرجوع Esc، وتغيير اللغة يبقيك في نفس المكان من الصفحة ===== */
{
 const m=$('.lng');
 if(m&&m.open!==undefined){
  document.addEventListener('pointerdown',e=>{if(m.open&&!m.contains(e.target))m.open=false});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;$('summary',m).focus()}});
  const S=[...document.querySelectorAll('main>section')];
  if(S.length){
   $('.langs',m).addEventListener('click',e=>{if(!e.target.closest('a'))return;const y=innerHeight/2,i=S.findIndex(x=>x.getBoundingClientRect().bottom>y);if(scrollY<40||i<0)return;const q=S[i].getBoundingClientRect();try{sessionStorage.setItem('keep',i+'|'+((y-q.top)/q.height))}catch(e){}});
   let k=null;try{k=sessionStorage.getItem('keep');sessionStorage.removeItem('keep')}catch(e){}
   if(k&&!location.hash){const [i,f]=k.split('|').map(Number);keep=()=>{const q=S[i].getBoundingClientRect();scrollTo({top:scrollY+q.top+f*q.height-innerHeight/2,behavior:'instant'})}}
  }
 }
}

/* ===== الشريط: يختفي وأنت نازل ويرجع أول ما تصعد ===== */
{
 const n=$('.nav'),v=$('.veil');let y=scrollY;
 const f=()=>{const t=Math.max(0,scrollY);if(Math.abs(t-y)>6){n.classList.toggle('off',t>y&&t>140);y=t}if(v)v.classList.toggle('on',t>24&&!n.classList.contains('off'))};
 addEventListener('scroll',f,{passive:true});f();
}

/* ===== التداخل ===== */
if(D&&!calm){
 R.classList.add('mo');
 const cl=v=>v<0?0:v>1?1:v,wide=matchMedia('(min-width:920px)');
 const fx=(e,k)=>{k=Math.round(k*50)/50;if(e.k===k)return;e.k=k;e.style.filter=k?'blur('+(k*9).toFixed(1)+'px)':'';e.style.opacity=k?(1-k).toFixed(2):''};
 /* الذوبان: p من ٠ إلى ١، وبين a وb (بالبكسل من أعلى الصورة) تختفي الصورة تدريجياً، وما بعد b ذهب كله */
 const melt=(m,p,a,b)=>{const z=p>=.97;if(m.z!==z){m.z=z;m.style.opacity=z?0:''}const v=p>0&&!z,g=v?'linear-gradient(#000 '+Math.round(a)+'px,transparent '+Math.round(b)+'px)':'',f=v?'blur('+(9*cl(p*1.25)).toFixed(1)+'px)'+(p>.55?' opacity('+(1-cl((p-.55)/.42)).toFixed(2)+')':''):'';if(m.g!==g){m.g=g;m.style.webkitMaskImage=g;m.style.maskImage=g}if(m.f!==f){m.f=f;m.style.filter=f}};
 const split=e=>{const o=[];for(const t of [...e.childNodes])if(t.nodeType===3){const f=document.createDocumentFragment();t.data.split(/(\s+)/).forEach(w=>{if(/\S/.test(w)){const q=document.createElement('span');q.className='q';q.textContent=w;f.append(q);o.push(q)}else if(w)f.append(w)});t.replaceWith(f)}return o};
 const phone=$('#demo'),light=$('.hero .lat');
 const scn=[...document.querySelectorAll('.scn')].map((s,i)=>{const h=$('h2',s.nextElementSibling),m=$('.mlt',s);return{h,m,hero:!i,pin:$('.pin',s),box:m.firstElementChild,cover:[...$('.tx',s).children].reverse(),q:[...split(h),...split(h.nextElementSibling)],on:-1}});
 /* بطاقات تمشي فوق عنوانها بلا وقوف (الجوال فقط) */
 const slide=['.mem','.card'].map(x=>{const box=$(x);return{box,cover:[...$('.tx',box.closest('section')).children].reverse()}});
 const under=(q,t)=>cl((q.bottom+8-t)/(Math.min(q.height,96)*.8+26));
 let H=0,lens=null,tick=0,dim=1;
 const fit=()=>{H=innerHeight;for(const c of scn){const h=c.box.offsetHeight;
   if(c.hero)c.top=wide.matches?0:Math.min(16,.88*H-h);
   else{const t=c.cover[c.cover.length-1],k=t.offsetHeight,b=84+k;   /* تقف الصورة تحت العنوان إذا اتسعت الشاشة، وإلا غطته كله */
    c.top=b+20+h<=H-12?b+20:Math.min(b+8-(Math.min(k,96)*.8+26),H-h-12)}
   c.pin.style.top=c.top+'px'}$('.lw').style.top=wide.matches?'':scn[0].top-36+'px'};
 const move=()=>{tick=0;
  const G=scn.map(c=>({y:c.h.getBoundingClientRect().top,m:c.m.getBoundingClientRect(),t:c.box.getBoundingClientRect().top,r:c.cover.map(e=>e.getBoundingClientRect())})),
   U=wide.matches?[]:slide.map(c=>[c.box.getBoundingClientRect().top,c.cover.map(e=>e.getBoundingClientRect())]);
  slide.forEach((c,i)=>c.cover.forEach((e,j)=>fx(e,U[i]?under(U[i][1][j],U[i][0]):0)));
  scn.forEach((c,i)=>{const {y,m,t,r}=G[i],p=cl((H*.98-y)/(H*.62)),b=y-m.top-H*.035;
   melt(c.m,p,b-(.06+.44*cl(p*1.5))*H,b);
   const n=Math.ceil(cl((.94*H-y)/(.54*H))*c.q.length);if(n!==c.on){c.on=n;c.q.forEach((e,j)=>e.classList.toggle('l',j<n))}
   /* الكلام يتغبّش قبل ما تغطيه الصورة. وفي الشاشة العريضة الصورة بجانبه، فيذوب معها */
   let far=0;c.cover.forEach((e,j)=>{far=Math.max(cl(p*1.9-.2),c.hero&&wide.matches?0:under(r[j],t));fx(e,far)});
   if(c.hero){dim=1-.8*p;if(p>0||scrollY>60)hold=false;stage(p<.4);if(lens)lens(far)}else dim*=1-p});
  light.style.opacity=dim.toFixed(2);
 };
 /* ===== العدسة: تمشي على العنوان كلمة كلمة وتقف على آخره، وترجع خلف الجوال إذا نزل القارئ ===== */
 {
  const h=$('.hero h1'),tx=h.parentNode,L=document.createElement('i');L.className='lens';L.setAttribute('aria-hidden','true');L.style.display='none';
  const [PW,PH]=R.dir==='rtl'?[.62,1.36]:[.42,1.22];   /* أسطر الحروف اللاتينية أقرب لبعض، فعدستها أضيق حتى لا تغطي الكلمة التي قبلها */
  let P=[],home,S=null,T,at=-1,far=1,wait=0,id=0,last=0;   /* S: مكانها وسرعتها الآن (س، ص، عرض، ارتفاع)، T: إلى أين */
  const read=()=>{const o=tx.getBoundingClientRect(),n=h.firstChild,d=document.createRange(),z=parseFloat(getComputedStyle(h).fontSize);P=[];
   for(const m of n.data.matchAll(/\S+/g)){d.setStart(n,m.index);d.setEnd(n,m.index+m[0].length);const q=d.getBoundingClientRect(),hh=z*PH,w=Math.max(q.width+z*PW,hh*1.25);P.push([q.left-o.left+q.width/2,q.top-o.top+q.height/2,w,hh])}
   const f=phone.getBoundingClientRect(),w=Math.min(P[0][2]*1.7,f.width*.7);home=[wide.matches?f.left-o.left+f.width/2:P[P.length-1][0],wide.matches?P[0][1]:f.top-o.top+60,w,P[0][3]]};
  const draw=()=>{const [x,y,w,hh]=S;const a=Math.round(w/8)*8,b=Math.round(hh);L.style.width=a+'px';L.style.height=b+'px';L.style.transform='translate('+(x-a/2).toFixed(1)+'px,'+(y-b/2).toFixed(1)+'px)';if(bend)L.style.setProperty('--lg',bend(a,b))};
  const step=t=>{const dt=Math.max(.001,Math.min(.032,(t-last)/1000));last=t;let go=0;for(let i=0;i<4;i++){const v=S[i+4]+=((T[i]-S[i])*150-S[i+4]*21)*dt;S[i]+=v*dt;if(Math.abs(v)>2||Math.abs(T[i]-S[i])>.4)go=1}
   draw();if(go)id=requestAnimationFrame(step);else{id=0;if(at<0){L.style.display='none'}}};
  const run=()=>{if(!id){last=performance.now();id=requestAnimationFrame(step)}};
  const word=()=>{at++;T=P[at];run();if(at<P.length-1)wait=setTimeout(word,at?430:700);else if(hold)wait=setTimeout(()=>{hold=false;stage(true)},500)};
  const up=()=>{read();if(at<0&&L.style.display==='none'){S=[...home,0,0,0,0];L.style.display='';draw()}L.style.opacity='';clearTimeout(wait);word()};
  const down=()=>{clearTimeout(wait);at=-1;read();T=home;L.style.opacity=0;run()};
  tx.append(L);
  lens=k=>{const v=k>.04?1:0;if(v===far)return;far=v;if(v){if(S&&at>=0)down()}else wait=setTimeout(up,S?160:500)};
  document.fonts.ready.then(()=>addEventListener('resize',()=>{if(at>=0){clearTimeout(wait);read();at=P.length-1;T=P[at];run()}}));
 }
 addEventListener('scroll',()=>{tick||(tick=requestAnimationFrame(move))},{passive:true});
 const re=()=>{fit();move()};addEventListener('resize',re);document.fonts.ready.then(re);re();
}
if(keep)keep();

/* ===== الزجاج: انكسار حقيقي للي خلفه، مثل زجاج التطبيق (كروم وما بني عليه) ===== */
if(/Chrom(e|ium)\//.test(navigator.userAgent)&&CSS.supports('backdrop-filter','url(#a)')&&!matchMedia('(prefers-reduced-transparency:reduce)').matches){
 const NS='http://www.w3.org/2000/svg',box=document.createElementNS(NS,'svg');box.setAttribute('width','0');box.setAttribute('height','0');box.setAttribute('class','vh');box.setAttribute('aria-hidden','true');document.body.append(box);
 const map=(w,h,r,B)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),m=x.createImageData(w,h),d=m.data,hx=w/2,hy=h/2,bx=hx-r,by=hy-r;
  for(let j=0;j<h;j++){const py=j+.5-hy;for(let i=0;i<w;i++){const px=i+.5-hx,qx=Math.abs(px)-bx,qy=Math.abs(py)-by,ox=Math.max(qx,0),oy=Math.max(qy,0),l=Math.hypot(ox,oy),t=(r-l-Math.min(Math.max(qx,qy),0))/B;let nx=0,ny=0;
   if(l>0){nx=ox/l*Math.sign(px);ny=oy/l*Math.sign(py)}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
   const k=t>=1?0:t<=0?1:(1-t)**2,o=(j*w+i)*4;d[o]=127.5+127.5*nx*k;d[o+1]=127.5+127.5*ny*k;d[o+2]=128;d[o+3]=255}}
  x.putImageData(m,0,0);return c.toDataURL()};
 const make=(id,w,h,r,B,s)=>{const f=document.createElementNS(NS,'filter'),el=(t,o)=>{const q=document.createElementNS(NS,t);for(const k in o)q.setAttribute(k,o[k]);f.append(q)};
  for(const [k,v] of Object.entries({id,filterUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h,'color-interpolation-filters':'sRGB'}))f.setAttribute(k,v);
  el('feImage',{href:map(w,h,r,B),x:0,y:0,width:w,height:h,preserveAspectRatio:'none',result:'m'});el('feDisplacementMap',{in:'SourceGraphic',in2:'m',scale:s,xChannelSelector:'R',yChannelSelector:'G'});
  const old=$('#'+id,box);old?old.replaceWith(f):box.append(f)};
 /* العدسة يتغير عرضها وهي تمشي: خريطة لكل ثماني بكسلات، تُرسم مرة وتُحفظ */
 const got=new Set();bend=(w,h)=>{const id='l'+w+'x'+h;if(!got.has(id)){got.add(id);make(id,w,h,h/2,h*.3,h*.52)}return 'blur(.35px) url(#'+id+') brightness(1.12)'};
 let n=0;const fit=e=>{const w=e.offsetWidth,h=e.offsetHeight;if(w<20||h<20||e.dataset.g===w+'x'+h)return;e.dataset.g=w+'x'+h;
  const id=e.dataset.id||(e.dataset.id='g'+n++);make(id,w,h,Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0,Math.min(w,h)/2),Math.min(16,h/2),Math.min(26,h*.5));
  e.style.setProperty('--lg','blur('+(e.classList.contains('bg')?7:3)+'px) url(#'+id+') saturate(1.7) brightness(1.08)')};
 const ro=new ResizeObserver(x=>x.forEach(q=>fit(q.target)));document.querySelectorAll('.lg').forEach(e=>ro.observe(e));
}
})();
