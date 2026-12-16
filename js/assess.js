/* تقويم الوحدات التفاعلي من بنك أسئلة المراجعة 2026-2027 (الوحدات 1–4).
   الأسئلة الموضوعية تُصحَّح على الشاشة، والمقالية لها إجابة نموذجية وإحالة إلى صفحة الكتاب. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
function T(id, name){ var r=null; H().L.forEach(function(l){ (l.terms||[]).forEach(function(t){ if(t.t===name) r=t.d; }); }); return r; }

var AS = (window.BANK && window.BANK.units) ? window.BANK.units : {};
K.ASSESS = AS;

K.assess = function(view, u){
  var h = H();
  u = parseInt(u,10);
  if(!AS[u]) return list(view);
  var A = AS[u], U = h.unit(u), qn = 0, sel = function(opts, a, cls){ qn++; return '<select class="as-sel '+(cls||'')+'" data-a="'+K.esc(a)+'"><option value="">اختر…</option>'+K.shuffle(opts).map(function(o){ return '<option>'+o+'</option>'; }).join('')+'</select>'; };
  var html = '<div class="as" style="--uc:'+U.color+'"><div class="as-head"><div><span class="as-tag">'+U.name+' • '+U.title+'</span><h1>تقويم <span class="acc">'+U.name+'</span></h1><p>أسئلة إثرائية على نمط الكتاب من بنك أسئلة المراجعة للعام 2026-2027 (مع الإجابات النموذجية) — ليست بنكًا رسميًا. من ص <span class="num">'+A.pages[0]+'</span> إلى <span class="num">'+A.pages[1]+'</span>. الخيارات تتبدّل في كل مرة.</p></div>'+
    '<div class="as-head-b"><button class="btn" id="asBk">📖 صفحات الوحدة في الكتاب</button><button class="btn ghost" id="asNew">↻ ترتيب جديد</button></div></div>';
  html += '<section class="as-part"><h2>الأسئلة الموضوعية:</h2>';
  A.obj.forEach(function(s){
    html += '<div class="as-q"><h3>'+s.h+'</h3>';
    if(s.t==='fill'){ var bank = s.items.map(function(i){return i.a;}).concat(s.extra||[]);
      html += '<div class="as-bank">'+K.shuffle(bank).map(function(b){return '<span>'+b+'</span>';}).join('')+'</div><ol>'+s.items.map(function(i){ return '<li>'+i.s.replace('____', sel(bank, i.a))+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'</li>'; }).join('')+'</ol>'; }
    else if(s.t==='term'){ var tb = s.items.map(function(i){return i.a;}).concat(s.extra||[]);
      html += '<table class="as-tbl"><tr><th>م</th><th>العبارة</th><th>المصطلح / المفهوم</th></tr>'+s.items.map(function(i,k){ return '<tr><td class="num">'+(k+1)+'</td><td>'+i.s+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'</td><td>'+sel(tb, i.a)+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='mcq'){ html += '<ol>'+s.items.map(function(i){ qn++; var m = K.mix(i.o, i.o[0]); return '<li>'+i.q+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'<div class="as-opts" data-a="'+K.esc(i.o[0])+'">'+m.map(function(o){ return '<button class="as-o">'+o+'</button>'; }).join('')+'</div></li>'; }).join('')+'</ol>'; }
    else if(s.t==='order'){ var n = s.items.map(function(x,k){return String(k+1);}); var mixed = K.mix(s.items, s.items[0]);
      html += '<ul class="as-order">'+mixed.map(function(it){ return '<li>( '+sel(n, String(s.items.indexOf(it)+1), 'sm')+' ) '+it+'</li>'; }).join('')+'</ul>'; }
    else if(s.t==='arrow'){ var ab = s.blanks.concat(s.extra||[]);
      html += '<div class="as-arrow"><div class="as-ar-t">'+s.title+'</div><div class="as-ar-row"><span class="as-ar-b given">'+s.given+'</span>'+s.blanks.map(function(b){ return '<span class="as-ar-b">'+sel(ab, b)+'</span>'; }).join('')+'</div></div>'; }
    else if(s.t==='classify'){ html += '<div class="as-bank">'+K.shuffle(s.items).map(function(i){return '<span>'+i[0]+'</span>';}).join('')+'</div><table class="as-tbl"><tr><th>العنصر</th><th>التصنيف</th></tr>'+K.shuffle(s.items).map(function(i){ return '<tr><td>'+i[0]+'</td><td>'+sel(s.bins, i[1])+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='pair'){ var bs = s.items.map(function(i){return i[1];});
      html += '<table class="as-tbl"><tr><th>الرقم</th><th>المجموعة (أ)</th><th>المجموعة (ب)</th></tr>'+s.items.map(function(i,k){ return '<tr><td class="num">'+(k+1)+'</td><td>'+i[0]+'</td><td>'+sel(bs, i[1])+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='arrows'){ (s.items||[]).forEach(function(d){ var boxes=d.boxes||d.blanks||[]; var ab=boxes.concat(d.extra||[]);
      html += '<div class="as-arrow">'+(d.p?'<div class="as-pn">ص '+d.p+'</div>':'')+'<div class="as-ar-t">'+d.title+'</div><div class="as-ar-row">'+boxes.map(function(b){ return '<span class="as-ar-b">'+sel(ab, b)+'</span>'; }).join('')+'</div></div>'; }); }
    else if(s.t==='map'){ var asrc=function(p){ return (window.ASSETS&&window.ASSETS[p])||p; };
      var opts=s.opts||(s.items||[]).map(function(i){return i.a;});
      html += (s.p?'<p class="as-pn">ص '+s.p+'</p>':'')+'<figure class="as-map"><img src="'+asrc(s.img)+'" alt="'+(s.alt||'')+'">'+(s.legend?'<figcaption class="as-key"><b>دلالة الرموز:</b> '+s.legend+'</figcaption>':'')+'</figure>';
      html += '<table class="as-tbl"><tr><th>المطلوب</th><th>الرمز</th></tr>'+(s.items||[]).map(function(i){ return '<tr><td>'+i.s+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'</td><td>'+sel(opts, i.a)+'</td></tr>'; }).join('')+'</table>';
      if(s.model) html += '<div class="as-eb"><button type="button" class="chip as-rev-map">الإجابة النموذجية على الخريطة</button></div><div class="as-model as-map-model" hidden><figure class="as-map"><img src="'+asrc(s.model)+'" alt="الإجابة النموذجية"></figure></div>'; }
    else if(s.t==='photo'){ var asrc=function(p){ return (window.ASSETS&&window.ASSETS[p])||p; };
      var opts=s.opts||(s.items||[]).map(function(i){return i.a;});
      html += (s.p?'<p class="as-pn">ص '+s.p+'</p>':'')+'<div class="as-photos">'+(s.items||[]).map(function(i){ return '<figure><img src="'+asrc(i.img)+'" alt="'+(i.alt||'')+'">'+sel(opts, i.a)+'</figure>'; }).join('')+'</div>'; }
    else if(s.t==='correct'){ var pool=(s.items||[]).map(function(i){return i.a;}).concat((s.items||[]).map(function(i){return i.wrong;}));
      html += '<ol>'+(s.items||[]).map(function(i){ var sent=i.s.replace(i.wrong, '<u>'+i.wrong+'</u>'); return '<li>'+sent+' — التصويب: '+sel(pool, i.a)+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'</li>'; }).join('')+'</ol>'; }
    else if(s.t==='title'){ var pool=(s.items||[]).map(function(i){return i.a;});
      html += '<ol>'+(s.items||[]).map(function(i){ return '<li>'+i.words+'<br>'+sel(pool, i.a)+(i.p?' <span class="as-pn">ص '+i.p+'</span>':'')+'</li>'; }).join('')+'</ol>'; }
    else if(s.t==='dirs'){ var opts=s.opts||(s.items||[]).map(function(i){return i.a;});
      html += (s.p?'<p class="as-pn">ص '+s.p+'</p>':'')+'<table class="as-tbl"><tr><th>الموقع</th><th>الاتجاه</th></tr>'+(s.items||[]).map(function(i){ return '<tr><td>'+i.s+'</td><td>'+sel(opts, i.a)+'</td></tr>'; }).join('')+'</table>'; }
    else if(s.t==='arrow'){ var ab = s.blanks.concat(s.extra||[]);
      html += '<div class="as-arrow"><div class="as-ar-t">'+s.title+'</div><div class="as-ar-row"><span class="as-ar-b given">'+s.given+'</span>'+s.blanks.map(function(b){ return '<span class="as-ar-b">'+sel(ab, b)+'</span>'; }).join('')+'</div></div>'; }
    html += '</div>';
  });
  html += '<div class="as-check"><button class="btn teal" id="asChk">✓ صحّح الأسئلة الموضوعية</button><span id="asRes"></span></div></section>';
  html += '<section class="as-part"><h2>الأسئلة المقالية:</h2><p class="as-note">اكتب إجابتك، ثم اضغط «الإجابة النموذجية» أو افتح صفحة الكتاب للتحقق.</p>';
  A.essay.forEach(function(s){
    html += '<div class="as-q"><h3>'+s.h+'</h3><ol>'+s.items.map(function(i){
      var ans = i.a || (i.d ? T(null, i.d) : null);
      return '<li><b>'+i.q+'</b><textarea class="as-ta" rows="2" placeholder="اكتب إجابتك هنا…"></textarea><div class="as-eb">'+(ans?'<button class="chip as-rev">الإجابة النموذجية</button>':'')+(i.p?'<button class="chip as-pg" data-p="'+i.p+'">📖 الكتاب ص <span class="num">'+i.p+'</span></button>':'')+'</div>'+(ans?'<div class="as-model" hidden>'+ans+'</div>':'')+'</li>';
    }).join('')+'</ol></div>';
  });
  html += '</section><div class="as-foot"><a class="btn ghost" href="#lessons">الدروس</a>'+(AS[u+1]?'<a class="btn" href="#assess/'+(u+1)+'">تقويم '+h.unit(u+1).name+' ←</a>':'')+'</div></div>';
  view.innerHTML = html;
  var $ = function(id){ return document.getElementById(id); };
  $('asBk').onclick = function(){ window.openBookPage(A.pages[0]); };
  $('asNew').onclick = function(){ K.assess(view, u); };
  [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ g.onclick = function(e){ var b = e.target.closest('.as-o'); if(!b) return; [].forEach.call(g.children, function(x){ x.classList.remove('on','good','bad'); }); b.classList.add('on'); }; });
  [].forEach.call(view.querySelectorAll('.as-rev'), function(b){ b.onclick = function(){ var m = b.closest('li').querySelector('.as-model'); m.hidden = !m.hidden; }; });
  [].forEach.call(view.querySelectorAll('.as-rev-map'), function(b){ b.onclick = function(){ var m = b.parentNode.nextElementSibling; if(m) m.hidden = !m.hidden; }; });
  [].forEach.call(view.querySelectorAll('.as-pg'), function(b){ b.onclick = function(){ window.openBookPage(+b.getAttribute('data-p')); }; });
  [].forEach.call(view.querySelectorAll('.as-sel'), function(s){ s.onchange = function(){ s.classList.remove('good','bad'); }; });
  $('asChk').onclick = function(){
    var ok = 0, tot = 0;
    [].forEach.call(view.querySelectorAll('.as-sel'), function(s){ tot++; var g = s.value===s.getAttribute('data-a'); if(g) ok++; s.classList.remove('good','bad'); s.classList.add(g?'good':'bad'); });
    [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ tot++; var on = g.querySelector('.on'), a = g.getAttribute('data-a');
      [].forEach.call(g.children, function(x){ x.classList.remove('good','bad'); if(x.textContent===a) x.classList.add('good'); });
      if(on && on.textContent===a) ok++; else if(on) on.classList.add('bad'); });
    $('asRes').innerHTML = 'النتيجة: <b class="num">'+ok+' / '+tot+'</b> '+K.stars(ok===tot?3:(ok>=tot*.7?2:1));
    h.S.quiz['A'+u] = {s:ok, t:tot}; h.save();
  };
};

function list(view){
  var h = H();
  var html = K.banner({img:'assets/img/home_hero.jpg', kicker:'بنك أسئلة المراجعة 2026-2027 • تصحيح فوري', t1:'تقويم', acc:'الوحدات', sub:'لكل وحدة تقويم تفاعلي بأسئلة إثرائية على نمط الكتاب من بنك أسئلة المراجعة (الوحدات 1–4) — ليست بنكًا رسميًا: أسئلة موضوعية تُصحَّح على الشاشة، وأسئلة مقالية مع إجابات نموذجية وإحالات إلى صفحات الكتاب.', stats:[[4,'وحدات'],[h.L.length,'درسًا']]});
  html += '<div class="as-list">'+h.U.map(function(u){ var r = h.S.quiz['A'+u.id];
    return '<a class="as-card rv" href="#assess/'+u.id+'" style="--uc:'+u.color+'"><span class="as-num num">'+u.id+'</span><div><span class="as-tag">'+u.name+'</span><h3>'+u.title+'</h3><p>بنك أسئلة المراجعة 2026-2027'+(r?' • آخر نتيجة: <b class="num">'+r.s+' / '+r.t+'</b>':'')+'</p></div><span class="as-go">ابدأ ←</span></a>'; }).join('')+'</div>';
  view.innerHTML = html; K.countUp(view); K.reveal(view);
}
})();
