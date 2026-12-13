/* مجسّم الخريطة ثلاثي الأبعاد (CSS 3D فقط): قطعة أرض عائمة تدور ببطء، طبقات بيانات شفافة ترتفع عن الخريطة،
   نقاط رادار نابضة تفتح بطاقات معلومات بيضاء بخطوط دليلية رفيعة، وبطاقات رسوم بيانية تقفز بنابض.
   الخريطة الأساسية شكل (19) من الكتاب ص 96، والإحداثيات نسب مئوية منها. */
(function(){
"use strict";
var K = window.GEO_SHELL = window.GEO_SHELL || {};

var LAYERS = {
 surface:{name:'السطح', color:'#2f5fb3', icon:'⛰', note:'من خريطة شكل (19) في الكتاب ص 96.', pts:[
   {x:62.8,y:60.6,t:'هضبة الأحمدي',p:96,d:'أرض مرتفعة عن سطح البحر، سطحها منبسط نسبيًا وتمتد لمساحة واسعة. تقع في جنوب الكويت، وارتفاعها بين 125 – 137 م تقريبًا.'},
   {x:58.3,y:36.7,t:'تلال جال الزور',p:96,d:'حافة صخرية تمتد بمحاذاة الساحل الشمالي الغربي لجون الكويت.'},
   {x:36.9,y:54.6,t:'سهل الدبدبة',p:96,d:'سهل واسع في الجزء الغربي والجنوبي من دولة الكويت.'},
   {x:23.6,y:34.5,t:'وادي الباطن',p:96,d:'مجرى مائي قديم يمتد بمحاذاة الحدود الغربية.'},
   {x:58.3,y:25.5,t:'خبرة أم العيش',p:97,d:'منخفض صحراوي تتجمع فيه مياه الأمطار والسيول بصورة مؤقتة.'},
   {x:71.9,y:26.2,t:'جزيرة بوبيان',p:97,d:'أكبر الجزر الكويتية التسع (نحو 5% من مساحة دولة الكويت).'}]}
};
K.DIO_LAYERS = LAYERS;

/* opts: {img, ratio, layers:[keys], on:[keys], hero:bool, spots:[{x,y,t,d}] (نقاط للطبقة الأساسية)} */
K.diorama = function(host, o){
  var ratio = o.ratio || 1400/1042, keys = o.layers || [], on = {};
  (o.on||[]).forEach(function(k){ on[k]=1; });
  var h = '<div class="dio'+(o.hero?' dio-hero':'')+'" style="--r:'+ratio+'"><div class="dio-scene"><div class="dio-rig">'+
    '<div class="dio-slab"><img alt="خريطة دولة الكويت من الكتاب" src="'+K.a(o.img)+'"><i class="dio-e dio-e1"></i><i class="dio-e dio-e2"></i></div>';
  if(o.spots) h += '<div class="dio-layer base on" style="--z:2px">'+spots(o.spots,'#f2811d','base')+'</div>';
  keys.forEach(function(k, i){ var L = LAYERS[k];
    h += '<div class="dio-layer'+(on[k]?' on':'')+'" data-k="'+k+'" style="--z:'+(46+i*34)+'px;--lc:'+L.color+'"><div class="dio-glass"></div>'+
      (L.arrows?arrows():'')+(L.blobs?blobs():'')+spots(L.pts, L.color, k)+'</div>'; });
  h += '</div></div><svg class="dio-lead" aria-hidden="true"></svg><div class="dio-card" hidden></div>';
  if(keys.length) h += '<div class="dio-ctl">'+keys.map(function(k){ var L=LAYERS[k]; return '<button class="dio-tg'+(on[k]?' on':'')+'" data-k="'+k+'" style="--lc:'+L.color+'"><span>'+L.icon+'</span>'+L.name+'</button>'; }).join('')+'<button class="dio-tg dio-spin on" data-spin="1">⟳ دوران</button></div>';
  host.innerHTML = h + '</div>';
  var D = host.querySelector('.dio'), card = D.querySelector('.dio-card'), lead = D.querySelector('.dio-lead'), cur = null;
  function close(){ card.hidden = true; lead.innerHTML = ''; D.classList.remove('hold'); if(cur) cur.classList.remove('act'); cur = null; }
  function open(b){
    var k = b.getAttribute('data-l'), i = +b.getAttribute('data-i'), P = (k==='base'?o.spots:LAYERS[k].pts)[i], L = LAYERS[k];
    if(cur) cur.classList.remove('act'); cur = b; b.classList.add('act');
    D.classList.add('hold');
    var c = '<button class="dio-x" aria-label="إغلاق">×</button><div class="dio-ct" style="--lc:'+(L?L.color:'#f2811d')+'">'+(L?L.icon+' '+L.name:'')+'</div><h4>'+P.t+'</h4><p>'+P.d+'</p>';
    if(P.chart){ var mx = Math.max.apply(null, P.chart.bars.map(function(x){return x[1];}));
      c += '<div class="dio-chart">'+P.chart.bars.map(function(x,j){ return '<div class="dio-bar"><span>'+x[0]+'</span><div><i style="--w:'+Math.max(6,x[1]/mx*100)+'%;--d:'+(j*.12)+'s;background:'+(L?L.color:'#f2811d')+'"></i></div><b class="num">'+x[2]+'</b></div>'; }).join('')+'<small>'+P.chart.u+'</small></div>'; }
    if(P.p) c += '<div class="dio-src">الكتاب ص '+P.p+'</div>';
    else if(L) c += '<div class="dio-src">'+L.note+'</div>';
    card.innerHTML = c; card.hidden = false; card.classList.remove('spring'); void card.offsetWidth; card.classList.add('spring');
    card.querySelector('.dio-x').onclick = close;
    requestAnimationFrame(function(){ requestAnimationFrame(line); });
  }
  function line(){
    if(!cur || card.hidden) return;
    var r = D.getBoundingClientRect(), a = cur.getBoundingClientRect(), c = card.getBoundingClientRect();
    var ax = a.left + a.width/2 - r.left, ay = a.top + a.height/2 - r.top;
    var cx = (c.left + c.width/2 < ax + r.left ? c.right : c.left) - r.left, cy = Math.min(Math.max(ay, c.top - r.top + 20), c.bottom - r.top - 20);
    lead.setAttribute('viewBox', '0 0 '+r.width+' '+r.height);
    lead.innerHTML = '<line x1="'+ax+'" y1="'+ay+'" x2="'+cx+'" y2="'+cy+'"/><circle cx="'+ax+'" cy="'+ay+'" r="4"/><circle cx="'+cx+'" cy="'+cy+'" r="3"/>';
  }
  D.addEventListener('click', function(e){
    var s = e.target.closest('.dio-spot'); if(s){ open(s); return; }
    var t = e.target.closest('.dio-tg');
    if(t){ if(t.getAttribute('data-spin')){ t.classList.toggle('on'); D.classList.toggle('still', !t.classList.contains('on')); return; }
      var k = t.getAttribute('data-k'), ly = D.querySelector('.dio-layer[data-k="'+k+'"]'); t.classList.toggle('on'); ly.classList.toggle('on');
      if(cur && cur.getAttribute('data-l')===k) close(); return; }
    if(!e.target.closest('.dio-card')) close();
  });
  var onRz=function(){ if(document.body.contains(D)) line(); else window.removeEventListener('resize', onRz); }; window.addEventListener('resize', onRz); setTimeout(function chk(){ if(document.body.contains(D)) setTimeout(chk,3000); else window.removeEventListener('resize', onRz); },3000);
  return D;
};
function spots(pts, color, k){
  return pts.map(function(p,i){ return '<button class="dio-spot" data-l="'+k+'" data-i="'+i+'" style="left:'+p.x+'%;top:'+p.y+'%;--sc:'+color+'" aria-label="'+p.t+'"><i></i><i></i><b></b></button>'; }).join('');
}
})();
