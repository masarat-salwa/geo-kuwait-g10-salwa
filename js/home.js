/* الصفحة الرئيسية بنمط السرد التمريري + شبكة الدروس مجمّعة حسب الوحدة. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }

var FACTS = [
  {n:'17,818', u:'كم²', t:'مساحة دولة الكويت', d:'تقع في الركن الشمالي الشرقي من شبه الجزيرة العربية.', x:50, y:50, z:1},
  {n:'9', u:'جزر', t:'الجزر الكويتية', d:'أكبرها بوبيان (نحو 5% من المساحة) وأصغرها قاروه.', x:72, y:35, z:1.9},
  {n:'685', u:'كم', t:'طول الحدود البرية والبحرية', d:'منفذ العبدلي مع العراق، والسالمي والنويصيب مع السعودية.', x:35, y:55, z:1.35},
  {n:'137', u:'م', t:'أعلى ارتفاع لهضبة الأحمدي تقريبًا', d:'سطح الكويت منبسط وينحدر تدريجيًا من الغرب إلى الشرق.', x:62, y:62, z:2},
  {n:'1957', u:'م', t:'أول تعداد رسمي للسكان', d:'من خصائص السكان: العدد والعمر والجنس والجنسية والتوزيع الجغرافي.', x:58, y:44, z:2.2}
];

K.home = function(view){
  var h = H(), next = null;
  for(var k=0;k<h.L.length;k++){ if(!h.S.done[h.L[k].id]){ next = h.L[k]; break; } }
  var start = next ? '#lesson/'+next.id : '#lessons';
  var html = '<section class="hm-hero"><div class="hm-bg" style="background-image:url(\''+K.a('assets/img/home_hero.jpg')+'\')"></div><div class="hm-shade"></div>'+
    '<div class="hm-in"><div class="hm-kicker">الدراسات الاجتماعية • مقرر SS 101 • مرحلة تأسيسية مشتركة</div>'+
    '<h1 class="hm-h"><span class="l1">دولة الكويت</span><span class="l2"><span class="acc">المسيرة</span> والكيان</span></h1>'+
    '<p class="hm-sub">رحلة تفاعلية في الكتاب: دروس مصوّرة، خرائط تتحرك، ألعاب، تقويم، وأوراق عمل.</p>'+
    '<div class="hm-cta"><a class="btn big" href="'+start+'">'+(next&&h.S.done[h.L[0].id]?'أكمل الرحلة: '+next.n+' ←':'ابدأ الرحلة ←')+'</a><a class="btn ghost big" href="#maps">🗺 مختبر الخرائط</a></div></div>'+
    '<div class="hm-dio" id="hmDio"></div><div class="hm-scroll" aria-hidden="true"><span></span>مرّر للأسفل</div></section>';

  html += '<section class="hm-stats">'+[[h.L.length,'درسًا مصوّرًا'],[(window.MAP_LAB||[]).length,'أنشطة خرائط'],[(K.GAMES||[]).length,'لعبة تعليمية'],[h.L.length,'ورقة عمل'],[window.BOOK.lastPage-window.BOOK.firstPage+1,'صفحة من الكتاب']].map(function(s){
    return '<div class="hm-stat rv"><b class="num" data-count="'+s[0]+'">'+s[0]+'</b><span>'+s[1]+'</span></div>'; }).join('')+'</section>';

  /* قسم لاصق: الكويت في أرقام — الخريطة تقترب من كل معلومة أثناء التمرير */
  html += '<section class="hm-sticky" id="hmSt" style="--n:'+FACTS.length+'"><div class="hm-pin"><div class="hm-map"><img id="hmMap" alt="خريطة مظاهر السطح في دولة الكويت من الكتاب" src="'+K.a('assets/img/maps/surface.jpg')+'"><span class="hm-ring" id="hmRing"></span>'+(window.GEO_LEGEND?window.GEO_LEGEND.html('surface'):'')+'</div>'+
    '<div class="hm-facts"><div class="hm-fk">الكويت في <span class="acc">أرقام</span></div>'+FACTS.map(function(f,i){
      return '<div class="hm-fact'+(i===0?' on':'')+'" data-i="'+i+'"><div class="hm-fn"><b class="num">'+f.n+'</b><small>'+f.u+'</small></div><h3>'+f.t+'</h3><p>'+f.d+'</p></div>'; }).join('')+
    '<div class="hm-dots">'+FACTS.map(function(f,i){ return '<i data-i="'+i+'"'+(i===0?' class="on"':'')+'></i>'; }).join('')+'</div></div></div></section>';

  html += '<section class="hm-units"><div class="hm-sec-h rv"><small>أربع محطات</small><h2>وحدات <span class="acc">الكتاب</span></h2></div><div class="hm-ucards">'+h.U.map(function(u){
    var ls = h.lessonsOf(u.id), p = h.unitPct(u.id);
    return '<a class="hm-uc rv" href="#lessons/'+u.id+'" style="--uc:'+u.color+'"><div class="hm-uimg"><img loading="lazy" alt="" src="'+K.a('assets/img/lessons/l'+u.id+'-1.jpg')+'"><span class="hm-un num">0'+u.id+'</span></div>'+
      '<div class="hm-ub"><span>'+u.name+'</span><h3>'+u.title+'</h3><ul>'+ls.map(function(l){ return '<li'+(h.S.done[l.id]?' class="ok"':'')+'>'+l.title+'</li>'; }).join('')+'</ul><div class="pbar"><i style="width:'+p+'%"></i></div></div></a>'; }).join('')+'</div></section>';

  var halls = [['#maps','assets/img/maps_hall.jpg','مختبر الخرائط','8 أنشطة على خرائط الكتاب'],['#games','assets/img/games_hall.jpg','قاعة الألعاب','16 لعبة، 4 لكل وحدة'],['#book/11','assets/img/halls/book.jpg','عارض الكتاب','كل الصفحات مع التكبير والقفز للدروس'],['#assess','assets/img/halls/assess.jpg','تقويم الوحدات','بعناوين أسئلة الكتاب'],['#sheets','assets/img/halls/sheets.jpg','أوراق العمل','للحل على الشاشة أو الطباعة'],['#terms','assets/img/halls/terms.jpg','المصطلحات','تعريفات الكتاب مع البحث'],['#comparisons','assets/lessons/u12/prim_sec.jpg','المقارنات','مخططات وجداول الكتاب للمقارنة']];
  html += '<section class="hm-halls"><div class="hm-sec-h rv"><small>كل ما تحتاجه</small><h2>أقسام <span class="acc">الموقع</span></h2></div><div class="hm-hgrid">'+halls.map(function(x){
    return '<a class="hm-hall rv" href="'+x[0]+'"><img loading="lazy" alt="" src="'+K.a(x[1])+'"><div class="hm-glass"><h3>'+x[2]+'</h3><p>'+x[3]+'</p></div></a>'; }).join('')+'</div></section>';
  html += '<footer class="hm-foot"><img src="'+K.a('assets/img/logo.png')+'" alt=""><span>ثانوية سلوى - نظام المسارات</span><span>إعداد: أ. بروج م. شعيب · المديرة: أ. شريفة عبدالعزيز سعود الصقر · المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص</span><span class="credit-supervision" hidden></span></footer>';
  view.innerHTML = html;
  K.countUp(view); K.reveal(view);
  sticky();
  if(K.diorama && window.innerWidth>1100) K.diorama(document.getElementById('hmDio'), {img:'assets/img/maps/surface.jpg', ratio:1400/1043, hero:true, spots:[
    {x:60,y:46,t:'مدينة الكويت',d:'على الساحل الجنوبي لجون الكويت، أكبر خلجان الكويت وأبرزها.'},
    {x:78.6,y:42.1,t:'جزيرة فيلكا',d:'عُرفت باسم «إيكاروس» في العصر الهلنستي.'},
    {x:71.9,y:26.2,t:'جزيرة بوبيان',d:'أكبر الجزر الكويتية التسع، نحو 5% من مساحة الدولة.'},
    {x:36.9,y:54.6,t:'سهل الدبدبة',d:'سهل واسع في غرب الكويت وجنوبها؛ والسطح ينحدر من الغرب إلى الشرق.'}]});
};

