/* أوراق العمل: ورقة لكل درس بعناوين على نمط الكتاب وأسئلة غير أسئلة الكتاب.
   ثلاثة أوضاع: حلّ على الشاشة • معاينة الطباعة (نسختان في A4 مع خط قص) • نسخة المعلم (الإجابات). */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
var SEC = ['أولًا','ثانيًا','ثالثًا','رابعًا','خامسًا'];

function model(l){
  var h = H(), others = h.L.filter(function(x){ return x!==l; });
  var fills = (l.fills||[]).slice(0,3), isNum = function(a){ return /^[0-9][0-9.,\s-]*$/.test(String(a).trim()); };
  var nNum = fills.filter(function(f){ return isNum(f.a); }).length, wantNum = nNum*2 >= fills.length;
  /* مشتّت من درس آخر ومن النوع نفسه (رقم مع رقم، كلمة مع كلمة) حتى لا يظهر رقم عشوائي بين الكلمات */
  var pool = []; others.forEach(function(x){ (x.fills||[]).forEach(function(f){ if(isNum(f.a)===wantNum && fills.every(function(g){ return g.a!==f.a; })) pool.push(f.a); }); });
  var dist = K.shuffle(pool)[0] || K.shuffle(others)[0].fills[0].a;
  var m = {l:l, fills:fills, bank:K.shuffle(fills.map(function(f){return f.a;}).concat([dist]))};
  var ts = K.shuffle(l.terms||[]).slice(0,2);
  var qs = K.shuffle(l.quiz||[]);
  if(ts.length){ m.terms = ts.map(function(t){ return {d:t.d, a:t.t}; });
    m.tbank = K.shuffle(ts.map(function(t){return t.t;}).concat(K.shuffle(others.reduce(function(r,x){ return r.concat((x.terms||[]).map(function(t){return t.t;})); },[])).slice(0,2))); }
  else { m.tf = qs.slice(0,3).map(function(q){ var t = Math.random()<.5; return {s:q.q.replace(/[:：]\s*$/,'')+': '+(t?q.o[0]:K.shuffle(q.o.slice(1))[0])+'.', t:t, a:q.o[0]}; }); qs = qs.slice(3); }
  m.mcq = qs.slice(0, ts.length?3:2).map(function(q){ return {q:q.q, a:q.o[0], o:K.mix(q.o, q.o[0])}; });
  m.why = (l.why||[]).slice(0,1);
  return m;
}

/* نسخة ورقية (للطباعة/نسخة المعلم) */
function paper(m, key){
  var l = m.l, h = H(), u = h.unit(l.unit), si = 0, B = window.BOOK;
  var x = '<div class="ws"><div class="ws-head"><img src="'+K.a('assets/img/logo.png')+'" alt=""><div class="wt"><b>ورقة عمل: '+l.title+'</b><span>'+B.title+' • '+u.name+' • '+l.n+' • الكتاب من ص <span class="num">'+l.pages[0]+'</span> إلى <span class="num">'+l.pages[1]+'</span></span></div>'+(key?'<span class="ws-key">نسخة المعلم</span>':'')+'</div>';
  x += '<div class="ws-fields"><span>الاسم: </span><span style="flex:.55">الصف: </span><span style="flex:.6">التاريخ: </span></div>';
  if(m.fills.length) x += '<h5>'+SEC[si++]+': أكمل العبارات التالية بما يناسبها من الكلمات:</h5><div class="bank">'+m.bank.join('  •  ')+'</div><ol>'+m.fills.map(function(f){ return '<li>'+f.s.replace('______', key?'<span class="ans">'+f.a+'</span>':'..................')+'</li>'; }).join('')+'</ol>';
  if(m.terms) x += '<h5>'+SEC[si++]+': اكتب المصطلح الدال على كل عبارة مما يلي:</h5><ol>'+m.terms.map(function(t){ return '<li>'+t.d+' ( '+(key?'<span class="ans">'+t.a+'</span>':'...................')+' )</li>'; }).join('')+'</ol>';
  if(m.tf) x += '<h5>'+SEC[si++]+': ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة غير الصحيحة:</h5><ol>'+m.tf.map(function(t){ return '<li>( '+(key?'<span class="ans">'+(t.t?'✓':'✗')+'</span>':'&nbsp;&nbsp;&nbsp;')+' ) '+t.s+(key&&!t.t?' <span class="ans">← '+t.a+'</span>':'')+'</li>'; }).join('')+'</ol>';
  if(m.mcq.length) x += '<h5>'+SEC[si++]+': ظلّل الخيار الصحيح من بين الخيارات التي تلي كل عبارة:</h5><ol>'+m.mcq.map(function(q){ return '<li>'+q.q+'<div class="opts-p">'+q.o.map(function(o){ return '<span'+(key&&o===q.a?' class="ans"':'')+'>'+o+'</span>'; }).join('')+'</div></li>'; }).join('')+'</ol>';
  if(m.why.length) x += '<h5>'+SEC[si++]+': علّل لما يلي:</h5><ol><li>'+m.why[0]+'</li></ol><div class="lines"></div><div class="lines"></div>';
  x += '<div class="ws-foot"><span>ثانوية سلوى - نظام المسارات</span><span>إعداد: أ. بروج م. شعيب · المديرة: أ. شريفة عبدالعزيز سعود الصقر · المديرات المساعدات: أ. إيمان عبدالوهاب جاسم عبدالله / أ. معالي عواد حربي الحيص</span><span class="credit-supervision" hidden></span></div></div>';
  return x;
}
function a4(m, key){ var p = paper(m, key); return '<div class="a4">'+p+'<div class="cut">✂ قُصّ هنا</div>'+p+'</div>'; }

