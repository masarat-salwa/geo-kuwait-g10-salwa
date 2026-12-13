/* مختبر الخرائط: قاعة الأنشطة + محرك النشاط (إفلات / نقر على الموقع / مسار / خط زمني / سؤال) */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};
function H(){ return window.GEO_H; }
function find(id){ return (window.MAP_LAB||[]).filter(function(a){ return a.id===id; })[0]; }

K.maps = function(view, id){
  var A = id && find(id);
  if(A) return activity(view, A);
  hall(view);
};

function hall(v){
  var h = H(), L = window.MAP_LAB, nz = 0;
  L.forEach(function(a){ a.stages.forEach(function(s){ nz += (s.zones||s.pts||[]).filter(function(p){return !p.decoy;}).length; }); });
  var done = L.filter(function(a){ return h.S.map && h.S.map[a.id] && h.S.map[a.id].d; }).length;
  var html = K.banner({img:'assets/img/maps_hall.jpg', kicker:'خرائط الكتاب نفسها • اسحب • ضع • تتبّع • استنتج', t1:'مختبر', acc:'الخرائط',
    sub:'أنشطة تفاعلية على خرائط كتاب «دولة الكويت المسيرة والكيان»: لكل نشاط هدف وخطوات وتغذية راجعة وسؤال استنتاج.',
    stats:[[L.length,'نشاطًا'],[nz,'موقعًا على الخرائط'],[done,'أنجزتها']]});
  html += '<section class="dx rv"><div id="dxDio"></div><div class="dx-t"><small>مجسّم شكل (19) من الكتاب · ص 96</small><h2>الكويت <span class="acc">من خريطة الكتاب</span></h2>'+
    '<p>هذه خريطة شكل (19): المظاهر والأشكال التضاريسية. انقر النقاط النابضة لتظهر بطاقة المعلومة من الكتاب.</p><ul><li>مظاهر السطح والجزر (شكل 19 ص 96)</li></ul>'+
    '<div class="dx-facts"><small>من الكتاب · ص 85 و 109 · نص وليس خريطة</small>'+
    '<p>يتركز أغلب سكان دولة الكويت في <b>مدينة الكويت والمناطق القريبة منها</b>، وفي <b>المناطق الساحلية</b>. وتقل الكثافة السكانية في <b>المناطق الصحراوية البعيدة</b> بسبب قلة الخدمات وصعوبة الظروف البيئية.</p>'+
    '<p>عدد السكان في 31/12/2025م نحو <b class="num">5,237,375</b> نسمة: كويتيون <b class="num">1,562,943</b> وغير كويتيين <b class="num">3,674,432</b>.</p></div></div></section>';
  html += '<div class="ml-hall">';
  [2,3,4,1].forEach(function(u){
    var acts = L.filter(function(a){ return a.unit===u; }); if(!acts.length) return;
    var U = h.unit(u);
    html += '<section class="ml-sec rv" style="--uc:'+U.color+'"><h2 class="ml-sec-h"><span>'+U.name+'</span>'+U.title+'</h2><div class="ml-cards">';
    acts.forEach(function(a){
      var d = h.S.map && h.S.map[a.id] && h.S.map[a.id].d, l = h.lesson(a.lesson);
      html += '<a class="ml-card" href="#maps/'+a.id+'"><div class="ml-thumb"><img loading="lazy" alt="" src="'+K.a(a.done)+'"></div>'+
        '<div class="ml-cb"><span class="ml-tag">'+(l?l.n:'')+' • '+a.fig+'</span><h3>'+a.title+'</h3><p>'+a.sub+'</p>'+
        '<div class="ml-meta"><span>الكتاب ص <b class="num">'+a.page+'</b></span>'+(d?'<span class="ml-ok">✓ أنجزته '+K.stars(h.S.map[a.id].s||3)+'</span>':'<span class="ml-go">ابدأ النشاط ←</span>')+'</div></div></a>';
    });
    html += '</div></section>';
  });
  v.innerHTML = html + '</div>';
  K.countUp(v); K.reveal(v);
  if(K.diorama) K.diorama(document.getElementById('dxDio'), {img:'assets/img/maps/surface.jpg', ratio:1400/1043, layers:['surface'], on:['surface']});
}