function sticky(){
  var sec = document.getElementById('hmSt'); if(!sec) return;
  var img = document.getElementById('hmMap'), ring = document.getElementById('hmRing'), facts = sec.querySelectorAll('.hm-fact'), dots = sec.querySelectorAll('.hm-dots i'), cur = -1;
  function set(i){
    if(i===cur) return; cur = i; var f = FACTS[i];
    [].forEach.call(facts, function(e,k){ e.classList.toggle('on', k===i); });
    [].forEach.call(dots, function(e,k){ e.classList.toggle('on', k===i); });
    img.style.transformOrigin = f.x+'% '+f.y+'%'; img.style.transform = 'scale('+f.z+')';
    ring.style.left = f.x+'%'; ring.style.top = f.y+'%'; ring.style.opacity = i? 1 : 0;
  }
  function onScroll(){
    if(!document.body.contains(sec)){ window.removeEventListener('scroll', onScroll); return; }
    var r = sec.getBoundingClientRect(), total = sec.offsetHeight - window.innerHeight, p = Math.min(.999, Math.max(0, -r.top/Math.max(1,total)));
    set(Math.floor(p*FACTS.length));
  }
  [].forEach.call(dots, function(d){ d.onclick = function(){ var i=+d.getAttribute('data-i'), total = sec.offsetHeight - window.innerHeight; window.scrollTo(0, sec.offsetTop + total*(i+.5)/FACTS.length); }; });
  window.addEventListener('scroll', onScroll, {passive:true}); set(0); onScroll();
}