/* نسخة تفاعلية للحل على الشاشة */
function screen(m){
  var si = 0, n = 0;
  function sel(opts, a){ n++; return '<select class="as-sel" data-a="'+K.esc(a)+'"><option value="">اختر…</option>'+opts.map(function(o){ return '<option>'+o+'</option>'; }).join('')+'</select>'; }
  var x = '<div class="wsx">';
  if(m.fills.length) x += '<div class="as-q"><h3>'+SEC[si++]+': أكمل العبارات التالية بما يناسبها من الكلمات:</h3><div class="as-bank">'+m.bank.map(function(b){return '<span>'+b+'</span>';}).join('')+'</div><ol>'+m.fills.map(function(f){ return '<li>'+f.s.replace('______', sel(m.bank, f.a))+'</li>'; }).join('')+'</ol></div>';
  if(m.terms) x += '<div class="as-q"><h3>'+SEC[si++]+': اكتب المصطلح الدال على كل عبارة مما يلي:</h3><ol>'+m.terms.map(function(t){ return '<li>'+t.d+' '+sel(m.tbank, t.a)+'</li>'; }).join('')+'</ol></div>';
  if(m.tf) x += '<div class="as-q"><h3>'+SEC[si++]+': ضع علامة (✓) أمام العبارة الصحيحة وعلامة (✗) أمام العبارة غير الصحيحة:</h3><ol>'+m.tf.map(function(t){ return '<li>'+t.s+' '+sel(['✓','✗'], t.t?'✓':'✗')+'</li>'; }).join('')+'</ol></div>';
  if(m.mcq.length) x += '<div class="as-q"><h3>'+SEC[si++]+': ظلّل الخيار الصحيح من بين الخيارات التي تلي كل عبارة:</h3><ol>'+m.mcq.map(function(q){ return '<li>'+q.q+'<div class="as-opts" data-a="'+K.esc(q.a)+'">'+q.o.map(function(o){ return '<button class="as-o">'+o+'</button>'; }).join('')+'</div></li>'; }).join('')+'</ol></div>';
  if(m.why.length) x += '<div class="as-q"><h3>'+SEC[si++]+': علّل لما يلي:</h3><ol><li><b>'+m.why[0]+'</b><textarea class="as-ta" rows="3" placeholder="اكتب إجابتك هنا…"></textarea><div class="as-eb"><button class="chip as-pg">📖 راجع صفحات الدرس في الكتاب</button></div></li></ol></div>';
  return x + '<div class="as-check"><button class="btn teal" id="wsChk">✓ تحقّق من إجاباتي</button><span id="wsRes"></span></div></div>';
}