function activity(v, A){
  var h = H(), st = {stage:0, mist:0, total:0, conc:false, fin:false};
  var l = h.lesson(A.lesson), U = h.unit(A.unit), idx = window.MAP_LAB.indexOf(A), nextA = window.MAP_LAB[(idx+1)%window.MAP_LAB.length];
  v.innerHTML =
   '<div class="ml-act" style="--uc:'+U.color+'">'+
    '<div class="ml-prompt"><span class="ml-step" id="mlN">1</span><b id="mlP"></b><span class="ml-score" id="mlS"></span></div>'+
    '<div class="ml-main">'+
     '<aside class="ml-side"><div class="ml-side-tag">'+U.name+' • '+(l?l.n:'')+'</div><h2>'+A.title+'</h2>'+
      '<p class="ml-goal"><b>الهدف:</b> '+A.goal+'</p>'+
      '<h4 class="ml-h4">▾ خطوات العمل</h4><ol class="ml-steps" id="mlSteps">'+A.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol>'+
      '<div id="mlLegend"></div><div class="ml-info" id="mlInfo" hidden></div></aside>'+
     '<div class="ml-col"><div class="ml-stage" id="mlStage" style="--r:'+A.ratio+'"><img class="ml-img" alt="'+A.title+'" src="'+K.a(A.img)+'">'+
       '<img class="ml-done" alt="" src="'+K.a(A.done)+'"><svg class="ml-svg" id="mlSvg" viewBox="0 0 100 100" preserveAspectRatio="none"></svg><div class="ml-layer" id="mlLayer"></div></div>'+
       '<div id="mlTL"></div><div class="ml-tray" id="mlTray"></div></div>'+
    '</div>'+
    '<div class="ml-actions"><button class="btn" id="mlBook">📖 افتح الصفحة في الكتاب (ص '+A.page+')</button>'+
     (l?'<a class="btn ghost" href="#lesson/'+l.id+'">الدرس</a>':'')+'<button class="btn ghost" id="mlRe">↻ إعادة النشاط</button><button class="btn ghost" id="mlCmp" hidden>🗺 خريطة الكتاب</button><a class="btn ghost" href="#maps">كل الأنشطة</a></div>'+
   '</div>';
  var $ = function(id){ return document.getElementById(id); };
  var layer=$('mlLayer'), tray=$('mlTray'), svg=$('mlSvg'), stage=$('mlStage');
  $('mlBook').onclick = function(){ window.openBookPage(A.page); };
  $('mlRe').onclick = function(){ activity(v, A); };
  $('mlCmp').onclick = function(){ stage.classList.toggle('cmp'); this.classList.toggle('on'); };

  function setStep(i){ [].forEach.call($('mlSteps').children, function(li,k){ li.className = k<i?'done':(k===i?'now':''); }); }
  function prompt(n, t){ $('mlN').textContent = n; $('mlP').innerHTML = t; }
  function score(){ $('mlS').innerHTML = 'أخطاء: <b class="num">'+st.mist+'</b>'; }
  function info(t){ var e=$('mlInfo'); e.hidden=false; e.innerHTML=t; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
  function shake(el){ el.classList.remove('k-bad'); void el.offsetWidth; el.classList.add('k-bad'); }
  score(); setStep(0);

  function runStage(){
    var S = A.stages[st.stage];
    /* سؤال الاستنتاج: تبقى النقاط المُجابة ظاهرة وقابلة للنقر فوق الخريطة (لا تبقى نقاط حمراء ميتة) */
    if(!S){ tray.innerHTML=''; return conclusion(); }
    layer.innerHTML=''; tray.innerHTML=''; $('mlTL').innerHTML='';
    $('mlLegend').innerHTML=(window.GEO_LEGEND&&A.legendId)?window.GEO_LEGEND.html(A.legendId):'';
    prompt(st.stage+1, S.text);
    if(S.type==='drop') drop(S); else if(S.type==='pick') pick(S); else if(S.type==='mcq') mcqStage(S);
  }

  /* ---- إفلات الأسماء على أماكنها ---- */
  function drop(S){
    setStep(1);
    var left = S.zones.length; st.total += S.zones.length;
    layer.innerHTML = S.zones.map(function(z,i){
      var sty = 'left:'+z.x+'%;top:'+z.y+'%;'+(z.rot?'--rot:'+z.rot+'deg;':'')+(z.w?'min-width:'+z.w+'%;':'');
      return S.dots ? '<button class="ml-dz" data-a="'+K.esc(z.a)+'" style="'+sty+'"><i class="num">'+(i+1)+'</i><span></span></button>'
                    : '<button class="ml-zone'+(z.rot?' rot':'')+'" data-a="'+K.esc(z.a)+'" style="'+sty+'"><span>'+(z.hint||'؟')+'</span></button>';
    }).join('');
    var chips = K.shuffle(S.zones.map(function(z){return z.a;}).concat(S.extra||[]));
    tray.innerHTML = '<div class="ml-tray-h">اسحب كل بطاقة إلى مكانها، أو انقر البطاقة ثم انقر المكان:</div><div class="ml-chips">'+chips.map(function(c){ return '<button class="ml-chip" data-v="'+K.esc(c)+'">'+c+'</button>'; }).join('')+'</div>';
    K.dnd(v.querySelector('.ml-col'), {chip:'.ml-chip', target:'.ml-zone,.ml-dz', drop:function(c, z){
      if(z.classList.contains('ok')) return;
      var val = c.getAttribute('data-v');
      if(val === z.getAttribute('data-a')){
        z.classList.add('ok'); z.querySelector('span').textContent = val; c.classList.add('used');
        setStep(2); left--;
        if(left===0){ [].forEach.call(tray.querySelectorAll('.ml-chip:not(.used)'),function(x){x.classList.add('used');}); setTimeout(function(){ st.stage++; runStage(); }, 700); }
      } else { st.mist++; score(); shake(z); shake(c); K.say('ليس هذا مكان «'+val+'»، حاول مرة أخرى'); }
    }});
  }

  /* ---- النقر على الموقع الصحيح (أسئلة / خط زمني / مسار) ---- */
  function pick(S){
    setStep(1);
    var cols = window.MAP_KIND_COLORS||{}, pts = S.pts, qs;
    if(S.items) qs = S.items.slice();
    else qs = K.shuffle(pts).slice(0, S.ask||6).map(function(p){ return {q:'انقر على موقع: <span class="hl">'+p.a+'</span>'+(p.k?' <small>('+p.k+')</small>':''), a:p.a, info:p.info}; });
    st.total += qs.length;
    var shapes=window.MAP_KIND_SHAPES||{};
    layer.innerHTML = pts.map(function(p,i){
      var c = p.k ? (cols[p.k]||'#c0392b') : '';
      var sh = p.k && shapes[p.k] ? ' shp-'+shapes[p.k] : '';
      return '<button class="ml-pt'+(S.path?' route':'')+sh+'" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%;'+(c?'--pc:'+c:'')+'"><span class="ml-pl">'+p.a+'</span></button>';
    }).join('');
    if(S.timeline) $('mlTL').innerHTML = '<div class="ml-tl">'+qs.map(function(q,i){ return '<div class="ml-era" data-i="'+i+'"><i></i><span>'+q.era+'</span></div>'; }).join('')+'</div>';
    var k = 0, prev = null;
    function ask(){
      if(k>=qs.length){ [].forEach.call(layer.querySelectorAll('.ml-pt:not(.ok)'), function(e){ if(!pts[+e.getAttribute('data-i')].decoy) e.classList.add('seen'); }); setTimeout(function(){ st.stage++; runStage(); }, 900); return; }
      prompt(st.stage+1, qs[k].q);
      tray.innerHTML = '<div class="ml-tray-h">'+(S.path?'المحطة':'السؤال')+' <b class="num">'+(k+1)+'</b> من <b class="num">'+qs.length+'</b></div><div class="ml-prog"><i style="width:'+(k/qs.length*100)+'%"></i></div>';
      if(S.timeline) [].forEach.call($('mlTL').querySelectorAll('.ml-era'), function(e,i){ e.className='ml-era'+(i<k?' done':(i===k?' now':'')); });
    }
    [].forEach.call(layer.querySelectorAll('.ml-pt'), function(b){
      b.onclick = function(e){
        /* مساحات اللمس الواسعة قد تتداخل: نعتمد أقرب نقطة فعلية لموضع اللمس */
        if(e && e.clientX!=null){ var best=null, bd=1e9; [].forEach.call(layer.querySelectorAll('.ml-pt'), function(o){ var r=o.getBoundingClientRect(), d=Math.hypot(r.left+r.width/2-e.clientX, r.top+r.height/2-e.clientY); if(d<bd){ bd=d; best=o; } }); if(best && best!==b) return best.onclick(); }
        var p = pts[+b.getAttribute('data-i')];
        if(b.classList.contains('ok')){ var qd = qs.filter(function(x){ return x.a===p.a; })[0]||{}; info('<b>'+p.a+(qd.era?' • '+qd.era:'')+'</b>'+(qd.info||p.info?'<p>'+(qd.info||p.info)+'</p>':'')); return; }
        if(k>=qs.length){ b.classList.add('seen'); info('<b>'+p.a+'</b>'+(p.info?'<p>'+p.info+'</p>':'')); return; }
        var q = qs[k];
        if(p.a === q.a){
          b.classList.add('ok'); setStep(2);
          if(S.path && prev){ /* يتبع خط سير الكتاب نفسه عبر نقاط وسيطة (via) بدل خط مستقيم */
            var ln=document.createElementNS('http://www.w3.org/2000/svg','polyline');
            ln.setAttribute('points', [[prev.x,prev.y]].concat(p.via||[], [[p.x,p.y]]).map(function(c){ return c[0]+','+c[1]; }).join(' '));
            ln.setAttribute('class','ml-route'); svg.appendChild(ln); }
          if(S.path) prev = p;
          info('<b>'+p.a+(q.era?' • '+q.era:'')+'</b>'+(q.info||p.info?'<p>'+(q.info||p.info)+'</p>':''));
          if(!S.path && !S.timeline && !S.keep){ /* يبقى الاسم ظاهرًا */ }
          k++; ask();
        } else { st.mist++; score(); shake(b); K.say('ليس هذا الموقع، حاول مرة أخرى'); }
      };
    });
    ask();
  }

  function mcqStage(S){
    setStep(2); st.total += 1;
    tray.innerHTML = '<div id="mlQ"></div>';
    K.mcq($('mlQ'), S.text, S.o, function(t){ st.mist += t; score(); setTimeout(function(){ st.stage++; runStage(); }, 800); });
  }

  function conclusion(){
    setStep(3); st.total += 1;
    prompt(A.stages.length+1, 'سؤال الاستنتاج');
    layer.classList.add('settled');
    tray.innerHTML = '<div class="ml-conc"><div class="ml-conc-h">💡 استنتج</div><div id="mlQ"></div></div>';
    K.mcq($('mlQ'), A.conclusion.q, A.conclusion.o, function(t){ st.mist += t; score(); finish(); });
  }

  function finish(){
    setStep(9);
    var stars = K.starsFor(st.mist, st.total), prevRec = h.S.map[A.id];
    h.S.map[A.id] = {d:1, s:Math.max(stars, prevRec&&prevRec.s||0)}; h.save();
    prompt('✓', 'أحسنت! أنجزت النشاط.');
    var cmp=$('mlCmp'); if(A.done!==A.img){ cmp.hidden=false; }
    tray.insertAdjacentHTML('beforeend', '<div class="ml-result">'+K.stars(stars)+'<p><b>الخلاصة:</b> '+A.conclusion.why+'</p>'+
      '<div class="ml-result-b">'+(A.done!==A.img?'<button class="btn teal" id="mlCmp2">قارن بخريطة الكتاب</button>':'')+'<a class="btn" href="#maps/'+nextA.id+'">النشاط التالي: '+nextA.title+' ←</a></div></div>');
    var c2=$('mlCmp2'); if(c2) c2.onclick=function(){ cmp.click(); };
  }
  runStage();
}
})();
