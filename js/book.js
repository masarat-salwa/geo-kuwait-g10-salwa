/* عارض الكتاب: قائمة القفز للوحدة/الدرس، خانة رقم الصفحة، التكبير، السحب/الأسهم، ملء الشاشة، تحميل كسول.
   الرابط: #book/<رقم صفحة الكتاب المطبوعة>  — ويفتحه أي درس عبر openBookPage(n). */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
function src(p){ return K.a('assets/book/p'+('00'+p).slice(-3)+'.jpg'); }
function whereIs(p){
  var h = H(), r = null;
  h.L.forEach(function(l){ if(p>=l.pages[0] && p<=l.pages[1]) r = {t:h.unit(l.unit).name+' • '+l.n+': '+l.title, lid:l.id}; });
  if(!r) h.U.forEach(function(u){ if(p>=u.evalPages[0] && p<=u.evalPages[1]) r = {t:'تقويم '+u.name, u:u.id}; });
  if(!r) h.U.forEach(function(u){ if(p>=u.pages[0] && p<=u.pages[1]) r = {t:u.name+': '+u.title}; });
  return r || {t:'الكتاب'};
}

K.book = function(view, p){
  var h = H(), B = window.BOOK, min = B.firstPage, max = B.lastPage, zoom = 1;
  p = parseInt(p,10); if(!p || p<min) p = min; if(p>max) p = max;
  var opts = '<option value="'+min+'">الغلاف الأمامي</option><option value="10">الفهرس (ص 10)</option><option value="11">المقدمة (ص 11)</option>';
  h.U.forEach(function(u){
    opts += '<optgroup label="'+u.name+': '+u.title+'"><option value="'+u.pages[0]+'">بداية '+u.name+' (ص '+u.pages[0]+')</option>';
    h.lessonsOf(u.id).forEach(function(l){ opts += '<option value="'+l.pages[0]+'">'+l.n+': '+l.title+' (ص '+l.pages[0]+')</option>'; });
    opts += '<option value="'+u.evalPages[0]+'">تقويم '+u.name+' (ص '+u.evalPages[0]+')</option></optgroup>';
  });
  opts += '<option value="114">المصادر والمراجع (ص 114)</option><option value="'+max+'">الغلاف الخلفي</option>';
  view.innerHTML = '<div class="bk" id="bk"><div class="bk-bar">'+
    '<select id="bkJ" class="bk-sel" aria-label="انتقل إلى درس">'+opts+'</select>'+
    '<div class="bk-nav"><button class="bk-b" id="bkP" title="الصفحة السابقة" aria-label="السابقة">→</button>'+
    '<label class="bk-pg">صفحة <input id="bkN" type="number" inputmode="numeric" min="'+min+'" max="'+max+'" value="'+p+'"> من <span class="num">'+max+'</span></label>'+
    '<button class="bk-b" id="bkNx" title="الصفحة التالية" aria-label="التالية">←</button></div>'+
    '<div class="bk-tools"><button class="bk-b" id="bkZo" aria-label="تصغير">−</button><span class="bk-z num" id="bkZ">100%</span><button class="bk-b" id="bkZi" aria-label="تكبير">+</button>'+
    '<button class="bk-b wide" id="bkF">⛶ ملء الشاشة</button></div></div>'+
    '<div class="bk-where" id="bkW"></div>'+
    '<div class="bk-stage" id="bkS"><div class="bk-page" id="bkPg"><img id="bkI" alt="" decoding="async"></div><div class="bk-load" id="bkL">…</div></div>'+
    '<div class="bk-strip" id="bkStrip"></div></div>';
  var $ = function(id){ return document.getElementById(id); }, img = $('bkI'), stage = $('bkS');
  var strip = ''; for(var i=min;i<=max;i++) strip += '<button class="bk-th" data-p="'+i+'"><img loading="lazy" alt="" src="'+src(i)+'"><span class="num">'+i+'</span></button>';
  $('bkStrip').innerHTML = strip;
  var pre = {};
  function preload(n){ if(n<min||n>max||pre[n]) return; var im = new Image(); im.src = src(n); pre[n] = im; }
  function show(n, dir){
    n = Math.max(min, Math.min(max, n)); p = n;
    $('bkL').style.display = 'block'; img.classList.remove('in');
    img.onload = function(){ $('bkL').style.display = 'none'; img.classList.add('in'); };
    img.src = src(n); img.alt = 'صفحة '+n+' من الكتاب';
    $('bkN').value = n;
    var w = whereIs(n); $('bkW').innerHTML = '<span>'+w.t+'</span>'+(w.lid?'<a class="chip" href="#lesson/'+w.lid+'">افتح الدرس</a><a class="chip" href="#sheet/'+w.lid+'">ورقة العمل</a>':'')+(w.u?'<a class="chip" href="#assess/'+w.u+'">التقويم التفاعلي</a>':'');
    var j = $('bkJ'), best = null; [].forEach.call(j.options, function(o){ if(+o.value<=n && (!best || +o.value>=+best.value)) best = o; }); if(best) j.value = best.value;
    [].forEach.call(document.querySelectorAll('.bk-th'), function(t){ t.classList.toggle('on', +t.getAttribute('data-p')===n); });
    var on = document.querySelector('.bk-th.on'); if(on && on.scrollIntoView){ var s=$('bkStrip'); s.scrollLeft = on.offsetLeft - s.clientWidth/2 + on.clientWidth/2; }
    if(history.replaceState) history.replaceState(null, '', '#book/'+n);
    preload(n+1); preload(n-1);
  }
  function setZoom(z){ zoom = Math.max(1, Math.min(3, z)); $('bkPg').style.width = (zoom*100)+'%'; stage.classList.toggle('zoomed', zoom>1); $('bkZ').textContent = Math.round(zoom*100)+'%'; }
  $('bkP').onclick = function(){ show(p-1); };
  $('bkNx').onclick = function(){ show(p+1); };
  $('bkN').onchange = function(){ show(parseInt(this.value,10)||p); };
  $('bkJ').onchange = function(){ show(+this.value); };
  $('bkZi').onclick = function(){ setZoom(zoom+.5); };
  $('bkZo').onclick = function(){ setZoom(zoom-.5); };
  img.ondblclick = function(){ setZoom(zoom>1?1:2); };
  $('bkStrip').onclick = function(e){ var t = e.target.closest('.bk-th'); if(t) show(+t.getAttribute('data-p')); };
  $('bkF').onclick = function(){
    var el = $('bk');
    if(document.fullscreenElement || document.webkitFullscreenElement){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); return; }
    var rq = el.requestFullscreen || el.webkitRequestFullscreen;
    if(rq) { try{ var r = rq.call(el); if(r && r.catch) r.catch(function(){ el.classList.toggle('bk-full'); }); }catch(e){ el.classList.toggle('bk-full'); } }
    else el.classList.toggle('bk-full');
  };
  /* سحب أفقي للتقليب (عند عدم التكبير) — في الكتاب العربي: السحب لليمين = الصفحة التالية */
  var sx = null, sy = 0;
  stage.addEventListener('pointerdown', function(e){ if(zoom>1) return; sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', function(e){ if(sx===null) return; var dx = e.clientX-sx, dy = e.clientY-sy; sx = null;
    if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.3) show(dx>0 ? p+1 : p-1); });
  function key(e){
    if(!document.getElementById('bk')){ document.removeEventListener('keydown', key); return; }
    if(e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if(e.key==='ArrowLeft'){ show(p+1); e.preventDefault(); } else if(e.key==='ArrowRight'){ show(p-1); e.preventDefault(); }
    else if(e.key==='+'||e.key==='='){ setZoom(zoom+.5); } else if(e.key==='-'){ setZoom(zoom-.5); }
  }
  document.addEventListener('keydown', key);
  show(p);
};

/* عارض مصغّر داخل الدرس (تبويب صفحات الكتاب) */
K.miniBook = function(el, from, to){
  var p = from;
  function draw(){
    el.innerHTML = '<div class="bk-mini"><div class="bk-mini-bar"><button class="bk-b" data-d="-1">→</button><span>صفحة <b class="num">'+p+'</b> (من <span class="num">'+from+'</span> إلى <span class="num">'+to+'</span>)</span><button class="bk-b" data-d="1">←</button><button class="btn ghost" data-o="1">افتح في عارض الكتاب</button></div><img loading="lazy" alt="صفحة '+p+' من الكتاب" src="'+src(p)+'"></div>';
    [].forEach.call(el.querySelectorAll('[data-d]'), function(b){ b.onclick = function(){ p = Math.max(from, Math.min(to, p + (+b.getAttribute('data-d')))); draw(); }; });
    el.querySelector('[data-o]').onclick = function(){ window.openBookPage(p); };
  }
  draw();
};
})();
