/* الدراسات الاجتماعية SS101 «دولة الكويت المسيرة والكيان» — دروس الوحدتين الأولى والثانية
   صفحات درس بأسلوب السرد بالتمرير (مشاهد مثبتة يقودها التمرير أو زر «شغّل»).
   JS خالص بدون مكتبات، يعمل دون اتصال عبر file://. كل العناصر داخل .g12
   التسجيل: (window.GEO_LESSONS_QUEUE = window.GEO_LESSONS_QUEUE || []).push([id, {mount, unmount}])
   إعداد: أ. بروج م. شعيب · مديرة المدرسة: أ. شريفة الصقر */
(function(){
"use strict";
var A="assets/lessons/u12/", LI="assets/img/lessons/";
var RM=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function clamp(x,a,b){return Math.min(b,Math.max(a,x));}
function lerp(a,b,t){return a+(b-a)*t;}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
function shuffle(a){var b=a.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=b[i];b[i]=b[j];b[j]=t;}return b;}
function md(s){return String(s==null?"":s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/==(.+?)==/g,'<mark class="g12-mk">$1</mark>').replace(/~~(.+?)~~/g,'<span class="g12-thin">$1</span>');}
function hd(s){return String(s).replace(/\*(.+?)\*/g,'<span class="g12-ac">$1</span>');}
function src(s){return /\//.test(s)?s:A+s;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var COL=["#2a9d8f","#e76f51","#2f6fb5","#c9822b","#8e44ad","#16a085"];

/* ================= لبنات الصفحة ================= */
var R={};
R.sec=function(b){return '<header class="g12-rv">'+(b.n||b.h?'<h2 class="g12-h2">'+(b.n?'<small>'+b.n+'</small>':'')+hd(b.h)+'</h2>':'')+(b.sub?'<p class="g12-lead">'+md(b.sub)+'</p>':'')+'</header>';};
R.p=function(b){return '<p class="g12-p g12-rv'+(b.big?' big':'')+'">'+md(b.x)+'</p>';};
function box(k,tag,b){return '<div class="g12-box '+k+' g12-rv"><span class="tag">'+tag+'</span>'+(b.k?'<h4>'+b.k+'</h4>':'')+'<div>'+md(b.x)+'</div></div>';}
R.def=function(b){return box("def","مفهوم",b);};
R.imp=function(b){return box("imp",b.tag||"المهم",b);};
R.note=function(b){return box("note",b.tag||"تذكّر",b);};
R.warn=function(b){return box("warn",b.tag||"تنبيه",b);};
R.ayah=function(b){return '<div class="g12-ayah g12-rv">'+(b.pre?'<span class="pre">'+md(b.pre)+'</span>':'')+'<div class="in">﴿ '+b.x+' ﴾</div><span class="ref">'+b.ref+'</span></div>';};
R.grid=function(b){return '<div class="g12-grid">'+b.items.map(function(it,i){return '<div class="g12-tile g12-rv'+(b.mini?' mini':'')+'" style="--c:'+(it.c||COL[i%COL.length])+'">'+(b.mini?'':'<span class="n">'+(i+1)+'</span>')+(it.h?'<h4>'+md(it.h)+'</h4>':'')+(it.x?'<p>'+md(it.x)+'</p>':'')+'</div>';}).join("")+'</div>';};
R.cards=function(b){
  var h='<div class="g12-snapw g12-rv"><div class="g12-snap'+(b.wide?' w':'')+'">'+b.items.map(function(it,i){
    return '<article class="g12-card" style="--c:'+(it.c||COL[i%COL.length])+'">'+(it.img?'<div class="im'+(it.contain?' contain':'')+'"><img loading="lazy" decoding="async" alt="'+esc(it.h||"")+'" src="'+src(it.img)+'"></div>':'')+
    '<div class="bd"><span class="n">'+(it.n||i+1)+'</span>'+(it.lqb?'<span class="lqb">'+it.lqb+'</span>':'')+'<h4>'+md(it.h)+'</h4>'+(it.yrs?'<span class="yrs">'+it.yrs+'</span>':'')+(it.x?'<p>'+md(it.x)+'</p>':'')+(it.ul?'<ul>'+it.ul.map(function(x){return '<li>'+md(x)+'</li>';}).join("")+'</ul>':'')+'</div></article>';}).join("")+'</div>';
  if(b.items.length>2)h+='<div class="g12-snav"><span>اسحب البطاقات أو استخدم الأسهم</span><button type="button" data-snap="-1" aria-label="السابق">›</button><button type="button" data-snap="1" aria-label="التالي">‹</button></div>';
  return h+'</div>';};
R.fig=function(b){
  var ann=b.ann||[],lines="",dots="",labs="";
  ann.forEach(function(a){lines+='<line pathLength="100" style="--len:100" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+a[2]+'" y2="'+a[3]+'"/>';dots+='<i class="tgt" style="left:'+a[0]+'%;top:'+a[1]+'%"></i>';labs+='<span class="lab" style="left:'+a[2]+'%;top:'+a[3]+'%">'+a[4]+'</span>';});
  return '<figure class="g12-fig g12-rv'+(b.sm?' sm':'')+'"><div class="ann"><img loading="lazy" decoding="async" alt="'+esc(b.cap||"")+'" src="'+src(b.src)+'"'+(b.page?' data-book="'+b.page+'"':'')+'>'+(ann.length?'<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+lines+'</svg>'+dots+labs:'')+'</div><figcaption><span>'+md(b.cap||"")+'</span>'+(b.page?'<button type="button" data-book="'+b.page+'">افتح الكتاب ص '+b.page+'</button>':'')+'</figcaption></figure>';};
R.count=function(b){return '<div class="g12-counts">'+b.items.map(function(c){return '<div class="g12-count g12-rv"><div class="v"><span class="g12-cnt" data-to="'+c[0]+'">'+c[0]+'</span>'+(c[1]?'<em>'+c[1]+'</em>':'')+'</div><div class="l">'+c[2]+'</div></div>';}).join("")+'</div>';};
R.wit=function(b){return '<section class="g12-wit g12-rv"><div class="m'+(b.contain?' contain':'')+'"><img loading="lazy" decoding="async" alt="" src="'+src(b.img)+'"></div><div class="b"><span class="t">شاهد من دولة الكويت</span><div class="q">'+md(b.q)+'</div><p>'+md(b.x)+'</p><div class="les"><strong>ماذا نتعلم من هذا الشاهد؟</strong>'+md(b.les)+'</div></div></section>';};
R.flip=function(b){return '<div class="g12-flips">'+b.items.map(function(it,i){return '<button type="button" class="g12-flip g12-rv" style="--c:'+(it.c||COL[i%COL.length])+'"><span class="fi"><span class="fa"><img loading="lazy" alt="" src="'+src(it.img)+'"><h4>'+it.h+'</h4><span>'+it.q+'</span><small>اضغط للإجابة</small></span><span class="fb"><small>'+(b.ctx||"")+'</small><b>'+it.a+'</b><small>'+it.q+'</small></span></span></button>';}).join("")+'</div>';};
R.cmp=function(b){
  function pn(k,o){return '<div class="pn '+k+'"><h4>'+o.h+'</h4>'+(o.x?'<p>'+md(o.x)+'</p>':'')+(o.ul?'<ul>'+o.ul.map(function(x){return '<li>'+md(x)+'</li>';}).join("")+'</ul>':'')+'</div>';}
  return '<div class="g12-cmp g12-rv" style="--ca:'+(b.a.c||"#b23a2a")+';--cb:'+(b.b.c||"#1d7c6e")+'">'+pn("a",b.a)+pn("b",b.b)+'<div class="hd"><i>⇆</i></div><input type="range" min="0" max="100" value="50" aria-label="اسحب للمقارنة"></div>'+(b.cap?'<p class="g12-cmpcap">'+md(b.cap)+'</p>':'<p class="g12-cmpcap">اسحب المقبض يمينًا ويسارًا للمقارنة</p>');};
R.sort=function(b){return '<div class="g12-sort g12-rv" data-sort="'+esc(JSON.stringify(b.items))+'"><h4>'+hd(md(b.h))+'</h4><p class="g12-p" style="margin:0">اضغط بطاقة ثم اضغط الصندوق المناسب.</p><div class="pool"></div><div class="g12-bins">'+b.bins.map(function(x,i){return '<div class="bin" data-bin="'+i+'" style="--c:'+(i?"#2f6fb5":"#1d7c6e")+'"><h5>'+x+'</h5><div class="got"></div></div>';}).join("")+'</div><div class="msg" aria-live="polite"></div></div>';};
R.order=function(b){return '<div class="g12-sort g12-rv" data-order="'+esc(JSON.stringify(b.items))+'"><h4>'+hd(md(b.h))+'</h4><p class="g12-p" style="margin:0">اضغط الخطوات بالترتيب الصحيح.</p><div class="g12-order"></div><div class="msg" aria-live="polite"></div><button type="button" class="g12-play" data-reset style="margin-top:.6rem">إعادة</button></div>';};
R.names=function(b){return '<div class="g12-names">'+b.items.map(function(n){return '<div class="g12-rv"><span><small>قديمًا</small><s>'+n[0]+'</s></span><i>←</i><span><small>حاليًا</small><b>'+n[1]+'</b></span></div>';}).join("")+'</div>';};
R.two=function(b){return '<div class="g12-two">'+b.cols.map(function(c,i){return '<div class="g12-rv" style="--c:'+(c.c||COL[i])+'"><h4>'+c.h+'</h4><ul>'+c.ul.map(function(x){return '<li>'+md(x)+'</li>';}).join("")+'</ul></div>';}).join("")+'</div>';};
R.seats=function(b){
  var cols=["#2a9d8f","#e9a23b","#e76f51","#5aa9e6","#b07cd8"],dots="",k=0,rows=[[10,.94],[10,.81],[10,.68],[10,.55],[10,.42]];
  /* 50 مقعدًا على 5 أقواس؛ كل دائرة انتخابية لون (10 نواب لكل دائرة) */
  var seats=[];rows.forEach(function(r){for(var j=0;j<r[0];j++){var a=Math.PI*(j+.5)/r[0];seats.push({a:a,r:r[1]});}});
  seats.sort(function(p,q){return q.a-p.a;});
  seats.forEach(function(s,i){var d=Math.floor(i/10);var x=50+Math.cos(s.a)*s.r*48,y=96-Math.sin(s.a)*s.r*88;dots+='<i style="left:'+x.toFixed(2)+'%;top:'+y.toFixed(2)+'%;--c:'+cols[d]+';transition-delay:'+(i*28)+'ms"></i>';});
  return '<div class="g12-seats g12-rv"><div><div class="g12-hemi">'+dots+'<div class="ctr"><b class="g12-cnt" data-to="50">50</b><span>عضوًا ينتخبهم الشعب</span></div></div><div class="leg">'+[1,2,3,4,5].map(function(n,i){return '<span><i style="--c:'+cols[i]+'"></i>الدائرة '+n+'</span>';}).join("")+'</div></div><div class="facts">'+b.facts.map(function(f){return '<div><b>'+f[0]+'</b><span>'+f[1]+'</span></div>';}).join("")+'</div>'+(b.light?'<div class="light"><b>إضاءة</b><span>'+md(b.light)+'</span></div>':'')+'</div>';};
R.raw=function(b){return b.html;};

/* ================= المشاهد ================= */
function hud(n){var s="";for(var i=0;i<n;i++)s+="<i></i>";return '<div class="g12-hud"><h4 class="ht"></h4><p class="hp"></p><div class="g12-steps">'+s+'</div><div class="g12-ctl"><button type="button" class="g12-play">▶ شغّل</button><input type="range" min="0" max="1000" value="0" aria-label="تقدّم المشهد"></div></div>';}
R.story=function(b,st){
  var n=b.stops.length,id=st.scenes.length;st.scenes.push({kind:"story",b:b});
  var dots=b.stops.map(function(s,i){var x=n>1?i/(n-1)*100:0;return '<i class="dt" style="right:'+x+'%"><small>'+(s.lab||"")+'</small></i>';}).join("");
  return (b.h?'<div class="g12-scene-h">'+R.sec({n:b.n,h:b.h,sub:b.sub})+'</div>':'')+
   '<section class="g12-track" data-scene="'+id+'" style="--k:'+(RM?1:(b.k||(n*.85+1)).toFixed(2))+'"><div class="g12-stage story"><div class="g12-sbg" style="background-image:url(\''+src(b.bg)+'\')"></div><div class="g12-hint">'+(RM?'اضغط «التالي» أو حرّك الشريط':'مرّر للأسفل أو اضغط «شغّل»')+'</div>'+
   '<div class="g12-story"><div class="g12-disp"><div class="g12-port off"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div><div><div class="g12-big"></div><div class="g12-sub"></div></div></div><div class="g12-evs"></div>'+(b.axis===false?'':'<div class="g12-axis"><i class="ln"></i><i class="fl"></i>'+dots+'</div>')+'</div>'+hud(n)+'</div></section>';};
R.pan=function(b,st){
  var n=b.stops.length,id=st.scenes.length;st.scenes.push({kind:"pan",b:b});
  var pins="";Object.keys(b.pins||{}).forEach(function(k){var p=b.pins[k];pins+='<div class="g12-pin" data-pin="'+k+'" style="left:'+p.x+'%;top:'+p.y+'%"><div class="pc"><i class="ldr"></i><span class="g12-dot"></span><span class="lb">'+p.t+(p.s?'<small>'+p.s+'</small>':'')+'</span></div></div>';});
  var svg="";if(b.route){var H=1000/b.ar;svg='<svg viewBox="0 0 1000 '+H.toFixed(1)+'" preserveAspectRatio="none"><path class="rt" d="'+b.route.map(function(p,i){return (i?"L":"M")+(p[0]*10).toFixed(1)+" "+(p[1]*H/100).toFixed(1);}).join(" ")+'"/></svg><i class="g12-rmk"></i>';}
  return (b.h?'<div class="g12-scene-h">'+R.sec({n:b.n,h:b.h,sub:b.sub})+'</div>':'')+
   '<section class="g12-track" data-scene="'+id+'" style="--k:'+(RM?1:(b.k||(n*.85+1)).toFixed(2))+'"><div class="g12-stage pan"><div class="g12-pan"><div class="g12-world"><img alt="'+esc(b.alt||"")+'" src="'+src(b.src)+'">'+svg+pins+'</div></div>'+(b.legend&&window.GEO_LEGEND?window.GEO_LEGEND.html(b.legend):'')+'<div class="g12-hint">'+(RM?'اضغط «التالي» أو حرّك الشريط':'مرّر للأسفل أو اضغط «شغّل»')+'</div>'+hud(n)+'</div></section>';};

/* مجسّم ثلاثي الأبعاد: خريطة عائمة + طبقات بيانات + بطاقات رسوم + نقاط نابضة */
R.dio=function(b,st){
  var n=b.stops.length,id=st.scenes.length;st.scenes.push({kind:"dio",b:b});
  var lays=(b.layers||[]).map(function(L){var bg=(L.blobs||[]).map(function(o){return 'radial-gradient(circle at '+o[0]+'% '+o[1]+'%,'+L.c+'c0 0,'+L.c+'00 '+(o[2]||12)+'%)';});bg.push('linear-gradient('+L.c+'16,'+L.c+'16)');
    return '<div class="g12-dlay" data-l="'+L.k+'" style="--c:'+L.c+';background:'+bg.join(",")+'"><span class="g12-bb tagl" style="left:'+(L.tx||8)+'%;top:'+(L.ty||10)+'%"><b>'+L.t+'</b></span></div>';}).join("");
  var spots=Object.keys(b.spots||{}).map(function(k){var s=b.spots[k];return '<button type="button" class="g12-hs" data-s="'+k+'" style="left:'+s.x+'%;top:'+s.y+'%" aria-label="'+esc(s.t)+'"><i class="r1"></i><i class="r2"></i><i class="cr"></i><span class="g12-bb nm">'+s.t+'</span></button>';}).join("");
  var charts=Object.keys(b.charts||{}).map(function(k){var c=b.charts[k],mx=Math.max.apply(null,c.d.map(function(x){return x[1];}));
    return '<div class="g12-dch" data-c="'+k+'" style="left:'+c.x+'%;top:'+c.y+'%"><div class="g12-bb"><div class="cc"><h5>'+c.t+'</h5><div class="bars'+(c.d.length>4?' many':'')+'">'+c.d.map(function(x,i){return '<div><b>'+x[1]+'</b><i style="height:'+Math.max(4,x[1]/mx*92).toFixed(0)+'px;transition-delay:'+(250+i*110)+'ms"></i><small>'+x[0]+'</small></div>';}).join("")+'</div>'+(c.u?'<em>'+c.u+'</em>':'')+'</div></div></div>';}).join("");
  return (b.h?'<div class="g12-scene-h">'+R.sec({n:b.n,h:b.h,sub:b.sub})+'</div>':'')+
   '<section class="g12-track" data-scene="'+id+'" style="--k:'+(RM?1:(b.k||(n*.85+1)).toFixed(2))+'"><div class="g12-stage g12-sdio"><div class="g12-dview"><div class="g12-dcam"><div class="g12-dshadow"></div><div class="g12-dchunk"><i class="sd s1"></i><i class="sd s2"></i><i class="sd s3"></i><i class="sd s4"></i><img class="g12-dmap" alt="'+esc(b.alt||"")+'" src="'+src(b.src)+'">'+lays+spots+charts+'</div></div></div>'+
   '<i class="g12-dlead"></i><div class="g12-dcard" role="dialog"><button type="button" class="x" aria-label="إغلاق">×</button><h5></h5><p></p></div><div class="g12-hint">'+(RM?'اضغط «التالي» أو المس النقاط النابضة':'مرّر للأسفل أو اضغط «شغّل» • المس النقاط النابضة')+'</div>'+hud(n)+'</div></section>';};

/* ================= بناء الصفحة ================= */
function heroHtml(D,l){
  var h=D.hero;
  return '<section class="g12-hero'+(h.side==="l"?" side-l":"")+'"><img class="bg" alt="" src="'+src(h.img)+'" style="object-position:'+(h.pos||"50% 50%")+'" decoding="async">'+
   '<div class="in"><span class="kick"><i></i>'+(D.unit===1?"الوحدة الأولى":"الوحدة الثانية")+' • '+l.n+' • ص '+l.pages[0]+'–'+l.pages[1]+'</span>'+
   '<h1>'+hd(h.h)+'</h1><p class="sub">'+md(h.sub)+'</p>'+
   '<div class="row"><div class="g12-glass g12-learn"><h3>ماذا ستتعلم؟</h3><ul>'+l.learn.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></div>'+
   '<div class="chips">'+h.chips.map(function(c){return '<div class="g12-glass g12-chip"><span class="num"><span class="g12-cnt" data-to="'+c[0]+'">'+c[0]+'</span>'+(c[1]?'<em>'+c[1]+'</em>':'')+'</span><span class="l">'+c[2]+'</span></div>';}).join("")+'</div></div>'+
   '<button type="button" class="g12-cta" data-go>ابدأ الدرس ↓</button></div></section>';}
function checkHtml(D,l){
  var h='<section class="g12-check"><div class="g12-sec" style="padding-top:0"><h2 class="g12-h2"><small>الممارسات</small>تأكد من <span class="g12-ac">فهمك</span></h2><p class="g12-lead">أنشطة الكتاب بعناوينها؛ فكّر في الإجابة أولًا ثم افتح البطاقة.</p><div class="g12-acc">';
  D.acts.forEach(function(a){var ans=Array.isArray(a.a)?'<ul>'+shuffle(a.a).map(function(x){return '<li>'+md(x)+'</li>';}).join("")+'</ul>':md(a.a);
    h+='<details><summary><span><em>'+a.n+'</em> '+md(a.q)+'</span></summary><div class="ans"><strong>إجابة نموذجية: </strong>'+ans+'</div></details>';});
  var qz=(l.quiz||[]).slice(0,6);
  if(qz.length){h+='<details><summary><span><em>اختبر نفسك:</em> أسئلة سريعة (الخيارات تتغير كل مرة)</span></summary><div class="ans"><div class="g12-mcq">'+qz.map(function(q,i){return '<div data-q="'+i+'"><div class="q">'+(i+1)+'. '+q.q+'</div><div class="os">'+shuffle(q.o).map(function(o){return '<button type="button" data-ok="'+(o===q.o[0]?1:0)+'">'+o+'</button>';}).join("")+'</div></div>';}).join("")+'</div></div></details>';}
  h+='</div><div class="g12-foot"><button type="button" data-book="'+l.pages[0]+'">📖 صفحات الكتاب</button><a href="#lesson/'+l.id+'/test">✍️ اختبر نفسك</a><a href="#sheet/'+l.id+'">🖨 ورقة العمل</a><button type="button" class="pri" data-next>الدرس التالي ←</button></div>'+
   (D.fix&&D.fix.length?'<p class="g12-credit">ملاحظة تصحيح من الكتاب: '+D.fix.join(" • ")+'</p>':'')+'<p class="g12-credit">إعداد: أ. بروج م. شعيب · مديرة المدرسة: أ. شريفة الصقر<span class="credit-supervision" hidden></span></p></div></section>';
  return h;}
function build(D,l,st){
  var h=heroHtml(D,l),open=false;
  D.blocks.forEach(function(b){
    var t=b.t;
    if(t==="story"||t==="pan"||t==="dio"){if(open){h+='</div>';open=false;}h+=R[t](b,st);return;}
    if(!open){h+='<div class="g12-sec">';open=true;}
    h+=R[t](b,st);});
  if(open)h+='</div>';
  return h+checkHtml(D,l);}

/* ================= التشغيل ================= */
function mount(D,el,ctx){
  ctx=ctx||{};var l=ctx.lesson||{id:D.id,n:"",pages:D.pages,learn:[],quiz:[]};
  var st={scenes:[]},off=[],timers=[],raf=0,io=null,T=0,H=600,alive=true;
  function on(t,e,f,o){t.addEventListener(e,f,o||false);off.push(function(){t.removeEventListener(e,f,o||false);});}
  var root=document.createElement("div");root.className="g12 u"+D.unit;root.setAttribute("dir","rtl");
  root.innerHTML=build(D,l,st);
  el.innerHTML="";el.appendChild(root);
  function book(n){if(ctx.openBookPage)ctx.openBookPage(n);else location.hash="#book/"+n;}
  /* ---- القياسات: الشريط العلوي والسفلي ---- */
  function layout(){
    var tb=document.getElementById("topbar"),dk=document.getElementById("dock");
    T=tb?Math.max(0,tb.getBoundingClientRect().bottom):0;
    var B=0;if(dk&&getComputedStyle(dk).display!=="none"){var r=dk.getBoundingClientRect();if(r.top<innerHeight)B=innerHeight-r.top+6;}
    H=Math.max(320,innerHeight-T-B);
    root.style.setProperty("--g12T",T+"px");root.style.setProperty("--g12H",H+"px");
    root.style.marginTop="0px";var cs=getComputedStyle(el);
    root.style.marginLeft="-"+cs.paddingLeft;root.style.marginRight="-"+cs.paddingRight;
    var y0=root.getBoundingClientRect().top+window.pageYOffset;root.style.marginTop=(-y0)+"px";
    sc.forEach(function(s){s.size();});}
  /* ---- المشاهد ---- */
  var sc=[];
  [].forEach.call(root.querySelectorAll(".g12-track"),function(tr){
    var d=st.scenes[+tr.getAttribute("data-scene")],b=d.b,n=b.stops.length;
    var stage=tr.querySelector(".g12-stage"),hudEl=stage.querySelector(".g12-hud"),ht=hudEl.querySelector(".ht"),hp=hudEl.querySelector(".hp"),steps=hudEl.querySelectorAll(".g12-steps i"),rng=hudEl.querySelector("input"),play=hudEl.querySelector(".g12-play");
    var S={track:tr,stage:stage,p:-1,i:-1,manual:RM,n:n,b:b};
    function setHud(i){var s=b.stops[i];ht.innerHTML=(s.tag?'<em>'+s.tag+'</em>':'')+md(s.h||"");hp.innerHTML=md(s.p||"");for(var k=0;k<steps.length;k++)steps[k].classList.toggle("on",k<=i);}
    if(d.kind==="story"){
      var bg=stage.querySelector(".g12-sbg"),big=stage.querySelector(".g12-big"),sub=stage.querySelector(".g12-sub"),port=stage.querySelector(".g12-port"),pim=port.querySelector("img"),evs=stage.querySelector(".g12-evs"),fl=stage.querySelector(".g12-axis .fl"),dts=stage.querySelectorAll(".g12-axis .dt"),story=stage.querySelector(".g12-story");
      S.size=function(){story.style.setProperty("--hud",(hudEl.offsetHeight+24)+"px");};
      S.set=function(p){
        S.p=p;var x=p*n,i=Math.min(n-1,Math.floor(x)),t=clamp(x-i,0,1),s=b.stops[i];
        if(i!==S.i){S.i=i;setHud(i);
          big.className="g12-big"+(s.sm||(s.big&&s.big.length>9)?" sm":"");
          sub.innerHTML=md(s.sub||"");
          if(s.img){port.classList.remove("off");port.classList.toggle("icon",!!s.icon);pim.src=src(s.img);}else port.classList.add("off");
          evs.innerHTML=(s.ev||[]).map(function(e){return '<span>'+md(e)+'</span>';}).join("");
          for(var k=0;k<dts.length;k++)dts[k].classList.toggle("on",k<=i);}
        if(s.v!=null){var nx=b.stops[i+1],v=s.v;if(nx&&nx.v!=null&&!S.manual)v=Math.round(lerp(s.v,nx.v,clamp((t-.7)/.3,0,1)));big.innerHTML=v+(s.u?'<span class="u">'+s.u+'</span>':'');}
        else big.innerHTML=md(s.big||"");
        var spans=evs.children,shown=S.manual?spans.length:Math.ceil(clamp(t/.6,0,1)*spans.length);
        for(var j=0;j<spans.length;j++)spans[j].classList.toggle("on",j<Math.max(1,shown));
        if(fl)fl.style.width=(n>1?clamp((i+(S.manual?0:clamp((t-.7)/.3,0,1)))/(n-1),0,1)*100:100)+"%";
        bg.style.setProperty("--z",(1.05+p*.12).toFixed(4));
        rng.value=Math.round(p*1000);};
    }else if(d.kind==="dio"){
      var cam3=stage.querySelector(".g12-dcam"),chunk=stage.querySelector(".g12-dchunk"),view=stage.querySelector(".g12-dview"),card=stage.querySelector(".g12-dcard"),lead=stage.querySelector(".g12-dlead"),lays={},chs={},hss={},open=null,AHd=0,Wd=0,CS=0;
      [].forEach.call(stage.querySelectorAll(".g12-dlay"),function(e){lays[e.getAttribute("data-l")]=e;});
      [].forEach.call(stage.querySelectorAll(".g12-dch"),function(e){chs[e.getAttribute("data-c")]=e;});
      [].forEach.call(stage.querySelectorAll(".g12-hs"),function(e){hss[e.getAttribute("data-s")]=e;});
      function place(){
        if(!open){card.classList.remove("on");lead.classList.remove("on");return;}
        var sr=stage.getBoundingClientRect(),pr=hss[open].querySelector(".cr").getBoundingClientRect();
        var px=pr.left+pr.width/2-sr.left,py=pr.top+pr.height/2-sr.top,cw=card.offsetWidth,chh=card.offsetHeight,gap=Math.min(110,sr.width*.12);
        var right=px<sr.width/2,cx=right?px+gap:px-gap-cw;cx=clamp(cx,10,sr.width-cw-10);
        var cy=py-chh-40;if(cy<46)cy=py+40;cy=clamp(cy,46,Math.max(46,AHd-chh-10));
        card.style.left=cx+"px";card.style.top=cy+"px";
        var ax=right?cx:cx+cw,ay=cy+chh/2;if(cx<=px&&px<=cx+cw){ax=px;ay=cy+chh;}
        var dx=ax-px,dy=ay-py,len=Math.hypot(dx,dy);
        lead.style.left=px+"px";lead.style.top=py+"px";lead.style.width=Math.max(0,len)+"px";lead.style.transform="rotate("+Math.atan2(dy,dx)+"rad)";
        card.classList.add("on");lead.classList.add("on");}
      function openSpot(k){open=k;Object.keys(hss).forEach(function(q){hss[q].classList.toggle("sel",q===k);});
        if(k){var s=b.spots[k];card.querySelector("h5").innerHTML=md(s.t)+(s.s?'<small>'+md(s.s)+'</small>':'');card.querySelector("p").innerHTML=md(s.d||"");card.classList.remove("on");void card.offsetWidth;}
        place();}
      on(stage,"click",function(e){var h=e.target.closest(".g12-hs");if(h){var k=h.getAttribute("data-s");openSpot(open===k?null:k);return;}
        if(e.target.closest(".x")||(!e.target.closest(".g12-dcard")&&!e.target.closest(".g12-hud")))openSpot(null);});
      S.size=function(){Wd=stage.clientWidth;AHd=Math.max(160,stage.clientHeight-hudEl.offsetHeight-24);
        view.style.height=AHd+"px";CS=Math.round(Math.min(Wd*(Wd<700?.8:.5),AHd*1.05));chunk.style.width=CS+"px";chunk.style.height=CS+"px";
        if(S.p>=0){var p=S.p;S.p=-1;S.i=-1;S.set(p);}};
      function cm(i){var c=b.stops[i].cam||[52,-38,1];return c;}
      S.set=function(p){
        S.p=p;if(p>.02)stage.classList.add("started");var x=p*n,i=Math.min(n-1,Math.floor(x)),t=clamp(x-i,0,1);
        var mv=S.manual?0:ease(clamp((t-.6)/.4,0,1)),c0=cm(i),c1=i<n-1?cm(i+1):c0;
        var rx=lerp(c0[0],c1[0],mv),rz=lerp(c0[1],c1[1],mv)+(S.manual?0:(t-.5)*5),z=lerp(c0[2],c1[2],mv)*(Wd<700?.86:1);
        var fx=lerp(c0[3]==null?50:c0[3],c1[3]==null?50:c1[3],mv),fy=lerp(c0[4]==null?50:c0[4],c1[4]==null?50:c1[4],mv);
        cam3.style.transform="scale("+z.toFixed(4)+") rotateX("+rx.toFixed(2)+"deg) rotateZ("+rz.toFixed(2)+"deg) translate("+((50-fx)/100*CS).toFixed(1)+"px,"+((50-fy)/100*CS).toFixed(1)+"px)";
        cam3.style.setProperty("--rx",rx.toFixed(2));cam3.style.setProperty("--rz",rz.toFixed(2));
        if(i!==S.i){S.i=i;setHud(i);var s=b.stops[i],L=s.lay||[];
          Object.keys(lays).forEach(function(k){var j=L.indexOf(k);lays[k].classList.toggle("on",j>-1);lays[k].style.setProperty("--lz",(j>-1?(j+1)*(CS*.07):0).toFixed(0)+"px");});
          Object.keys(chs).forEach(function(k){chs[k].classList.toggle("on",s.chart===k);});
          Object.keys(hss).forEach(function(k){hss[k].classList.toggle("dim",!!(s.hs&&s.hs.indexOf(k)<0));});
          stage.classList.toggle("names",!!s.names);openSpot(s.spot||null);}
        else if(open)place();
        rng.value=Math.round(p*1000);};
    }else{
      var world=stage.querySelector(".g12-world"),pan=stage.querySelector(".g12-pan"),pins={},path=stage.querySelector("path.rt"),mk=stage.querySelector(".g12-rmk"),plen=0,ww=0,wh=0,W=0,AH=0;
      [].forEach.call(stage.querySelectorAll(".g12-pin"),function(pe){var k=pe.getAttribute("data-pin"),pd=b.pins[k],lb=pe.querySelector(".lb"),ld=pe.querySelector(".ldr");var dx=pd.dx||0,dy=pd.dy==null?-60:pd.dy;
        lb.style.left=dx+"px";lb.style.top=dy+"px";var len=Math.max(0,Math.sqrt(dx*dx+dy*dy)-18);ld.style.width=len+"px";ld.style.transform="rotate("+Math.atan2(dy,dx)+"rad)";pins[k]=pe;});
      if(path){try{plen=path.getTotalLength();}catch(e){plen=0;}path.style.strokeDasharray=plen;path.style.strokeDashoffset=plen;}
      S.size=function(){W=pan.clientWidth;var hh=hudEl.offsetHeight+24;AH=Math.max(160,pan.clientHeight-hh);
        ww=Math.min(W,AH*b.ar);wh=ww/b.ar;world.style.width=ww+"px";world.style.height=wh+"px";if(S.p>=0){var p=S.p;S.p=-1;S.set(p);}};
      function cam(i){var c=b.stops[i].c;return {x:c[0]/100,y:c[1]/100,z:c[2]||1};}
      function rof(i){var r=b.stops[i].r;return r==null?(i?rof(i-1):0):r;}
      S.set=function(p){
        S.p=p;var x=p*n,i=Math.min(n-1,Math.floor(x)),t=clamp(x-i,0,1);
        var mv=S.manual?0:ease(clamp((t-.62)/.38,0,1)),c0=cam(i),c1=i<n-1?cam(i+1):c0;
        var fx=lerp(c0.x,c1.x,mv),fy=lerp(c0.y,c1.y,mv),z=Math.exp(lerp(Math.log(c0.z),Math.log(c1.z),mv));
        var sw=ww*z,sh=wh*z,tx=W/2-fx*sw,ty=AH/2-fy*sh;
        tx=sw>W?clamp(tx,W-sw,0):(W-sw)/2;ty=sh>AH?clamp(ty,AH-sh,0):(AH-sh)/2;
        world.style.transform="translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+z.toFixed(4)+")";
        world.style.setProperty("--iz",(1/z).toFixed(4));
        if(i!==S.i){S.i=i;setHud(i);var s=b.stops[i],vis=s.pins||[],foc=s.f||vis;
          Object.keys(pins).forEach(function(k){pins[k].classList.toggle("on",vis.indexOf(k)>-1);pins[k].classList.toggle("dim",foc.indexOf(k)<0);});}
        if(path&&plen){var r0=rof(i),r1=i<n-1?rof(i+1):r0,r=lerp(r0,r1,S.manual?0:clamp((t-.3)/.6,0,1));path.style.strokeDashoffset=(plen*(1-r)).toFixed(1);
          if(mk){var pt=path.getPointAtLength(plen*r),vb=path.ownerSVGElement.viewBox.baseVal;mk.style.left=(pt.x/vb.width*100)+"%";mk.style.top=(pt.y/vb.height*100)+"%";mk.style.opacity=r>0.001?1:0;mk.style.transform="scale("+(1/z).toFixed(3)+")";}}
        rng.value=Math.round(p*1000);};
    }
    /* شريط + تشغيل */
    var anim=0;
    function trackTop(){return tr.getBoundingClientRect().top+window.pageYOffset;}
    function goP(p){p=clamp(p,0,1);if(S.manual){S.set(p);return;}var tot=tr.offsetHeight-H;window.scrollTo(0,Math.round(trackTop()-T+p*tot));}
    function stop(){if(anim){cancelAnimationFrame(anim);anim=0;}play.textContent=S.manual?"التالي ◀":"▶ شغّل";}
    function start(){
      stage.classList.add("started");
      if(S.manual){var i=(S.i+1)%n;S.set((i+.5)/n);return;}
      if(anim){stop();return;}
      var p0=S.p>=.985?0:Math.max(0,S.p),t0=0,dur=(b.dur||2600)*n*(1-p0);
      if(p0===0)goP(0);
      play.textContent="⏸ إيقاف";
      function stepf(ts){if(!alive)return;if(!t0)t0=ts;var k=clamp((ts-t0)/dur,0,1);goP(lerp(p0,1,k));if(k<1)anim=requestAnimationFrame(stepf);else stop();}
      anim=requestAnimationFrame(stepf);}
    play.textContent=S.manual?"التالي ◀":"▶ شغّل";
    on(play,"click",start);
    on(rng,"input",function(){stage.classList.add("started");stop();goP(rng.value/1000);});
    S.stop=stop;
    sc.push(S);});
  function userStop(){sc.forEach(function(s){s.stop();});}
  on(window,"wheel",userStop,{passive:true});on(window,"touchstart",userStop,{passive:true});on(window,"keydown",function(e){if(/Arrow|Page|Home|End|Space/.test(e.code||e.key))userStop();});
  function frame(){raf=0;if(!alive)return;
    sc.forEach(function(s){if(s.manual){if(s.p<0)s.set(.5/s.n);return;}var r=s.track.getBoundingClientRect(),tot=r.height-H;if(r.bottom<-50||r.top>innerHeight+50){if(s.p<0)s.set(0);return;}var p=tot>0?clamp((T-r.top)/tot,0,1):0;if(Math.abs(p-s.p)>.0005)s.set(p);});}
  function req(){if(!raf)raf=requestAnimationFrame(frame);}
  on(window,"scroll",req,{passive:true});
  on(window,"resize",function(){layout();sc.forEach(function(s){s.p=-1;s.i=-1;});req();});
  /* ---- عدادات + ظهور ---- */
  function countUp(e){var to=+e.getAttribute("data-to");if(RM||!isFinite(to)){e.textContent=to;return;}var t0=0,d=1400,from=to>1000?Math.max(0,to-60):0;
    function f(ts){if(!alive)return;if(!t0)t0=ts;var k=clamp((ts-t0)/d,0,1);e.textContent=Math.round(lerp(from,to,1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
  var cnts=root.querySelectorAll(".g12-cnt");
  if("IntersectionObserver" in window){
    io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var t=en.target;t.classList.add("in");if(t.classList.contains("g12-cnt"))countUp(t);io.unobserve(t);});},{threshold:.12});
    [].forEach.call(root.querySelectorAll(".g12-rv,.g12-fig"),function(e){io.observe(e);});
    if(!RM)[].forEach.call(cnts,function(e){e.textContent=e.getAttribute("data-to")>1000?Math.max(0,e.getAttribute("data-to")-60):0;io.observe(e);});
  }else{[].forEach.call(root.querySelectorAll(".g12-rv,.g12-fig"),function(e){e.classList.add("in");});}
  /* ---- تفاعلات ---- */
  on(root,"click",function(e){
    var t=e.target.closest?e.target.closest("[data-book],[data-go],[data-next],[data-snap],.g12-flip,.g12-mcq button"):null;if(!t)return;
    if(t.hasAttribute("data-book")){book(+t.getAttribute("data-book"));return;}
    if(t.hasAttribute("data-go")){var f=root.querySelector(".g12-sec,.g12-scene-h");if(f)window.scrollTo({top:f.getBoundingClientRect().top+window.pageYOffset-T-8,behavior:RM?"auto":"smooth"});return;}
    if(t.hasAttribute("data-next")){if(ctx.next)ctx.next();return;}
    if(t.hasAttribute("data-snap")){var sn=t.closest(".g12-snapw").querySelector(".g12-snap"),c=sn.querySelector(".g12-card"),w=c?c.offsetWidth+16:300;sn.scrollBy({left:-(+t.getAttribute("data-snap"))*w,behavior:RM?"auto":"smooth"});return;}
    if(t.classList.contains("g12-flip")){t.classList.toggle("on");return;}
    if(t.parentNode&&t.parentNode.classList.contains("os")){var row=t.parentNode;if(row.getAttribute("data-done"))return;row.setAttribute("data-done",1);
      [].forEach.call(row.children,function(bt){if(bt.getAttribute("data-ok")==="1")bt.classList.add("ok");});if(t.getAttribute("data-ok")!=="1")t.classList.add("no");}
  });
  /* مقارنة بالسحب */
  [].forEach.call(root.querySelectorAll(".g12-cmp"),function(cm){var inp=cm.querySelector("input"),drag=false;
    function setc(v){v=clamp(v,4,96);cm.style.setProperty("--cut",v+"%");inp.value=v;}
    function fromX(x){var r=cm.getBoundingClientRect();setc((x-r.left)/r.width*100);}
    on(inp,"input",function(){setc(+inp.value);});
    on(cm,"pointerdown",function(e){if(e.target.closest(".hd")||e.pointerType==="mouse"){drag=true;fromX(e.clientX);}});
    on(window,"pointermove",function(e){if(drag)fromX(e.clientX);});
    on(window,"pointerup",function(){drag=false;});
    on(cm.querySelector(".hd i"),"touchstart",function(e){drag=true;},{passive:true});
    on(cm,"touchmove",function(e){if(drag&&e.touches[0]){fromX(e.touches[0].clientX);e.preventDefault();}},{passive:false});
    on(window,"touchend",function(){drag=false;});});
  /* صنّف */
  [].forEach.call(root.querySelectorAll("[data-sort]"),function(bx){
    var items=JSON.parse(bx.getAttribute("data-sort")),pool=bx.querySelector(".pool"),msg=bx.querySelector(".msg"),sel=null,left=items.length;
    pool.innerHTML=shuffle(items.map(function(x,i){return i;})).map(function(i){return '<button type="button" class="it" data-i="'+i+'">'+items[i][0]+'</button>';}).join("");
    on(bx,"click",function(e){var it=e.target.closest(".pool .it");if(it){if(sel)sel.classList.remove("sel");sel=it;it.classList.add("sel");return;}
      var bin=e.target.closest(".g12-bin");if(!bin||!sel)return;var k=+bin.getAttribute("data-bin"),i=+sel.getAttribute("data-i");
      if(items[i][1]===k){sel.classList.remove("sel");sel.classList.add("ok");bin.querySelector(".got").appendChild(sel);sel=null;left--;msg.textContent=left?"صحيح! تابع.":"أحسنت! صنّفت كل المصادر تصنيفًا صحيحًا.";}
      else{sel.classList.remove("no");void sel.offsetWidth;sel.classList.add("no");msg.textContent="فكّر مرة أخرى: هل يعود المصدر إلى زمن الحدث نفسه؟";}});});
  /* رتّب */
  [].forEach.call(root.querySelectorAll("[data-order]"),function(bx){
    var items=JSON.parse(bx.getAttribute("data-order")),list=bx.querySelector(".g12-order"),msg=bx.querySelector(".msg"),pick=[],mix=shuffle(items);
    function draw(){list.innerHTML=mix.map(function(x,i){var k=pick.indexOf(x);return '<button type="button" class="'+(k>-1?"set":"")+'" data-i="'+i+'"><b>'+(k>-1?k+1:"")+'</b><span>'+x+'</span></button>';}).join("");msg.textContent="";}
    draw();
    on(list,"click",function(e){var bt=e.target.closest("button");if(!bt)return;var x=mix[+bt.getAttribute("data-i")];if(pick.indexOf(x)>-1)return;pick.push(x);draw();
      if(pick.length===items.length){var ok=true;[].forEach.call(list.children,function(c){var y=mix[+c.getAttribute("data-i")],g=pick.indexOf(y)===items.indexOf(y);c.classList.add(g?"good":"bad");if(!g)ok=false;});msg.textContent=ok?"ترتيب صحيح! أحسنت.":"راجع الترتيب واضغط «إعادة» لتحاول مرة أخرى.";}});
    on(bx.querySelector("[data-reset]"),"click",function(){pick=[];mix=shuffle(items);draw();});});
  layout();
  timers.push(setTimeout(function(){layout();req();},400));
  [].forEach.call(root.querySelectorAll(".g12-world img"),function(im){if(!im.complete)on(im,"load",function(){layout();});});
  req();
  return function(){alive=false;off.forEach(function(f){f();});timers.forEach(clearTimeout);if(raf)cancelAnimationFrame(raf);sc.forEach(function(s){s.stop();});if(io)io.disconnect();};
}

/* ================= تسجيل الدروس ================= */
var DATA={};
function reg(D){DATA[D.id]=D;var un=null;
  (window.GEO_LESSONS_QUEUE=window.GEO_LESSONS_QUEUE||[]).push([D.id,{
    mount:function(el,ctx){if(un)un();un=mount(D,el,ctx);},
    unmount:function(){if(un){un();un=null;}}}]);}

/* ======================= الوحدة الأولى ======================= */
reg({id:"1-1",unit:1,pages:[16,18],
 hero:{img:LI+"l1-1.jpg",h:"مفهوم *علم التاريخ*",sub:"خصائصه وأهميته وأركانه — كيف نقرأ الماضي لنفهم الحاضر؟",chips:[[3,"","خصائص لعلم التاريخ"],[3,"","جوانب لأهمية دراسته"],[3,"","عناصر للحدث التاريخي"]]},
 blocks:[
  {t:"sec",n:"مدخل",h:"الحاضر *ثمرة* الماضي"},
  {t:"p",big:1,x:"يعيش الإنسان في الحاضر، لكنه يظل **مرتبطًا بجذوره** الممتدة في الزمن الماضي؛ فالحاضر الذي نعيشه ليس إلا ==ثمرة لتجارب سابقة وأحداث متراكمة== صنعت ملامحه وستسهم في تقدّمه مستقبلًا."},
  {t:"ayah",pre:"وهذا مصداقًا لقوله تعالى:",x:"قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ ۚ ثُمَّ اللَّهُ يُنشِئُ النَّشْأَةَ الْآخِرَةَ ۚ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",ref:"العنكبوت (20)"},
  {t:"p",x:"تدعو الآية الكريمة إلى **النظر في أحوال الأمم السابقة** والتأمل في أحداثها، فتثير سؤالين مهمّين: كيف تعرّف الإنسان إلى ما وقع في الأزمنة الماضية؟ وكيف استطاع ==تدوين الأحداث وحفظها عبر العصور==؟ الإجابة في علم راسخ يُعرف بـ:"},
  {t:"def",k:"علم التاريخ",x:"هو علم يدرس **أحداث الماضي** وأحوال **الأمم والشعوب** بهدف ==فهمها والاستفادة من خبراتها==."},
  {t:"sec",n:"أولًا",h:"خصائص *علم التاريخ*",sub:"يتميز علم التاريخ بخصائص تبرز طبيعته في دراسة الأحداث وتحليلها، ومن أبرزها:"},
  {t:"grid",items:[{h:"الاعتماد على المصادر والشواهد (الأدلة)",x:"ليتحقق من **الأحداث الماضية**."},{h:"التحليل والاستنتاج",x:"تحليل الأحداث واستنتاج الأدلة لفهمها **بصورة أعمق**."},{h:"دراسة الأحداث وفق تسلسل زمني",x:"لفهم **التغيير والتطور** عبر العصور."}]},
  {t:"fig",src:"traits.jpg",cap:"خصائص علم التاريخ كما يعرضها الكتاب",page:17},
  {t:"story",n:"الخاصية الثالثة",h:"شغّل *الخط الزمني* للعصور",sub:"يرتّب المؤرخ الأحداث على خط الزمن ليفهم التغيير والتطور.",bg:LI+"l1-1.jpg",stops:[
    {big:"عصور ما قبل التاريخ",lab:"ما قبل التاريخ",img:"era1.jpg",icon:1,h:"المحطة 1 من 4",p:"يبدأ الخط الزمني في الشكل بـ**عصور ما قبل التاريخ**."},
    {big:"العصور القديمة",lab:"القديمة",img:"era2.jpg",icon:1,h:"المحطة 2 من 4",p:"ثم **العصور القديمة**… كل عصر يأتي بعد الذي قبله، فلا نخلط بين أحداثها."},
    {big:"العصور الوسطى",lab:"الوسطى",img:"era3.jpg",icon:1,h:"المحطة 3 من 4",p:"ثم **العصور الوسطى**؛ الترتيب الزمني يكشف كيف تغيّرت حياة الناس وتطورت."},
    {big:"العصور الحديثة",lab:"الحديثة",img:"era4.jpg",icon:1,h:"المحطة 4 من 4",p:"حتى **العصور الحديثة**. هذه هي خاصية ==دراسة الأحداث وفق تسلسل زمني لفهم التغيير والتطور عبر العصور==."}]},
  {t:"sec",n:"ثانيًا",h:"أهمية دراسة *علم التاريخ*",sub:"تتجلى أهميته في إسهامه في تنمية وعي الإنسان **بذاته ومجتمعه**، ومن أبرز جوانبها:"},
  {t:"cards",items:[
    {h:"استخلاص الدروس",x:"من خبرات وتجارب **الأمم السابقة** وما حققته من نجاحات وما واجهته من تحديات، وربطها ==بالقضايا المعاصرة==."},
    {h:"تعزيز الهوية الوطنية",x:"وترسيخ انتماء الفرد وارتباطه بوطنه من خلال التعرف إلى ==منجزاته الحضارية==."},
    {h:"تنمية مهارات التفكير",x:"لفهم القضايا المختلفة بصورة أعمق، بما يدعم اتخاذ ==قرارات أكثر وعيًا== في الحاضر والمستقبل."}]},
  {t:"fig",src:"importance.jpg",cap:"أهمية دراسة علم التاريخ",page:17},
  {t:"sec",n:"ثالثًا",h:"عناصر *الحدث التاريخي* الرئيسية",sub:"اضغط كل بطاقة لتطبّقها على اتفاقية الحماية (1899م)."},
  {t:"flip",ctx:"في اتفاقية الحماية",items:[
    {h:"الزمان",q:"متى وقع الحدث؟",a:"عام 1899م",img:"el_time.jpg",c:"#5c9a3a"},
    {h:"المكان",q:"أين وقع الحدث؟",a:"مدينة الكويت",img:"el_place.jpg",c:"#2f6fb5"},
    {h:"الشخصيات والأطراف",q:"من شارك في الحدث؟",a:"الشيخ مبارك الصباح وبريطانيا",img:"el_people.jpg",c:"#b4501d"}]},
  {t:"imp",x:"لكل حدث تاريخي ثلاثة أركان: **الزمان** و**المكان** و**الشخصيات والأطراف**. اسأل دائمًا: ==متى؟ أين؟ من؟=="},
  {t:"wit",img:"w1899_img.jpg",q:"هل تساءلت يومًا كيف وصلت إلينا تفاصيل اتفاقيات الحماية الموقعة بين دولة الكويت والمملكة المتحدة والأحداث المواكبة لها؟",
   x:"في عام **1899م** وقّع **الشيخ مبارك الصباح** في مدينة الكويت اتفاقية مع بريطانيا عُرفت بـ==اتفاقية الحماية البريطانية==، وتُعد من المحطات المهمة في تاريخ الكويت الحديث. وقد عُرفت تفاصيلها من خلال **الوثائق والمراسلات الرسمية** التي حفظت أحداثها ونصوصها، مما مكّن الباحثين والمؤرخين من دراسة ظروفها ونتائجها وأثرها في مسيرة دولة الكويت.",
   les:"أهمية علم التاريخ في **توثيق الأحداث وحفظها** من خلال الوثائق والمصادر التاريخية، وفهم القرارات التي أسهمت في تشكيل مسار الدولة وتطورها عبر الزمن، وتعزيز الهوية الوطنية."}],
 acts:[
  {n:"نشاط (1):",q:"ماذا سيحدث لو لم يسجل الإنسان أحداثه وتجاربه عبر الزمن؟",a:"تضيع خبرات الأمم وتجاربها، فلا نستطيع معرفة ما وقع في الماضي أو التحقق منه، ولا **استخلاص الدروس** منه، وتضعف صلة الإنسان بجذوره و**هويته الوطنية**."},
  {n:"نشاط (2):",q:"اذكر اثنين من خصائص علم التاريخ.",a:["الاعتماد على المصادر والشواهد (الأدلة).","التحليل والاستنتاج.","دراسة الأحداث وفق تسلسل زمني."]},
  {n:"نشاط (3):",q:"استخرج من الشاهد عناصر الحدث التاريخي الرئيسية في اتفاقية الحماية.",a:["**الزمان:** عام 1899م.","**المكان:** مدينة الكويت.","**الشخصيات والأطراف:** الشيخ مبارك الصباح وبريطانيا."]}]
});

reg({id:"1-2",unit:1,pages:[19,21],
 hero:{img:LI+"l1-2.jpg",h:"مصادر *دراسة التاريخ*",sub:"وخطوات البحث فيه — من أين يعرف المؤرخ ما حدث؟",chips:[[3,"","أشكال للمصادر"],[2,"","نوعان حسب العلاقة بالحدث"],[4,"","خطوات للبحث"]]},
 blocks:[
  {t:"p",big:1,x:"يعتمد علم التاريخ على **الدقة والموضوعية** من خلال استناده إلى ==مصادر دراسة التاريخ==."},
  {t:"def",k:"مصادر دراسة التاريخ",x:"هي كل ما يتركه الإنسان أو تنقله الأمم عبر الأجيال من **معلومات وآثار وشهادات** تساعد على ==معرفة الأحداث التاريخية ودراستها وتفسيرها==."},
  {t:"sec",n:"من حيث الشكل",h:"ثلاثة *أشكال* للمصادر",sub:"تُصنّف المصادر التاريخية وفق عدة معايير؛ فمن حيث الشكل تُقسم إلى:"},
  {t:"cards",items:[
    {h:"مكتوبة",img:"src_wr.jpg",contain:1,x:"ما دُوِّن من **وثائق ومخطوطات ولفائف** ورسائل.",c:"#2f6fb5"},
    {h:"شفوية",img:"src_oral.jpg",contain:1,x:"**الروايات** التي يتناقلها الناس ويرويها من عاصر الأحداث.",c:"#c9822b"},
    {h:"مادية",img:"src_mat.jpg",contain:1,x:"**آثار** ملموسة مثل الأسلحة والأواني والعملات والمباني القديمة.",c:"#8e44ad"}]},
  {t:"sec",n:"من حيث العلاقة بالحدث",h:"أولية *أم* ثانوية؟",sub:"تنقسم المصادر من حيث علاقتها بالحدث التاريخي إلى نوعين رئيسين:"},
  {t:"cmp",a:{h:"المصادر الأولية",c:"#1d7c6e",x:"تعود إلى **زمن الحدث نفسه**، وتنقل صورة مباشرة عن الماضي.",ul:["روايات شفوية","آثار قديمة","عملات","نقوش","رسائل","معاهدات","وثائق رسمية","مخطوطات"]},
           b:{h:"المصادر الثانوية",c:"#2f5f9e",x:"**كُتبت بعد وقوع الحدث**، وتعتمد على المصادر الأولية في تحليل الأحداث وتفسيرها وربط الأسباب بالنتائج.",ul:["مؤلفات المؤرخين والباحثين","الصور الحديثة","الخرائط الحديثة","الدراسات والأبحاث","التسجيلات والأفلام"]}},
  {t:"sort",h:"لعبة سريعة: *صنّف* المصدر",bins:["مصدر أولي","مصدر ثانوي"],items:[["رسالة من زمن الحدث",0],["معاهدة",0],["عملة قديمة",0],["نقش",0],["مخطوطة",0],["رواية شفوية",0],["كتاب حديث لمؤرخ",1],["خريطة حديثة",1],["فيلم وثائقي",1],["بحث علمي",1]]},
  {t:"fig",src:"prim_sec.jpg",cap:"المصادر الأولية والثانوية وأمثلتها",page:19},
  {t:"pan",n:"خطوات البحث التاريخي",h:"عملية *منظمة ودقيقة*",sub:"يعتمد الباحث على خطوات متسلسلة تساعده في الوصول إلى الحقائق التاريخية.",src:"steps.jpg",ar:2.3973,alt:"خطوات البحث التاريخي",stops:[
    {c:[50,50,1],tag:"4 خطوات",h:"من سؤال إلى بحث مكتوب",p:"تابع الباحث وهو ينتقل من **فكرة** إلى **بحث تاريخي موثّق**."},
    {c:[86,52,2.2],tag:"الخطوة 1",h:"تحديد الموضوع أو المشكلة التاريخية",p:"يبدأ الباحث بتحديد **ما يريد دراسته** بدقة."},
    {c:[61,55,2.2],tag:"الخطوة 2",h:"جمع المعلومات والبيانات من مصادر متعددة",p:"يجمع المعلومات من **مصادر متعددة**: مكتوبة وشفوية ومادية."},
    {c:[40,55,2.2],tag:"الخطوة 3",h:"نقد المصادر للتحقق من صحة المعلومات ودقتها",p:"يفحص المصادر و**يتحقق** من صحتها ودقتها قبل الاعتماد عليها."},
    {c:[14,55,2.2],tag:"الخطوة 4",h:"تنظيم المعلومات وكتابة البحث التاريخي",p:"ينظّم المعلومات ويكتب **البحث التاريخي** بصورة علمية."}]},
  {t:"order",h:"نشاط (3): *رتّب* خطوات البحث التاريخي",items:["تحديد الموضوع أو المشكلة التاريخية","جمع المعلومات والبيانات من مصادر متعددة","نقد المصادر للتحقق من صحة المعلومات","تنظيم المعلومات وكتابة البحث التاريخي"]},
  {t:"wit",img:"nlk.jpg",contain:1,q:"هل تساءلت يومًا أين يجد الباحثون المصادر التاريخية لدراسة تاريخ الكويت؟",
   x:"تُعد **مكتبة الكويت الوطنية** التي أُنشئت بموجب المرسوم الأميري السامي رقم (52) لسنة 1994م من أبرز المكتبات المعنية بحفظ تاريخ الكويت وتوثيقه؛ تتجلى أهدافها في تجميع وتنظيم وتوثيق التراث والإنتاج الفكري الوطني، وحفظ تاريخ الكويت وتجسيد حاضرها الزاهر. وتضم ==مراسلات رسمية ومعاهدات ووثائق تاريخية وصورًا ومخطوطات وسجلات ومواد أرشيفية== جُمعت من داخل الكويت ومن أرشيفات عالمية، يستفيد منها الباحثون في جمع المعلومات والتحقق من صحتها وتحليلها ثم توثيقها.",
   les:"أن المصادر التاريخية **أساس دراسة الماضي**، وأن البحث التاريخي يقوم على جمع المعلومات من مصادر موثوقة وتحليلها ونقدها والتحقق منها للوصول إلى حقائق تاريخية دقيقة."},
  {t:"count",items:[[52,"","رقم المرسوم الأميري لإنشاء المكتبة"],[1994,"م","سنة إنشاء مكتبة الكويت الوطنية"]]}],
 acts:[
  {n:"نشاط (1):",q:"قال أحد الطلاب: «الكتب التاريخية الحديثة تُعد من المصادر الأولية لأنها تتحدث عن الماضي». حدد الخطأ في العبارة السابقة وصححه.",a:["**الخطأ:** عدّ الكتب التاريخية الحديثة من المصادر الأولية.","**التصحيح:** هي **مصادر ثانوية** لأنها كُتبت بعد وقوع الحدث واعتمدت على المصادر الأولية."]},
  {n:"نشاط (2):",q:"ماذا يحدث لو «اعتمد المؤرخ على مصدر واحد فقط عند دراسة الحدث التاريخي»؟",a:"قد يصل إلى معلومات **ناقصة أو غير دقيقة أو منحازة**؛ لأنه لا يستطيع مقارنة المصادر ونقدها والتحقق من صحة المعلومات."},
  {n:"نشاط (3):",q:"رتّب خطوات البحث التاريخي ترتيبًا صحيحًا.",a:"(1) تحديد الموضوع أو المشكلة التاريخية ← (2) جمع المعلومات والبيانات من مصادر متعددة ← (3) نقد المصادر للتحقق من صحة المعلومات ← (4) تنظيم المعلومات وكتابة البحث التاريخي."}],
 fix:["ص 21 نشاط (3): «جمع المعلومات والبيانات كم مصادر» صوابها «من مصادر»."]
});

reg({id:"1-3",unit:1,pages:[22,24],
 hero:{img:"hero_researcher.jpg",side:"l",pos:"70% 50%",h:"*الباحث* التاريخي",sub:"وتحليل الحدث التاريخي — المصادر وحدها لا تكفي لفهم الماضي",chips:[[3,"","قيم علمية للباحث"],[3,"","جوانب لأهمية التحليل"],[2,"","مؤرخان كويتيان"]]},
 blocks:[
  {t:"p",big:1,x:"المصادر التاريخية **لا تكفي وحدها** لفهم الماضي؛ إذ تحتاج إلى ==باحث تاريخي== يدرسها ويحللها."},
  {t:"def",k:"الباحث التاريخي",x:"هو الشخص الذي يدرس أحداث الماضي من خلال **المصادر والأدلة التاريخية**، ويحللها للوصول إلى ==فهم دقيق للأحداث والشواهد== المرتبطة بموضوع بحثه."},
  {t:"sec",n:"أولًا",h:"القيم العلمية *للباحث التاريخي*",sub:"لكي ينجح الباحث التاريخي في عمله لا بد أن يتحلى بعدد من القيم العلمية، أبرزها:"},
  {t:"grid",items:[{h:"الدقة والموضوعية",x:"في **جمع المعلومات** وعرضها."},{h:"الاعتماد على الأدلة",x:"والمصادر **الموثوقة**، وتوثيق مصادرها."},{h:"الحياد",x:"والابتعاد عن **التحيز** عند تفسير الأحداث التاريخية."}]},
  {t:"cmp",cap:"اسحب المقبض: من ==ناقل معلومات== إلى ==باحث تاريخي==",a:{h:"ناقل معلومات",c:"#9b3b2e",x:"جمع معلومات عن حدث تاريخي من **موقع إلكتروني واحد**.",ul:["مصدر واحد","بلا مقارنة","بلا تحقق"]},b:{h:"باحث تاريخي",c:"#1d7c6e",x:"جمع معلومات من **عدة مصادر**، وقارن بينها، وتحقق من صحتها، ثم **فسّر الحدث**.",ul:["مصادر متعددة","مقارنة","تحقق","تفسير"]}},
  {t:"p",x:"تساعد هذه القيم الباحث على دراسة الأحداث وتفسيرها بصورة علمية من خلال عملية تُعرف بـ:"},
  {t:"def",k:"التحليل التاريخي",x:"هو عملية **فهم وتفسير** الأحداث التاريخية وربط ==أسبابها ونتائجها== بسياقها الزمني والاجتماعي."},
  {t:"sec",n:"ثانيًا",h:"أهمية *التحليل التاريخي*"},
  {t:"cards",items:[
    {h:"فهم الأحداث في سياقها",x:"التاريخي المرتبط **بالزمان والمكان** والظروف المحيطة بها."},
    {h:"تفسير الأحداث ونتائجها",x:"من خلال معرفة **الأسباب والنتائج** والعلاقة بينهما."},
    {h:"تحليل الشخصيات والأحداث",x:"والمقارنة والموازنة بين البيانات التاريخية والتفسيرات المختلفة للوصول إلى ==فهم متكامل للماضي==."}]},
  {t:"story",n:"طبّق",h:"حلّل *مثل المؤرخ*: وباء الطاعون",sub:"فقرة من الكتاب (نشاط 4 ص 24) نحللها خطوة بخطوة.",bg:"hero_researcher.jpg",stops:[
    {v:1831,u:"م",lab:"الزمان والمكان",sub:"في عهد الشيخ جابر بن عبدالله الصباح",h:"الزمان والمكان",p:"واجهت دولة الكويت **وباء الطاعون** عام 1831م في عهد الشيخ جابر بن عبدالله الصباح، بعد أن انتشر في منطقة **الخليج العربي**."},
    {big:"«انقطع منه حمائل وقبائل»",sm:1,lab:"مصدر 1",sub:"المؤرخ ابن بشر",h:"المصدر الأول: ابن بشر",p:"وصف المؤرخ ابن بشر شدّته بقوله: «انقطع منه حمائل وقبائل **وخلت من أهلها المنازل**»."},
    {big:"«تاريخ الكويت»",sm:1,lab:"مصدر 2",sub:"المؤرخ الكويتي عبدالعزيز الرشيد",h:"المصدر الثاني: عبدالعزيز الرشيد",p:"وثّق في كتابه «تاريخ الكويت» **الخسائر الاجتماعية والاقتصادية** وأعداد الوفيات الكبيرة من السكان.",ev:["مقارنة مصدرين","تحقق من المعلومات"]},
    {big:"النتائج",lab:"النتائج",sub:"ربط السبب بالنتيجة",h:"الأسباب ← النتائج",p:"اضطر الأهالي إلى **مغادرة المدينة** إلى المناطق الصحراوية والجزر القريبة هربًا من انتشار المرض.",ev:["خسائر اجتماعية","خسائر اقتصادية","وفيات كبيرة","مغادرة المدينة"]}]},
  {t:"wit",img:"historians.jpg",q:"هل تساءلت يومًا كيف وصل إلينا تاريخ دولة الكويت وأحداثها التي وقعت في الماضي؟",
   x:"يُعد المؤرخان الكويتيان **عبدالعزيز الرشيد** و**سيف مرزوق الشملان** من أبرز النماذج الوطنية التي أسهمت في حفظ تاريخ الكويت وتوثيقه؛ فقد حرص عبدالعزيز الرشيد في كتابه ==(تاريخ الكويت)== على جمع المعلومات من مصادرها من وثائق وروايات، ثم تحليلها وربط الأحداث بظروفها السياسية والاجتماعية. واهتم سيف مرزوق الشملان بتوثيق ==تاريخ الغوص على اللؤلؤ والحياة البحرية والتراث الشعبي الكويتي==، فاعتمد على الروايات الشفوية والوثائق التاريخية، وتحقق من المعلومات وحللها قبل تدوينها في مؤلفاته.",
   les:"على الباحث التاريخي أن يتحلى **بالقيم العلمية** كالدقة والموضوعية والاعتماد على المصادر الموثوقة."}],
 acts:[
  {n:"نشاط (1):",q:"عدّد أهم القيم العلمية للباحث التاريخي.",a:["الدقة والموضوعية في جمع المعلومات وعرضها.","الاعتماد على الأدلة والمصادر الموثوقة وتوثيق مصادرها.","الحياد والابتعاد عن التحيز عند تفسير الأحداث."]},
  {n:"نشاط (2):",q:"أمامك شخصان أحدهما باحث تاريخي والآخر ناقل معلومات: الأول جمع معلومات من موقع إلكتروني واحد، والثاني جمع من عدة مصادر وقارن بينها وتحقق ثم فسّر. من منهما يُعد باحثًا تاريخيًّا؟ ولماذا؟",a:"**الباحث هو:** الثاني. **السبب:** جمع المعلومات من عدة مصادر وقارن بينها وتحقق من صحتها ثم فسّر الحدث، أي التزم بالقيم العلمية."},
  {n:"نشاط (3):",q:"استخرج من شاهد (المؤرخان عبدالعزيز الرشيد وسيف مرزوق الشملان) دليلًا على: الدقة، الموضوعية، الاعتماد على المصادر، الحياد والابتعاد عن التحيز.",a:["**الدقة:** التحقق من المعلومات وتحليلها قبل تدوينها.","**الموضوعية:** ربط الأحداث بظروفها السياسية والاجتماعية.","**الاعتماد على المصادر:** جمع المعلومات من الوثائق والروايات الشفوية.","**الحياد:** تقديم تاريخ الكويت للأجيال بصورة موثقة ودقيقة."]},
  {n:"نشاط (4):",q:"حلّل تحليلًا تاريخيًّا فقرة وباء الطاعون عام 1831م.",a:["**الزمان:** 1831م في عهد الشيخ جابر بن عبدالله الصباح.","**المكان:** الكويت ومنطقة الخليج العربي.","**المصادر:** ابن بشر، وعبدالعزيز الرشيد في كتابه تاريخ الكويت.","**النتائج:** خسائر اجتماعية واقتصادية ووفيات كبيرة ومغادرة الأهالي إلى المناطق الصحراوية والجزر القريبة."]}],
 fix:["ص 24 نشاط (2): «أحدهم … والأخر» صوابها «أحدهما … والآخر»."]
});

reg({id:"1-4",unit:1,pages:[25,27],
 hero:{img:"hero_redpalace.jpg",side:"l",pos:"75% 60%",h:"التاريخ يبني *الهوية الوطنية*",sub:"دور التاريخ في بناء الهوية الوطنية وحمايتها",chips:[[1920,"م","معركة الجهراء"],[4,"","مقومات تربط أبناء الوطن"],[4,"","طرق لحماية الهوية"]]},
 blocks:[
  {t:"p",big:1,x:"هناك مجموعة من **الركائز** التي تقوم عليها المجتمعات، تمنح الأفراد شعورهم بالانتماء إلى وطن واحد، وعلى رأسها ما يُعرف بـ==الهوية الوطنية==."},
  {t:"def",k:"الهوية الوطنية",x:"هي **الإطار الشامل** الذي يربط أبناء الوطن الواحد ويعزز شعورهم بالانتماء والاعتزاز من خلال: ==التاريخ، واللغة، والقيم، والعادات المشتركة==."},
  {t:"grid",mini:1,items:[{h:"التاريخ",c:"#2a9d8f"},{h:"اللغة",c:"#2f6fb5"},{h:"القيم",c:"#c9822b"},{h:"العادات المشتركة",c:"#e76f51"}]},
  {t:"imp",x:"لم تتشكل الهوية بصورة عفوية، بل بُنيت عبر **مسيرة طويلة من الأحداث والتجارب** التي حفظها التاريخ ونقلها للأجيال؛ لذلك يُعد التاريخ ==أحد أهم المقومات== التي تسهم في بناء الهوية والانتماء للوطن الواحد."},
  {t:"sec",n:"أولًا",h:"التاريخ *أساس* بناء الهوية"},
  {t:"cards",items:[
    {h:"يوضح القيم والمبادئ",x:"التي تشكّلت بها شخصية المجتمع عبر الزمن، مثل: **الولاء للوطن، والمسؤولية، والتعاون، واحترام القوانين**."},
    {h:"يعرّف بخصائص مجتمعنا",x:"الثقافية والاجتماعية التي تميزه عن غيره، فيعزز ارتباط الأفراد بوطنهم وتمسكهم ==بمقومات هويتهم==."},
    {h:"يعزز الاحترام المتبادل",x:"بإبراز إسهامات جميع فئات المجتمع في بناء الوطن؛ مما يدعم **التماسك الاجتماعي** ويقوي الوحدة الوطنية."},
    {h:"يواجه المعلومات المغلوطة",x:"التي تستهدف إضعاف الهوية والتشكيك في مقوماتها، فيصبح المجتمع ==أقدر على المحافظة على وحدته وتماسكه==."}]},
  {t:"fig",src:"identity.jpg",sm:1,cap:"صورة من الكتاب للدرس الرابع",page:25},
  {t:"sec",n:"ثانيًا",h:"حماية الهوية من *الجهل بالتاريخ*"},
  {t:"cmp",cap:"اسحب المقبض: من ==الجهل بالتاريخ== إلى ==الوعي بالتاريخ==",a:{h:"الجهل بالتاريخ يؤدي إلى…",c:"#9b3b2e",ul:["إضعاف الهوية الوطنية والانتماء","تصديق المعلومات المضللة","إثارة الانقسام داخل المجتمع","عدم تقدير إنجازات الوطن"]},
     b:{h:"نحمي الهوية من خلال…",c:"#1d7c6e",ul:["دراسة التاريخ الوطني من المصادر الموثوقة","توثيق الأحداث الوطنية وحفظها للأجيال","تعزيز الوعي بالشخصيات والرموز الوطنية والتراث والموروث الشعبي","التصدي لمحاولات تزييف التاريخ وتحريف الحقائق"]}},
  {t:"story",n:"شاهد من دولة الكويت",h:"معركة *الجهراء*",sub:"كيف يسهم التاريخ في بناء الهوية الوطنية وحمايتها عبر الأجيال؟",bg:"hero_redpalace.jpg",stops:[
    {v:1920,u:"م",sub:"10 أكتوبر",lab:"الهجوم",h:"هجوم خارجي",p:"وقعت معركة الجهراء في **10 أكتوبر 1920م**، عندما تعرضت دولة الكويت لهجوم خارجي."},
    {big:"توحّد أبناء الكويت",lab:"القيادة",sub:"بقيادة الشيخ سالم المبارك الصباح -رحمه الله-",h:"الدفاع عن الأرض والسيادة",p:"توحد أبناء الكويت بقيادة **الشيخ سالم المبارك الصباح** -رحمه الله- للدفاع عن أرضهم وسيادتهم."},
    {big:"القصر الأحمر",lab:"الموقع",sub:"موقع الدفاع عن الوطن",h:"اختيار الموقع",p:"اتخذ المدافعون من **القصر الأحمر** موقعًا للدفاع عن وطنهم."},
    {big:"صمود وتضحية",lab:"الصمود",sub:"استشهد عدد من المدافعين",h:"ظروف صعبة",p:"واجه المدافعون ظروفًا صعبة واستشهد عدد منهم، وواصلوا صمودهم و**تمسكوا بمواقعهم**."},
    {big:"وصول المساندة",lab:"النصر",sub:"من مدينة الكويت",h:"صدّ الهجوم",p:"وصلت المساندة من **مدينة الكويت**، مما أسهم في صد الهجوم وانسحاب قوات العدو."},
    {big:"ذاكرة وطنية",lab:"الأثر",sub:"الانتماء • الولاء • التضحية",h:"نموذج للهوية الوطنية",p:"أصبحت المعركة نموذجًا في **ترسيخ الهوية الوطنية**، وجزءًا من الذاكرة التاريخية الكويتية، وشاهدًا على قيم الانتماء والولاء والتضحية.",ev:["تلاحم أبناء الكويت","مواجهة التحديات بروح واحدة","تعريف الأجيال بمواقف الآباء والأجداد"]}]},
  {t:"dio",n:"مجسّم تفاعلي",h:"أين وقعت *معركة الجهراء*؟",sub:"مرّر لترتفع طبقات الحدث فوق أرض الكويت، والمس النقاط النابضة.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:4.8,
   layers:[{k:"atk",t:"الهجوم • الجهراء",c:"#c0392b",blobs:[[56,45,8]],tx:46,ty:56},{k:"sup",t:"المساندة • من مدينة الكويت",c:"#1fa0c8",blobs:[[62,44.5,5],[69,43.5,8]],tx:78,ty:56},{k:"mem",t:"الذاكرة الوطنية",c:"#f2a531",blobs:[[56,45,14],[69,43.5,14]],tx:62,ty:30}],
   spots:{jah:{x:56,y:45,t:"القصر الأحمر • الجهراء",s:"10 أكتوبر 1920م",d:"اتخذه المدافعون **موقعًا للدفاع** عن وطنهم بقيادة الشيخ سالم المبارك الصباح -رحمه الله-."},kwc:{x:69.5,y:43.5,t:"مدينة الكويت",s:"مصدر المساندة",d:"وصلت منها **المساندة**، مما أسهم في صد الهجوم وانسحاب قوات العدو."}},
   stops:[
    {cam:[18,0,.92,50,50],names:1,tag:"1920م",h:"أرض الكويت",p:"في **10 أكتوبر 1920م** تعرضت دولة الكويت لهجوم خارجي."},
    {cam:[56,-30,1.2,58,46],lay:["atk"],spot:"jah",tag:"الموقع",h:"القصر الأحمر في الجهراء",p:"اتخذ المدافعون من **القصر الأحمر** موقعًا للدفاع عن وطنهم، وواصلوا صمودهم رغم الظروف الصعبة."},
    {cam:[55,-42,1.12,62,47],lay:["atk","sup"],spot:"kwc",tag:"النصر",h:"وصول المساندة",p:"وصلت المساندة من **مدينة الكويت**، مما أسهم في ==صد الهجوم== وانسحاب قوات العدو."},
    {cam:[48,-30,.96,58,50],lay:["atk","sup","mem"],names:1,tag:"الأثر",h:"ذاكرة وطنية",p:"أصبحت المعركة نموذجًا في **ترسيخ الهوية الوطنية**، وشاهدًا على قيم ==الانتماء والولاء والتضحية==."}]},
  {t:"fig",src:"jahra.jpg",sm:1,cap:"شكل (2) تصور تخيلي لمعركة الجهراء",page:26},
  {t:"imp",tag:"ماذا نتعلم من الشاهد؟",x:"التاريخ يسهم في تعزيز الهوية الوطنية من خلال **حفظ الأحداث الوطنية ونقلها للأجيال**، ويرسّخ قيم الوحدة والانتماء والتضحية، ويحافظ على ==الذاكرة الوطنية== التي تُعد أساسًا لحماية مجتمعنا ووطننا."}],
 acts:[
  {n:"نشاط (1):",q:"دلّل على صحة العبارة التالية: «التاريخ أساس بناء الهوية الوطنية وتعزيزها».",a:["يوضح القيم والمبادئ التي شكّلت شخصية المجتمع (الولاء، المسؤولية، التعاون، احترام القوانين).","يعرّف بالخصائص الثقافية والاجتماعية التي تميز المجتمع.","يعزز الاحترام المتبادل والتماسك الاجتماعي والوحدة الوطنية.","يواجه الأفكار والمعلومات المغلوطة التي تستهدف إضعاف الهوية."]},
  {n:"نشاط (2):",q:"لو كنت مسؤولًا عن إعداد حملة وطنية بعنوان «تاريخنا هويتنا»، فما الرسالة الرئيسة التي ستوجهها إلى الشباب؟ وكيف تسهم في تعزيز الهوية الوطنية؟",a:"إجابة مفتوحة، مثل: **«اعرف تاريخ وطنك من مصادره الموثوقة واحفظه للأجيال»**؛ فهي ترسخ الانتماء والاعتزاز بالوطن، وتحمي الشباب من المعلومات المضللة."},
  {n:"نشاط (3):",q:"بيّن كيف أسهمت معركة الجهراء في ترسيخ الهوية الوطنية مستندًا إلى شاهد معركة الجهراء عام 1920م.",a:["**الدليل التاريخي:** توحّد أبناء الكويت بقيادة الشيخ سالم المبارك ودافعوا من القصر الأحمر حتى صُدّ الهجوم.","**القيمة الوطنية:** الانتماء والولاء والتضحية من أجل الوطن."]}]
});

reg({id:"1-5",unit:1,pages:[28,31],
 hero:{img:LI+"l1-5.jpg",h:"التاريخ بين *الحقيقة* والتزييف",sub:"وأثره في بناء الوعي المجتمعي",chips:[[3,"","آثار لتزييف التاريخ"],[3,"","وسائل لحفظ الحقيقة"],[1961,"م","وعي شعب في أزمة"]]},
 blocks:[
  {t:"p",big:1,x:"التمييز بين **الحقيقة التاريخية** و**المعلومات غير الدقيقة** أساس لفهم الماضي فهمًا صحيحًا؛ فليس كل ما يُروى حقيقة، إذ قد تتأثر بعض الروايات ==بالذاكرة الشخصية أو المبالغة أو التفسير غير الدقيق==."},
  {t:"note",tag:"الحقيقة تستند إلى",x:"أدلة ومصادر موثوقة مثل: **الوثائق الرسمية، والمخطوطات، والسجلات، والآثار، والشهادات المعاصرة للحدث**؛ ولذلك يتطلب تمييز الحقائق من التزييف الاعتماد على أساليب علمية دقيقة وموضوعية."},
  {t:"def",k:"الوعي المجتمعي",x:"هو إدراك أفراد المجتمع لتاريخ وطنهم وقضاياه وقيمه وتحدياته **إدراكًا صحيحًا** وبوعي ومسؤولية، ودورهم في ==المحافظة عليه ومقاومة عملية تزييفه==."},
  {t:"sec",n:"أولًا",h:"تزييف *الحقيقة التاريخية*"},
  {t:"p",x:"**الحقيقة التاريخية** هي المعلومات والأحداث التي ثبتت صحتها اعتمادًا على الأدلة والوثائق والمصادر الموثوقة، وحرص المؤرخون على الوصول إليها بخطوات دقيقة. وللأسف تتعرض لخطر مستمر هو:"},
  {t:"def",k:"تزييف التاريخ",x:"عرض الأحداث أو المعلومات التاريخية **بصورة غير صحيحة**، ==بقصد أو بجهل==، بما يخالف الأدلة التاريخية."},
  {t:"ayah",pre:"حذّر ديننا الحنيف من تداول الأخبار دون التثبت من صحتها، قال تعالى:",x:"يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ",ref:"الحجرات (6)"},
  {t:"cmp",cap:"اسحب المقبض: نوعان من التزييف، و==المتعمد هو الأخطر==",a:{h:"تزييف دون قصد",c:"#a86a12",x:"نتيجة **الخطأ أو الجهل** أو الاعتماد على معلومات غير دقيقة وغير صحيحة."},
     b:{h:"تزييف متعمَّد",c:"#9b2d22",x:"يهدف إلى تشويه الحقائق وتحريفها لخدمة **أهداف سياسية أو فكرية أو اجتماعية**، وهو الأكثر خطورة.",ul:["إخفاء الحقائق","تحريف الأحداث","اختلاق وقائع لم تحدث"]}},
  {t:"imp",x:"التزييف المتعمد يضلل الوعي المجتمعي، فيؤدي إلى ==انتشار الأفكار الخاطئة وإثارة الخلافات== التي قد تؤثر في **استقرار المجتمع ووحدته**."},
  {t:"sec",n:"ثانيًا",h:"أثر التزييف في *وعي المجتمع*",sub:"يؤثر تزييف التاريخ في وعي المجتمع بصورة مباشرة، ومن أبرز آثاره:"},
  {t:"grid",items:[{h:"إضعاف الثقة",x:"بالمصادر التاريخية **الموثوقة**.",c:"#2f6fb5"},{h:"تشويه صورة الإنجازات",x:"الوطنية لأبناء الوطن.",c:"#1d7c6e"},{h:"تقويض الوعي",x:"بالقضايا **الوطنية**.",c:"#c9822b"}]},
  {t:"sec",n:"ثالثًا",h:"الوعي المجتمعي *يحفظ الحقيقة*",sub:"المحافظة على الحقيقة التاريخية **مسؤولية مشتركة** بين أفراد المجتمع ومؤسساته، ومن أبرز وسائلها:"},
  {t:"cards",items:[{h:"الاهتمام بدراسة التاريخ وتعلّمه",x:"ودعم **البحث العلمي** فيه."},{h:"المحافظة على الوثائق",x:"والمصادر التاريخية."},{h:"نشر المعلومات الموثّقة",x:"و**عدم تداول الروايات غير المؤكدة**."}]},
  {t:"fig",src:"means.jpg",cap:"وسائل المحافظة على الحقيقة التاريخية",page:29},
  {t:"story",n:"شاهد من دولة الكويت",h:"أزمة *1961م*",sub:"كيف يسهم الوعي المجتمعي بالتاريخ الحقيقي في حماية المجتمع وتعزيز وحدته؟",bg:LI+"l1-5.jpg",stops:[
    {v:1961,u:"م",lab:"الأزمة",sub:"أول أزمة وجودية بعد الاستقلال",h:"تهديدات عبدالكريم قاسم",p:"تُعد أزمة تهديدات عبدالكريم قاسم لدولة الكويت عام 1961م **أول أزمة وجودية** للوطن بعد استقلاله."},
    {big:"إدراك الحقيقة",lab:"الوعي",sub:"في مواجهة ادعاءات كاذبة",h:"المعرفة الدقيقة تكشف التزييف",p:"أدرك الكويتيون حقيقة التهديدات التي واجهت وطنهم بادعاءات كاذبة من رئيس الوزراء العراقي آنذاك **عبدالكريم قاسم**."},
    {big:"التفاف حول القيادة",lab:"القيادة",sub:"الأمير الراحل الشيخ عبدالله السالم الصباح -رحمه الله-",h:"وعي وطني",p:"تجلى وعيهم الوطني بالتفافهم حول القيادة السياسية بقيادة **الشيخ عبدالله السالم الصباح** -رحمه الله-."},
    {big:"لجان وتظاهرات",lab:"المشاركة",sub:"رفض الافتراءات والتهديدات",h:"التمسك بالاستقلال والسيادة",p:"شكّلوا **اللجان الشعبية للتطوع**، وشاركوا في التظاهرات التي عبّرت عن رفضهم للافتراءات، وتمسكهم باستقلال وطنهم وسيادته.",ev:["لجان شعبية للتطوع","تظاهرات","التمسك بالاستقلال"]},
    {big:"نقلٌ صحيح وموثّق",lab:"الدرس",sub:"يحفظ الذاكرة الوطنية",h:"لماذا تهمّنا الحادثة؟",p:"نقلها بصورة صحيحة وموثقة **يحفظ الذاكرة الوطنية** ويعزز الانتماء، بينما يؤدي تحريفها أو إخفاء حقائقها إلى تصورات غير دقيقة لدى الأجيال اللاحقة."}]},
  {t:"fig",src:"demo1961.jpg",sm:1,cap:"شكل (3) مظاهرات الشعب الكويتي المنددة بادعاءات عبدالكريم قاسم",page:30},
  {t:"imp",tag:"ماذا نتعلم من الشاهد؟",x:"المحافظة على الحقائق التاريخية ونقلها بأمانة تسهم في بناء **وعي مجتمعي قائم على المعرفة الصحيحة**، وتعزز الوحدة الوطنية، وتساعد الأجيال على فهم التحديات التي واجهها وطنهم ==وكيف تم تجاوزها==."}],
 acts:[
  {n:"نشاط (1):",q:"وضّح أثر تزييف الحقائق التاريخية في وعي المجتمع مستندًا إلى ما درسته.",a:["إضعاف الثقة بالمصادر التاريخية الموثوقة.","تشويه صورة الإنجازات الوطنية لأبناء الوطن.","تقويض الوعي بالقضايا الوطنية."]},
  {n:"نشاط (2):",q:"ميّز بين الحقيقة التاريخية وتزييف التاريخ مع ذكر مثال لكل منهما.",a:["**الحقيقة التاريخية:** معلومات ثبتت صحتها بالأدلة والوثائق — مثال: توقيع اتفاقية الحماية عام 1899م الموثقة بالوثائق والمراسلات الرسمية.","**تزييف التاريخ:** عرض الأحداث بصورة غير صحيحة بما يخالف الأدلة — مثال: ادعاءات عبدالكريم قاسم الكاذبة تجاه الكويت عام 1961م."]},
  {n:"نشاط (3):",q:"من خلال قراءتك لفقرة شاهد من دولة الكويت استنتج كيف ساهمت أحداث عام 1961م في تعزيز الوعي المجتمعي لدى الشعب الكويتي.",a:"أدرك الكويتيون حقيقة التهديدات، **فالتفّوا حول القيادة السياسية**، وشكّلوا اللجان الشعبية للتطوع، وشاركوا في التظاهرات الرافضة للافتراءات، وتمسّكوا باستقلال وطنهم وسيادته."}],
 fix:["ص 29: «معلومات غير دقيقة وصحيحة» صوابها «غير دقيقة وغير صحيحة».","ص 30 شكل (3): «المندده» صوابها «المنددة»."]
});

/* ======================= الوحدة الثانية ======================= */
reg({id:"2-1",unit:2,pages:[38,41],
 hero:{img:LI+"l2-1.jpg",h:"أرض الكويت: *الجذور* الحضارية والتاريخية",sub:"آثار وشواهد تحكي آلاف السنين",chips:[[6,"الألف ق.م","حضارة العُبيد"],[4,"القرن ق.م","الحضارة الهلنستية"],[633,"م","معركة ذات السلاسل"]]},
 blocks:[
  {t:"p",big:1,x:"لا يمكن التعرف إلى تاريخ الأمم والحضارات القديمة إلا من خلال **ما تركته من آثار وشواهد مادية**، وتُعد ==الاكتشافات والتنقيبات الأثرية== من أهم الوسائل التي تساعد الباحثين على فهم حياة الإنسان وأنشطته وأساليب معيشته في الماضي."},
  {t:"def",k:"الحضارة",x:"هي كل ما يطرأ على المجتمع من **تقدم ورقي** في جميع نواحي الحياة ==الروحية والمادية==."},
  {t:"p",x:"كشفت التنقيبات الأثرية في دولة الكويت عن **مواقع ومستوطنات بشرية** تعود إلى عصور مختلفة، تركت بصماتها عبر آلاف السنين، وأظهرت ==مكانة الكويت التاريخية ومسيرتها الحضارية== في المنطقة."},
  {t:"pan",n:"شكل (4)",legend:"archaeo",h:"جولة على *خريطة* المواقع الأثرية",sub:"مرّر لتتنقّل الكاميرا بين المواقع كما وردت في الدرس.",src:"map_sites.jpg",ar:1.2467,alt:"المناطق الأثرية والتاريخية في دولة الكويت",
   pins:{sub:{x:58.7,y:35.3,t:"الصبية",s:"حضارة العُبيد",dx:-120,dy:-56},fai:{x:81.4,y:40.5,t:"جزيرة فيلكا",s:"إيكاروس • الهلنستية",dx:-30,dy:-80},kaz:{x:53,y:43.5,t:"كاظمة",s:"ذات السلاسل 633م",dx:-140,dy:46},war:{x:63,y:66.5,t:"وارة",s:"أوارة قديمًا",dx:110,dy:40},
     sad:{x:44.6,y:52.7,t:"السادة",s:"السيدان قديمًا",dx:-120,dy:20},dbd:{x:38,y:60.6,t:"الدبدبة",s:"الدو قديمًا",dx:-100,dy:60},sha:{x:8.9,y:55.6,t:"الشقايا",s:"الشجي قديمًا",dx:100,dy:-55},hum:{x:19.5,y:37.6,t:"حومة",s:"حومان قديمًا",dx:100,dy:-50}},
   stops:[
    {c:[50,50,1],tag:"نظرة عامة",h:"المناطق الأثرية والتاريخية في دولة الكويت",p:"موقع أرض الكويت **بين شبه الجزيرة العربية والعراق وبلاد فارس** جعلها منطقة تواصل بين الحضارات.",pins:[]},
    {c:[58.7,35.3,2.3],tag:"الألف السادس ق.م",h:"حضارة العُبيد في الصبية",p:"من **أقدم المستوطنات الحضرية** في الخليج العربي: منازل مستطيلة وأفران وأوانٍ فخارية تعكس تنظيمًا واستقرارًا.",pins:["sub"]},
    {c:[80,41,2.3],tag:"القرن الرابع ق.م",h:"الحضارة الهلنستية في جزيرة فيلكا",p:"عُرفت باسم **«إيكاروس»** بعد وصول تأثيرات فتوحات الإسكندر المقدوني؛ معابد ذات طابع يوناني ونقوش وتماثيل.",pins:["sub","fai"],f:["fai"]},
    {c:[63,64,2.2],tag:"ما قبل الإسلام",h:"أوارة (وارة حاليًا) وأيام العرب",p:"سكنت أرض الكويت قبائل **عبد القيس وبكر بن وائل وبنو تميم**، وارتبطت أوارة بيومَي أوارة الأول والثاني.",pins:["sub","fai","war"],f:["war"]},
    {c:[53,44,2.3],tag:"12هـ / 633م",h:"كاظمة ومعركة ذات السلاسل",p:"كانت كاظمة **منطلقًا للفتوحات الإسلامية** نحو العراق وبلاد فارس، وشهدت معركة ذات السلاسل بقيادة خالد بن الوليد رضي الله عنه.",pins:["sub","fai","war","kaz"],f:["kaz"]},
    {c:[36,47,1.45],tag:"معجم البلدان",h:"مواقع ذكرها ياقوت الحموي",p:"السيدان (**السادة**)، والشجي (**الشقايا**)، وحومان (**حومة**)، والدو (**الدبدبة**).",pins:["sub","fai","war","kaz","sad","dbd","sha","hum"],f:["sad","dbd","sha","hum"]}]},
  {t:"sec",n:"أولًا",h:"مستوطنات و*حضارات* على أرض الكويت"},
  {t:"cmp",cap:"اسحب المقبض لتقارن ==الأدلة الأثرية== في الموقعين",a:{h:"حضارة العُبيد — الصبية",c:"#8a5a2b",x:"شمال أرض الكويت • **الألف السادس قبل الميلاد**",ul:["من أقدم المستوطنات الحضرية في الخليج","منازل مستطيلة","أفران","أوانٍ فخارية","بدايات الحياة الحضرية"]},
     b:{h:"الحضارة الهلنستية — فيلكا",c:"#1f5f8b",x:"«إيكاروس» • **القرن الرابع قبل الميلاد**",ul:["معابد ذات طابع يوناني","نقوش وكتابات أثرية","تماثيل وقطع متنوعة","تواصل بين الشرق والغرب"]}},
  {t:"fig",src:"ubaid_failaka.jpg",sm:1,cap:"شكل (5) آثار حضارية في دولة الكويت",page:39},
  {t:"imp",x:"موقع أرض الكويت **الاستراتيجي** جعلها منطقة تواصل بين الحضارات عبر العصور؛ فقد كانت منذ القدم ==حلقة وصل حضارية== بين العديد من الشعوب والحضارات."},
  {t:"sec",n:"ثانيًا",h:"العصر الإسلامي *وما قبله*",sub:"كانت أرض الكويت موطنًا لقبائل عربية، وممرًّا للقوافل، ثم **محطة مهمة في طريق الحج والتجارة** بعد ظهور الإسلام."},
  {t:"two",cols:[{h:"عصر ما قبل الإسلام",c:"#8a5a2b",ul:["سكنتها قبائل عربية من أبرزها: **عبد القيس وبكر بن وائل وبنو تميم**.","**يوم أوارة الأول:** معركة بين المنذر بن ماء السماء وقبيلة بكر بن وائل.","**يوم أوارة الثاني:** معركة بين بني تميم وعمرو بن هند ملك الحيرة."]},
                {h:"العصر الإسلامي",c:"#1d7c6e",ul:["دخل الإسلام مبكرًا خلال **القرن السابع الميلادي**.","**كاظمة** منطلق للفتوحات الإسلامية نحو العراق وبلاد فارس.","**ذات السلاسل (12هـ / 633م):** بقيادة خالد بن الوليد رضي الله عنه ضد جيش الدولة الساسانية بقيادة هرمز بن أردشير."]}]},
  {t:"dio",n:"مجسّم تفاعلي",h:"طبقات *الزمن* فوق أرض الكويت",sub:"كل طبقة عصر حضاري: مرّر لترتفع الطبقات، والمس النقاط النابضة لتقرأ عن كل موقع.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:6.2,
   layers:[{k:"ubd",t:"العُبيد • الألف 6 ق.م",c:"#b5651d",blobs:[[74,32,8]],tx:80,ty:22},{k:"hel",t:"الهلنستية • القرن 4 ق.م",c:"#1f6f8b",blobs:[[86,37.5,8]],tx:88,ty:50},{k:"pre",t:"ما قبل الإسلام • أوارة",c:"#8e44ad",blobs:[[66,60,9]],tx:58,ty:72},{k:"isl",t:"العصر الإسلامي • كاظمة",c:"#1d7c6e",blobs:[[60,36,8]],tx:46,ty:30}],
   spots:{sub:{x:74,y:32,t:"الصبية",s:"حضارة العُبيد",d:"من **أقدم المستوطنات الحضرية** في الخليج العربي: منازل مستطيلة وأفران وأوانٍ فخارية."},fai:{x:86,y:37.5,t:"جزيرة فيلكا",s:"«إيكاروس»",d:"معابد ذات طابع يوناني ونقوش وتماثيل بعد وصول تأثيرات **فتوحات الإسكندر المقدوني**."},war:{x:66,y:60,t:"وارة (أوارة)",s:"أيام العرب",d:"ارتبطت بيومَي **أوارة الأول والثاني**، وورد ذكرها في شعر جرير."},kaz:{x:60,y:36,t:"كاظمة",s:"12هـ / 633م",d:"منطلق للفتوحات الإسلامية، وشهدت **معركة ذات السلاسل** بقيادة خالد بن الوليد رضي الله عنه."}},
   stops:[
    {cam:[18,0,.92,50,50],names:1,tag:"ملتقى الحضارات",h:"أرض الكويت",p:"موقعها **الاستراتيجي** جعلها منذ القدم ==حلقة وصل حضارية== بين العديد من الشعوب والحضارات."},
    {cam:[56,-30,1.2,70,36],lay:["ubd"],spot:"sub",tag:"طبقة 1",h:"حضارة العُبيد في الصبية",p:"**الألف السادس قبل الميلاد**: بدايات الحياة الحضرية في الخليج العربي."},
    {cam:[56,-40,1.15,76,40],lay:["ubd","hel"],spot:"fai",tag:"طبقة 2",h:"الحضارة الهلنستية في فيلكا",p:"**القرن الرابع قبل الميلاد**: عُرفت الجزيرة باسم «إيكاروس»."},
    {cam:[55,-28,1.1,64,52],lay:["ubd","hel","pre"],spot:"war",tag:"طبقة 3",h:"ما قبل الإسلام: أوارة",p:"سكنت أرض الكويت قبائل **عبد القيس وبكر بن وائل وبنو تميم**."},
    {cam:[56,-44,1.12,62,40],lay:["ubd","hel","pre","isl"],spot:"kaz",tag:"طبقة 4",h:"العصر الإسلامي: كاظمة",p:"دخل الإسلام مبكرًا خلال **القرن السابع الميلادي**، وكانت كاظمة منطلقًا للفتوحات."},
    {cam:[48,-30,.95,60,48],lay:["ubd","hel","pre","isl"],tag:"الخلاصة",h:"جذور عريقة",p:"تدل هذه الشواهد على **عراقة الجذور الحضارية والعربية والإسلامية** لأرض دولة الكويت."}]},
  {t:"sec",n:"ياقوت الحموي — «معجم البلدان»",h:"أسماء *قديمة* لمواقع حالية"},
  {t:"names",items:[["السيدان","السادة"],["الشجي","الشقايا"],["حومان","حومة"],["الدو","الدبدبة"],["أوارة","وارة"]]},
  {t:"fig",src:"jarir.jpg",sm:1,cap:"شكل (6) شعر جرير بمنطقة وارة (أوارة سابقًا)",page:40},
  {t:"imp",x:"تدل هذه الشواهد على **عراقة الجذور الحضارية والعربية والإسلامية** لأرض دولة الكويت، ودورها في التواصل الحضاري والتجاري عبر العصور، وأهمية دراستها ==لتعزيز الاعتزاز بهوية الوطن وتراثه==."}],
 acts:[
  {n:"نشاط (1):",q:"لاحظ خريطة شكل (4) ثم حدد على الخريطة مواقع كل من: أ- حضارة العُبيد ب- الحضارة الهلنستية ج- وارة.",a:["**حضارة العُبيد:** منطقة الصبية شمال جون الكويت.","**الحضارة الهلنستية:** جزيرة فيلكا.","**وارة (أوارة):** جنوب جون الكويت كما في الخريطة."]},
  {n:"نشاط (2):",q:"ما الأدلة التي تؤكد عراقة الجذور الحضارية والعربية والإسلامية لأرض الكويت؟",a:["آثار حضارة العُبيد في الصبية.","آثار الحضارة الهلنستية في جزيرة فيلكا.","سكن القبائل العربية وأيام العرب في أوارة.","أهمية كاظمة ومعركة ذات السلاسل.","ذكر ياقوت الحموي لمواقعها في «معجم البلدان».","ورود أوارة في الشعر العربي."]}],
 fix:["ص 40: «العديد من القبائل العربية عدة» — كلمة «عدة» زائدة.","ص 41 نشاط (2): «التي تأكد» صوابها «التي تؤكد»."]
});

reg({id:"2-2",unit:2,pages:[42,45],
 hero:{img:"hero_kut.jpg",side:"l",pos:"70% 50%",h:"هجرة *العتوب*",sub:"ونشأة نظام الحكم في الكويت",chips:[[50,"عامًا","في قرية الفريحة"],[1718,"م","اختيار صباح الأول"],[1765,"م","خريطة نيبور"]]},
 blocks:[
  {t:"p",big:1,x:"شهدت منطقة الخليج العربي عبر تاريخها العديد من **الهجرات العربية** التي أسهمت في نشأة المدن واستقرار السكان، ومن أبرزها ==هجرة العتوب إلى أرض الكويت==."},
  {t:"def",k:"العتوب",x:"اسم مشتق من الفعل **«عتب»** أي ارتحل وانتقل من مكان إلى آخر، وهو ==حلف أسري== ضم عددًا من الأسر العربية، من أبرزها: آل صباح وآل خليفة وآل الجلاهمة."},
  {t:"pan",n:"شكل (7)",legend:"utub",h:"تتبّع *رحلة* العتوب",sub:"من الهدار في نجد إلى القرين (دولة الكويت حاليًا).",src:"map_utub.jpg",ar:1.3821,alt:"خط سير رحلة العتوب",
   route:[[41.5,51.8],[47,51.6],[53,50.6],[58.5,48.6],[62.5,45.6],[64.7,41.8],[67.2,36.3],[66.6,30],[65.2,24.8],[61.7,19.6],[57.5,17.8],[54.9,17.4]],
   pins:{had:{x:41.5,y:51.8,t:"الهدار",s:"نجد • قصر صبحا",dx:-110,dy:60},far:{x:64.7,y:41.8,t:"الفريحة",s:"قطر • نحو 50 عامًا",dx:120,dy:40},qur:{x:54.9,y:17.4,t:"القرين",s:"الكويت حاليًا",dx:-110,dy:-40}},
   stops:[
    {c:[52,40,1],tag:"القرن 17م",h:"لماذا هاجر العتوب؟",p:"بسبب **الجفاف والقحط** وما صاحبهما من نزاعات داخلية، بحثًا عن ==الأمن والاستقرار ومصادر الرزق==.",pins:[],r:0},
    {c:[43,50,2.3],tag:"البداية",h:"منطقة الهدار في نجد",p:"لا يزال **قصر صبحا** فيها شاهدًا تاريخيًّا على تلك المرحلة.",pins:["had"],r:0},
    {c:[54,47,1.7],tag:"التنقل",h:"بين عدة مناطق، منها الأحساء",p:"اتجهوا نحو سواحل الخليج العربي وتنقّلوا بين عدة مناطق **منها الأحساء**.",pins:["had"],r:.5},
    {c:[64,40,2.3],tag:"نحو 50 عامًا",h:"قرية الفريحة في قطر",p:"استقروا فيها مدة تقارب **خمسين عامًا**، فاكتسبوا خبرة كبيرة في ==الملاحة والتجارة==.",pins:["had","far"],f:["far"],r:.5},
    {c:[62,28,1.9],tag:"شمالًا",h:"مواصلة الهجرة",p:"دفعتهم الأوضاع السياسية في المنطقة إلى مواصلة هجرتهم **شمالًا**.",pins:["had","far"],f:[],r:.86},
    {c:[55,19,2.6],tag:"الموطن النهائي",h:"القرين (دولة الكويت حاليًا)",p:"استقروا في **القرين** التي أصبحت موطنهم النهائي.",pins:["had","far","qur"],f:["qur"],r:1}]},
  {t:"sec",n:"عوامل الاستقرار",h:"لماذا *القرين*؟"},
  {t:"grid",items:[{h:"الموقع البحري المميز",x:"وجود **جون الكويت** وفّر موانئ طبيعية وبيئة مناسبة للتجارة والأنشطة البحرية.",c:"#1f6f8b"},{h:"المياه العذبة",x:"توفر مياه **الآبار العذبة** القريبة من المدينة.",c:"#2a9d8f"},{h:"الأمن",x:"توفر الأمن حقق **الاستقرار الاجتماعي والاقتصادي**.",c:"#e76f51"}]},
  {t:"imp",x:"كانت هذه العوامل مجتمعة **نقطة الانطلاق لنشأة دولة الكويت**، وبداية مرحلة جديدة من ==النمو والاستقرار والتطور==."},
  {t:"dio",n:"مجسّم تفاعلي",h:"طبقات *الاستقرار* على أرض الكويت",sub:"مرّر لترتفع طبقات الأسباب فوق المجسّم، والمس النقاط النابضة لتقرأ عنها.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:7.2,
   layers:[{k:"sea",t:"الموقع البحري • جون الكويت",c:"#1fa0c8",blobs:[[63,37,13],[76,33,10],[86,47,15]],tx:86,ty:14},
     {k:"wat",t:"المياه العذبة • الآبار",c:"#22b59a",blobs:[[63,49,5],[68,51,5],[60,46,4]],tx:42,ty:74},
     {k:"sec",t:"الأمن والاستقرار",c:"#ff6a2b",blobs:[[67,44,12]],tx:72,ty:60}],
   spots:{kw:{x:67.5,y:43.5,t:"القرين • الكويت",s:"الموطن النهائي للعتوب",d:"استقر فيها العتوب، وارتبط بها اسم **الكوت**: حصن صغير شُيّد في منطقة بهيتة التاريخية قرب قصر السيف الحالي."},
     jun:{x:65,y:36,t:"جون الكويت",s:"موانئ طبيعية",d:"وفّر **موانئ طبيعية** وبيئة مناسبة للتجارة والأنشطة البحرية."},
     fel:{x:86,y:37.5,t:"جزيرة فيلكا",s:"1821م",d:"استقبل فيها الشيخ جابر العيش **المقيم البريطاني ومعاونيه** بعد خلافهم مع والي بغداد داوود باشا؛ ==تمسّكًا باستقلال القرار السياسي==."}},
   charts:{rul:{x:67.5,y:43.5,t:"مدة حكم الحكام الأربعة الأوائل",u:"بالسنوات تقريبًا • محسوبة من تواريخ الكتاب",d:[["صباح الأول",44],["عبدالله الأول",51],["جابر العيش",46],["صباح الثاني",7]]}},
   stops:[
    {cam:[18,0,.92,50,50],names:1,tag:"منظر عام",h:"أرض الكويت",p:"بعد رحلة طويلة استقر العتوب في **القرين** (دولة الكويت حاليًا). مرّر لنكشف ==طبقات الأسباب== واحدة تلو الأخرى."},
    {cam:[56,-32,1.12,62,44],lay:["sea"],spot:"jun",tag:"طبقة 1",h:"الموقع البحري المميز",p:"وجود **جون الكويت** وفّر موانئ طبيعية وبيئة مناسبة ==للتجارة والأنشطة البحرية==."},
    {cam:[57,-40,1.08,60,50],lay:["sea","wat"],tag:"طبقة 2",h:"المياه العذبة",p:"توفر مياه **الآبار العذبة** القريبة من المدينة."},
    {cam:[54,-46,1.02,60,50],lay:["sea","wat","sec"],spot:"kw",tag:"طبقة 3",h:"الأمن",p:"توفر الأمن حقق ==الاستقرار الاجتماعي والاقتصادي==."},
    {cam:[48,-30,.9,54,52],names:1,lay:["sea","wat","sec"],tag:"النتيجة",h:"نقطة الانطلاق",p:"كانت هذه العوامل مجتمعة **نقطة الانطلاق لنشأة دولة الكويت**، وبداية مرحلة جديدة من ==النمو والاستقرار والتطور==."},
    {cam:[54,-22,1.05,64,38],chart:"rul",hs:["fel"],tag:"1718م – 1866م",h:"نشأة نظام الحكم",p:"اختار أهل الكويت **صباح الأول** حاكمًا لهم عام 1718م، وواصل الحكام بعده ==الاستقرار السياسي والنشاط التجاري==."},
    {cam:[50,-38,1.08,72,46],spot:"fel",tag:"1821م",h:"جزيرة فيلكا",p:"شاهد على **استقلال القرار السياسي** في عهد الشيخ جابر العيش. المس أي نقطة نابضة لتقرأ عنها."}]},
  {t:"story",n:"ثانيًا",h:"أصل *تسمية* الكويت",sub:"من «قرن» إلى «الكويت»: مرّر لترى كيف تغيّر الاسم.",bg:"hero_kut.jpg",stops:[
    {big:"قَرْن",lab:"قرن",sub:"التل أو الأرض المرتفعة",h:"الأصل",p:"كانت المنطقة التي استقر بها العتوب تُعرف باسم **القرين**، وهو تصغير «قرن» التي تعني ==التل أو الأرض المرتفعة==."},
    {big:"القُرَين",lab:"القرين",sub:"خريطة الرحالة الدنماركي كارستن نيبور • 1765م",h:"على الخريطة",p:"ورد ذكر القرين في خريطة الخليج العربي التي رسمها الرحالة الدنماركي **كارستن نيبور عام 1765م**."},
    {big:"الكُوت",lab:"الكوت",sub:"في منطقة بهيتة قرب قصر السيف",h:"الحصن الصغير",p:"بعد ظهور نواة المدينة ارتبط بالمكان اسم **الكوت**: حصن صغير لحفظ الزاد والذخيرة لحماية السفن والبضائع، شُيّد في ==منطقة بهيتة التاريخية== بالقرب من قصر السيف الحالي."},
    {big:"الكُوَيت",lab:"الكويت",sub:"أي: الكوت الصغير",h:"الاسم الجديد",p:"مع مرور الوقت **صُغّرت الكلمة** حتى أصبحت تُنطق «الكويت»، وانتشرت التسمية قبل قيام دولة الكويت الحديثة بسنوات طويلة."}]},
  {t:"def",k:"الكوت",x:"هو **الحصن أو البناء الصغير** الذي يُستخدم ==لحفظ الزاد والذخيرة== لحماية السفن والبضائع."},
  {t:"sec",n:"ثالثًا",h:"نشأة *نظام الحكم* ومرحلة التأسيس",sub:"بعد استقرار العتوب ونمو عدد السكان برزت الحاجة إلى تنظيم شؤون المجتمع، فاجتمع أهل الكويت **واختاروا الشيخ صباح بن جابر (صباح الأول) حاكمًا لهم**."},
  {t:"cards",wide:1,items:[
    {n:"الحاكم الأول",h:"الشيخ صباح بن جابر (صباح الأول)",yrs:"1718م – 1762م",x:"اختير أول حاكم لأنه يتميز **بالحكمة والقدرة على إدارة المجتمع** في الحاضرة والبادية.",ul:["بداية نشأة نظام الحكم الذي بُني على ==الشورى والتعاون==.","الاستقرار السياسي والنشاط التجاري وتعزيز مكانة الكويت في الخليج العربي."],c:"#1f4e79"},
    {n:"الحاكم الثاني",h:"الشيخ عبدالله بن صباح (عبدالله الأول)",yrs:"1762م – 1813م",x:"واصل مسيرة الاستقرار والنمو التي بدأت في عهد أبيه.",ul:["تعزيز الأمن ودعم الاقتصاد.","التطورات السياسية ومواجهة الأزمات.","بناء **السور الأول والثاني**.","معركة الرقة البحرية عام 1783م."],c:"#4b6b2a"},
    {n:"الحاكم الثالث",h:"الشيخ جابر بن عبدالله (جابر العيش)",yrs:"1813م – 1859م",x:"لُقّب «جابر العيش» لكرمه ومساعدته المحتاجين خاصة خلال انتشار وباء الطاعون، ومن أطول فترات الحكم (نحو 45 عامًا).",ul:["علاقات متوازنة مع القوى المحيطة مثل **الدولة العثمانية وبريطانيا**.","التمسك باستقلال القرار السياسي: استقبال المقيم البريطاني ومعاونيه في جزيرة فيلكا عام 1821م بعد خلافهم مع والي بغداد داوود باشا."],c:"#8a3a1f"},
    {n:"الحاكم الرابع",h:"الشيخ صباح بن جابر (صباح الثاني)",yrs:"1859م – 1866م",x:"شهد عهده استمرار الأوضاع الأمنية والعلاقات الإيجابية مع القوى الإقليمية.",ul:["زيارة المقيم البريطاني **لويس بيلي** للكويت مرتين.","وصول **أولى السفن البخارية** إلى الكويت وتعزيز التجارة مع الهند."],c:"#5a3f8a"}]},
  {t:"fig",src:"rulers12.jpg",cap:"الحاكمان الأول والثاني كما في الكتاب",page:44},
  {t:"order",h:"رتّب *مراحل* رحلة العتوب",items:["الخروج من الهدار في نجد","التنقل بين عدة مناطق منها الأحساء","الإقامة في قرية الفريحة في قطر","الاستقرار في القرين (الكويت حاليًا)"]}],
 acts:[
  {n:"نشاط (1):",q:"ما أهمية بناء الكوت في نشأة الكويت واستقرارها؟",a:"كان الكوت معلمًا بارزًا **لحفظ الزاد والذخيرة وحماية السفن والبضائع**، فارتبط به اسم المكان (الكويت)، وأسهم في استقرار السكان ونشاطهم البحري والتجاري."},
  {n:"نشاط (2):",q:"ما القيم التي يعكسها اختيار الشيخ صباح الأول حاكمًا للكويت؟",a:["الشورى والتعاون.","الوحدة واتفاق أهل الكويت.","اختيار الأكفأ لحكمته وقدرته على إدارة المجتمع في الحاضرة والبادية."]},
  {n:"نشاط (3):",q:"أكمل العوامل التي ساعدت على استقرار العتوب في أرض الكويت.",a:["الموقع البحري المميز الذي أسهم في تنشيط التجارة والأنشطة الاقتصادية.","توفر مياه الآبار العذبة القريبة من المدينة.","توفر الأمن الذي حقق الاستقرار الاجتماعي والاقتصادي."]},
  {n:"نشاط (4):",q:"استنتج الهدف من بناء السور الثاني للكويت.",a:"**تعزيز الأمن** وحماية المدينة وسكانها مع نمو عدد السكان واتساع العمران (استنتاج من «تعزيز الأمن» في عهد الشيخ عبدالله الأول)."}]
});

reg({id:"2-3",unit:2,pages:[46,49],
 hero:{img:LI+"l2-3.jpg",h:"حكام الكويت: *التحديات* والإنجازات",sub:"من عهد الشيخ عبدالله بن صباح (عبدالله الثاني) إلى عهد الشيخ أحمد الجابر",chips:[[1899,"م","الاتفاقية مع بريطانيا"],[1911,"م","المدرسة المباركية"],[1936,"م","أول بئر نفطي"]]},
 blocks:[
  {t:"p",big:1,x:"شهدت دولة الكويت في هذه المرحلة **تطورات سياسية واقتصادية مهمة** عززت استقرارها ورسخت مكانتها الإقليمية، وواصل حكامها مواجهة التحديات ==والمحافظة على استقلال البلاد==، مما مهد لمرحلة التطور والنمو."},
  {t:"story",n:"الخط الزمني",h:"ستة حكام في *84 عامًا*",sub:"مرّر أو اضغط «شغّل» لتعدّ السنوات من 1866م إلى 1950م.",bg:LI+"l2-3.jpg",dur:3000,stops:[
    {v:1866,u:"م",lab:"1866",sub:"الحاكم الخامس • 1866م – 1892م",h:"الشيخ عبدالله بن صباح (عبدالله الثاني)",p:"شهدت فترة حكمه أحداثًا وتحديات سياسية تعامل معها **بحكمة واقتدار**، مما أسهم في الحفاظ على استقرار الكويت.",ev:["**سنة الهيلق:** مجاعة كبيرة","**سنة الطبعة:** إعصار أغرق سفنًا كويتية في طريقها إلى الهند","حملة الأحساء والقطيف 1871م","تصاعد النفوذ البريطاني في المنطقة"]},
    {v:1892,u:"م",lab:"1892",sub:"الحاكم السادس • 1892م – 1896م",h:"الشيخ محمد بن صباح",p:"عند توليه الحكم **وزّع المسؤوليات** على بعض إخوته لتنظيم إدارة شؤون الدولة.",ev:["الشيخ جراح: الشؤون المالية","الشيخ مبارك: شؤون البادية","قوة كويتية لحفظ استقرار الأحساء 1893م"]},
    {v:1896,u:"م",lab:"1896",img:"r07_p.jpg",sub:"الحاكم السابع • 1896م – 1915م",h:"الشيخ مبارك بن صباح (مبارك الكبير)",p:"لُقّب **مبارك الكبير** لعظم دوره في ترسيخ مكانة الكويت، و**أسد الجزيرة** لشجاعته وحزمه.",ev:["الاتفاقية مع بريطانيا 1899م","نظام الجمارك وقصر السيف","المدرسة المباركية 1911م","معارك الصريف وجولبن وهدية"]},
    {v:1915,u:"م",lab:"1915",img:"r08_p.jpg",sub:"الحاكم الثامن • 1915م – 1917م",h:"الشيخ جابر بن مبارك",p:"تولى الحكم بعد وفاة والده الشيخ مبارك الكبير.",ev:["ازدهار النشاط التجاري","استمرار التجارة رغم الحرب العالمية الأولى"]},
    {v:1917,u:"م",lab:"1917",img:"r09_p.jpg",sub:"الحاكم التاسع • 1917م – 1921م",h:"الشيخ سالم بن مبارك",p:"عُرف **بالشجاعة والتدين وقوة الشخصية**، وشارك في عدد من المعارك قبل توليه الحكم.",ev:["خفض الرسوم الجمركية إلى 4% وإلغاء جمرك الخارج","تعيين المختارين للإشراف على الأحياء","معركتا حمض والجهراء 1920م","بناء السور الثالث"]},
    {v:1921,u:"م",lab:"1921",img:"r10_p.jpg",sub:"الحاكم العاشر • 1921م – 1950م",h:"الشيخ أحمد الجابر",p:"من أبرز **رواد النهضة الحديثة**؛ تطورت في عهده الخدمات الإدارية والتعليمية والصحية.",ev:["المدرسة الأحمدية 1921م","المجلس التشريعي 1938م","أول بئر نفطي في بحرة 1936م","مطار الدسمة ودائرة البلدية"]}]},
  {t:"dio",n:"مجسّم تفاعلي",h:"خريطة *الإنجازات* 1866م – 1950م",sub:"مرّر لترتفع طبقات الإنجاز فوق أرض الكويت، والمس النقاط النابضة.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:6.2,
   layers:[{k:"adm",t:"الإدارة والسيادة",c:"#1f4e79",blobs:[[69.5,43,9]],tx:80,ty:36},{k:"edu",t:"التعليم والصحة",c:"#2a9d8f",blobs:[[67.5,45,7],[70.5,46,6]],tx:66,ty:62},{k:"eco",t:"الاقتصاد والنفط",c:"#e2552a",blobs:[[63,30,9],[69,42,6]],tx:56,ty:20}],
   spots:{seif:{x:69.5,y:43,t:"قصر السيف",s:"عهد مبارك الكبير",d:"بُني ليكون **مقرًّا للحكم والإدارة** ورمزًا للسيادة، وأُنشئ نظام الجمارك لتنظيم الواردات والصادرات."},mub:{x:67.5,y:45,t:"المدرسة المباركية",s:"1911م",d:"**أول مدرسة نظامية** في الكويت، ثم أُنشئت المدرسة الأحمدية عام 1921م."},jah:{x:56,y:45,t:"الجهراء",s:"1920م",d:"وقعت فيها **معركة الجهراء** في عهد الشيخ سالم المبارك."},bah:{x:63,y:30,t:"بحرة",s:"1936م",d:"حفر **أول بئر نفطي** في عهد الشيخ أحمد الجابر، ثم تصدير أول شحنة نفط."}},
   charts:{rul:{x:69.5,y:43,t:"مدة حكم الحكام (1866م – 1950م)",u:"بالسنوات تقريبًا • محسوبة من تواريخ الكتاب",d:[["عبدالله الثاني",26],["محمد",4],["مبارك",19],["جابر",2],["سالم",4],["أحمد الجابر",29]]}},
   stops:[
    {cam:[18,0,.92,50,50],tag:"84 عامًا",h:"ستة حكام",p:"واصل حكام الكويت مواجهة التحديات ==والمحافظة على استقلال البلاد==، مما مهد لمرحلة التطور والنمو."},
    {cam:[56,-32,1.2,68,44],lay:["adm"],spot:"seif",tag:"1896م – 1915م",h:"مبارك الكبير: الإدارة والسيادة",p:"نظام **الجمارك** و**قصر السيف** والاتفاقية مع بريطانيا عام 1899م."},
    {cam:[56,-42,1.2,66,46],lay:["adm","edu"],spot:"mub",tag:"1911م",h:"التعليم والصحة",p:"إنشاء **المدرسة المباركية** وتشييد **المستشفى الأمريكي**."},
    {cam:[54,-26,1.12,58,46],lay:["adm","edu"],spot:"jah",tag:"1920م",h:"سالم المبارك",p:"عُرف **بالشجاعة والتدين وقوة الشخصية**، وفي عهده وقعت ==معركتا حمض والجهراء 1920م==."},
    {cam:[56,-38,1.12,64,36],lay:["adm","edu","eco"],spot:"bah",tag:"1936م",h:"أحمد الجابر: النفط",p:"حفر أول بئر نفطي في **بحرة عام 1936م** وتصدير أول شحنة نفط."},
    {cam:[54,-22,1.02,66,38],chart:"rul",hs:[],tag:"1866م – 1950م",h:"مدة حكم كل حاكم",p:"قارن بين مدد الحكم: **أطولها** عهدا أحمد الجابر وعبدالله الثاني."}]},
  {t:"sec",n:"الحاكم السابع • 1896م – 1915م",h:"مبارك الكبير *أسد الجزيرة*"},
  {t:"p",x:"تولى **الشيخ مبارك بن صباح** الحكم عام 1896م، ويُعد من أبرز حكام إمارة الكويت في تاريخها الحديث؛ لُقّب بـ==(مبارك الكبير)== لعظم دوره في ترسيخ مكانة الكويت وبناء أسس استقرارها كإمارة، وبـ==(أسد الجزيرة)== لشجاعته وحزمه وقيادته القوية في مواجهة التحديات الخارجية. وشهدت الكويت في عهده تطورات إدارية واقتصادية وسياسية عززت مكانتها الدولية."},
  {t:"note",tag:"العلاقات الكويتية البريطانية",x:"في ظل التنافس الدولي على الخليج العربي أواخر القرن التاسع عشر، وتزايد **النفوذ العثماني والروسي والألماني**، سعى الشيخ مبارك إلى تعزيز أمن الكويت واستقرارها بتوثيق علاقاته مع بريطانيا الحريصة على حماية مصالحها التجارية وخطوط الملاحة؛ وتُوّجت العلاقات بـ==الاتفاقية الكويتية البريطانية عام 1899م== التي عززت مكانة الكويت وحفظت استقلالها السياسي."},
  {t:"fig",src:"treaty.jpg",sm:1,cap:"شكل (8) اتفاقية الحماية بين الكويت وبريطانيا",page:47,ann:[[50,8,78,4,"وثيقة رسمية"],[45,88,22,95,"مصدر أولي"]]},
  {t:"cards",items:[
    {h:"التطور الإداري والاقتصادي",ul:["إنشاء **نظام الجمارك** لتنظيم الواردات والصادرات وزيادة موارد الدولة.","بناء **قصر السيف** ليكون مقرًّا للحكم والإدارة ورمزًا للسيادة."],c:"#1f6f8b"},
    {h:"التطور التعليمي والصحي",ul:["إنشاء **المدرسة المباركية عام 1911م** وهي أول مدرسة نظامية في الكويت.","تشييد **المستشفى الأمريكي** لتقديم الرعاية الصحية."],c:"#2a9d8f"},
    {h:"أبرز المعارك في عهده",ul:["معركة الصريف.","معركة جولبن.","معركة هدية."],c:"#b4501d"}]},
  {t:"fig",src:"mubarak.jpg",cap:"أهم الأحداث والإنجازات في عهد الشيخ مبارك الصباح",page:47},
  {t:"sec",n:"الحاكم العاشر • 1921م – 1950م",h:"أحمد الجابر *رائد النهضة*",sub:"شهد عهده نهضة شاملة اتسمت بتطوير الخدمات الإدارية والتعليمية والصحية، وازدهرت الجوانب الاجتماعية والاقتصادية والثقافية."},
  {t:"count",items:[[1921,"م","إنشاء المدرسة الأحمدية"],[1936,"م","حفر أول بئر نفطي في بحرة"],[1938,"م","إنشاء المجلس التشريعي"]]},
  {t:"grid",items:[
    {h:"التعليم والإدارة",x:"المدرسة الأحمدية 1921م • إدارة المعارف • **المجلس التشريعي 1938م**.",c:"#1f6f8b"},
    {h:"الخدمات والبنية التحتية",x:"أول **مطار في الدسمة** • إنشاء **دائرة البلدية**.",c:"#2a9d8f"},
    {h:"النفط والاقتصاد",x:"حفر أول بئر نفطي في **بحرة عام 1936م** • تصدير أول شحنة نفط.",c:"#c9822b"},
    {h:"السياسة الخارجية والأحداث",x:"سياسة خارجية تتسم **بالتوازن** مع بريطانيا والقوى الإقليمية • توقيع **معاهدة العقير**.",c:"#8e44ad"}]},
  {t:"fig",src:"ahmad.jpg",cap:"أهم الإنجازات والأحداث في عهد الشيخ أحمد الجابر",page:48}],
 acts:[
  {n:"نشاط (1):",q:"لُقّب الشيخ مبارك الصباح بـ«أسد الجزيرة». استنتج من دراستك أبرز الأعمال أو الصفات التي جعلته مستحقًا لهذا اللقب.",a:["شجاعته وحزمه وقيادته القوية في مواجهة التحديات الخارجية.","حفظ استقلال الكويت بالاتفاقية مع بريطانيا 1899م.","مشاركته في معارك الصريف وجولبن وهدية."]},
  {n:"نشاط (2):",q:"وقّع الشيخ مبارك اتفاقية الحماية مع بريطانيا عام 1899م، برأيك ما أهمية هذه الاتفاقية للكويت في تلك الفترة؟",a:"عززت **أمن الكويت واستقرارها** في ظل التنافس الدولي وتزايد النفوذ العثماني والروسي والألماني، و**حفظت استقلالها السياسي** وعززت مكانتها في الخليج العربي."},
  {n:"نشاط (3):",q:"عدّد أبرز إنجازات الشيخ أحمد الجابر -رحمه الله- في المجالات الآتية: الإدارة، التعليم، النفط، السياسة الخارجية.",a:["**الإدارة:** إنشاء دائرة البلدية وإدارة المعارف والمجلس التشريعي 1938م.","**التعليم:** إنشاء المدرسة الأحمدية 1921م.","**النفط:** حفر أول بئر نفطي في بحرة 1936م وتصدير أول شحنة نفط.","**السياسة الخارجية:** التوازن في العلاقات مع بريطانيا والقوى الإقليمية وتوقيع معاهدة العقير."]}]
});

reg({id:"2-4",unit:2,pages:[50,53],
 hero:{img:LI+"l2-4.jpg",h:"من الإمارة إلى *الدولة الحديثة*",sub:"قادة دولة الكويت وصناعة التحول",chips:[[1961,"م","الاستقلال"],[183,"مادة","في الدستور"],[50,"عضوًا","في مجلس الأمة"]]},
 blocks:[
  {t:"p",big:1,x:"في هذه الحقبة حققت دولة الكويت **إنجازات كبيرة** أسهمت في بناء الدولة الحديثة وترسيخ ==مؤسساتها الدستورية==، وتوسع المشاريع التنموية والتعليم والصحة، وتعزيز مكانة الكويت إقليميًّا ودوليًّا."},
  {t:"story",n:"الخط الزمني",h:"أربعة قادة *صنعوا التحول*",sub:"من 1950م إلى 2006م.",bg:LI+"l2-4.jpg",dur:3000,stops:[
    {v:1950,u:"م",lab:"1950",img:"r11_p.jpg",sub:"الحاكم الحادي عشر • أبو الدستور • 1950م – 1965م",h:"الشيخ عبدالله السالم",p:"في عهده **نالت الكويت استقلالها عام 1961م**، واعتُمد العلم الكويتي الحالي، وصدر **الدينار الكويتي** بدلًا من الروبية.",ev:["الاستقلال 1961م","العلم الحالي","الدينار الكويتي","الدستور ومجلس الأمة"]},
    {v:1965,u:"م",lab:"1965",img:"r12_p.jpg",sub:"الحاكم الثاني عشر • أبو الجميع • 1965م – 1977م",h:"الشيخ صباح السالم",p:"توسعت في عهده مؤسسات التعليم والرعاية الاجتماعية.",ev:["افتتاح جامعة الكويت 1966م","المؤسسة العامة للتأمينات الاجتماعية","الجيش الكويتي لدعم الجبهتين المصرية والسورية"]},
    {v:1977,u:"م",lab:"1977",img:"r13_p.jpg",sub:"الحاكم الثالث عشر • أمير القلوب • 1977م – 2006م",h:"الشيخ جابر الأحمد",p:"صاحب فكرة إنشاء **مجلس التعاون لدول الخليج العربية**.",ev:["فكرة مجلس التعاون والمساهمة في تأسيسه","افتتاح أبراج الكويت 1979م","إقرار الحقوق السياسية للمرأة الكويتية"]},
    {v:2006,u:"م",lab:"2006",img:"r14_p.jpg",sub:"الحاكم الرابع عشر • بطل التحرير • 15 – 24 يناير 2006م",h:"الشيخ سعد العبدالله",p:"لُقّب **«بطل التحرير»** لجهوده في توحيد الصف الوطني ورفع معنويات الشعب أثناء العدوان العراقي الغاشم.",ev:["توحيد الصف الوطني","دعم الجهود الدبلوماسية للتحرير","حفظ الأمن وتأمين احتياجات المواطنين 1990م"]}]},
  {t:"sec",n:"الحاكم الحادي عشر • 1950م – 1965م",h:"عبدالله السالم *أبو الدستور*"},
  {t:"count",items:[[1961,"م","استقلال الكويت واعتماد العلم الحالي"],[1961,"م","الانضمام لجامعة الدول العربية"],[1963,"م","الانضمام لهيئة الأمم المتحدة"]]},
  {t:"two",cols:[{h:"أبرز الإنجازات الداخلية",c:"#1f6f8b",ul:["إصدار **الدستور الكويتي**.","إنشاء **المجلس التأسيسي**.","افتتاح **مجلس الأمة**.","افتتاح مستشفى الصباح."]},{h:"أبرز الإنجازات الخارجية",c:"#c9822b",ul:["الانضمام لمنظمة **أوبك**.","الانضمام لجامعة الدول العربية عام 1961م.","الانضمام لهيئة الأمم المتحدة عام 1963م."]}]},
  {t:"fig",src:"abdullah.jpg",cap:"أبرز الإنجازات في عهد الشيخ عبدالله السالم",page:50},
  {t:"sec",n:"دستور دولة الكويت",h:"*183* مادة في خمسة أبواب"},
  {t:"count",items:[[183,"مادة","يتألف منها الدستور الكويتي"],[5,"أبواب","مقسمة عليها المواد"]]},
  {t:"cards",items:[{h:"الدولة ونظام الحكم",c:"#1f4e79"},{h:"المقومات الأساسية للمجتمع الكويتي",c:"#2a9d8f"},{h:"الحقوق والحريات والواجبات العامة",c:"#c9822b"},{h:"السلطات",x:"**التنفيذية** • **التشريعية** • **القضائية**",c:"#8e44ad"},{h:"أحكام عامة",c:"#5a6a2a"}]},
  {t:"fig",src:"constitution.jpg",cap:"دستور دولة الكويت",page:51},
  {t:"sec",n:"السلطة التشريعية في دولة الكويت",h:"مجلس *الأمة*"},
  {t:"seats",facts:[["5 دوائر","انتخابية"],["10 نواب","لكل دائرة"],["انتخاب عام","سري مباشر"],["21 سنة","سن التصويت"],["4 سنوات","مدة المجلس"]],light:"أول رئيس لمجلس الأمة في دولة الكويت هو **عبدالعزيز حمد الصقر**."},
  {t:"dio",n:"مجسّم تفاعلي",h:"دولة *المؤسسات* على الخريطة",sub:"مرّر لترتفع طبقات بناء الدولة الحديثة، والمس النقاط النابضة.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:4.8,
   layers:[{k:"sov",t:"السيادة • 1961م",c:"#c0392b",blobs:[[45,50,40]],tx:30,ty:40},{k:"ins",t:"المؤسسات الدستورية",c:"#1f4e79",blobs:[[69.5,43,8]],tx:80,ty:36},{k:"dev",t:"التنمية • التعليم والرعاية",c:"#2a9d8f",blobs:[[65,44.5,8]],tx:62,ty:62}],
   spots:{city:{x:69.5,y:43,t:"مدينة الكويت",s:"مجلس الأمة",d:"افتتاح **مجلس الأمة** في عهد الشيخ عبدالله السالم؛ ويتكون من 50 عضوًا ينتخبهم الشعب."},univ:{x:65,y:44.5,t:"جامعة الكويت",s:"1966م",d:"افتُتحت في عهد **الشيخ صباح السالم** (أبو الجميع)."}},
   charts:{seats:{x:69.5,y:43,t:"أعضاء مجلس الأمة المنتخبون",u:"10 نواب لكل دائرة • 50 عضوًا",d:[["الدائرة 1",10],["الدائرة 2",10],["الدائرة 3",10],["الدائرة 4",10],["الدائرة 5",10]]}},
   stops:[
    {cam:[30,-10,.95,50,50],lay:["sov"],tag:"1961م",h:"الاستقلال",p:"نالت الكويت **استقلالها عام 1961م**، وانضمت لجامعة الدول العربية 1961م ولهيئة الأمم المتحدة 1963م."},
    {cam:[56,-34,1.2,68,44],lay:["sov","ins"],spot:"city",tag:"أبو الدستور",h:"المؤسسات الدستورية",p:"إصدار **الدستور الكويتي** (183 مادة في 5 أبواب)، وإنشاء المجلس التأسيسي، وافتتاح مجلس الأمة."},
    {cam:[54,-22,1.02,66,38],chart:"seats",hs:[],tag:"السلطة التشريعية",h:"مجلس الأمة",p:"**5 دوائر** انتخابية، **10 نواب** لكل دائرة، بانتخاب عام سري مباشر."},
    {cam:[56,-42,1.18,64,46],lay:["sov","ins","dev"],spot:"univ",tag:"1965م – 1977م",h:"التنمية",p:"توسعت مؤسسات التعليم والرعاية الاجتماعية: **جامعة الكويت 1966م** والمؤسسة العامة للتأمينات الاجتماعية."}]},
  {t:"sec",n:"الحكام 12 – 14",h:"إنجازات *بالصور*"},
  {t:"cards",wide:1,items:[
    {n:"الثاني عشر",lqb:"أبو الجميع",h:"الشيخ صباح السالم",yrs:"1965م – 1977م",img:"r12_1.jpg",ul:["افتتاح جامعة الكويت عام 1966م.","إنشاء المؤسسة العامة للتأمينات الاجتماعية.","إرسال الجيش الكويتي للمشاركة في دعم الجبهتين المصرية والسورية."],c:"#1f4e79"},
    {n:"الثالث عشر",lqb:"أمير القلوب",h:"الشيخ جابر الأحمد",yrs:"1977م – 2006م",img:"r13_2.jpg",ul:["طرح فكرة إنشاء مجلس التعاون لدول الخليج العربية والمساهمة في تأسيسه.","افتتاح أبراج الكويت عام 1979م.","إقرار الحقوق السياسية للمرأة الكويتية وتعزيز مشاركتها في الحياة العامة."],c:"#2a9d8f"},
    {n:"الرابع عشر",lqb:"بطل التحرير",h:"الشيخ سعد العبدالله",yrs:"15 – 24 يناير 2006م",img:"r14_1.jpg",ul:["توحيد الصف الوطني ورفع معنويات الشعب الكويتي أثناء العدوان العراقي الغاشم.","دعم الجهود الدبلوماسية والسياسية التي أسهمت في تحرير دولة الكويت.","حفظ الأمن والاستقرار وتأمين احتياجات المواطنين في فترة الغزو عام 1990م."],c:"#b4501d"}]}],
 acts:[
  {n:"نشاط (1):",q:"استنتج: لماذا لُقّب الشيخ عبدالله السالم الصباح بأبو الدستور؟",a:"لأنه **أصدر الدستور الكويتي** وأنشأ المجلس التأسيسي وافتتح مجلس الأمة، فأرسى مؤسسات الدولة الدستورية."},
  {n:"نشاط (2):",q:"صمّم خريطة ذهنية تبرز أهم الإنجازات السياسية والتنموية لكل من الشيخ عبدالله السالم والشيخ صباح السالم.",a:["**عبدالله السالم:** الاستقلال 1961م، الدستور، المجلس التأسيسي، مجلس الأمة، الدينار الكويتي، أوبك، الجامعة العربية 1961م، الأمم المتحدة 1963م، مستشفى الصباح.","**صباح السالم:** جامعة الكويت 1966م، المؤسسة العامة للتأمينات الاجتماعية، إرسال الجيش لدعم الجبهتين المصرية والسورية."]},
  {n:"نشاط (3):",q:"اختر إنجازًا واحدًا للشيخ جابر الأحمد ثم وضّح أثره في مسيرة التنمية والاستقرار في دولة الكويت.",a:"مثال: **طرح فكرة إنشاء مجلس التعاون لدول الخليج العربية** — أثره: تعزيز التعاون والأمن والاستقرار بين دول الخليج العربية."},
  {n:"نشاط (4):",q:"ضع عنوانًا مناسبًا لمجموعة الكلمات الآتية: (التعليم - التأمينات الاجتماعية - الجيش الكويتي)",a:"**إنجازات الشيخ صباح السالم (أبو الجميع).**"}]
});

reg({id:"2-5",unit:2,pages:[54,58],
 hero:{img:LI+"l2-5.jpg",h:"الكويت المعاصرة: *السيادة* والدبلوماسية",sub:"والعمل الإنساني",chips:[[2035,"","رؤية الكويت"],[2023,"م","تولّي الشيخ مشعل الحكم"],[6,"","إنجازات بارزة لسموه"]]},
 blocks:[
  {t:"p",big:1,x:"شهدت دولة الكويت في هذه المرحلة **استمرار مسيرة التنمية والتحديث**، وتعزيز مكانتها الإقليمية والدولية، وترسيخ ==قيم الوحدة الوطنية والهوية الكويتية==."},
  {t:"story",n:"الخط الزمني",h:"من *2006م* إلى اليوم",bg:LI+"l2-5.jpg",dur:3200,stops:[
    {v:2006,u:"م",lab:"2006",img:"r15_p.jpg",sub:"الحاكم الخامس عشر • قائد الإنسانية • 2006م – 2020م",h:"الشيخ صباح الأحمد",p:"لُقّب **«قائد العمل الإنساني»** تقديرًا لدوره في دعم الجهود الإنسانية والإغاثية حول العالم، و**«عميد الدبلوماسية»** لدوره المحوري في تعزيز العلاقات الدولية.",ev:["مركز جابر الأحمد الثقافي","استاد جابر الأحمد الدولي","مستشفى جابر الأحمد","رؤية الكويت 2035"]},
    {v:2020,u:"م",lab:"2020",img:"r16_p.jpg",sub:"الحاكم السادس عشر • أمير التواضع • 2020م – 2023م",h:"الشيخ نواف الأحمد الجابر الصباح",p:"عزّز **الأمن والاستقرار** وقاد جهود الدولة في مواجهة جائحة كوفيد-19.",ev:["الأمن والاستقرار","محاربة جائحة كوفيد-19","إعادة تنظيم الإدارات الحكومية"]},
    {v:2023,u:"م",lab:"2023",img:"r17_p.jpg",sub:"الحاكم السابع عشر • مشعل الحزم • تولى الحكم في 16 ديسمبر 2023م",h:"الشيخ مشعل الأحمد الجابر الصباح",p:"أكّد سموه أهمية **الحفاظ على وحدة المجتمع الكويتي** وترسيخ قيم الانتماء والولاء للوطن، وأولى اهتمامًا كبيرًا بالعدالة وسيادة القانون ومكافحة الفساد.",ev:["تطوير منظومة الحرس الوطني","تأسيس جهاز أمن الدولة","افتتاح جامعة عبدالله السالم"]}]},
  {t:"sec",n:"الحاكم الخامس عشر • 2006م – 2020م",h:"صباح الأحمد *قائد الإنسانية*",sub:"أسهم في تخفيف معاناة الشعوب المتضررة من الأزمات والكوارث، وفي ترسيخ **نهج الحوار وحل النزاعات بالطرق السلمية**."},
  {t:"cards",items:[{h:"مركز جابر الأحمد الثقافي",x:"ليكون **صرحًا ثقافيًّا وفنيًّا بارزًا**.",c:"#1f6f8b"},{h:"استاد جابر الأحمد الدولي",x:"أحد **أبرز المنشآت الرياضية** في دولة الكويت.",c:"#2a9d8f"},{h:"مستشفى جابر الأحمد",x:"يُعد من **أكبر المشاريع الصحية** في دولة الكويت.",c:"#c9822b"},{h:"رؤية الكويت 2035",x:"لتطوير الدولة وتعزيز **التنمية المستدامة**.",c:"#8e44ad"}]},
  {t:"dio",n:"مجسّم تفاعلي",h:"صروح *التنمية* على الخريطة",sub:"مرّر لترتفع الطبقات، والمس النقاط النابضة لتقرأ عن كل صرح.",src:"dio_kw.jpg",alt:"مجسّم ثلاثي الأبعاد لأرض دولة الكويت",k:4.8,
   layers:[{k:"cul",t:"الثقافة والفنون",c:"#1f6f8b",blobs:[[69.5,43,7]],tx:82,ty:34},{k:"spo",t:"الرياضة",c:"#2a9d8f",blobs:[[63,48.5,7]],tx:50,ty:58},{k:"hea",t:"الصحة",c:"#c9822b",blobs:[[66.5,50,7]],tx:72,ty:66},{k:"vis",t:"رؤية الكويت 2035",c:"#8e44ad",blobs:[[45,50,42]],tx:30,ty:36}],
   spots:{jacc:{x:69.5,y:43,t:"مركز جابر الأحمد الثقافي",s:"صرح ثقافي",d:"ليكون **صرحًا ثقافيًّا وفنيًّا بارزًا**."},std:{x:63,y:48.5,t:"استاد جابر الأحمد الدولي",s:"منشأة رياضية",d:"أحد **أبرز المنشآت الرياضية** في دولة الكويت."},hos:{x:66.5,y:50,t:"مستشفى جابر الأحمد",s:"مشروع صحي",d:"يُعد من **أكبر المشاريع الصحية** في دولة الكويت."}},
   stops:[
    {cam:[18,0,.92,50,50],tag:"2006م – 2020م",h:"عهد الشيخ صباح الأحمد",p:"شهدت دولة الكويت **استمرار مسيرة التنمية والتحديث** وتعزيز مكانتها الإقليمية والدولية."},
    {cam:[56,-32,1.25,68,44],lay:["cul"],spot:"jacc",tag:"طبقة 1",h:"الثقافة",p:"**مركز جابر الأحمد الثقافي**: صرح ثقافي وفني بارز."},
    {cam:[56,-40,1.2,64,48],lay:["cul","spo"],spot:"std",tag:"طبقة 2",h:"الرياضة",p:"**استاد جابر الأحمد الدولي**: من أبرز المنشآت الرياضية."},
    {cam:[55,-46,1.2,66,50],lay:["cul","spo","hea"],spot:"hos",tag:"طبقة 3",h:"الصحة",p:"**مستشفى جابر الأحمد**: من أكبر المشاريع الصحية."},
    {cam:[46,-28,.95,56,50],lay:["cul","spo","hea","vis"],tag:"طبقة 4",h:"رؤية الكويت 2035",p:"لتطوير الدولة وتعزيز ==التنمية المستدامة==."}]},
  {t:"fig",src:"sabah.jpg",cap:"الحاكم الخامس عشر: الشيخ صباح الأحمد",page:54},
  {t:"sec",n:"الحاكم السادس عشر • 2020م – 2023م",h:"نواف الأحمد *أمير التواضع*"},
  {t:"grid",items:[{h:"الأمن والاستقرار",x:"تعزيز الأمن والاستقرار وترسيخ **النهج الدستوري** ومواصلة سياسة الكويت الخارجية القائمة على الاعتدال والتعاون.",c:"#c9822b"},{h:"محاربة جائحة (كوفيد-19)",x:"قيادة جهود الدولة في مواجهة الجائحة ودعم المنظومة لضمان **استمرار الخدمات الصحية** للمواطنين والمقيمين.",c:"#2f6fb5"},{h:"إعادة تنظيم الإدارات الحكومية",x:"تحديث واسع في أجهزة الدولة وقياداتها، هدفه **تجديد الكوادر** وإعادة هيكلة القطاع العام والإدارة بكفاءة أكبر.",c:"#1d7c6e"}]},
  {t:"sec",n:"الحاكم السابع عشر",h:"مشعل الأحمد *مشعل الحزم*",sub:"تولى حضرة صاحب السمو الأمير الشيخ مشعل الأحمد الجابر الصباح -حفظه الله ورعاه- مقاليد الحكم في **16 ديسمبر 2023م**، وهو الابن السابع للمغفور له الشيخ أحمد الجابر الصباح؛ تلقى تعليمه في **مدرسة المباركية**، ثم التحق **بكلية هندون للشرطة** في المملكة المتحدة عام 1960م."},
  {t:"count",items:[[16,"ديسمبر 2023م","تولي الحكم"],[1960,"م","الالتحاق بكلية هندون للشرطة"],[7,"","الابن السابع للشيخ أحمد الجابر"]]},
  {t:"grid",items:[{h:"تطوير منظومة الحرس الوطني"},{h:"تأسيس جهاز أمن الدولة الكويتي"},{h:"إطلاق مسار الإصلاح الاقتصادي ومحاربة الفساد"},{h:"ترسيخ هيبة القانون"},{h:"افتتاح جامعة عبدالله السالم"},{h:"تعزيز الوعي بالهوية الوطنية"}]},
  {t:"fig",src:"mishal_ach.jpg",cap:"إنجازات سمو الأمير الشيخ مشعل الأحمد الجابر الصباح",page:57},
  {t:"imp",tag:"قيم يؤكد عليها سموه",x:"**وحدة المجتمع** • الانتماء والولاء للوطن • التمسك بالهوية الوطنية والقيم الأصيلة • ==العدالة وسيادة القانون ومكافحة الفساد== • النزاهة وحفظ المال العام."},
  {t:"note",tag:"الأوسمة والقلائد",x:"حصل سمو أمير البلاد -حفظه الله- على مجموعة من **الأوسمة والقلائد** من رؤساء وحكام وأمراء دول العالم الشقيقة والصديقة (شكل 9 في الكتاب ص 56)."},
  {t:"sec",n:"دبلوماسية صاحب السمو",h:"سياسة خارجية *متوازنة*",sub:"تقوم على تعزيز العلاقات الدولية وتوسيع **الشراكات الاستراتيجية**، ودعم الأمن والاستقرار إقليميًّا ودوليًّا، وترسيخ دور الكويت في **الوساطة وحل النزاعات بالطرق السلمية**، وتعزيز التعاون الخليجي والعربي."},
  {t:"warn",tag:"الاعتداءات الإيرانية الآثمة على دولة الكويت",x:"شهدت دولة الكويت عام **2026م** عدوانًا آثمًا من إيران وميليشياتها في المنطقة بالصواريخ والمسيّرات، استهدف منشآت حيوية وحكومية ومناطق سكنية، منها محطات توليد الكهرباء وتحلية المياه ومطار الكويت الدولي ومبانٍ حكومية، وهذا ==انتهاك لسيادتها وأمنها==. وأكدت الكويت رفضها لهذه الاعتداءات وتمسكها بحقها في الدفاع عن أراضيها، مع مواصلة التحركات الدبلوماسية للحفاظ على أمن المنطقة."},
  {t:"imp",x:"برز الدور القيادي لسمو الأمير في توجيه مؤسسات الدولة وتعزيز جاهزيتها، والتأكيد أن دولة الكويت **ليست طرفًا في النزاع**، وأنها ==لم ولن تسمح باستخدام أراضيها أو أجوائها أو مياهها للاعتداء على أي دولة==. وجسّدت الأزمة أهمية **الوحدة الوطنية وتكاتف القيادة والشعب**."}],
 acts:[
  {n:"نشاط (1):",q:"ضع عنوانًا مناسبًا لكل مجموعة: أ- (افتتاح جامعة عبدالله السالم - تطوير الحرس الوطني - تأسيس جهاز أمن الدولة الكويتي) ب- (العمل الإنساني - مركز جابر الثقافي - رؤية الكويت 2035)",a:["**أ-** إنجازات سمو الأمير الشيخ مشعل الأحمد الجابر الصباح.","**ب-** إنجازات الشيخ صباح الأحمد (قائد الإنسانية)."]},
  {n:"نشاط (2):",q:"كيف يمكن أن تسهم كطالب في تحقيق قيم الانتماء والالتزام بالقانون التي يؤكد عليها سمو الأمير الشيخ مشعل الأحمد الصباح؟",a:["احترام القوانين والأنظمة في المدرسة والمجتمع.","المحافظة على المال العام والممتلكات العامة.","التمسك بالهوية الوطنية والقيم الأصيلة.","المشاركة في الأعمال التطوعية وخدمة الوطن."]}],
 fix:["ص 56: «ميلشياتها» صوابها «ميليشياتها»."]
});

window.GEO_U12={ids:Object.keys(DATA)};
})();
