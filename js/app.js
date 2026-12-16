(function(){
"use strict";
var U=window.UNITS,L=window.LESSONS,$v=document.getElementById('view');
var KEY='geoKw.v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
var S=load(); S.done=S.done||{}; S.quiz=S.quiz||{}; S.games=S.games||{}; S.map=S.map||{}; S.visit=S.visit||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a}
/* shuffle options so the correct answer is never always in the same slot */
function shuffleOpts(opts,correct){var r,tries=0;do{r=shuffle(opts);tries++}while(r.indexOf(correct)===0&&tries<3&&Math.random()<.75);return r}
function unit(id){return U.filter(function(u){return u.id==id})[0]}
function lesson(id){return L.filter(function(l){return l.id==id})[0]}
function lessonsOf(u){return L.filter(function(l){return l.unit==u})}
function unitPct(u){var ls=lessonsOf(u),d=ls.filter(function(l){return S.done[l.id]}).length;return Math.round(d/ls.length*100)}
function toast(t){var e=document.getElementById('toast');e.textContent=t;e.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(function(){e.classList.remove('show')},2200)}
function asset(p){return (window.ASSETS&&window.ASSETS[p])||p}
function pageSrc(p){return asset('assets/book/p'+('00'+p).slice(-3)+'.jpg')}
function pad(n){return String(n)}
var ALL_TERMS=[];L.forEach(function(l){(l.terms||[]).forEach(function(t){ALL_TERMS.push({t:t.t,d:t.d,lid:l.id,unit:l.unit,p:t.p})})});

/* ---------------- router ---------------- */
var K=window.GEO_SHELL||{};
function shell(fn){return function(){var a=[].slice.call(arguments);a.unshift($v);return K[fn].apply(null,a)}}
var routes={home:shell('home'),lessons:shell('lessons'),lesson:lessonView,book:shell('book'),maps:shell('maps'),terms:terms,comparisons:comparisons,games:shell('games'),game:shell('games'),quizzes:quizzes,quiz:quizRun,assess:shell('assess'),progress:progress,sheet:shell('sheet'),sheets:shell('sheets')};
var NAVMAP={lesson:'lessons',quiz:'quizzes',game:'games',sheet:'sheets'};
var CUR=null; /* عارض الدرس المسجّل المعروض حاليًا */
function unmountCur(){if(CUR&&CUR.def&&typeof CUR.def.unmount==='function'){try{CUR.def.unmount()}catch(e){if(window.console)console.error(e)}}CUR=null}
function go(){
  var h=(location.hash||'#home').slice(1).split('/'),r=h[0]||'home';
  if(!routes[r])r='home';
  unmountCur();
  document.body.className=(r==='home'?'home ':'')+'r-'+r;
  var nv=NAVMAP[r]||r;
  [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){a.classList.toggle('on',a.getAttribute('data-nav')===nv)});
  window.scrollTo(0,0);
  $v.innerHTML='';
  routes[r].apply(null,h.slice(1).map(function(x){try{return decodeURIComponent(x)}catch(e){return x}}));
}
window.addEventListener('hashchange',go);