/* شبكة الدروس مجمّعة حسب الوحدة، لكل درس صورة مصغّرة خاصة */
K.lessons = function(view, focus){
  var h = H();
  var html = K.banner({img:'assets/img/home_hero.jpg', kicker:'كتاب «دولة الكويت المسيرة والكيان» • مقرر SS 101', t1:'شرح', acc:'الدروس', sub:'أربع وحدات وعشرون درسًا بعناوين الكتاب. لكل وحدة تقويم تفاعلي، ولكل درس ورقة عمل.', stats:[[h.L.length,'درسًا'],[4,'وحدات'],[Object.keys(h.S.done).filter(function(k){return h.S.done[k];}).length,'أنهيتها']]});
  html += '<div class="lg">';
  h.U.forEach(function(u){
    var p = h.unitPct(u.id);
    html += '<section class="lg-unit rv" id="u'+u.id+'" style="--uc:'+u.color+'"><div class="lg-uh"><span class="lg-un num">0'+u.id+'</span><div><small>'+u.name+'</small><h2>'+u.title+'</h2></div>'+
      '<div class="lg-ub"><div class="pbar"><i style="width:'+p+'%"></i></div><span class="num">'+p+'%</span><a class="chip on" href="#assess/'+u.id+'">📝 تقويم الوحدة</a><a class="chip" href="#book/'+u.evalPages[0]+'">📖 التقويم في الكتاب (ص <span class="num">'+u.evalPages[0]+'</span>)</a>'+(u.stdPage?'<a class="chip" href="#book/'+u.stdPage+'">🎯 مجالات ومعايير الوحدة (ص <span class="num">'+u.stdPage+'</span>)</a>':'')+'</div></div>'+(u.project?'<details class="lg-proj"><summary>🧭 مشروع '+u.name+': '+u.project.title+' <span class="lg-pg">(الكتاب ص <span class="num">'+u.project.page+'</span>)</span></summary><div class="lg-proj-b"><h4>فكرة المشروع</h4><p>'+u.project.idea+'</p><h4>الخطوات</h4><ol>'+u.project.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol><h4>طريقة العرض</h4><p>'+u.project.show+'</p><a class="chip" href="#book/'+u.project.page+'">📖 المشروع في الكتاب</a></div></details>':'')+'<div class="lg-grid">';
    h.lessonsOf(u.id).forEach(function(l, i){
      html += '<a class="lg-card" href="#lesson/'+l.id+'"><div class="lg-img"><img loading="lazy" alt="" src="'+K.a('assets/img/lessons/l'+l.id+'.jpg')+'"><span class="lg-n">'+l.n+'</span>'+(h.S.done[l.id]?'<span class="lg-ok">✓</span>':'')+'</div>'+
        '<div class="lg-b"><h3>'+l.title+'</h3><span class="lg-pg">الكتاب من ص <span class="num">'+l.pages[0]+'</span> إلى <span class="num">'+l.pages[1]+'</span></span></div></a>';
    });
    html += '</div></section>';
  });
  view.innerHTML = html + '</div>';
  K.countUp(view); K.reveal(view);
  if(focus){ var e = document.getElementById('u'+focus); if(e){ e.classList.add('in'); setTimeout(function(){ e.scrollIntoView({block:'start'}); window.scrollBy(0,-90); }, 50); } }
};
})();