K.sheet = function(view, id, mode){
  var h = H(), l = h.lesson(id) || h.L[0], m = model(l);
  mode = mode || 'solve';
  var tabs = [['solve','✍ حلّ على الشاشة'],['print','🖨 معاينة الطباعة'],['key','🔑 نسخة المعلم']];
  view.innerHTML = '<div class="wsp" style="--uc:'+h.unit(l.unit).color+'"><div class="wsp-head"><div><span class="as-tag">ورقة عمل • '+h.unit(l.unit).name+' • '+l.n+'</span><h1>'+l.title+'</h1></div>'+
    '<select id="wsL" class="bk-sel">'+h.L.map(function(x){ return '<option value="'+x.id+'"'+(x===l?' selected':'')+'>'+h.unit(x.unit).name+' • '+x.n+': '+x.title+'</option>'; }).join('')+'</select></div>'+
    '<div class="wsp-tabs">'+tabs.map(function(t){ return '<a class="chip'+(t[0]===mode?' on':'')+'" href="#sheet/'+l.id+'/'+t[0]+'">'+t[1]+'</a>'; }).join('')+'<button class="chip" id="wsNew">↻ أسئلة بترتيب جديد</button>'+
    (mode!=='solve'?'<button class="btn" id="wsPr">🖨 اطبع (نسختان في ورقة A4)</button>':'')+'<a class="chip" href="#lesson/'+l.id+'">العودة إلى الدرس</a></div>'+
    '<div id="wsV">'+(mode==='solve'?screen(m):'<div class="a4-wrap">'+a4(m, mode==='key')+'</div>')+'</div>'+
    (mode!=='solve'?'<p class="as-note">للطباعة: الحجم A4، الاتجاه عمودي، الهوامش «بلا»، وفعّل «رسومات الخلفية».</p>':'')+'</div>';
  var $ = function(i){ return document.getElementById(i); };
  $('wsL').onchange = function(){ location.hash = '#sheet/'+this.value+'/'+mode; };
  $('wsNew').onclick = function(){ K.sheet(view, id, mode); };
  if($('wsPr')) $('wsPr').onclick = function(){ document.getElementById('printArea').innerHTML = view.querySelector('.a4-wrap').innerHTML; setTimeout(function(){ window.print(); }, 150); };
  if(mode==='solve'){
    [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ g.onclick = function(e){ var b = e.target.closest('.as-o'); if(!b) return; [].forEach.call(g.children, function(x){ x.classList.remove('on','good','bad'); }); b.classList.add('on'); }; });
    var pg = view.querySelector('.as-pg'); if(pg) pg.onclick = function(){ window.openBookPage(l.pages[0]); };
    $('wsChk').onclick = function(){
      var ok = 0, tot = 0;
      [].forEach.call(view.querySelectorAll('.as-sel'), function(s){ tot++; var g = s.value===s.getAttribute('data-a'); if(g) ok++; s.classList.remove('good','bad'); s.classList.add(g?'good':'bad'); });
      [].forEach.call(view.querySelectorAll('.as-opts'), function(g){ tot++; var on = g.querySelector('.on'), a = g.getAttribute('data-a');
        [].forEach.call(g.children, function(x){ x.classList.remove('good','bad'); if(x.textContent===a) x.classList.add('good'); });
        if(on && on.textContent===a) ok++; else if(on) on.classList.add('bad'); });
      $('wsRes').innerHTML = 'النتيجة: <b class="num">'+ok+' / '+tot+'</b> '+K.stars(ok===tot?3:(ok>=tot*.7?2:1));
    };
  }
};

/* قائمة أوراق العمل */
K.sheets = function(view){
  var h = H();
  var html = K.banner({img:'assets/img/maps_hall.jpg', kicker:'نسختان في كل ورقة A4 • خط قص • نسخة للمعلم', t1:'أوراق', acc:'العمل', sub:'ورقة لكل درس بعناوين على نمط الكتاب وأسئلة جديدة؛ تُحَل على الشاشة أو تُطبع.', stats:[[h.L.length,'ورقة عمل'],[2,'نسختان في A4']]});
  html += '<div class="ml-hall">'+h.U.map(function(u){ return '<section class="ml-sec rv" style="--uc:'+u.color+'"><h2 class="ml-sec-h"><span>'+u.name+'</span>'+u.title+'</h2><div class="ws-list">'+
    h.lessonsOf(u.id).map(function(l){ return '<div class="ws-item"><img loading="lazy" alt="" src="'+K.a('assets/img/lessons/l'+l.id+'.jpg')+'"><div><b>'+l.n+'</b><span>'+l.title+'</span><div class="ws-item-b"><a class="chip" href="#sheet/'+l.id+'/solve">✍ حل</a><a class="chip" href="#sheet/'+l.id+'/print">🖨 طباعة</a><a class="chip" href="#sheet/'+l.id+'/key">🔑 المعلم</a></div></div></div>'; }).join('')+'</div></section>'; }).join('')+'</div>';
  view.innerHTML = html; K.countUp(view); K.reveal(view);
};
})();