/* ---------------- lesson ---------------- */
function lessonView(id,tab){
  var l=lesson(id);if(!l){location.hash='#lessons';return}
  var R=window.GEO_LESSONS,def=R&&R.get(id);
  /* تبويبات الدرس القديمة (صفحات الكتاب/المصطلحات/اختبر نفسك/ورقة العمل) تبقى في العرض القديم ما لم يعلن العارض أنه يتولاها عبر def.tabs */
  if(def&&tab&&tab!=='learn'&&!(def.tabs&&def.tabs.indexOf(tab)>-1))def=null;
  if(def){
    S.visit[id]=1;save();
    var idx=L.indexOf(l),nx=L[idx+1];
    var ctx={lesson:l,unit:unit(l.unit),tab:tab||null,
      openBookPage:function(n,o){window.openBookPage(n,o)},
      next:function(){location.hash=nx?'#lesson/'+nx.id:'#lessons'},
      markDone:function(v){S.done[id]=v!==false;save()},
      openSheet:function(){location.hash='#sheet/'+id},
      openMap:function(mid){location.hash='#maps/'+(mid||'')}};
    var el=document.createElement('div');el.className='lesson-mount';el.setAttribute('data-lesson',id);$v.appendChild(el);
    CUR={id:id,def:def};
    try{def.mount(el,ctx)}catch(e){if(window.console)console.error('GEO lesson '+id,e);CUR=null;el.remove();legacyLesson(l,id,tab)}
    return;
  }
  legacyLesson(l,id,tab);
}
function legacyLesson(l,id,tab){
  var u=unit(l.unit);tab=tab||'learn';S.visit[id]=1;save();
  var tabs=[['learn','الشرح'],['pages','صفحات الكتاب'],['terms','المصطلحات'],['test','اختبر نفسك'],['sheet','ورقة العمل']];
  var html='<div style="--uc:'+u.color+'"><div class="lhero'+(tab==='learn'?'':' slim')+'"><img class="hero-img" alt="" src="'+asset('assets/img/lessons/l'+l.id+'.jpg')+'"><div class="hero-txt"><div class="lh-n">'+u.name+' • '+l.n+'</div><h2>'+l.title+'</h2><span class="pg">صفحات الكتاب: من '+l.pages[0]+' إلى '+l.pages[1]+'</span>'+(tab==='learn'?'<div class="hero-learn"><b>سنتعلم في هذا الدرس</b><ul>'+l.learn.map(function(x,i){return '<li><img alt="" src="'+asset('assets/img/'+LICON[i%LICON.length]+'.png')+'"><span>'+x+'</span></li>'}).join('')+'</ul></div>':'')+'</div></div>';
  html+='<div class="tabs">'+tabs.map(function(t){return '<button data-t="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><div id="lt"></div>';
  var idx=L.indexOf(l),prev=L[idx-1],next=L[idx+1];
  html+='<div class="lesson-foot"><button class="btn teal" id="doneBtn">'+(S.done[id]?'✓ أنهيتُ هذا الدرس':'أنهيتُ هذا الدرس')+'</button>'+(prev?'<a class="btn ghost" href="#lesson/'+prev.id+'">→ الدرس السابق</a>':'')+(next?'<a class="btn ghost" href="#lesson/'+next.id+'">الدرس التالي ←</a>':'')+'</div></div>';
  $v.innerHTML=html;
  [].forEach.call($v.querySelectorAll('.tabs button'),function(b){b.onclick=function(){location.hash='#lesson/'+id+'/'+b.getAttribute('data-t')}});
  document.getElementById('doneBtn').onclick=function(){S.done[id]=!S.done[id];save();this.textContent=S.done[id]?'✓ أنهيتُ هذا الدرس':'أنهيتُ هذا الدرس';toast(S.done[id]?'رائع! أُضيف الدرس إلى تقدّمك':'أُلغي التحديد')};
  var box=document.getElementById('lt');
  if(tab==='learn'){
    var figs=FIGS[l.id]||[],fi=0,acc=['var(--uc)','#e9a23b','#2a9d8f','#e76f51','#1f6f8b'];
    var h='<div class="vcards">'+l.points.map(function(p,i){
      var f=(i%2===1&&fi<figs.length-(l.witness?1:0))?figs[fi++]:null;
      return '<article class="vcard'+(f?' has-fig':'')+'" style="--ac:'+acc[i%acc.length]+'"><div class="vc-top"><span class="vc-ic"><img alt="" src="'+asset('assets/img/'+CICON[l.unit<3?0:1][i%3]+'.png')+'"></span><span class="vc-n">'+(i+1)+'</span><h4>'+p.h+'</h4></div><p>'+numify(p.t)+'</p>'+(f?figHtml(f):'')+'</article>'}).join('')+'</div>';
    var rest=figs.slice(fi),wimg=null;
    if(l.witness){wimg=rest.length?rest.pop():null;
      h+='<section class="witness2"><div class="w-media">'+(wimg?figHtml(wimg):'<img alt="" src="'+asset('assets/img/lessons/l'+l.id+'.jpg')+'">')+'</div><div class="w-body"><div class="w-tag">شاهد من دولة الكويت</div><div class="q">'+l.witness.q+'</div><p>'+numify(l.witness.t)+'</p><div class="les"><b>ماذا نتعلم من هذا الشاهد؟</b> '+l.witness.lesson+'</div></div></section>';}
    if(rest.length)h+='<section class="figrow"><h3>من صور الكتاب</h3><div class="figs">'+rest.map(figHtml).join('')+'</div></section>';
    if(l.order)h+='<div class="card" style="margin-top:1rem"><h4 style="font-size:1.2rem;color:var(--uc);margin-bottom:.6rem">* الممارسات: '+l.order.h+' (اضغط العناصر بالترتيب الصحيح)</h4><div class="order-list" id="ord"></div><div style="margin-top:.6rem"><button class="btn ghost" id="ordReset">إعادة</button></div></div>';
    box.innerHTML=h;
    if(l.order)orderAct(l.order);
  }else if(tab==='pages'){
    K.miniBook(box,l.pages[0],l.pages[1]);
  }else if(tab==='terms'){
    var ts=l.terms||[];
    box.innerHTML=ts.length?'<div class="grid g2">'+ts.map(function(t){return '<div class="card term"><b>'+t.t+'</b><p>'+t.d+'</p>'+(t.p?'<span class="muted">ص '+t.p+'</span>':'')+'</div>'}).join('')+'</div>':'<div class="card"><p style="font-size:1.2rem">لا توجد مفاهيم مؤطرة في نص هذا الدرس؛ راجع <a href="#terms" style="color:var(--rust)">قائمة المصطلحات</a> كاملة.</p></div>';
  }else if(tab==='test'){
    box.innerHTML='<div id="qz"></div>';runQuiz(document.getElementById('qz'),l.quiz,'L'+id,l.title);
  }else if(tab==='sheet'){
    box.innerHTML='<div class="card"><p style="font-size:1.2rem;margin-bottom:.8rem">ورقة عمل للطباعة: نسختان في ورقة A4 مع خط للقص، بأسئلة جديدة على نمط الكتاب.</p><a class="btn" href="#sheet/'+id+'">معاينة ورقة العمل وطباعتها</a></div>';
  }
}
function numify(t){return t}
var LICON=['book','map','puzzle','quiz','cards','progress'],CICON=[['book','cards','puzzle'],['map','quiz','cards']];
function figHtml(f){return '<figure class="bfig"><a href="#book/'+f[1]+'"><img loading="lazy" alt="'+f[2]+'" src="'+asset('assets/img/fig/f'+f[0]+'.jpg')+'"></a><figcaption>'+f[2]+' • الكتاب ص <span class="num">'+f[1]+'</span></figcaption></figure>'}
var FIGS=(function(){var r={},m={'1-1':['017-000'],'1-2':['021-009'],'1-3':['024-010'],'1-4':['026-012','027-013'],'1-5':['029-014','031-019'],'2-1':['039-023','041-025'],'2-2':['043-027','042-026'],'2-3':['048-034'],'3-2':['074-065','073-062'],'3-3':['077-066','079-072'],'3-4':['083-076','084-077'],'3-5':['086-079','086-080'],'4-1':['094-084','094-085'],'4-2':['098-088','098-089','098-090'],'4-3':['101-092','103-095'],'4-4':['106-096','107-097'],'4-5':['110-100']};
 for(var k in m)r[k]=m[k].map(function(c){var bp=parseInt(c,10)-1;return [c,bp,'صورة من الكتاب']});return r})();
function orderAct(o){
  var el=document.getElementById('ord'),pick=[],items=shuffle(o.items);
  function draw(){el.innerHTML=items.map(function(t,i){var k=pick.indexOf(t);return '<div class="order-item'+(k>-1?' set':'')+'" data-i="'+i+'"><b>'+(k>-1?k+1:'')+'</b>'+t+'</div>'}).join('');
    [].forEach.call(el.children,function(c){c.onclick=function(){var t=items[+c.getAttribute('data-i')];if(pick.indexOf(t)>-1)return;pick.push(t);draw();if(pick.length===items.length)check()}})}
  function check(){var ok=true;[].forEach.call(el.children,function(c){var t=items[+c.getAttribute('data-i')],good=pick.indexOf(t)===o.items.indexOf(t);c.classList.add(good?'good':'bad');if(!good)ok=false});toast(ok?'ترتيب صحيح! أحسنت':'راجع الترتيب وحاول مرة أخرى')}
  document.getElementById('ordReset').onclick=function(){pick=[];items=shuffle(o.items);draw()};draw();
}

/* ---------------- quiz engine ---------------- */
function runQuiz(el,items,key,title){
  var qs=shuffle(items).map(function(q){return {q:q.q,a:q.o[0],o:shuffleOpts(q.o,q.o[0])}}),i=0,score=0;
  function draw(){
    if(i>=qs.length){
      var best=S.quiz[key];if(!best||score>best.s){S.quiz[key]={s:score,t:qs.length}}save();
      el.innerHTML='<div class="card score"><div>'+esc(title)+'</div><div class="big num">'+score+' / '+qs.length+'</div><p style="font-size:1.2rem">'+(score===qs.length?'ممتاز! إجابات كلها صحيحة':score>=qs.length/2?'أحسنت! راجع الأخطاء وحاول مرة أخرى':'لا بأس، راجع الدرس ثم أعد المحاولة')+'</p><p class="muted">أفضل نتيجة: <span class="num">'+S.quiz[key].s+' / '+S.quiz[key].t+'</span></p><div style="margin-top:1rem"><button class="btn" id="again">إعادة المحاولة</button></div></div>';
      el.querySelector('#again').onclick=function(){runQuiz(el,items,key,title)};return}
    var q=qs[i];
    el.innerHTML='<div class="quiz card"><div class="q-top"><span>السؤال <span class="num">'+(i+1)+' / '+qs.length+'</span></span><span>الدرجة: <span class="num">'+score+'</span></span></div><div class="q-text">'+esc(q.q)+'</div><div class="opts">'+q.o.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'</div></div>';
    [].forEach.call(el.querySelectorAll('.opt'),function(b){b.onclick=function(){
      var pick=q.o[+b.getAttribute('data-k')];[].forEach.call(el.querySelectorAll('.opt'),function(x){x.disabled=true;if(q.o[+x.getAttribute('data-k')]===q.a)x.classList.add('good')});
      if(pick===q.a){score++}else b.classList.add('bad');
      setTimeout(function(){i++;draw()},pick===q.a?700:1500)}});
  }
  draw();
}
function quizzes(){
  var h='<div class="page-h"><h2>الاختبارات</h2><span class="sub">اختبار سريع بأسئلة إثرائية على نمط الكتاب من بنك أسئلة المراجعة 2026-2027 لكل درس ولكل وحدة — ليست بنكًا رسميًا • الخيارات تتبدّل في كل محاولة</span></div><div class="grid g2">';
  U.forEach(function(u){
    var b=S.quiz['U'+u.id];
    h+='<div class="card unit-card" style="--uc:'+u.color+'"><h3>'+u.name+': '+u.title+'</h3><a class="btn" style="background:'+u.color+';box-shadow:none;margin:.4rem 0 .8rem" href="#quiz/u'+u.id+'">اختبار الوحدة كاملة'+(b?' • أفضل نتيجة <span class="num">'+b.s+'/'+b.t+'</span>':'')+'</a>';
    lessonsOf(u.id).forEach(function(l){var r=S.quiz['L'+l.id];h+='<a class="lesson-row" href="#quiz/'+l.id+'"><span class="ln">'+l.n+'</span><span class="lt">'+l.title+'</span>'+(r?'<span class="num muted">'+r.s+'/'+r.t+'</span>':'')+'</a>'});
    h+='</div>'});
  $v.innerHTML=h+'</div>';
}
function quizRun(id){
  var items,title,key;
  if(id&&id[0]==='u'){var u=unit(id.slice(1));items=[];lessonsOf(u.id).forEach(function(l){items=items.concat(l.quiz)});items=shuffle(items).slice(0,10);title='اختبار '+u.name+': '+u.title;key='U'+u.id}
  else{var l=lesson(id);if(!l){location.hash='#quizzes';return}items=l.quiz;title=l.n+': '+l.title;key='L'+l.id}
  $v.innerHTML='<div class="page-h"><h2>اختبار سريع</h2><span class="sub">'+esc(title)+'</span><a class="chip" href="#quizzes">كل الاختبارات</a></div><div id="qz"></div>';
  runQuiz(document.getElementById('qz'),items,key,title);
}

/* ---------------- terms ---------------- */
function terms(){
  var f='all',q='';
  $v.innerHTML='<div class="page-h"><h2>المصطلحات والمفاهيم</h2><span class="sub">تعريفات الكتاب كما وردت في الدروس</span></div><div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem;align-items:center"><input class="search" id="ts" placeholder="ابحث عن مصطلح..."><span class="chip on" data-f="all">الكل</span>'+U.map(function(u){return '<span class="chip" data-f="'+u.id+'">'+u.name+'</span>'}).join('')+'</div><div class="grid g3" id="tl"></div>';
  function draw(){var list=ALL_TERMS.filter(function(t){return (f==='all'||t.unit==f)&&(!q||t.t.indexOf(q)>-1||t.d.indexOf(q)>-1)});
    document.getElementById('tl').innerHTML=list.map(function(t){var u=unit(t.unit);return '<div class="card term" style="--uc:'+u.color+'"><b>'+t.t+'</b><p>'+t.d+'</p><a class="muted" href="#lesson/'+t.lid+'">'+u.name+' • '+lesson(t.lid).n+(t.p?' • ص '+t.p:'')+'</a></div>'}).join('')||'<p>لا توجد نتائج.</p>'}
  document.getElementById('ts').oninput=function(){q=this.value.trim();draw()};
  [].forEach.call($v.querySelectorAll('[data-f]'),function(c){c.onclick=function(){f=c.getAttribute('data-f');[].forEach.call($v.querySelectorAll('[data-f]'),function(x){x.classList.toggle('on',x===c)});draw()}});
  draw();
}


/* ---------------- comparisons ---------------- */
function comparisons(){
  var C=window.COMPARISONS||[],f='all',q='';
  $v.innerHTML='<div class="page-h"><h2>المقارنات</h2><span class="sub">مخططات وجداول الكتاب كما وردت في الدروس</span></div><div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem;align-items:center"><input class="search" id="cs" placeholder="ابحث في المقارنات..."><span class="chip on" data-f="all">الكل</span>'+U.map(function(u){return '<span class="chip" data-f="'+u.id+'">'+u.name+'</span>'}).join('')+'</div><div class="grid g1" id="cl"></div>';
  function body(c){
    if(c.kind==='table'){
      return '<div class="cmp-intro">'+esc(c.intro||'')+'</div><table class="cmp-table"><thead><tr>'+c.headers.map(function(h){return '<th>'+esc(h)+'</th>'}).join('')+'</tr></thead><tbody>'+c.rows.map(function(r){return '<tr>'+r.map(function(cell){return '<td>'+esc(cell)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>';
    }
    return '<div class="cmp-intro">'+esc(c.intro||'')+'</div><div class="cmp-cols">'+c.cols.map(function(col){return '<div class="cmp-col"><h3>'+esc(col.h)+'</h3><p>'+esc(col.d||'')+'</p>'+(col.items&&col.items.length?'<ul>'+col.items.map(function(it){return '<li>'+esc(it)+'</li>'}).join('')+'</ul>':'')+'</div>'}).join('')+'</div>';
  }
  function draw(){var list=C.filter(function(c){var blob=(c.title||'')+(c.intro||'')+JSON.stringify(c.cols||[])+JSON.stringify(c.rows||[]);return (f==='all'||c.unit==f)&&(!q||blob.indexOf(q)>-1)});
    document.getElementById('cl').innerHTML=list.map(function(c){var u=unit(c.unit),l=lesson(c.lid);return '<div class="card cmp-card" style="--uc:'+u.color+'"><b>'+esc(c.title)+'</b>'+body(c)+'<a class="muted" href="#lesson/'+c.lid+'">'+u.name+' • '+(l?l.n:'')+(c.page?' • ص '+c.page:'')+'</a></div>'}).join('')||'<p>لا توجد نتائج.</p>'}
  document.getElementById('cs').oninput=function(){q=this.value.trim();draw()};
  [].forEach.call($v.querySelectorAll('[data-f]'),function(c){c.onclick=function(){f=c.getAttribute('data-f');[].forEach.call($v.querySelectorAll('[data-f]'),function(x){x.classList.toggle('on',x===c)});draw()}});
  draw();
}

/* ---------------- progress ---------------- */
function progress(){
  var tot=L.length,d=L.filter(function(l){return S.done[l.id]}).length;
  var h='<div class="page-h"><h2>تقدّمي</h2><span class="sub">يُحفظ تقدّمك على هذا الجهاز وهذا المتصفح فقط</span></div><div class="card" style="margin-bottom:1rem;display:flex;gap:1.2rem;align-items:center;flex-wrap:wrap"><div style="font-size:1.3rem">الدروس المنجزة: <span class="num">'+d+' / '+tot+'</span></div><div class="pbar" style="flex:1;min-width:10rem"><i style="width:'+Math.round(d/tot*100)+'%"></i></div><div>ألعاب لعبتها: <span class="num">'+Object.keys(S.games).filter(function(k){return S.games[k]&&S.games[k].s}).length+' / '+((window.GEO_SHELL.GAMES||[]).length)+'</span></div><div>أنشطة الخرائط: <span class="num">'+Object.keys(S.map).filter(function(k){return S.map[k]&&S.map[k].d}).length+' / '+((window.MAP_LAB||[]).length)+'</span></div></div><div class="grid g2">';
  U.forEach(function(u){h+='<div class="card prog-unit" style="--uc:'+u.color+'"><h3>'+u.name+' • <span class="num">'+unitPct(u.id)+'%</span></h3>';
    lessonsOf(u.id).forEach(function(l){var q=S.quiz['L'+l.id];h+='<div class="prog-row"><a href="#lesson/'+l.id+'">'+(S.done[l.id]?'✅ ':'⬜ ')+l.n+'</a><span class="muted">اختبار: <span class="num">'+(q?q.s+' / '+q.t:'-')+'</span></span></div>'});
    var uq=S.quiz['U'+u.id],ua=S.quiz['A'+u.id];h+='<div class="prog-row"><b>اختبار الوحدة</b><span class="num">'+(uq?uq.s+' / '+uq.t:'-')+'</span></div><div class="prog-row"><a href="#assess/'+u.id+'"><b>تقويم الوحدة</b></a><span class="num">'+(ua?ua.s+' / '+ua.t:'-')+'</span></div></div>'});
  h+='</div><div style="margin-top:1rem"><button class="btn ghost" id="rs">مسح التقدّم والبدء من جديد</button></div>';
  $v.innerHTML=h;
  document.getElementById('rs').onclick=function(){if(confirm('هل تريد مسح كل التقدّم المحفوظ على هذا الجهاز؟')){['done','quiz','games','map','visit'].forEach(function(k){S[k]={}});save();progress();toast('تم مسح التقدّم')}};
}

/* أدوات مشتركة لملفات الهيكل والدروس */
window.GEO_H={S:S,save:save,toast:toast,asset:asset,esc:esc,shuffle:shuffle,U:U,L:L,unit:unit,lesson:lesson,lessonsOf:lessonsOf,unitPct:unitPct,pageSrc:pageSrc,go:go};
if(window.GEO_LESSONS)window.GEO_LESSONS.onRegister=function(id){var h=(location.hash||'').slice(1).split('/');if(h[0]==='lesson'&&h[1]===id&&(!CUR||CUR.id!==id))go()};
go();
})();
