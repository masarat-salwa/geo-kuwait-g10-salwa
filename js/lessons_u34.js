/* الجغرافيا (SS 101) — دروس الوحدتين الثالثة والرابعة بأسلوب سردي (scrollytelling).
   ملف مستقل: يسجّل الدروس عبر window.GEO_LESSONS_QUEUE ولا يغيّر ملفات الزملاء.
   JS خالص بلا مكتبات، يعمل دون اتصال عبر file://. كل الأصناف تبدأ بـ g34.
   إعداد: أ. بروج م. شعيب · مديرة المدرسة: أ. شريفة الصقر */
(function(){
  "use strict";
  var ASSET = function(p){ return (window.ASSETS && window.ASSETS[p]) || p; };
  var A = "assets/lessons/u34/", FG = "assets/img/fig/", LI = "assets/img/lessons/";
  var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var clamp = function(x,a,b){ return Math.min(b,Math.max(a,x)); };
  var lerp = function(a,b,k){ return a+(b-a)*k; };
  var smooth = function(k){ k=clamp(k,0,1); return k*k*(3-2*k); };
  var fmtN = function(n){ return Math.round(n).toLocaleString("en-US"); };
  function shuffle(a){ var b=a.slice(); for(var i=b.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=b[i]; b[i]=b[j]; b[j]=t; } return b; }
  var SVGNS = "http://www.w3.org/2000/svg";
  function svgEl(tag,attrs,parent){ var e=document.createElementNS(SVGNS,tag); for(var k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e; }
  function src(p){ return ASSET(p); }
  var DEFS = {}, CFG = {};

  /* ---------------- أدوات التأليف ---------------- */
  var H = {
    img: function(p){ return src(p); },
    fig: function(p,cap,alt,page,cls,legend){
      return '<figure class="fig rv '+(cls||'')+'"><img src="'+src(p)+'" alt="'+(alt||cap||'')+'" loading="lazy" decoding="async">'+
        (cap?'<figcaption>'+cap+(page?' · <a href="#book/'+page+'" data-book="'+page+'">الكتاب ص '+page+'</a>':'')+'</figcaption>':'')+
        (legend&&window.GEO_LEGEND?window.GEO_LEGEND.html(legend):'')+'</figure>'; },
    /* شكل من الكتاب مع خطوط إرشاد: pts=[[x,y,label,lx,ly],...] بالنِّسب */
    anno: function(p,cap,page,pts,alt){
      var svg='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+pts.map(function(q){return '<line x1="'+q[0]*100+'" y1="'+q[1]*100+'" x2="'+q[3]*100+'" y2="'+q[4]*100+'"/>';}).join('')+'</svg>';
      var dots=pts.map(function(q){return '<span style="position:absolute;left:'+q[0]*100+'%;top:'+q[1]*100+'%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--acc);border:3px solid #fff;box-shadow:0 0 0 3px rgba(255,90,31,.35)"></span>';}).join('');
      var labs=pts.map(function(q){return '<span class="lab" style="right:'+(100-q[3]*100)+'%;top:'+q[4]*100+'%">'+q[2]+'</span>';}).join('');
      return '<figure class="fig rv"><div class="anno"><img src="'+src(p)+'" alt="'+(alt||cap)+'" loading="lazy" decoding="async">'+svg+dots+labs+'</div><figcaption>'+cap+(page?' · <a href="#book/'+page+'" data-book="'+page+'">الكتاب ص '+page+'</a>':'')+'</figcaption></figure>'; },
    co: function(type,tag,html,cls){ return '<div class="co co-'+type+' rv '+(cls||'')+'"><span class="tag">'+tag+'</span>'+html+'</div>'; },
    def: function(term,text,page){ return H.co('def','مفهوم'+(page?' · ص '+page:''),'<p><span class="dt">'+term+':</span> '+text+'</p>'); },
    imp: function(html){ return H.co('imp','المهم',html); },
    h2: function(s){ return '<h2 class="h2 rv">'+s+'</h2>'; },
    lead: function(s){ return '<p class="lead rv">'+s+'</p>'; },
    kick: function(s){ return '<div class="kick">'+s+'</div>'; },
    tiles: function(items,cls){ return '<div class="tiles rv '+(cls||'')+'">'+items.map(function(t,i){
      return '<div class="tile" style="--c:'+(t.c||'var(--acc)')+'">'+(t.img?'<img src="'+src(t.img)+'" alt="" loading="lazy" class="'+(t.contain?'contain':'')+'">':'')+
      '<div><span class="n">'+(t.n||i+1)+'</span><b>'+t.h+'</b></div>'+(t.p?'<p>'+t.p+'</p>':'')+'</div>'; }).join('')+'</div>'; },
    chain: function(items){ return '<div class="chain rv">'+items.map(function(t){ return '<div><b>'+t[0]+'</b>'+(t[1]?'<span>'+t[1]+'</span>':'')+'</div>'; }).join('')+'</div>'; },
    hrow: function(id,cards,hint){
      return '<div class="hrow-wrap rv"><div class="hrow" id="'+id+'" tabindex="0" aria-label="بطاقات">'+cards.map(function(c,i){
        return '<article class="hcard"><img class="'+(c.contain?'contain':'')+'" src="'+src(c.img)+'" alt="'+(c.alt||c.h)+'" loading="lazy" decoding="async"><div class="b"><h3><span class="no">'+(i+1)+'</span>'+c.h+'</h3>'+c.p+'</div></article>'; }).join('')+
        '</div><div class="hnav"><button type="button" data-row="'+id+'" data-dir="-1" aria-label="السابق">›</button><span class="hint">'+(hint||(cards.length+' بطاقات — اسحب جانبيًا'))+'</span><button type="button" data-row="'+id+'" data-dir="1" aria-label="التالي">‹</button></div></div>'; },
    cmp: function(a,b,la,lb,cap){
      return '<figure class="fig rv" style="background:transparent;box-shadow:none"><div class="cmp" data-cmp><img src="'+src(b)+'" alt="'+lb+'" loading="lazy"><div class="top"><img src="'+src(a)+'" alt="'+la+'" loading="lazy"></div><div class="bar"></div><span class="lb r">'+la+'</span><span class="lb l">'+lb+'</span><input type="range" min="0" max="100" value="50" aria-label="اسحب للمقارنة"></div>'+(cap?'<figcaption style="background:transparent">'+cap+'</figcaption>':'')+'</figure>'; },
    table: function(head,rows){ return '<div class="scx rv"><table class="tbl"><thead><tr>'+head.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></div>'; },
    track: function(id,len,inner,label){ return '<section class="g34-track" id="'+id+'" style="--len:'+len+'" aria-label="'+(label||'')+'"><div class="g34-stage">'+inner+'</div></section>'; },
    ctl: function(){ return '<div class="g34-ctl"><button class="play" type="button" data-play>شغّل</button><input type="range" min="0" max="1000" value="0" data-slider aria-label="التقدّم"></div>'; },
    hint: function(s){ return '<div class="g34-hint">'+(s||'مرّر للأسفل أو اضغط «شغّل»')+'</div>'; }
  };

  /* ---------------- count-up ---------------- */
  function countUp(el){
    var to=parseFloat(el.getAttribute("data-count")), dec=+(el.getAttribute("data-dec")||0);
    var out=function(v){ el.textContent = dec===0 ? (Math.abs(to)>=10000 ? fmtN(v) : String(Math.round(v))) : v.toFixed(dec); };
    if(reduce){ out(to); return; }
    var t0=performance.now(), D=1400;
    (function f(now){ var k=clamp((now-t0)/D,0,1), e=1-Math.pow(1-k,3); out(to*e); if(k<1) requestAnimationFrame(f); })(t0);
  }

  /* ---------------- تأكد من فهمك ---------------- */
  function buildQA(host,items){
    if(!host||!items) return;
    items.forEach(function(it){
      var d=document.createElement("div"); d.className="qa rv";
      d.innerHTML='<button class="qa-h" type="button" aria-expanded="false"><span class="qa-tag">'+it.tag+'</span><span class="qa-q">'+it.q+'</span><span class="qa-plus" aria-hidden="true">+</span></button><div class="qa-p"></div>';
      host.appendChild(d);
      var p=d.querySelector(".qa-p");
      if(it.type==="mcq"){
        var opts=shuffle(it.opts.map(function(t,i){ return {t:t,ok:i===0}; }));
        p.innerHTML='<div class="choices">'+opts.map(function(o,i){ return '<button type="button" data-i="'+i+'">'+o.t+'</button>'; }).join('')+'</div><div class="ans">'+(it.ans||'')+'</div>';
        [].forEach.call(p.querySelectorAll(".choices button"),function(b){ b.onclick=function(){
          var o=opts[+b.getAttribute("data-i")]; b.classList.add(o.ok?"ok":"bad");
          [].forEach.call(p.querySelectorAll(".choices button"),function(x){ if(opts[+x.getAttribute("data-i")].ok) x.classList.add("ok"); });
          if(it.ans) p.querySelector(".ans").classList.add("show");
        }; });
      } else if(it.type==="tf"){
        var items2=shuffle(it.items);
        p.innerHTML='<div class="tf">'+items2.map(function(x,i){ return '<div class="row" data-i="'+i+'"><span class="s">'+(i+1)+'. '+x.s+'</span><button type="button" data-v="1" aria-label="صحيحة">✓</button><button type="button" data-v="0" aria-label="غير صحيحة">✗</button></div><div class="ans" data-a="'+i+'"><strong>'+(x.ok?'صحيحة':'غير صحيحة')+':</strong> '+x.why+'</div>'; }).join('')+'</div>';
        [].forEach.call(p.querySelectorAll(".tf .row"),function(row){
          var i=+row.getAttribute("data-i");
          [].forEach.call(row.querySelectorAll("button"),function(b){ b.onclick=function(){
            var good=(b.getAttribute("data-v")==="1")===items2[i].ok; b.classList.add(good?"ok":"bad");
            if(!good) row.querySelector('button[data-v="'+(items2[i].ok?1:0)+'"]').classList.add("ok");
            p.querySelector('.ans[data-a="'+i+'"]').classList.add("show");
          }; });
        });
      } else if(it.type==="cls"){
        /* تصنيف: items=[[نص, رقم الخيار الصحيح]], opts=[خيارات] */
        var its=shuffle(it.items);
        p.innerHTML=(it.pre||'')+'<div class="cls">'+its.map(function(x,i){ return '<div class="row" data-i="'+i+'"><span class="s">'+x[0]+'</span>'+it.opts.map(function(o,j){ return '<button type="button" data-j="'+j+'">'+o+'</button>'; }).join('')+'</div>'; }).join('')+'</div>'+(it.ans?'<div class="ans">'+it.ans+'</div>':'');
        [].forEach.call(p.querySelectorAll(".cls .row"),function(row){
          var x=its[+row.getAttribute("data-i")];
          [].forEach.call(row.querySelectorAll("button"),function(b){ b.onclick=function(){
            var j=+b.getAttribute("data-j"); b.classList.add(j===x[1]?"ok":"bad");
            row.querySelector('button[data-j="'+x[1]+'"]').classList.add("ok");
            var a=p.querySelector(".ans"); if(a) a.classList.add("show");
          }; });
        });
      } else {
        p.innerHTML=(it.pre||'')+'<button class="rev" type="button" aria-expanded="false">'+(it.btn||'أظهر الإجابة')+'</button><div class="sol">'+it.ans+'</div>';
      }
      d.querySelector(".qa-h").onclick=function(){ var o=d.classList.toggle("open"); this.setAttribute("aria-expanded",o); };
    });
  }
  /* أسئلة الاختيار من data.js (الخيار الأول هو الصحيح) — تُخلط عند العرض */
  function quizFrom(lesson,tag){ return ((lesson&&lesson.quiz)||[]).map(function(q){ return {tag:tag||"اختر الإجابة الصحيحة",type:"mcq",q:q.q,opts:q.o}; }); }

  /* ======================= المحرّكات المتحرّكة ======================= */

  /* (1) جولة كاميرا على خريطة/صورة: تكبير وتحريك ودبابيس وخطوط إرشاد وأسهم متدفقة وطبقات */
  function tourHTML(id,cfg){
    CFG[id]=cfg;
    var worlds=cfg.imgs.map(function(im,i){
      return '<div class="g34-world" data-w="'+i+'" style="width:'+im.w+'px;height:'+im.h+'px;opacity:'+(i?0:1)+'"><img src="'+src(im.src)+'" alt="'+(im.alt||'')+'" decoding="async">'+
        (im.ov||[]).map(function(o){ return '<img class="ov" data-ov="'+o.id+'" src="'+src(o.src)+'" alt="" style="opacity:0">'; }).join('')+
        (im.rects||[]).map(function(r){ return '<div class="rect" data-ov="'+r.id+'" style="left:'+r.x*100+'%;top:'+r.y*100+'%;width:'+r.w*100+'%;height:'+r.h*100+'%;opacity:0;'+(r.style||'')+'"></div>'; }).join('')+'</div>'; }).join('');
    return H.track(id,cfg.len||cfg.stops.length*0.9,
      worlds+'<svg class="g34-svg" aria-hidden="true"></svg><div class="g34-pins"></div>'+
      '<div class="map-key-slot">'+(cfg.legend&&window.GEO_LEGEND?window.GEO_LEGEND.html(cfg.legend):'')+'</div>'+
      '<aside class="g34-panel glass"><div class="g34-pb"><div class="cnt"></div><h3></h3><div class="tx"></div><div class="ph"></div></div><div class="g34-dots">'+cfg.stops.map(function(){return '<i></i>';}).join('')+'</div>'+H.ctl()+'</aside>'+H.hint(cfg.hint),cfg.label);
  }
  function tourInit(stage,cfg){
    var worlds=[].slice.call(stage.querySelectorAll(".g34-world"));
    var svg=stage.querySelector(".g34-svg"), pins=stage.querySelector(".g34-pins"), panel=stage.querySelector(".g34-panel");
    var pb=panel.querySelector(".g34-pb"), dots=[].slice.call(panel.querySelectorAll(".g34-dots i"));
    var W=0,Hh=0,narrow=false,free={x:0,y:0,w:1,h:1},cur=-1,labEls=[];
    var N=cfg.stops.length;
    function setPanel(i){
      var s=cfg.stops[i];
      pb.innerHTML='<div class="anim"><div class="cnt">'+(i+1)+' / '+N+(s.k?' · '+s.k:'')+'</div><h3>'+s.t+'</h3><div class="tx">'+(s.p||'')+'</div>'+(s.photo?'<div class="ph"><img src="'+src(s.photo)+'" alt="" loading="lazy"></div>':'')+'</div>';
      dots.forEach(function(d,j){ d.classList.toggle("on",j===i); });
      pins.innerHTML=(s.pins||[]).map(function(p){ return '<div class="pl">'+p[2]+(p[4]?'<small>'+p[4]+'</small>':'')+'</div>'; }).join('');
      labEls=[].slice.call(pins.children);
      labEls.forEach(function(el){ el._w=el.offsetWidth; el._h=el.offsetHeight; });
    }
    function setLegend(s){
      var id=(s&&s.legend)||cfg.legend||"";
      var slot=stage.querySelector(".map-key-slot"); if(!slot) return;
      if(slot.getAttribute("data-id")===id) return;
      slot.setAttribute("data-id",id);
      slot.innerHTML=(id&&window.GEO_LEGEND)?window.GEO_LEGEND.html(id):"";
    }
    function layout(w,h){
      W=w;Hh=h; narrow = W<760 || W/Hh<1.05;
      stage.classList.toggle("narrow",narrow);
      var hasKey=!!(cfg.legend||(cfg.stops||[]).some(function(s){return s.legend;}));
      if(narrow){ var lh=hasKey?128:0; free={x:6,y:6+lh,w:W-12,h:Math.max(120,Hh*0.53-lh)}; }
      else { var pw=Math.min(410,W*0.36)+30, lh=hasKey?136:0; free={x:14,y:14,w:W-pw-28,h:Hh-28-lh}; }
      if(cur>=0){ var c=cur; cur=-1; setPanel(c); cur=c; }
    }
    function cam(s){ var im=cfg.imgs[s.im||0]; var fit=Math.min(free.w/im.w,free.h/im.h)*0.97; var sc=fit*(s.z||1);
      return {L:free.x+free.w/2-s.x*im.w*sc, T:free.y+free.h/2-s.y*im.h*sc, s:sc, im:im}; }
    function render(tp){
      var pos=N>1?tp*(N-1):0, i=Math.min(N-2,Math.floor(pos)); if(i<0) i=0;
      var k=N>1?pos-i:0, A=cfg.stops[i], B=cfg.stops[Math.min(N-1,i+1)];
      var act=Math.round(pos), dist=Math.abs(pos-act), alpha=1-smooth((dist-0.12)/0.26);
      if(act!==cur){ cur=act; setPanel(act); setLegend(cfg.stops[act]); }
      var ca,ops=worlds.map(function(){return 0;});
      if((A.im||0)===(B.im||0)){
        var e=smooth((k-0.28)/0.44), za=A.z||1, zb=B.z||1;
        var s={im:A.im||0,x:lerp(A.x,B.x,e),y:lerp(A.y,B.y,e),z:Math.exp(lerp(Math.log(za),Math.log(zb),e))};
        ca=cam(s); ops[A.im||0]=1;
        worlds.forEach(function(w,j){ [].forEach.call(w.querySelectorAll("[data-ov]"),function(o){ var id=o.getAttribute("data-ov");
          var va=(A.ov||[]).indexOf(id)>-1?1:0, vb=(B.ov||[]).indexOf(id)>-1?1:0; o.style.opacity=lerp(va,vb,e).toFixed(3); }); });
      } else {
        var first=k<0.5, S=first?A:B; ca=cam(S);
        ops[S.im||0]= first ? 1-smooth((k-0.32)/0.18) : smooth((k-0.5)/0.18);
        worlds.forEach(function(w){ [].forEach.call(w.querySelectorAll("[data-ov]"),function(o){ o.style.opacity=(S.ov||[]).indexOf(o.getAttribute("data-ov"))>-1?1:0; }); });
      }
      worlds.forEach(function(w,j){
        w.style.opacity=ops[j].toFixed(3);
        if(j===(ca.im===cfg.imgs[j]?j:-1)) w.style.transform="translate("+ca.L.toFixed(1)+"px,"+ca.T.toFixed(1)+"px) scale("+ca.s.toFixed(4)+")";
      });
      /* الدبابيس والأسهم للمحطة الحالية */
      var S2=cfg.stops[act], c2=cam(S2);
      var camNow=((A.im||0)===(B.im||0))?ca:c2;
      var P=function(x,y){ return [camNow.L+x*camNow.im.w*camNow.s, camNow.T+y*camNow.im.h*camNow.s]; };
      var out="";
      (S2.arrows||[]).forEach(function(a){
        var pts=[]; for(var q=0;q<a.length-1;q+=2){ if(typeof a[q]==="number") pts.push(P(a[q],a[q+1])); }
        var cls=a[a.length-1]; if(typeof cls!=="string") cls="c-o";
        var d="M"+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1);}).join(" L");
        var p1=pts[pts.length-2],p2=pts[pts.length-1],ang=Math.atan2(p2[1]-p1[1],p2[0]-p1[0]),hs=20;
        var hd="M"+(p2[0]-hs*Math.cos(ang-0.5)).toFixed(1)+","+(p2[1]-hs*Math.sin(ang-0.5)).toFixed(1)+" L"+p2[0].toFixed(1)+","+p2[1].toFixed(1)+" L"+(p2[0]-hs*Math.cos(ang+0.5)).toFixed(1)+","+(p2[1]-hs*Math.sin(ang+0.5)).toFixed(1);
        out+='<g opacity="'+alpha.toFixed(2)+'"><path class="fl '+cls+'" d="'+d+'"/><path class="fh '+cls+'" d="'+hd+'"/></g>';
      });
      (S2.pins||[]).forEach(function(p,j){
        var xy=P(p[0],p[1]), el=labEls[j]; if(!el) return;
        var dir=p[3]||"n", gap=narrow?34:58, w=el._w||80, h=el._h||28;
        var ax=xy[0]+(dir.indexOf("e")>-1?gap:dir.indexOf("w")>-1?-gap:0), ay=xy[1]+(dir.indexOf("n")>-1?-gap:dir.indexOf("s")>-1?gap:0);
        var l=dir.indexOf("e")>-1?ax:dir.indexOf("w")>-1?ax-w:ax-w/2, t=dir.indexOf("n")>-1?ay-h:dir.indexOf("s")>-1?ay:ay-h/2;
        l=clamp(l,4,W-w-4); t=clamp(t,4,(narrow?free.y+free.h:Hh)-h-4);
        var cx=clamp(xy[0],l,l+w), cy=clamp(xy[1],t,t+h);
        el.style.transform="translate("+l.toFixed(1)+"px,"+t.toFixed(1)+"px)"; el.style.opacity=alpha.toFixed(2);
        out+='<g opacity="'+alpha.toFixed(2)+'"><line class="ld" x1="'+xy[0].toFixed(1)+'" y1="'+xy[1].toFixed(1)+'" x2="'+cx.toFixed(1)+'" y2="'+cy.toFixed(1)+'"/><circle class="pr" cx="'+xy[0].toFixed(1)+'" cy="'+xy[1].toFixed(1)+'" r="16"/><circle class="pd" cx="'+xy[0].toFixed(1)+'" cy="'+xy[1].toFixed(1)+'" r="8"/></g>';
      });
      svg.innerHTML=out;
    }
    return {layout:layout,render:render};
  }

  /* (2) مشاهد إطارات نصية متتابعة (كلمات تنقسم، خط زمني...) */
  function framesHTML(id,cfg){
    CFG[id]=cfg;
    return H.track(id,cfg.len||cfg.frames.length*0.85,
      (cfg.bg?'<img class="g34-fbg" src="'+src(cfg.bg)+'" alt="" loading="lazy">':'')+'<div class="g34-fdim"></div>'+
      '<div class="g34-frames">'+cfg.frames.map(function(f){ return '<div class="g34-frame">'+f+'</div>'; }).join('')+'</div>'+
      '<div class="g34-rail"><div class="line"><i></i></div><div class="labs">'+cfg.rail.map(function(r){return '<span>'+r+'</span>';}).join('')+'</div>'+H.ctl()+'</div>',cfg.label);
  }
  function framesInit(stage){
    var fr=[].slice.call(stage.querySelectorAll(".g34-frame")), labs=[].slice.call(stage.querySelectorAll(".g34-rail .labs span")), bar=stage.querySelector(".g34-rail .line i");
    var N=fr.length;
    return {render:function(tp){
      var pos=tp*(N-1);
      fr.forEach(function(f,i){ var d=pos-i, a=1-smooth((Math.abs(d)-0.18)/0.3);
        f.style.opacity=a.toFixed(3); f.style.transform="translateY("+(d<0?1:-1)*(1-a)*30+"px)"; f.style.pointerEvents=a>0.5?"auto":"none"; f.style.visibility=a<0.01?"hidden":"visible"; });
      var act=Math.round(pos); labs.forEach(function(l,i){ l.classList.toggle("on",i===act); });
      bar.style.width=(tp*100).toFixed(1)+"%";
    }};
  }

  /* (3) رسم بياني مناخي متحرك (شهرًا بشهر) */
  function chartInit(stage,cfg){
    var svg=stage.querySelector("svg.cl"), pb=stage.querySelector(".g34-pb"), cur=-2, narrow=false, X,Y,Yr;
    var M=cfg.months, n=M.length, Wv=640, Hv=380, m={l:46,r:46,t:20,b:40};
    function build(){
      svg.innerHTML=""; svg.setAttribute("viewBox","0 0 "+Wv+" "+Hv);
      var x0=m.l, x1=Wv-m.r, y0=Hv-m.b, y1=m.t;
      X=function(i){ return x0+(i+0.5)*(x1-x0)/n; }; Y=function(t){ return y0-(t/50)*(y0-y1); }; Yr=function(r){ return y0-(r/50)*(y0-y1); };
      svgEl("rect",{x:X(cfg.hi[0])-(x1-x0)/n/2,y:y1,width:(cfg.hi[1]-cfg.hi[0]+1)*(x1-x0)/n,height:y0-y1,"class":"hi"},svg);
      [0,10,20,30,40,50].forEach(function(t){ svgEl("line",{x1:x0,x2:x1,y1:Y(t),y2:Y(t),"class":"gr"},svg); var tx=svgEl("text",{x:x0-8,y:Y(t)+5,"text-anchor":"end","class":"tk"},svg); tx.textContent=t; var tr=svgEl("text",{x:x1+8,y:Y(t)+5,"text-anchor":"start","class":"tk"},svg); tr.textContent=t; });
      M.forEach(function(mm,i){ var t=svgEl("text",{x:X(i),y:y0+22,"text-anchor":"middle","class":"tk"},svg); t.textContent=mm.slice(0,3); });
      svgEl("path",{d:"M"+x0+","+y0+" H"+x1,"class":"ax"},svg); svgEl("path",{d:"M"+x0+","+y0+" V"+y1,"class":"ax"},svg); svgEl("path",{d:"M"+x1+","+y0+" V"+y1,"class":"ax"},svg);
      var a=svgEl("text",{x:x0,y:12,"text-anchor":"start","class":"al"},svg); a.textContent="°C";
      var b=svgEl("text",{x:x1,y:12,"text-anchor":"end","class":"al"},svg); b.textContent="mm";
      stage._bars=cfg.rain.map(function(r,i){ return svgEl("rect",{x:X(i)-11,width:22,y:y0,height:0,"class":"rain",rx:3},svg); });
      stage._lmax=svgEl("path",{"class":"tmax",d:""},svg); stage._lmin=svgEl("path",{"class":"tmin",d:""},svg);
      stage._cur=svgEl("line",{"class":"cur",y1:y1,y2:y0,x1:X(0),x2:X(0)},svg);
      stage._dmax=svgEl("circle",{r:6,fill:"#e63b19",stroke:"#fff","stroke-width":2},svg); stage._dmin=svgEl("circle",{r:6,fill:"#2563eb",stroke:"#fff","stroke-width":2},svg);
    }
    function path(arr,u){ var fl=Math.floor(u), d=""; for(var i=0;i<=Math.min(fl,n-1);i++){ d+=(i?" L":"M")+X(i).toFixed(1)+","+Y(arr[i]).toFixed(1); }
      if(fl<n-1 && fl>=0){ var f=u-fl; d+=" L"+lerp(X(fl),X(fl+1),f).toFixed(1)+","+Y(lerp(arr[fl],arr[fl+1],f)).toFixed(1); } return d; }
    build();
    return {layout:function(w,h){ narrow=w<760||w/h<1.05; stage.classList.toggle("narrow",narrow); cur=-2; },
      render:function(tp){
        var u=tp*(n-1), i=Math.round(u);
        stage._lmax.setAttribute("d",path(cfg.tmax,u)); stage._lmin.setAttribute("d",path(cfg.tmin,u));
        stage._bars.forEach(function(b,j){ var g=clamp((u-j+0.6)/0.6,0,1), r=cfg.rain[j]*g; b.setAttribute("y",Yr(r)); b.setAttribute("height",Math.max(0,Yr(0)-Yr(r))); });
        var fl=Math.min(n-1,Math.floor(u)), f=u-fl, nx=Math.min(n-1,fl+1);
        var cx=lerp(X(fl),X(nx),f); stage._cur.setAttribute("x1",cx); stage._cur.setAttribute("x2",cx);
        stage._dmax.setAttribute("cx",cx); stage._dmax.setAttribute("cy",Y(lerp(cfg.tmax[fl],cfg.tmax[nx],f)));
        stage._dmin.setAttribute("cx",cx); stage._dmin.setAttribute("cy",Y(lerp(cfg.tmin[fl],cfg.tmin[nx],f)));
        if(i!==cur){ cur=i;
          var note=cfg.notes.filter(function(nn){ return i>=nn.a && i<=nn.b; })[0];
          pb.innerHTML='<div class="anim"><div class="cnt">الشهر '+(i+1)+' من 12</div><h3>'+M[i]+'</h3>'+
            '<div class="tx"><div style="display:flex;gap:10px;flex-wrap:wrap;margin:4px 0 6px"><span class="glass" style="padding:2px 12px;border-radius:12px">العظمى <b class="ltr">'+cfg.tmax[i]+'°C</b></span><span class="glass" style="padding:2px 12px;border-radius:12px">الصغرى <b class="ltr">'+cfg.tmin[i]+'°C</b></span><span class="glass" style="padding:2px 12px;border-radius:12px">المطر <b class="ltr">'+cfg.rain[i]+' mm</b></span></div>'+(note?note.h:'')+'</div></div>';
        }
      }};
  }

  /* (4) أعمدة السكان (تعداد بعد تعداد) */
  function popInit(stage,cfg){
    var cols=[].slice.call(stage.querySelectorAll(".g34-pop .col")), pb=stage.querySelector(".g34-pb"), cur=-1, max=cfg.max;
    return {layout:function(w,h){ var nr=w<760||w/h<1.05; stage.classList.toggle("narrow",nr); },
      render:function(tp){
        var N=cfg.bars.length, seg=1/(N+1);
        cfg.bars.forEach(function(b,i){ var g=smooth((tp-i*seg)/(seg*0.8)), c=cols[i];
          var segs=c.querySelectorAll(".seg"), tot=0;
          b.parts.forEach(function(p,j){ var hgt=(p.v/max)*100*g; segs[j].style.height=hgt.toFixed(2)+"%"; tot+=p.v*g; });
          c.querySelector(".bar").style.height=((b.total/max)*100*g).toFixed(2)+"%";
          c.querySelector(".val").textContent=g>0.01?fmtN(b.total*g):"";
          c.style.opacity=g>0.01?1:0.25;
        });
        var st=Math.min(cfg.notes.length-1,Math.floor(tp*cfg.notes.length*0.999));
        if(st!==cur){ cur=st; pb.innerHTML='<div class="anim">'+cfg.notes[st]+'</div>'; }
      }};
  }

  /* (5) الكثافة السكانية: نقاط داخل مساحة متساوية */
  function densInit(stage,cfg){
    var pns=[].slice.call(stage.querySelectorAll(".g34-dens .pn")), pb=stage.querySelector(".g34-pb"), cur=-1;
    var seed=7; function rnd(){ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }
    pns.forEach(function(pn,j){ var sq=pn.querySelector(".sq"), nmax=cfg.panels[j].dots, h="";
      for(var i=0;i<nmax;i++){ h+='<i style="left:'+(4+rnd()*92).toFixed(1)+'%;top:'+(4+rnd()*92).toFixed(1)+'%"></i>'; } sq.innerHTML=h; pn._dots=[].slice.call(sq.children); });
    return {layout:function(w,h){ var nr=w<760||w/h<1.05; stage.classList.toggle("narrow",nr); },
      render:function(tp){
        var g=smooth(tp/0.7);
        pns.forEach(function(pn,j){ var c=cfg.panels[j], k=Math.round(c.dots*g);
          pn._dots.forEach(function(d,i){ d.style.opacity=i<k?1:0; });
          pn.querySelector(".rd b").textContent=fmtN(c.pop*g/c.area);
          pn.querySelector(".rd .pp").textContent=fmtN(c.pop*g);
        });
        var st=Math.min(cfg.notes.length-1,Math.floor(tp*cfg.notes.length*0.999));
        if(st!==cur){ cur=st; pb.innerHTML='<div class="anim">'+cfg.notes[st]+'</div>'; }
      }};
  }
  function sidePanel(){ return '<aside class="g34-panel glass"><div class="g34-pb"></div>'+H.ctl()+'</aside>'; }

  var ENGINES={tour:tourInit,frames:framesInit,chart:chartInit,pop:popInit,dens:densInit};

  /* ======================= (6) مجسّم الخريطة ثلاثي الأبعاد: طبقات + نقاط نابضة + بطاقات بيانات ======================= */
  /* cfg: {tex,w,h, bg, layers:[{id,label,c,src|svg|blobs}], spots:[{id,x,y,l,h,tx}], cards:[{id,x,y,t,type:'bar'|'pie'|'line',v:[],lb:[],c:[],u}], steps:[{cam:[rx,rz,s,dx,dy],lift:{id:z},cards:[],hot:[],cnt,h,tx}]} */
  function miniChart(c){
    var cols=c.c||["#ff5a1f","#2563eb","#2fd27a","#f5b301","#8b5cf6"], v=c.v, mx=c.max||Math.max.apply(null,v), s="";
    if(c.type==="pie"){
      var tot=v.reduce(function(a,b){return a+b;},0), acc=0, st=v.map(function(x,i){ var a0=acc/tot*360; acc+=x; return cols[i%cols.length]+" "+a0.toFixed(1)+"deg "+(acc/tot*360).toFixed(1)+"deg"; }).join(",");
      s='<div class="g34d-pie" style="background:conic-gradient('+st+')"></div><ul class="g34d-lg">'+v.map(function(x,i){ return '<li><i style="background:'+cols[i%cols.length]+'"></i>'+c.lb[i]+' <b class="ltr">'+(c.fmt?c.fmt[i]:Math.round(x/tot*100)+'%')+'</b></li>'; }).join('')+'</ul>';
    } else if(c.type==="num"){
      s='<div class="g34d-num"><b class="ltr">'+c.v[0]+'</b>'+(c.lb?'<span>'+c.lb[0]+'</span>':'')+'</div>';
    } else if(c.type==="line"){
      var n=v.length, P=v.map(function(x,i){ return (6+i*(108/(n-1))).toFixed(1)+","+(52-(x-(c.min||0))/(mx-(c.min||0))*44).toFixed(1); });
      s='<svg viewBox="0 0 120 64" class="g34d-ln"><polyline points="'+P.join(" ")+'" fill="none" stroke="'+cols[0]+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1"/>'+
        (c.lb||[]).map(function(l,i){ return l?'<text x="'+(6+i*(108/(n-1))).toFixed(1)+'" y="63" text-anchor="middle">'+l+'</text>':''; }).join('')+'</svg>';
    } else {
      s='<div class="g34d-bars">'+v.map(function(x,i){ return '<div><b class="ltr">'+(c.fmt?c.fmt[i]:x)+'</b><i style="--h:'+(x/mx*100).toFixed(1)+'%;background:'+cols[i%cols.length]+'"></i><span>'+c.lb[i]+'</span></div>'; }).join('')+'</div>';
    }
    return '<div class="g34d-cb"><div class="t">'+c.t+'</div>'+s+(c.u?'<div class="u">'+c.u+'</div>':'')+'</div>';
  }
  function dioHTML(id,cfg){
    CFG[id]=cfg;
    var WW=1000, HH=Math.round(1000*cfg.h/cfg.w);
    var lay=(cfg.layers||[]).map(function(l){
      var inner=l.src?'<img src="'+src(l.src)+'" alt="" decoding="async">':
        l.svg?'<svg viewBox="0 0 '+cfg.w+' '+cfg.h+'" preserveAspectRatio="none">'+l.svg+'</svg>':
        l.blobs?'<div class="blobs" style="background:'+l.blobs.map(function(b){ return 'radial-gradient(circle at '+b[0]*100+'% '+b[1]*100+'%,'+b[3]+' 0,transparent '+b[2]*100+'%)'; }).join(',')+'"></div>':'';
      return '<div class="g34d-layer" data-l="'+l.id+'" style="--lc:'+(l.c||'#fff')+'">'+inner+'</div>';
    }).join('');
    var labs=(cfg.layers||[]).filter(function(l){return l.label;}).map(function(l,li){ return '<div class="g34d-bb g34d-ltag" data-lt="'+l.id+'" style="left:'+(l.tx||(20+li*26))+'%;top:99%;--lc:'+(l.c||'#fff')+'"><span>'+l.label+'</span></div>'; }).join('');
    var spots=(cfg.spots||[]).map(function(p){ return '<div class="g34d-spot" data-s="'+p.id+'" style="left:'+p.x*100+'%;top:'+p.y*100+'%"><i class="rg"></i><i class="rg r2"></i></div>'+
      '<div class="g34d-bb g34d-pinw" data-sp="'+p.id+'" style="left:'+p.x*100+'%;top:'+p.y*100+'%"><button type="button" class="g34d-pin'+(p.d?' '+p.d:'')+'" data-pin="'+p.id+'" aria-label="'+p.l+'"><span>'+p.l+'</span><i></i></button></div>'; }).join('');
    var cards=(cfg.cards||[]).map(function(c){ return '<div class="g34d-bb g34d-card" data-c="'+c.id+'" style="left:'+c.x*100+'%;top:'+c.y*100+'%">'+miniChart(c)+'</div>'; }).join('');
    return H.track(id,cfg.len||cfg.steps.length*0.9,
      '<div class="g34-dio" style="'+(cfg.bg?'background:'+cfg.bg:'')+'"><div class="g34d-cam"><div class="g34d-world" style="width:'+WW+'px;height:'+HH+'px">'+
        '<div class="g34d-shadow"></div><div class="g34d-slab f"></div><div class="g34d-slab r"></div><div class="g34d-slab l"></div><div class="g34d-slab b"></div>'+
        '<img class="g34d-top" src="'+src(cfg.tex)+'" alt="'+(cfg.alt||'')+'" decoding="async">'+lay+spots+labs+cards+
      '</div></div><div class="g34d-lead"></div><div class="g34d-info" role="dialog" aria-live="polite"><button type="button" class="x" aria-label="إغلاق">×</button><div class="b"></div></div></div>'+
      '<div class="map-key-slot">'+(cfg.legend&&window.GEO_LEGEND?window.GEO_LEGEND.html(cfg.legend):'')+'</div>'+
      '<aside class="g34-panel glass"><div class="g34-pb"><div class="cnt"></div><h3></h3><div class="tx"></div></div><div class="g34-dots">'+cfg.steps.map(function(){return '<i></i>';}).join('')+'</div>'+H.ctl()+'</aside>'+
      H.hint(cfg.hint||'مرّر أو اضغط «شغّل» · المس النقاط النابضة'),cfg.label);
  }
  function dioInit(stage,cfg){
    var world=stage.querySelector(".g34d-world"), cam=stage.querySelector(".g34d-cam"), dio=stage.querySelector(".g34-dio");
    var panel=stage.querySelector(".g34-panel"), pb=panel.querySelector(".g34-pb"), dots=[].slice.call(panel.querySelectorAll(".g34-dots i"));
    var info=stage.querySelector(".g34d-info"), lead=stage.querySelector(".g34d-lead");
    var bbs=[].slice.call(stage.querySelectorAll(".g34d-bb")), layers={}, cards={}, pins={}, rings={};
    [].slice.call(stage.querySelectorAll(".g34d-layer")).forEach(function(e){ layers[e.getAttribute("data-l")]=e; });
    [].slice.call(stage.querySelectorAll(".g34d-card")).forEach(function(e){ cards[e.getAttribute("data-c")]=e; });
    [].slice.call(stage.querySelectorAll(".g34d-pinw")).forEach(function(e){ pins[e.getAttribute("data-sp")]=e; });
    [].slice.call(stage.querySelectorAll(".g34d-spot")).forEach(function(e){ rings[e.getAttribute("data-s")]=e; });
    var ltags={}; [].slice.call(stage.querySelectorAll(".g34d-ltag")).forEach(function(e){ ltags[e.getAttribute("data-lt")]=e; });
    var WW=1000, HH=Math.round(1000*cfg.h/cfg.w), W=0,Hh=0,narrow=false,fit=1,cx=0,cy=0,cur=-1,open=null,lastCam=null;
    var N=cfg.steps.length, CZ=[56,-36,1,0,0];
    function camOf(s){ var c=s.cam||CZ; return [c[0]==null?56:c[0],c[1]==null?-36:c[1],c[2]||1,c[3]||0,c[4]||0]; }
    function layout(w,h){
      W=w;Hh=h; narrow = W<760 || W/Hh<1.05; stage.classList.toggle("narrow",narrow);
      var pr=panel.getBoundingClientRect(), fw, fh;
      if(narrow){ fw=W; fh=Hh*0.56; cx=W/2; cy=fh*0.58; } else { fw=W-Math.min(430,W*0.37)-30; fh=Hh; cx=fw/2+10; cy=Hh*0.54; }
      fit=Math.min(fw/WW,fh/HH)*(narrow?0.8:0.68);
      cur=-1; lastCam=null;
    }
    function setStep(i){
      var s=cfg.steps[i];
      pb.innerHTML='<div class="anim"><div class="cnt">'+(s.cnt||((i+1)+" / "+N))+'</div><h3>'+(s.h||'')+'</h3><div class="tx">'+(s.tx||'')+'</div></div>';
      dots.forEach(function(d,k){ d.classList.toggle("on",k===i); });
      Object.keys(cards).forEach(function(k){ cards[k].classList.toggle("on",(s.cards||[]).indexOf(k)>=0); });
      var hot=s.hot; Object.keys(pins).forEach(function(k){ var a=!hot||hot.indexOf(k)>=0; pins[k].classList.toggle("dim",!a); rings[k].classList.toggle("dim",!a); });
      if(open && hot && hot.indexOf(open)<0) closeInfo();
    }
    function bbT(z,rx,rz,inv){ return "translate(-50%,-100%) translateZ("+z.toFixed(1)+"px) rotateZ("+(-rz).toFixed(2)+"deg) rotateX("+(-rx).toFixed(2)+"deg) scale("+inv.toFixed(3)+")"; }
    function render(tp){
      var pos=tp*(N-1), i=Math.min(N-2,Math.floor(pos)), f=smooth(pos-i); if(N===1){ i=0; f=0; }
      var a=camOf(cfg.steps[i]), b=camOf(cfg.steps[Math.min(N-1,i+1)]), c=a.map(function(v,k){ return v+(b[k]-v)*f; });
      var rx=c[0], rz=c[1], sc=fit*c[2];
      world.style.transform="translate("+(cx-WW/2+c[3]*fit*WW).toFixed(1)+"px,"+(cy-HH/2+c[4]*fit*HH).toFixed(1)+"px) scale("+sc.toFixed(4)+") rotateX("+rx.toFixed(2)+"deg) rotateZ("+rz.toFixed(2)+"deg)";
      var inv=Math.min(3,Math.max(0.8,(narrow?0.62:1.05*Math.max(1,W/1440))/sc));
      var la=cfg.steps[i].lift||{}, lb=cfg.steps[Math.min(N-1,i+1)].lift||{}, lz={}, lo={};
      Object.keys(layers).forEach(function(k){
        var za=la[k], zb=lb[k], oa=za==null?0:1, ob=zb==null?0:1, z=(za||0)+((zb||0)-(za||0))*f, o=oa+(ob-oa)*f; lz[k]=z; lo[k]=o;
        layers[k].style.transform="translateZ("+z.toFixed(1)+"px)"; layers[k].style.opacity=o.toFixed(3); layers[k].style.visibility=o<0.01?"hidden":"visible";
        var t=ltags[k]; if(t){ var to=o*clamp((z-25)/35,0,1); t.style.opacity=to.toFixed(3); t.style.visibility=to<0.01?"hidden":"visible"; t._z=z; }
      });
      var mz=0; Object.keys(lz).forEach(function(k){ if(lo[k]>0.5&&lz[k]>mz) mz=lz[k]; }); /* merge: الدبابيس فوق أعلى طبقة مرفوعة حتى لا تغطي خطوطُ الطبقات أسماءَها */
      bbs.forEach(function(e){ var z=e._z!=null?e._z+4:(e.classList.contains("g34d-card")?Math.max(90,mz+20):(e.classList.contains("g34d-pinw")?mz+6:6)); e.style.transform=bbT(z,rx,rz,inv); });
      var st=Math.round(pos); if(st!==cur){ cur=st; setStep(st); }
      if(open) placeInfo();
    }
    /* بطاقة المعلومات وخط الإرشاد (2D) */
    function placeInfo(){
      var pe=pins[open]; if(!pe) return; var dot=pe.querySelector(".g34d-pin i"), r=dot.getBoundingClientRect(), sr=stage.getBoundingClientRect();
      var px=r.left+r.width/2-sr.left, py=r.top+r.height/2-sr.top;
      var iw=info.offsetWidth, ih=info.offsetHeight, pr=narrow?null:panel.getBoundingClientRect();
      var maxX=narrow?W-8:Math.min(W-8,pr.left-sr.left-10), maxY=narrow?Hh*0.56:Hh-8;
      var x=px-iw-70, y=py-ih-40; if(x<8) x=px+70; x=clamp(x,8,maxX-iw); if(y<8) y=py+40; y=clamp(y,8,maxY-ih);
      info.style.left=x+"px"; info.style.top=y+"px";
      var tx=clamp(px,x,x+iw), ty=clamp(py,y,y+ih); if(tx>x&&tx<x+iw&&ty>y&&ty<y+ih){ tx=x; }
      var dx=tx-px, dy=ty-py, L=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI;
      lead.style.left=px+"px"; lead.style.top=py+"px"; lead.style.width=L.toFixed(1)+"px"; lead.style.transform="rotate("+ang.toFixed(2)+"deg)";
    }
    function openInfo(id){
      var p=(cfg.spots||[]).filter(function(s){return s.id===id;})[0]; if(!p) return;
      open=id; info.querySelector(".b").innerHTML='<h4>'+(p.h||p.l)+'</h4><p>'+(p.tx||'')+'</p>';
      info.classList.remove("on"); lead.classList.remove("on"); void info.offsetWidth; placeInfo(); info.classList.add("on"); lead.classList.add("on");
      Object.keys(pins).forEach(function(k){ pins[k].classList.toggle("sel",k===id); });
    }
    function closeInfo(){ open=null; info.classList.remove("on"); lead.classList.remove("on"); Object.keys(pins).forEach(function(k){ pins[k].classList.remove("sel"); }); }
    dio.addEventListener("click",function(e){
      var p=e.target.closest("[data-pin]"); if(p){ var id=p.getAttribute("data-pin"); if(open===id) closeInfo(); else openInfo(id); return; }
      if(e.target.closest(".x")||!e.target.closest(".g34d-info")) closeInfo();
    });
    return {layout:layout,render:render};
  }
  ENGINES.dio=dioInit;
  H.dio=dioHTML;

  /* ---------------- أجزاء مشتركة للصفحة ---------------- */
  var UNIT_N={3:"الوحدة الثالثة",4:"الوحدة الرابعة"};
  H.hero=function(o,L){
    var id=L.id||o.id, unit=+String(id).charAt(0), pg=L.pages||o.pages||[0,0];
    return '<section class="hero"><img class="bg" src="'+src(LI+"l"+id+".jpg")+'" alt="" decoding="async">'+
      '<div class="in"><div class="meta"><span class="pill u">'+UNIT_N[unit]+'</span><span class="pill">'+(L.n||"")+'</span><a class="pill" href="#book/'+pg[0]+'" data-book="'+pg[0]+'">الكتاب ص '+pg[0]+' – '+pg[1]+'</a></div>'+
      '<h1>'+o.title+'</h1><p class="full">'+(L.title||"")+'</p><p class="sub">'+o.sub+'</p>'+
      '<div class="hero-row"><div class="glass learn"><h3>ماذا ستتعلم؟</h3><ul>'+((L.learn&&L.learn.length?L.learn:o.learn)||[]).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>'+
      '<div class="chips">'+o.chips.map(function(c){ return '<div class="glass chip"><span class="n"><b data-count="'+c.n+'" data-dec="'+(c.dec||0)+'">0</b><em>'+(c.u||'')+'</em></span><span class="l">'+c.l+'</span></div>'; }).join('')+'</div></div>'+
      '<button class="cta" type="button" data-go="next">ابدأ الدرس ↓</button>'+
      '<div class="tabsx"><a href="#lesson/'+id+'/pages">صفحات الكتاب</a><a href="#lesson/'+id+'/terms">المصطلحات</a><a href="#lesson/'+id+'/test">اختبر نفسك</a><a href="#sheet/'+id+'">ورقة العمل</a></div>'+
      '</div></section>'; };
  H.witness=function(o){
    return '<section class="band band-imm"><img class="bg" src="'+src(o.bg)+'" alt="" loading="lazy"><div class="in cols"><div>'+
      '<div class="kick">شاهد من دولة الكويت · ص '+o.page+'</div><h2 class="h2 rv">'+o.title+'</h2><p class="lead rv"><b>'+o.q+'</b></p><div class="rv">'+o.body+'</div>'+
      H.co("ex","ماذا نتعلم من هذا الشاهد؟",'<p>'+o.lesson+'</p>')+'</div><div>'+(o.side||'')+'</div></div></section>'; };
  H.end=function(L,kick){
    var pg=L.pages||[0,0];
    return '<section class="band band-cream g34-end"><div class="in"><div class="kick">'+(kick||"أنت الجغرافي")+'</div>'+
      '<h2 class="h2 rv">تأكد من <span class="acc">فهمك</span></h2><p class="lead rv">اضغط <b>+</b> لفتح السؤال، ثم اختر إجابتك أو اكشف الحل. الأسئلة من بنك الأسئلة الرسمي 2026-2027 المرتبطة بصفحات الدرس، والخيارات تُخلط في كل مرة.</p>'+
      '<div class="g34-qa"></div>'+
      '<div class="endnav"><a href="#book/'+pg[0]+'" data-book="'+pg[0]+'">صفحات الدرس في الكتاب (ص '+pg[0]+' – '+pg[1]+')</a><a href="#sheet/'+L.id+'">ورقة العمل</a><a href="#lesson/'+L.id+'/test">اختبر نفسك</a><button type="button" class="pri" data-next>الدرس التالي ←</button></div>'+
      '<p class="credit">إعداد: أ. بروج م. شعيب · مديرة المدرسة: أ. شريفة الصقر<span class="credit-supervision" hidden></span></p></div></section>'; };
  /* إحداثيات الخريطة الأساسية (map_base 1600×1191) من خطوط الطول ودوائر العرض */
  function KB(lat,lon){ return [(347+(lon-47)*640)/1600,(146+(30-lat)*663)/1191]; }
  function P(xy,label,dir,sub){ return [xy[0],xy[1],label,dir||"n",sub||""]; }
  /* إحداثيات شكل (19) بالنِّسب من قراءة الخريطة */
  function F19(x,y){ return [x/1024,y/763]; }
  var IMG={
    base:{src:A+"map_base.jpg",w:1600,h:1191,alt:"خريطة دولة الكويت",ov:[{id:"iq",src:A+"ov_iraq.png"},{id:"sa",src:A+"ov_saudi.png"},{id:"coast",src:A+"ov_coast.png"},{id:"sea12",src:A+"ov_sea12.png"}]},
    fig19:{src:A+"map_fig19.jpg",w:1663,h:1239,alt:"شكل (19) المظاهر والأشكال التضاريسية في دولة الكويت"},
    fig12:{src:FG+"f083-076.jpg",w:960,h:877,alt:"شكل (12) حدود دولة الكويت السياسية والمنافذ البرية"},
    fig17:{src:FG+"f094-085.jpg",w:960,h:720,alt:"شكل (17) موقع دولة الكويت بالنسبة لقارة آسيا"},
    fig16:{src:FG+"f094-084.jpg",w:960,h:715,alt:"شكل (16) الموقع الفلكي لدولة الكويت"},
    winds:{src:A+"winds_map.jpg",w:1051,h:945,alt:"شكل (23) اتجاهات الرياح السائدة التي تهب على دولة الكويت"},
    l33:{src:LI+"l3-3.jpg",w:1280,h:720,alt:"جبال وسهول ووديان وصحراء وساحل"},
    steps:{src:A+"steps_tools.jpg",w:1928,h:816,alt:"خطوات وأدوات الجغرافي"}
  };

  /* ======================= [3-1] مدخل إلى علم الجغرافيا (ص 68–71) ======================= */
  DEFS["3-1"]={
    html:function(H,L){ return H.hero({title:'علم <span class="acc">الجغرافيا</span>',sub:'لماذا تتركز المدن في أماكن معينة؟ ولماذا تختلف البيئات من منطقة إلى أخرى؟ هنا تبدأ رحلتك مع العلم الذي يجيب عن هذه الأسئلة.',
        chips:[{n:2,l:"مقطعان يونانيان: جيو + غرافيا"},{n:5,l:"مجالات تتجلى فيها أهمية الجغرافيا"},{n:4,l:"خطوات يتبعها الجغرافي"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("تمهيد · ص 68")+H.h2('أسئلة <span class="acc">رافقت الإنسان</span> منذ القدم')+
        H.lead('عندما تنظر إلى العالم من حولك تُثار في ذهنك أسئلة كثيرة. كان الإنسان قديمًا <b>يراقب</b> ما يحيط به من ظواهر طبيعية، <b>ويتعرّف</b> إلى الطرق والمسالك، <b>ويحدّد</b> مواقع الموارد والمياه، ومع تراكم المعرفة ظهر علم يدرس هذه الظواهر وأثرها في الإنسان: <mark>علم الجغرافيا</mark>.')+
        H.tiles([{h:"لماذا تتركز المدن في أماكن معينة؟",c:"#1f6f8b"},{h:"لماذا تختلف البيئات من منطقة إلى أخرى؟",c:"#2f9a5b"},{h:"كيف يتكيف الناس مع الأماكن التي يعيشون فيها؟",c:"#d99a06"},{h:"لماذا تزدهر بعض المناطق اقتصاديًا أكثر من غيرها؟",c:"#e63b19"}])+
      '</div></section>'+
      framesHTML("g31-word",{bg:LI+"l3-1.jpg",label:"أصل كلمة الجغرافيا",rail:["الكلمة","المقطعان","المعنى اللغوي","المفهوم الحديث","طبيعية وبشرية"],frames:[
        '<p class="kick">أولًا: علم الجغرافيا</p><p class="big">من أين جاءت كلمة <span class="acc">«الجغرافيا»</span>؟</p><p>يعود أصلها إلى <b>اللغة اليونانية</b>. مرّر للأسفل وشاهد الكلمة وهي تنقسم.</p>',
        '<div class="split"><span class="a">Geo</span><span class="b">graphia</span></div><div class="row"><div class="glass"><b>جيو (Geo)</b><span>وتعني الأرض</span></div><div class="glass"><b>غرافيا (Graphia)</b><span>وتعني الوصف أو الكتابة</span></div></div>',
        '<p class="kick">المعنى اللغوي</p><p class="big">علم <span class="acc">وصف الأرض</span></p><p>ومع تقدّم المعرفة العلمية لم يعد علم الجغرافيا يقتصر على وصف سطح الأرض وما عليها، بل اتّسع مجاله وتطورت موضوعاته وأصبحت أكثر شمولًا.</p>',
        '<p class="kick">المفهوم الحديث</p><h3>العلم الذي يدرس <span class="acc">سطح الأرض</span> وما يوجد عليها من مظاهر طبيعية وبشرية، ويبحث في <span class="acc">توزيعها</span> و<span class="acc">تفسير العلاقات</span> المتبادلة بينها و<span class="acc">أثرها</span> في حياة الإنسان.</h3>',
        '<div class="row"><div class="glass"><b>مظاهر طبيعية</b><span>تضاريس · مياه · مناخ · نبات</span></div><div class="glass"><b>مظاهر بشرية</b><span>مدن · سكان · أنشطة اقتصادية</span></div><div class="glass"><b>والجغرافي يسأل</b><span>أين توجد؟ لماذا هنا؟ ما العلاقة بينها؟ وما أثرها في الإنسان؟</span></div></div>'
      ]})+
      '<section class="band band-cream"><div class="in">'+
        H.def("علم الجغرافيا","العلم الذي يدرس سطح الأرض وما يوجد عليها من مظاهر طبيعية (تضاريس ومياه ومناخ ونبات) وبشرية (مدن وسكان وأنشطة اقتصادية)، ويبحث في توزيعها وتفسير العلاقات المتبادلة بينها وأثرها في حياة الإنسان.",68)+
        H.kick("ثانيًا · ص 69")+H.h2('أهمية علم <span class="acc">الجغرافيا</span>')+
        H.lead('يؤدي علم الجغرافيا دورًا مهمًا في <mark>فهم العالم من حولنا</mark>، وتتجلى أهميته في مجالات كثيرة أبرزها خمسة:')+
      '</div></section>'+
      '<section class="band band-dark" style="padding-top:20px"><div class="in">'+H.hrow("g31-imp",[
        {img:A+"impg1.jpg",contain:1,h:"فهم خصائص الموقع",p:"<p>من خلال التعرف إلى <b>الخصائص الطبيعية والبشرية</b> للمكان.</p>"},
        {img:A+"impg2.jpg",contain:1,h:"معرفة حدود الدولة",p:"<p>للمحافظة على <b>أمنها وسيادتها</b>.</p>"},
        {img:A+"impg3.jpg",contain:1,h:"فهم وتفسير أثر مظاهر السطح والمناخ",p:"<p>في <b>حياة الإنسان</b>.</p>"},
        {img:A+"impg4.jpg",contain:1,h:"فهم أسباب توزيع السكان",p:"<p>لتوفير <b>الخدمات المناسبة</b> لهم، ودعم <b>خطط التنمية</b>.</p>"},
        {img:A+"impg5.jpg",contain:1,h:"المساعدة على تخطيط المدن",p:"<p>من خلال تحديد مواقع <b>المشروعات والطرق والمدن</b>.</p>"}
      ],"5 مجالات — اسحب جانبيًا")+'</div></section>'+
      '<section class="band band-sand"><div class="in"><div class="cols"><div>'+H.kick("ثالثًا · ص 69")+H.h2('نظرة الجغرافي <span class="acc">إلى المكان</span>')+
        H.lead('ينظر الناس إلى المكان بطرق مختلفة وفقًا لاهتماماتهم، <b>أما الجغرافي</b> فيدرسه <mark>دراسة علمية</mark> لفهم طبيعة المكان وتفسير الظواهر المرتبطة به.')+
        H.def("المكان","جزء من سطح الأرض يتميز بخصائص طبيعية وبشرية تجعله مختلفًا عن غيره من الأماكن (دولة أو مدينة أو قرية أو جزيرة أو منطقة صحراوية أو ساحلية).",69)+
        '</div>'+H.fig(A+"q_place.jpg","الجغرافي يتعامل مع المكان بوصفه وحدة متكاملة ويطرح عليه الأسئلة","الجغرافي وأسئلته",69,"contain")+'</div>'+
        '<p class="lead rv" style="margin-top:20px">يطرح الجغرافي على المكان <b>أربعة أسئلة</b> متسلسلة:</p>'+
        H.chain([["1. ما الذي يميز هذا المكان؟",""],["2. لماذا ظهرت هذه الخصائص هنا؟",""],["3. ما العوامل التي أثرت في هذا المكان؟",""],["4. كيف أثرت هذه الخصائص في حياة الإنسان؟",""]])+
        H.imp('<p>بالإجابة عن هذه الأسئلة يتمكن الجغرافي من <b>تفسير الظواهر الجغرافية</b> وفهم العلاقات بينها، مما يساعد على تفسير <b>أوجه التشابه والاختلاف</b> بين الأماكن.</p>')+
      '</div></section>'+
      tourHTML("g31-steps",{imgs:[IMG.steps],label:"خطوات وأدوات الجغرافي",stops:[
        {x:.5,y:.5,z:1,t:"خطوات وأدوات الجغرافي",p:"يعتمد الجغرافي في دراسة الظواهر الطبيعية والبشرية على <b>أربع خطوات</b> متتابعة، ويستعين بـ<b>خمس أدوات</b>. تابع الجولة."},
        {x:.69,y:.3,z:2.1,k:"الخطوة 1",t:"الملاحظة",p:"يبدأ الجغرافي بمشاهدة المكان وظواهره بدقة.",pins:[[.69,.27,"الملاحظة","s"]]},
        {x:.5,y:.3,z:2.1,k:"الخطوة 2",t:"جمع المعلومات",p:"يجمع المعلومات من <b>مصادر متعددة</b>، ولا يكتفي بالمشاهدة.",pins:[[.5,.27,"جمع المعلومات","s"]]},
        {x:.32,y:.3,z:2.1,k:"الخطوة 3",t:"التحليل",p:"يحلل خصائص المكان والعوامل المؤثرة فيه.",pins:[[.32,.27,"التحليل","s"]]},
        {x:.11,y:.3,z:2.1,k:"الخطوة 4",t:"فهم الظواهر الطبيعية والبشرية",p:"يفسّر العلاقات التي تربط الظواهر بعضها ببعض.",pins:[[.11,.27,"فهم الظواهر","s"]]},
        {x:.45,y:.76,z:1.6,k:"الأدوات",t:"أدوات الجغرافي",p:"<ul><li>الخرائط</li><li>الصور</li><li>الجداول الإحصائية</li><li>الرسوم البيانية</li><li>نظم المعلومات الجغرافية (GIS)</li></ul>",pins:[[.73,.8,"الخرائط","n"],[.58,.8,"الصور","n"],[.44,.8,"الجداول الإحصائية","s"],[.3,.8,"الرسوم البيانية","n"],[.15,.8,"نظم المعلومات الجغرافية","s"]]}
      ]})+
      H.witness({bg:LI+"l4-1.jpg",page:70,title:'لماذا تختلف <span class="acc">مناطق الكويت</span>؟',q:"هل سبق أن نظرت إلى خريطة دولة الكويت وتساءلت: لماذا تختلف بعض مناطقها عن بعض في طبيعتها واستخداماتها؟",
        body:'<p>في دولة الكويت <mark>مناطق ساحلية وأخرى صحراوية</mark>، وتتنوع استخدامات الأراضي بين <b>سكنية وصناعية وزراعية</b>، وتختلف الأنشطة البشرية من مكان إلى آخر.</p><p>والجغرافي لا يكتفي بمشاهدة المكان أو معرفة موقعه، بل <b>يجمع المعلومات</b> من مصادر متعددة، <b>ويحلل</b> خصائصه والعوامل المؤثرة فيه، ثم <b>يفسّر</b> العلاقات بين الظواهر.</p>',
        lesson:"أن الجغرافيا ليست مجرد دراسة للخرائط أو معرفة أسماء الأماكن، بل علم يساعد على فهم خصائص الأماكن المختلفة وتفسير أسبابها والعوامل المؤثرة فيها من خلال الملاحظة وجمع المعلومات وتحليلها.",
        side:H.fig(A+"steps_tools.jpg","خطوات وأدوات الجغرافي في دراسة الظواهر","",70,"contain")})+
      H.end(L); },
    scenes:[{id:"g31-word",type:"frames"},{id:"g31-steps",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 71",q:"فسّر هذه العبارة: «تتجلى أهمية علم الجغرافيا في العديد من المجالات التي تؤدي دورًا مهمًا في فهم العالم من حولنا».",ans:"<ul><li>فهم خصائص الموقع من خلال التعرف إلى الخصائص الطبيعية والبشرية للمكان.</li><li>معرفة حدود الدولة للمحافظة على أمنها وسيادتها.</li><li>فهم وتفسير أثر مظاهر السطح والمناخ في حياة الإنسان.</li><li>فهم أسباب توزيع السكان لتوفير الخدمات المناسبة لهم ودعم خطط التنمية.</li><li>المساعدة على تخطيط المدن بتحديد مواقع المشروعات والطرق والمدن.</li></ul>"},
      {tag:"نشاط (2) · ص 71",q:"هل يمكن للجغرافي دراسة منطقة ما دون استخدام الخرائط أو الصور؟ ولماذا؟",ans:"<p><b>الإجابة:</b> لا، يصعب ذلك.</p><p><b>السبب:</b> لأن الخرائط والصور من أهم أدوات الجغرافي؛ فهي توضح موقع المنطقة وخصائصها وتوزيع ظواهرها، وتساعده على الملاحظة والتحليل وتفسير العلاقات.</p>"},
      {tag:"نشاط (3) · ص 71",q:"لو طُلب منك دراسة منطقة جديدة من مناطق دولة الكويت، ما الخطوات والأدوات التي سوف تستخدمها في الدراسة؟",ans:"<p><b>الخطوات:</b> الملاحظة ← جمع المعلومات ← التحليل ← فهم الظواهر الطبيعية والبشرية.</p><p><b>الأدوات:</b> الخرائط، الصور، الجداول الإحصائية، الرسوم البيانية، نظم المعلومات الجغرافية (GIS).</p>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"علم يدرس سطح الأرض وما يوجد عليها من مظاهر طبيعية وبشرية يسمى:",opts:["علم الجغرافيا","علم التاريخ","علم المناخ","علم السكان"]},
      {tag:"تقويم الوحدة · علّل",q:"علّل: أهمية علم الجغرافيا.",ans:"<p>لأنه يؤدي دورًا مهمًا في فهم العالم من حولنا: يفسّر خصائص الأماكن، ويحدد حدود الدول للمحافظة على أمنها، ويفسّر أثر السطح والمناخ في الإنسان، ويفهم توزيع السكان لتوفير الخدمات، ويساعد على تخطيط المدن.</p>"},
      {tag:"تقويم الوحدة · عدّد",q:"عدّد اثنين من خطوات الجغرافي لدراسة الظواهر الطبيعية والبشرية.",ans:"<p>الملاحظة – جمع المعلومات – التحليل – فهم الظواهر الطبيعية والبشرية (يكفي اثنان).</p>"},
      {tag:"صواب أم خطأ",type:"tf",q:"حدّد الصواب والخطأ:",items:[{s:"المقطع «جيو» يعني الأرض.",ok:true,why:"جيو (Geo) تعني الأرض، وغرافيا تعني الوصف أو الكتابة."},{s:"يقتصر علم الجغرافيا الحديث على وصف سطح الأرض.",ok:false,why:"اتسع مجاله ليبحث في توزيع الظواهر وتفسير العلاقات بينها وأثرها في الإنسان."},{s:"المدن والسكان من المظاهر البشرية.",ok:true,why:"المظاهر البشرية: مدن وسكان وأنشطة اقتصادية."}]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [3-2] الموقع الجغرافي (ص 72–74) ======================= */
  var KW={city:KB(29.375,47.98),shw:KB(29.355,47.925),shu:KB(29.03,48.165),ahm:KB(29.08,48.15),mub:KB(29.87,48.2),bay:KB(29.42,47.85)};
  DEFS["3-2"]={
    html:function(H,L){ return H.hero({title:'الموقع <span class="acc">الجغرافي</span>',sub:'أثناء سفرك بالطائرة ومتابعة خريطة الرحلة تلاحظ أن بعض الدول يقع على طرق برية وبحرية وجوية مهمة، وبعضها بعيد عنها. لماذا؟',
        chips:[{n:2,l:"جانبان: فلكي ونسبي"},{n:4,l:"أوجه لأهمية الموقع"},{n:4,l:"موانئ كويتية في الشاهد"}]},L)+
      '<section class="band band-cream"><div class="in"><div class="cols"><div>'+H.kick("مفهوم · ص 72")+H.h2('أين تقع <span class="acc">الدولة</span>؟')+
        H.def("الموقع الجغرافي","موضع الدولة على سطح الأرض بالنسبة لما يحيط بها من دول ومسطحات مائية ومعالم طبيعية وبشرية.",72)+
        H.lead('يعد الموقع الجغرافي من <b>المفاهيم الأساسية</b> في علم الجغرافيا لما له من <mark>أثر في خصائص المكان وأهميته</mark>.')+'</div>'+
        H.fig(FG+"f073-062.jpg","خريطة الرحلة تكشف اختلاف مواقع الدول","طائرة",72)+'</div>'+
        H.kick("أولًا · ص 72")+H.h2('جوانب <span class="acc">الموقع الجغرافي</span>')+
        H.lead('لا يقتصر الموقع الجغرافي على تحديد مكان الدولة على الخريطة، بل تُدرس خصائصه من <b>جانبين</b>:')+
        '<div class="two">'+H.fig(A+"side1.jpg","<b>1. الموقع الفلكي:</b> موقع الدولة بالنسبة لدوائر العرض وخطوط الطول على سطح الأرض.","الموقع الفلكي",72,"contain")+H.fig(A+"side2.jpg","<b>2. الموقع النسبي:</b> موقع الدولة بالنسبة لما يحيط بها من دول أو مسطحات مائية أو قارات.","الموقع النسبي",72,"contain")+'</div>'+
        H.def("القيمة الاستراتيجية","الموقع الذي يمنح الدولة أهمية سياسية أو اقتصادية أو عسكرية.",73)+
        H.imp('<p>مع تطور <b>التجارة العالمية</b> ووسائل <b>النقل والاتصالات</b> ازدادت القيمة الاستراتيجية للموقع الجغرافي، مما زاد <mark>جذب الاستثمارات</mark> وتعزيز النشاط الاقتصادي.</p>')+
      '</div></section>'+
      '<section class="band band-dark"><div class="in">'+H.kick("ثانيًا · ص 73")+H.h2('أهمية الموقع <span class="acc">الجغرافي</span>')+H.lead("للموقع الجغرافي أهمية كبيرة في حياة الإنسان والدول، ومن أبرز جوانبها:")+
        H.hrow("g32-imp",[
          {img:A+"impl1.jpg",h:"تحديد طبيعة المناخ",p:"<p>يحدد موقع الدولة <b>طبيعة المناخ واختلافه</b>.</p>"},
          {img:A+"impl2.jpg",h:"التأثير في توزيع السكان",p:"<p>تزداد الكثافة السكانية في المناطق <b>المعتدلة والقريبة من المياه</b>، وتقل في المناطق <b>الصحراوية وشديدة البرودة</b>.</p>"},
          {img:A+"impl3.jpg",h:"توجيه الأنشطة الاقتصادية",p:"<p>يسهم الموقع في تنوع الأنشطة: <b>التجارة البحرية والصيد والزراعة والتعدين</b>.</p>"},
          {img:A+"impl4.jpg",h:"تعزيز العلاقات الدولية والتجارية",p:"<p>تتمتع الدول ذات الموقع المهم بعلاقات تجارية واقتصادية، <b>وتستفيد من النقل والموانئ</b>.</p>"}
        ],"4 أوجه — اسحب جانبيًا")+'</div></section>'+
      tourHTML("g32-ports",{imgs:[IMG.base],label:"موانئ دولة الكويت",stops:[
        {x:.55,y:.5,z:1,ov:["coast"],k:"شاهد من دولة الكويت",t:"منفذ بحري على الخليج العربي",p:"موقع دولة الكويت <b>النسبي</b> على ساحل الخليج العربي منحها <b>منفذًا بحريًا</b> ربطها بالأسواق العالمية. تابع الموانئ واحدًا تلو الآخر.",arrows:[[KW.bay[0],KW.bay[1],.72,.55,.86,.8,.97,.97,"c-b"]],pins:[P(KW.city,"مدينة الكويت","w")]},
        {x:KW.shw[0],y:KW.shw[1],z:2.6,ov:["coast"],k:"ميناء 1",t:"ميناء الشويخ",p:"قريب من مدينة الكويت، ويعد من <b>الموانئ التجارية الرئيسة</b> في استقبال البضائع والسلع.",photo:FG+"f074-065.jpg",pins:[P(KW.shw,"ميناء الشويخ","w","تجاري")]},
        {x:.68,y:.645,z:2.6,ov:["coast"],k:"ميناءان",t:"ميناء الشعيبة والأحمدي",p:"لتصدير <b>النفط ومشتقاته</b> والأنشطة الصناعية.",pins:[P(KW.ahm,"ميناء الأحمدي","w","تصدير النفط"),P(KW.shu,"ميناء الشعيبة","sw","أنشطة صناعية")],arrows:[[.7,.65,.82,.72,.95,.8,"c-y"]]},
        {x:KW.mub[0],y:KW.mub[1]+.04,z:2.4,ov:["coast"],k:"مشروع",t:"ميناء مبارك الكبير",p:"مشروع في <b>جزيرة بوبيان</b> يتمتع بموقع استراتيجي في <b>شمال الخليج العربي</b>.",pins:[P(KW.mub,"ميناء مبارك الكبير","e","جزيرة بوبيان")]},
        {x:.58,y:.5,z:1,ov:["coast"],k:"الخلاصة",t:"موانئ تربط الكويت بالعالم",p:"تؤدي هذه الموانئ دورًا محوريًا في <b>تسهيل الاستيراد والتصدير</b>، وتنشيط <b>النقل البحري</b>، وربط الكويت بالعالم الخارجي، ودعم <b>النشاط الاقتصادي</b>.",pins:[P(KW.shw,"الشويخ","w"),P(KW.ahm,"الأحمدي","w"),P(KW.shu,"الشعيبة","s"),P(KW.mub,"مبارك الكبير","e")],arrows:[[KW.shw[0]+.02,KW.shw[1],.75,.55,.97,.9,"c-b"],[.71,.64,.97,.92,"c-y"],[KW.mub[0]+.02,KW.mub[1]+.02,.85,.35,.97,.6,"c-b"]]}
      ]})+
      H.witness({bg:FG+"f074-065.jpg",page:73,title:'موقع <span class="acc">صنع الموانئ</span>',q:"هل تساءلت يومًا كيف أسهم موقع دولة الكويت المطل على الخليج العربي في قيام الموانئ وتطورها؟",
        body:'<p>ساعد <mark>الموقع الساحلي</mark> على إنشاء موانئ مهمة: <b>ميناء الشويخ</b> التجاري، و<b>ميناءَي الشعيبة والأحمدي</b> لتصدير النفط، و<b>مشروع ميناء مبارك الكبير</b> في جزيرة بوبيان.</p>',
        lesson:"أن الموقع الجغرافي الساحلي لدولة الكويت وموانئها أسهما في تعزيز دورها التجاري.",side:H.fig(FG+"f074-065.jpg","شكل (11) ميناء الشويخ التجاري في دولة الكويت","",73)})+
      H.end(L); },
    scenes:[{id:"g32-ports",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 74",type:"mcq",q:"أكمل المخطط السهمي: جوانب الموقع الجغرافي ← الموقع الفلكي و ......",opts:["الموقع النسبي","القيمة الاستراتيجية","الموقع الساحلي","المناخ"]},
      {tag:"نشاط (2) · ص 74",q:"أثناء رحلة جوية من دولة الكويت إلى إحدى الدول الأوروبية لاحظت اختلاف الطقس والكثافة السكانية والمناظر الطبيعية. استنتج كيف يؤثر الموقع الجغرافي في هذا الاختلاف.",ans:"<ul><li><b>المناخ:</b> الموقع الفلكي يحدد طبيعة المناخ؛ فالكويت صحراوية حارة جافة، وأوروبا أكثر اعتدالًا وأمطارًا.</li><li><b>توزيع السكان:</b> تزداد الكثافة في المناطق المعتدلة والقريبة من المياه وتقل في الصحراوية.</li><li><b>الأنشطة الاقتصادية:</b> يوجّه الموقع الأنشطة كالتجارة البحرية أو الزراعة أو التعدين.</li></ul>"},
      {tag:"نشاط (3) · ص 74",q:"من خلال دراستك لموقع دولة الكويت، اذكر فائدتين اكتسبتهما الكويت من موقعها الجغرافي.",ans:"<ul><li>منفذ بحري على الخليج العربي يربطها بالأسواق العالمية.</li><li>إنشاء موانئ مهمة (الشويخ، الشعيبة، الأحمدي، مبارك الكبير) تنشّط التجارة والاستيراد والتصدير.</li></ul>"},
      {tag:"تقويم الوحدة · علّل",q:"علّل: للموقع الجغرافي أهمية استراتيجية.",ans:"<p>لأنه قد يمنح الدولة أهمية سياسية أو اقتصادية أو عسكرية، وقد ازدادت هذه القيمة مع تطور التجارة العالمية ووسائل النقل والاتصالات، فزاد جذب الاستثمارات والنشاط الاقتصادي.</p>"},
      {tag:"تقويم الوحدة · عرّف",q:"عرّف: الموقع النسبي.",ans:"<p>موقع الدولة بالنسبة إلى ما يحيط بها من دول ومسطحات مائية ومعالم جغرافية.</p>"},
      {tag:"صنّف",type:"cls",q:"صنّف كل ميناء حسب وظيفته في الشاهد:",opts:["تجاري للبضائع","تصدير النفط","مشروع استراتيجي"],items:[["ميناء الشويخ",0],["ميناء الأحمدي",1],["ميناء الشعيبة",1],["ميناء مبارك الكبير",2]]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [3-3] مظاهر السطح والمناخ (ص 75–79) ======================= */
  DEFS["3-3"]={
    html:function(H,L){ return H.hero({title:'السطح <span class="acc">والمناخ</span>',sub:'منذ وُجد الإنسان وهو يختار الأماكن التي توفر له الأمن والماء والغذاء والاستقرار. كيف شكّلت التضاريس والمناخ أنماط حياته؟',
        chips:[{n:3,l:"مظاهر: مرتفعات وسهول وأودية"},{n:5,l:"عناصر رئيسة للمناخ"},{n:3,l:"جوانب للأثر المشترك"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("أولًا · ص 75")+H.h2('مظاهر السطح <span class="acc">وحياة الإنسان</span>')+
        H.lead('درست في الصف التاسع مظاهر السطح وعناصر المناخ، وهنا تتعرف إلى <mark>أثرهما في حياة الإنسان وأنشطته الاقتصادية</mark>. ظهرت اختلافات في أنماط المعيشة لدى البشر يعود جزء منها إلى:')+
        H.def("مظاهر سطح الأرض","الأشكال الطبيعية التي يتكون منها سطح الأرض، مثل المرتفعات والسهول والأودية.",75)+
        '<p class="lead rv">تؤثر المرتفعات والسهول والأودية في <b>استقرار الإنسان</b> و<b>استغلاله للموارد</b> و<b>ممارسة أنشطته</b>، ويختلف التأثير باختلاف خصائص كل مظهر. تابع الجولة في المشهد:</p>'+
      '</div></section>'+
      tourHTML("g33-land",{imgs:[IMG.l33],label:"جولة في مظاهر السطح",stops:[
        {x:.5,y:.5,z:1,t:"من الجبل إلى الساحل",p:"في هذا المشهد <b>جبال</b> و<b>أودية</b> و<b>سهول</b> و<b>صحراء</b> و<b>ساحل</b>. كل مظهر يفرض على الإنسان نمط حياة مختلفًا."},
        {x:.2,y:.4,z:2,k:"مناطق الجبال",t:"صعوبة… ومزايا",p:"واجه الإنسان في المناطق الجبلية <b>صعوبة في التنقل والزراعة</b> بسبب شدة انحدارها، لكنها وفرت له مزايا:<ul><li>مناظر طبيعية متنوعة</li><li>جذب الأنشطة السياحية</li><li>مصادر المياه</li><li>الحماية الطبيعية</li></ul>",pins:[[.13,.36,"الجبال","s"]]},
        {x:.22,y:.68,z:2.1,k:"الأودية",t:"الأودية ومجاري المياه",p:"تنحدر المياه من المرتفعات عبر <b>الأودية</b>، فتجذب الاستقرار والزراعة على جوانبها.",pins:[[.2,.66,"وادٍ ونهر","e"]]},
        {x:.2,y:.82,z:2,k:"مناطق السهول",t:"أكثر البيئات ملاءمة للاستقرار",p:"لذلك تركّزت فيها أعداد كبيرة من السكان عبر التاريخ. أبرز مزاياها:<ul><li>سهولة إنشاء شبكات النقل</li><li>إقامة المدن</li><li>اتساع المساحات للزراعة</li><li>خصوبة التربة</li><li>سهولة الحركة</li></ul>",pins:[[.14,.84,"السهول الزراعية","n"]]},
        {x:.55,y:.6,z:1.9,k:"المناطق الصحراوية",t:"بيئة صعبة… والإنسان يتكيف",p:"تقل فيها <b>المياه والغطاء النباتي</b> وترتفع <b>درجات الحرارة</b>، ومع ذلك تكيّف الإنسان معها من خلال:<ul><li>تطوير أساليب زراعية تتناسب مع البيئة الصحراوية</li><li>تحلية مياه البحر</li><li>استغلال المياه الجوفية</li></ul>",pins:[[.6,.55,"الصحراء","n"],[.55,.74,"واحة","s"]]},
        {x:.86,y:.55,z:1.9,k:"الساحل",t:"البحر يفتح أبواب الرزق",p:"المسطحات المائية تؤثر في <b>الرطوبة والرياح</b>، وتتيح <b>التجارة البحرية وصيد الأسماك</b> كما حدث في الكويت.",pins:[[.87,.42,"أبراج الكويت","s"],[.82,.7,"الخليج العربي","n"]]}
      ]})+
      '<section class="band band-dark"><div class="in">'+H.h2('ثلاث بيئات <span class="acc">في بطاقات</span>')+H.hrow("g33-reg",[
        {img:A+"reg1.jpg",h:"مناطق الجبال",p:"<p>صعوبة في التنقل والزراعة بسبب شدة الانحدار.</p><p><b>المزايا:</b> مناظر طبيعية متنوعة، جذب الأنشطة السياحية، مصادر المياه، الحماية الطبيعية.</p>"},
        {img:A+"reg2.jpg",h:"مناطق السهول",p:"<p>من أكثر البيئات ملاءمة للاستقرار البشري.</p><p><b>المزايا:</b> سهولة إنشاء شبكات النقل، إقامة المدن، اتساع المساحات للزراعة، خصوبة التربة، سهولة الحركة.</p>"},
        {img:A+"reg3.jpg",h:"المناطق الصحراوية",p:"<p>تقل فيها المياه والغطاء النباتي وترتفع الحرارة فتصعب الحياة.</p><p><b>التكيف:</b> أساليب زراعية مناسبة، تحلية مياه البحر، استغلال المياه الجوفية.</p>"}
      ],"3 بيئات — اسحب جانبيًا")+'</div></section>'+
      '<section class="band band-cream"><div class="in">'+H.kick("ثانيًا · ص 77")+H.h2('المناخ <span class="acc">وحياة الإنسان</span>')+
        H.lead('إذا كانت مظاهر السطح تمثل <b>الإطار</b> الذي يعيش فيه الإنسان، فإن المناخ يمثل <mark>العامل الذي يحدد طبيعة الحياة</mark> داخل هذا الإطار.')+
        H.def("المناخ","حالة الجو السائدة في منطقة معينة لفترة زمنية طويلة.",77)+
        '<p class="rv">وينعكس المناخ على أنماط معيشة الإنسان في <b>المسكن</b> و<b>الملبس</b> و<b>أوقات العمل</b> و<b>الأنشطة اليومية</b> من خلال عناصره الرئيسة:</p>'+
        H.tiles([{img:A+"clim1.jpg",contain:1,h:"درجات الحرارة",c:"#e63b19"},{img:A+"clim2.jpg",contain:1,h:"الأمطار",c:"#2f9a5b"},{img:A+"clim3.jpg",contain:1,h:"الرياح",c:"#7c3aed"},{img:A+"clim4.jpg",contain:1,h:"الرطوبة",c:"#0e8a8a"},{img:A+"clim5.jpg",contain:1,h:"الضغط الجوي",c:"#d99a06"}])+
        H.kick("ثالثًا · ص 77")+H.h2('علاقة <span class="acc">متبادلة</span>')+
        H.imp('<p>ترتبط مظاهر السطح والمناخ بعلاقة متبادلة؛ إذ يؤثر كل منهما في الآخر:</p><ul><li><b>الجبال</b> تسهم في اختلاف درجات الحرارة وكميات الأمطار بين المناطق.</li><li><b>المسطحات المائية</b> تؤثر في الرطوبة والرياح والخصائص المناخية المحيطة بها.</li></ul>')+
        '<p class="rv">ويتضح <b>الأثر المشترك</b> لمظاهر السطح والمناخ في جوانب كثيرة من حياة الإنسان، أبرزها:</p>'+
        '<div class="three">'+[["jnt1","التأثير في توزيع السكان","واستقرارهم واختيار مواقع المدن والقرى."],["jnt2","توجيه الأنشطة الاقتصادية","مثل الزراعة والرعي والصناعة والتجارة والسياحة."],["jnt3","التأثير في شبكات النقل والموارد المائية","والتنمية الاقتصادية."]].map(function(x,i){ return '<div class="tile rv" style="--c:'+["#1f6f8b","#2f9a5b","#e76f51"][i]+'"><img src="'+src(A+x[0]+".jpg")+'" alt="" loading="lazy"><div><span class="n">'+(i+1)+'</span><b>'+x[1]+'</b></div><p>'+x[2]+'</p></div>'; }).join('')+'</div>'+
      '</div></section>'+
      H.witness({bg:LI+"l3-3.jpg",page:78,title:'لماذا <span class="acc">القرين</span>؟',q:"هل كان من الممكن أن تنشأ دولة الكويت في موقعها الحالي لو لم تتوافر لها الظروف الطبيعية المناسبة؟",
        body:'<p>عندما استقر العتوب في منطقة <mark>القرين</mark> (الكويت حاليًا) في أوائل <b>القرن الثامن عشر</b> لم يكن اختيارهم عشوائيًا:</p><ul style="color:#e6edff"><li><b>السهول الساحلية</b> وفّرت سهولة الاستقرار وبناء المساكن.</li><li><b>الخليج العربي</b> أتاح التجارة البحرية وصيد الأسماك والغوص على اللؤلؤ.</li><li><b>المناخ الصحراوي</b> فرض تحديات: نقص المياه وارتفاع الحرارة، فتكيّف السكان مع البيئة.</li></ul><p>ومع الزمن تحوّلت الكويت من تجمع سكاني صغير إلى <b>مدينة مزدهرة ومركز تجاري مهم</b>.</p>',
        lesson:"أن مظاهر السطح والمناخ يسهمان في تحديد مواقع الاستقرار البشري وتوجيه الأنشطة الاقتصادية ونمو المدن عبر الزمن.",side:H.fig(FG+"f079-072.jpg","الكويت القديمة على ساحل الخليج العربي","",78)})+
      H.end(L); },
    scenes:[{id:"g33-land",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 79",q:"وضّح المقصود بمظاهر سطح الأرض، ثم اذكر ثلاثة أمثلة عليها.",ans:"<p><b>المقصود:</b> الأشكال الطبيعية التي يتكون منها سطح الأرض.</p><p><b>الأمثلة:</b> أ- المرتفعات (الجبال) ب- السهول جـ- الأودية.</p>"},
      {tag:"نشاط (2) · ص 79",q:"قارن بين مناطق الجبال ومناطق السهول من حيث المميزات.",ans:"<table><tr><th>مناطق الجبال</th><th>مناطق السهول</th></tr><tr><td>مناظر طبيعية متنوعة<br>جذب الأنشطة السياحية<br>مصادر المياه<br>الحماية الطبيعية</td><td>سهولة إنشاء شبكات النقل<br>إقامة المدن<br>اتساع المساحات للزراعة<br>خصوبة التربة وسهولة الحركة</td></tr></table>"},
      {tag:"نشاط (3) · ص 79",type:"mcq",q:"أ- استقر العتوب في الكويت في أوائل القرن ...... الميلادي.",opts:["الثامن عشر","السابع عشر","التاسع عشر","العشرين"]},
      {tag:"نشاط (3) · ص 79",type:"mcq",q:"ب- حالة الجو السائدة في منطقة معينة لفترة زمنية طويلة تسمى:",opts:["المناخ","الطقس","الرطوبة","الضغط الجوي"]},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"المنطقة التي استقر بها العتوب في الكويت أوائل القرن الثامن عشر اسمها:",opts:["القرين","فيلكا","الجهراء","كاظمة"]},
      {tag:"تقويم الوحدة · أكمل المخطط",q:"أكمل المخطط السهمي: أساليب التكيف في المناطق الصحراوية.",ans:"<p>تطوير أساليب زراعية تتناسب مع البيئة الصحراوية ← تحلية مياه البحر ← استغلال المياه الجوفية.</p>"},
      {tag:"تقويم الوحدة · علّل",q:"علّل: تعد السهول من أكثر البيئات ملاءمة للاستقرار البشري.",ans:"<p>لما تتميز به من سهولة إنشاء شبكات النقل وإقامة المدن واتساع المساحات للزراعة وخصوبة التربة وسهولة الحركة.</p>"},
      {tag:"تقويم الوحدة · عرّف",q:"عرّف: المناخ.",ans:"<p>حالة الجو السائدة في منطقة معينة لفترة زمنية طويلة.</p>"}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [3-4] الحدود السياسية (ص 80–83) ======================= */
  var F12=function(x,y){ return [x/960,y/877]; };
  DEFS["3-4"]={
    html:function(H,L){ return H.hero({title:'الحدود <span class="acc">السياسية</span>',sub:'هل تستطيع دولة أن تمارس سيادتها وتحافظ على أمنها وتدير شؤونها دون أن تكون حدودها معروفة وواضحة؟',
        chips:[{n:3,l:"مقومات للدولة: الشعب والسلطة والأرض"},{n:2,l:"نوعان: برية وبحرية"},{n:3,l:"وظائف رئيسة للحدود"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("تمهيد · ص 80")+'<div class="cols"><div>'+H.h2('الإجابة: <span class="acc">لا</span>')+
        H.lead('فكل دولة تقوم على <b>ثلاثة مقومات أساسية</b>. والأرض هي <mark>المجال الجغرافي</mark> الذي تمارس عليه الدولة سيادتها وسلطاتها، ويفصلها عن الدول المجاورة حدود.')+
        '</div>'+H.tiles([{h:"الشعب",c:"#1f6f8b"},{h:"السلطة",c:"#e63b19"},{h:"الأرض",c:"#2f9a5b",p:"المجال الذي تمارس عليه الدولة سيادتها."}])+'</div>'+
        H.def("الحدود السياسية","خطوط محددة ومتفق عليها تفصل بين أراضي الدول، وتحدد نطاق سيادة كل دولة.",80)+
        H.imp('<p>من خلال الحدود تعرف الدولة <b>أين تبدأ سلطتها وأين تنتهي</b>، كما تعرف الدول الأخرى حدود حقوقها والتزاماتها تجاهها.</p>')+
        H.kick("أولًا · ص 80")+H.h2('نشأة الحدود <span class="acc">السياسية</span>')+H.lead("لم تنشأ الحدود بصورة عشوائية، بل تشكّلت عبر الزمن تحت تأثير عوامل جغرافية وتاريخية أبرزها:")+
        '<div class="three">'+[["orig1","العوامل الطبيعية","الجبال · الأنهار · البحار"],["orig2","الاتفاقيات والمعاهدات","تنظيم الحدود بين الدول"],["orig3","الأحداث التاريخية والسياسية","أحداث تاريخية وسياسية مرت بها الدول"]].map(function(x,i){ return '<div class="tile rv" style="--c:'+["#2f9a5b","#1f6f8b","#e76f51"][i]+'"><img src="'+src(A+x[0]+".jpg")+'" alt="" loading="lazy"><div><span class="n">'+(i+1)+'</span><b>'+x[1]+'</b></div><p>'+x[2]+'</p></div>'; }).join('')+'</div>'+
      '</div></section>'+
      '<section class="band band-sand"><div class="in">'+H.kick("ثانيًا · ص 81")+H.h2('أنواع الحدود <span class="acc">بحسب موقعها</span>')+
        '<div class="two">'+H.co("def","1. الحدود البرية",'<p>حدود تفصل بين الدول <b>عبر اليابسة</b>، وتحدد امتداد إقليم الدولة على سطح الأرض.</p><p class="muted">مثال: الحدود البرية بين دولة الكويت وكل من العراق والمملكة العربية السعودية.</p>')+
        H.co("note","2. الحدود البحرية",'<p>حدود تفصل بين الدول في <b>البحار أو المحيطات أو الخلجان</b>، وتحدد نطاق السيادة البحرية لكل دولة.</p><p class="muted">مثال: الحدود البحرية لدولة الكويت في الخليج العربي.</p>')+'</div>'+
        '<h3 class="h3 rv">وتُرسم هذه الحدود <span class="acc">بطريقتين</span>:</h3>'+
        '<div class="two">'+H.fig(A+"bk1.jpg","<b>الحدود الطبيعية:</b> تعتمد على مظاهر طبيعية (الجبال، الأنهار، البحار، الصحاري)، وتتميز بسهولة تحديدها أحيانًا ووضوحها الطبيعي.","الحدود الطبيعية",81,"contain")+
        H.fig(A+"bk2.jpg","<b>الحدود البشرية:</b> يضعها الإنسان بالاتفاق بين الدول، وتُرسم على الخرائط وفق المعاهدات الدولية، وتتميز بإمكانية تعديلها أو إعادة ترسيمها.","الحدود البشرية",81,"contain")+'</div>'+
      '</div></section>'+
      tourHTML("g34-ports",{imgs:[IMG.fig12],legend:"borders",label:"حدود الكويت ومنافذها",stops:[
        {x:.5,y:.5,z:1,k:"شاهد من دولة الكويت",t:"حدود الكويت السياسية",p:"شكل (12) من الكتاب: الخط الأحمر حدود الدولة، والنقاط الزرقاء <b>المنافذ الحدودية</b>. تابع الجولة.",pins:[P(F12(430,320),"دولة الكويت","s")]},
        {x:.4,y:.3,z:1.6,k:"حدود برية",t:"مع جمهورية العراق",p:"من <b>الشمال والشمال الغربي</b>.",arrows:[[F12(60,540)[0],F12(60,540)[1],F12(310,95)[0],F12(310,95)[1],F12(470,45)[0],F12(470,45)[1],F12(660,80)[0],F12(660,80)[1],"c-o"]],pins:[P(F12(150,230),"العراق","e")]},
        {x:.4,y:.75,z:1.6,k:"حدود برية",t:"مع المملكة العربية السعودية",p:"من <b>الجنوب والجنوب الغربي</b>.",arrows:[[F12(60,545)[0],F12(60,545)[1],F12(455,598)[0],F12(455,598)[1],F12(500,720)[0],F12(500,720)[1],F12(545,822)[0],F12(545,822)[1],F12(850,822)[0],F12(850,822)[1],"c-y"]],pins:[P(F12(260,640),"السعودية","s")]},
        {x:.78,y:.5,z:1.5,k:"حدود بحرية",t:"على الخليج العربي",p:"تؤدي الحدود البحرية دورًا مهمًا في <b>حماية الثروات الطبيعية والمياه الإقليمية</b>.",pins:[P(F12(820,440),"الخليج العربي","w")],arrows:[[F12(900,300)[0],F12(900,300)[1],F12(880,650)[0],F12(880,650)[1],"c-b"]]},
        {x:.6,y:.12,z:2.4,k:"منفذ بري",t:"منفذ العبدلي",p:"بين دولة الكويت و<b>جمهورية العراق</b>.",pins:[P(F12(598,60),"منفذ العبدلي","s","الكويت – العراق")]},
        {x:.16,y:.6,z:2.4,k:"منفذ بري",t:"منفذ السالمي",p:"بين دولة الكويت و<b>المملكة العربية السعودية</b>.",pins:[P(F12(98,542),"منفذ السالمي","e","الكويت – السعودية")]},
        {x:.8,y:.88,z:2.4,k:"منفذ بري",t:"منفذ النويصيب",p:"بين دولة الكويت و<b>المملكة العربية السعودية</b>، ويسهم في تسهيل التجارة وحركة النقل.",photo:FG+"f084-077.jpg",pins:[P(F12(840,815),"منفذ النويصيب","nw","الكويت – السعودية")]}
      ]})+
      '<section class="band band-dark"><div class="in">'+H.kick("ثالثًا · ص 82")+H.h2('وظائف الحدود <span class="acc">السياسية</span>')+
        H.tiles([{h:"حماية السيادة",p:"حماية سيادة الدولة وتنظيم علاقاتها مع الدول الأخرى والحد من النزاعات الحدودية.",c:"#e63b19"},{h:"تنظيم الحركة",p:"تنظيم حركة التجارة والبضائع والمسافرين عبر المنافذ والمعابر الحدودية.",c:"#1f6f8b"},{h:"حماية الموارد",p:"تحديد نطاق سيادة الدولة على مواردها الطبيعية وحمايتها مثل «النفط والمياه والثروات البحرية».",c:"#2f9a5b"}])+
        H.co("note","عند الخلاف",'<p>قد تنشأ خلافات حدودية بسبب <b>اختلاف تفسير الحدود أو ترسيمها</b>، فتلجأ الدول إلى <b>الحوار والمنظمات والمحاكم الدولية</b> لحلّها سلميًا، حفاظًا على الأمن والاستقرار.</p>')+
      '</div></section>'+
      H.witness({bg:FG+"f084-077.jpg",page:82,title:'حدود <span class="acc">تحمي السيادة</span>',q:"كيف تسهم الحدود السياسية في حماية سيادة دولة الكويت وتنظيم علاقتها مع الدول المجاورة؟",
        body:'<p>ترتبط الكويت بحدود برية مع <b>السعودية</b> من الجنوب والجنوب الغربي، و<b>العراق</b> من الشمال والشمال الغربي، ولها <b>حدود بحرية</b> على الخليج العربي. وتعد منافذ <mark>النويصيب والسالمي</mark> (مع السعودية) و<mark>العبدلي</mark> (مع العراق) مراكز مهمة للتجارة والنقل. وقد حرصت الكويت على <b>ترسيم حدودها بالاتفاقيات الدولية</b>.</p>',
        lesson:"أنواع الحدود السياسية وأهميتها في الأمن والتجارة وتنظيم العلاقات الدولية.",side:H.fig(FG+"f083-076.jpg","شكل (12) حدود دولة الكويت السياسية والمنافذ البرية","",82,"","borders")})+
      H.end(L); },
    scenes:[{id:"g34-ports",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 83",q:"فسّر كيف تسهم الحدود السياسية في تحديد المجال الذي تمارس فيه الدولة سلطتها وسيادتها.",ans:"<p>لأنها خطوط محددة ومتفق عليها تبيّن أين تبدأ سلطة الدولة وأين تنتهي، فتحدد نطاق سيادتها على أرضها ومواردها، وتعرف الدول الأخرى حدود حقوقها والتزاماتها.</p>"},
      {tag:"نشاط (2) · ص 83",q:"قارن بين الحدود الطبيعية والحدود البشرية من حيث المفهوم والمثال.",ans:"<table><tr><th></th><th>الحدود الطبيعية</th><th>الحدود البشرية</th></tr><tr><td><b>المفهوم</b></td><td>حدود تعتمد على مظاهر طبيعية</td><td>حدود يضعها الإنسان بالاتفاق بين الدول وتُرسم على الخرائط وفق المعاهدات</td></tr><tr><td><b>مثال</b></td><td>الجبال، الأنهار، البحار، الصحاري</td><td>حدود تُحدد بنقاط وعلامات حدودية وفق الاتفاقيات</td></tr></table>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"المنفذ الحدودي بين دولة الكويت وجمهورية العراق اسمه:",opts:["منفذ العبدلي","منفذ النويصيب","منفذ السالمي","ميناء الشويخ"]},
      {tag:"تقويم الوحدة · عدّد",q:"عدّد اثنين من العوامل الجغرافية والتاريخية لنشأة الحدود السياسية.",ans:"<p>العوامل الطبيعية (الجبال والأنهار والبحار) – الاتفاقيات والمعاهدات – الأحداث التاريخية والسياسية.</p>"},
      {tag:"صنّف",type:"cls",q:"صنّف كل منفذ حسب الدولة المجاورة:",opts:["مع العراق","مع السعودية"],items:[["منفذ العبدلي",0],["منفذ النويصيب",1],["منفذ السالمي",1]]},
      {tag:"صواب أم خطأ",type:"tf",q:"حدّد الصواب والخطأ:",items:[{s:"الحدود البشرية لا يمكن تعديلها أبدًا.",ok:false,why:"تتميز الحدود البشرية بإمكانية تعديلها أو إعادة ترسيمها وفق الاتفاقيات الدولية."},{s:"من وظائف الحدود تنظيم حركة التجارة والمسافرين.",ok:true,why:"عبر المنافذ والمعابر الحدودية."},{s:"تقع الحدود البحرية لدولة الكويت في الخليج العربي.",ok:true,why:"كما في مثال الكتاب ص 81."}]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [3-5] السكان في العالم (ص 84–86) ======================= */
  DEFS["3-5"]={
    html:function(H,L){ return H.hero({title:'السكان <span class="acc">وتوزيعهم</span>',sub:'بعض المناطق تضم أعدادًا كبيرة من السكان مقارنة بمساحتها، وأخرى قليلة رغم اتساعها. كيف يقيس الجغرافي هذا التفاوت؟',
        chips:[{n:5,l:"عوامل طبيعية مؤثرة"},{n:6,l:"عوامل بشرية مؤثرة"},{n:2,l:"نمطان لتوزيع الكثافة"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("مفهومان · ص 84")+H.h2('الإنسان <span class="acc">محور الدراسة</span>')+
        H.lead('يهتم الجغرافيون بدراسة <b>أعداد السكان وتوزيعهم وخصائصهم</b> لفهم علاقتهم بالبيئة.')+
        '<div class="two">'+H.def("السكان","مجموعة الأفراد الذين يعيشون في منطقة معينة، ويختلف عددهم وتوزيعهم من منطقة إلى أخرى بحسب العوامل الطبيعية والبشرية.",84)+
        H.def("الكثافة السكانية","عدد السكان الذين يعيشون في منطقة أو دولة أو مدينة ما، مقسومًا على المساحة.",84)+'</div>'+
        H.co("law","القاعدة",'<div class="formula">الكثافة السكانية = <span class="fr"><span>عدد السكان</span><span>المساحة</span></span> <span class="muted">(نسمة/كم²)</span></div><p class="center muted">مثال محسوب من أرقام الكتاب: سكان الكويت 5,237,375 نسمة ÷ مساحتها 17,818 كم² ≈ <b class="ltr">294</b> نسمة/كم².</p>')+
      '</div></section>'+
      H.track("g35-dens",1.6,'<div class="g34-dens">'+
        '<div class="pn"><img src="'+src(FG+"f086-079.jpg")+'" alt="مدينة مزدحمة" loading="lazy"><div class="nm">منطقة مرتفعة الكثافة</div><div class="sq"></div><div class="rd">السكان: <span class="pp ltr">0</span> · المساحة: <span class="ltr">100 كم²</span><br>الكثافة: <b>0</b> نسمة/كم²</div></div>'+
        '<div class="pn"><img src="'+src(FG+"f086-080.jpg")+'" alt="مدينة جبلية قليلة السكان" loading="lazy"><div class="nm">منطقة منخفضة الكثافة</div><div class="sq"></div><div class="rd">السكان: <span class="pp ltr">0</span> · المساحة: <span class="ltr">100 كم²</span><br>الكثافة: <b>0</b> نسمة/كم²</div></div>'+
        '</div>'+sidePanel()+H.hint(),"محاكاة الكثافة السكانية")+
      '<section class="band band-sand"><div class="in">'+H.kick("العوامل · ص 84")+H.h2('لماذا يختلف <span class="acc">التوزيع</span>؟')+
        H.fig(A+"pop_factors.jpg","العوامل المؤثرة في توزيع الكثافة السكانية","العوامل الطبيعية والبشرية",84,"contain")+
        '<div class="two" style="margin-top:18px">'+H.co("ex","1. العوامل الطبيعية",'<p>التضاريس · المناخ · الأرض الخصبة · مياه الشرب · الزراعة</p>')+H.co("note","2. العوامل البشرية",'<p>النشاط الاقتصادي · الخدمات الصحية · الخدمات التعليمية · الخدمات الترفيهية · المواصلات · فرص العمل</p>')+'</div>'+
        H.kick("أنماط التوزيع · ص 85")+H.h2('نمطان <span class="acc">رئيسان</span>')+
        '<div class="cols"><div>'+H.co("imp","1. مناطق مرتفعة الكثافة",'<p>يتركز فيها عدد كبير من السكان مقارنة بمساحتها.</p><p class="muted">أمثلة: المدن الكبرى – المناطق الصناعية – السهول الخصبة – المناطق الساحلية.</p>')+
        H.co("def","2. مناطق منخفضة الكثافة",'<p>يقل فيها عدد السكان مقارنة بمساحتها.</p><p class="muted">أمثلة: الصحاري – المناطق الجبلية الوعرة – المناطق شديدة البرودة.</p>')+
        H.co("note","التوازن",'<p>تؤثر الزيادة السكانية في <b>استهلاك الموارد الطبيعية</b>، لذلك تسعى الدول إلى التوازن بين عدد السكان والموارد المتاحة والخدمات.</p>')+'</div>'+
        H.cmp(FG+"f086-079.jpg",FG+"f086-080.jpg","شكل (14) مدينة مزدحمة","شكل (15) مدينة جبلية قليلة السكان","اسحب المقبض للمقارنة بين النمطين · الكتاب ص 85")+'</div>'+
      '</div></section>'+
      H.witness({bg:LI+"l3-5.jpg",page:85,title:'لماذا <span class="acc">الساحل</span>؟',q:"لماذا يتركز معظم سكان دولة الكويت في المناطق الساحلية؟",
        body:'<p>يتركز أغلب السكان في <mark>مدينة الكويت والمناطق القريبة منها</mark> بسبب: توافر <b>الخدمات الصحية والتعليمية</b>، وتركز <b>الأنشطة الاقتصادية والمؤسسات الحكومية</b>، وتوفر <b>فرص العمل</b>. كما ساعدت <b>طبيعة السطح السهلية</b> و<b>الموانئ والمناطق التجارية</b> على جذب السكان، بينما تقل الكثافة في <b>المناطق الصحراوية البعيدة</b> لقلة الخدمات وصعوبة الظروف البيئية.</p><p>وأدى النمو السكاني والتوسع العمراني إلى اهتمام الدولة بإنشاء <b>المدن الجديدة</b> وتطوير شبكات الطرق والخدمات.</p>',
        lesson:"العوامل المؤثرة في توزيع سكان دولة الكويت وعلاقتها بالخدمات.",side:'<div class="glass chip rv" style="max-width:300px;margin:30vh auto 0;padding:16px 20px"><span class="n"><b data-count="294" data-dec="0">0</b><em>نسمة/كم²</em></span><span class="l">متوسط الكثافة في الكويت كلها… لكن السكان يتركزون قرب الساحل</span></div>'})+
      H.end(L); },
    scenes:[{id:"g35-dens",type:"dens",cfg:{panels:[{dots:220,pop:220000,area:100},{dots:10,pop:1000,area:100}],notes:[
      '<div class="cnt">محاكاة توضيحية</div><h3>مساحتان متساويتان</h3><div class="tx">لكل منطقة مساحة <b>100 كم²</b>. مرّر للأسفل لتزداد النقاط (السكان) وتتغير <b>الكثافة</b> مباشرة.</div>',
      '<div class="cnt">محاكاة توضيحية</div><h3>كل نقطة ≈ 1,000 نسمة</h3><div class="tx">في المنطقة <b>مرتفعة الكثافة</b> تتزاحم النقاط، بينما تبقى المنطقة <b>منخفضة الكثافة</b> شبه خالية رغم أن المساحة واحدة.</div>',
      '<div class="cnt">النتيجة</div><h3>2,200 مقابل 10 نسمة/كم²</h3><div class="tx">الكثافة = السكان ÷ المساحة. الأرقام هنا <b>مثال للتوضيح</b> وليست من الكتاب. الكتاب يذكر أمثلة: المدن الكبرى والسواحل (مرتفعة)، والصحاري والجبال الوعرة (منخفضة).</div>'
    ]},dur:6000}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 86",q:"ارسم خريطة ذهنية بعنوان «أنماط توزيع الكثافة السكانية» تتفرع إلى مناطق مرتفعة الكثافة ومنخفضة الكثافة، ثم اكتب أمثلة لكل نوع.",ans:'<div class="mind"><div class="br"><b>مناطق مرتفعة الكثافة</b>المدن الكبرى · المناطق الصناعية · السهول الخصبة · المناطق الساحلية</div><div class="c">أنماط توزيع<br>الكثافة السكانية</div><div class="br"><b>مناطق منخفضة الكثافة</b>الصحاري · المناطق الجبلية الوعرة · المناطق شديدة البرودة</div></div>'},
      {tag:"نشاط (2) أ · ص 86",q:"لماذا يتركز معظم سكان دولة الكويت في المناطق الساحلية؟",ans:"<p>لتوافر الخدمات الصحية والتعليمية، وتركز الأنشطة الاقتصادية والمؤسسات الحكومية، وتوفر فرص العمل، وطبيعة السطح السهلية، ووجود الموانئ والمناطق التجارية.</p>"},
      {tag:"نشاط (2) ب · ص 86",q:"ما الخدمات التي ساعدت على جذب السكان إلى مدينة الكويت؟",ans:"<p>الخدمات الصحية والتعليمية.</p>"},
      {tag:"نشاط (2) ج · ص 86",q:"لماذا تقل الكثافة السكانية في المناطق الصحراوية البعيدة؟",ans:"<p>بسبب قلة الخدمات وصعوبة الظروف البيئية.</p>"},
      {tag:"تقويم الوحدة · صنّف",type:"cls",q:"صنّف عوامل اختلاف توزيع الكثافة السكانية:",opts:["عامل طبيعي","عامل بشري"],items:[["التضاريس",0],["المواصلات",1],["الأرض الخصبة",0],["فرص العمل",1],["الزراعة",0],["النشاط الاقتصادي",1]]},
      {tag:"تقويم الوحدة · عرّف",q:"عرّف: السكان.",ans:"<p>مجموعة الأفراد الذين يعيشون في منطقة معينة، ويختلف عددهم وتوزيعهم من منطقة إلى أخرى بحسب العوامل الطبيعية والبشرية.</p>"},
      {tag:"احسب",type:"mcq",q:"منطقة مساحتها 50 كم² يعيش فيها 10,000 نسمة. كثافتها السكانية:",opts:["200 نسمة/كم²","500 نسمة/كم²","20 نسمة/كم²","5,000 نسمة/كم²"],ans:"10,000 ÷ 50 = 200 نسمة/كم²"}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [4-1] الموقع الجغرافي لدولة الكويت (ص 92–94) ======================= */
  var F17=function(x,y){ return [x/960,y/720]; };
  DEFS["4-1"]={
    html:function(H,L){ return H.hero({title:'موقع <span class="acc">الكويت</span>',sub:'عند رأس الخليج العربي في شمال شرق شبه الجزيرة العربية: موقع جعل الكويت حلقة وصل وممرًا للتجارة منذ القدم.',
        chips:[{n:17818,u:"كم²",l:"مساحة دولة الكويت تقريبًا"},{n:3,l:"أنشطة بحرية ازدهرت بفضل الموقع"},{n:2,l:"جانبان: فلكي ونسبي"}]},L)+
      '<section class="band band-cream"><div class="in"><div class="cols"><div>'+H.kick("تمهيد · ص 92")+H.h2('حلقة <span class="acc">وصل</span>')+
        H.lead('شكّلت الكويت <mark>ممرًا للتجارة</mark> بين <b>شبه الجزيرة العربية</b> و<b>العراق</b> و<b>بلاد فارس</b> و<b>الهند</b> و<b>بلاد الشام</b>.')+
        '<p class="rv">وساعد موقعها الساحلي على أن تكون <b>ميناءً طبيعيًا</b> ومحطة للسفن التجارية القادمة من الشرق والغرب.</p></div>'+
        H.fig(LI+"l4-1.jpg","موقع الكويت عند رأس الخليج العربي","",92)+'</div></div></section>'+
      '<section class="band band-dark" style="padding-top:30px"><div class="in">'+H.h2('ثلاثة أنشطة <span class="acc">بحرية</span>')+H.hrow("g41-sea",[
        {img:A+"sea1.jpg",h:"التجارة البحرية",p:"<p>محطة للسفن التجارية بين الشرق والغرب.</p>"},
        {img:A+"sea2.jpg",h:"صيد الأسماك",p:"<p>نشاط ارتبط بحياة السكان واقتصادهم.</p>"},
        {img:A+"sea3.jpg",h:"الغوص على اللؤلؤ",p:"<p>من أبرز الأنشطة البحرية قديمًا.</p>"}
      ],"3 أنشطة — اسحب جانبيًا")+'</div></section>'+
      tourHTML("g41-loc",{imgs:[IMG.fig17,IMG.base],legend:"asia",label:"جوانب موقع الكويت",stops:[
        {im:0,x:.5,y:.5,z:1,k:"الموقع النسبي",t:"في قارة آسيا",p:"تقع دولة الكويت في <b>الجزء الجنوبي الغربي من قارة آسيا</b>.",pins:[P(F17(680,290),"قارة آسيا","s"),P(F17(383,345),"الكويت","w")]},
        {im:0,x:.37,y:.5,z:1.9,k:"الموقع النسبي",t:"في شبه الجزيرة العربية",p:"وفي <b>الركن الشمالي الشرقي من شبه الجزيرة العربية</b>.",pins:[P(F17(383,345),"الكويت","n"),P(F17(365,415),"شبه الجزيرة العربية","s")]},
        {im:0,x:.19,y:.68,z:2.1,k:"الموقع النسبي",t:"مساحتها نحو 17,818 كم²",p:"شكل (17): الدائرة تكبّر موقع الكويت بين العراق وإيران والسعودية والخليج العربي.",pins:[P(F17(142,463),"الكويت","w")]},
        {im:1,x:.5,y:.5,z:1,ov:["iq","sa","coast"],legend:"neighbors",k:"الموقع النسبي",t:"الدول والمسطحات المحيطة",p:"<ul><li><b>الشرق:</b> الخليج العربي</li><li><b>الشمال والشمال الغربي:</b> جمهورية العراق</li><li><b>الجنوب والجنوب الغربي:</b> المملكة العربية السعودية</li></ul>",arrows:[[.5,.3,.42,.08,"c-o"],[.3,.45,.08,.3,"c-o"],[.45,.7,.42,.93,"c-y"],[.25,.66,.06,.72,"c-y"],[.62,.6,.9,.6,"c-b"]],pins:[P([.4,.05],"العراق","s"),P([.4,.9],"السعودية","n"),P([.88,.55],"الخليج العربي","n")]},
        {im:1,x:.45,y:.5,z:1,legend:"astro",k:"الموقع الفلكي",t:"دوائر العرض",p:"تقع الكويت بين دائرتي عرض <b class=\"ltr\">28.6°</b> و<b class=\"ltr\">30.6°</b> شمال خط الاستواء (كما في الكتاب)، فهي ضمن نطاق <mark>المناخ الصحراوي الجاف</mark>: حرارة مرتفعة صيفًا وقلة أمطار شتاءً.",arrows:[[.02,.075,.98,.075,"c-r"],[.02,.95,.98,.95,"c-r"]],pins:[P([.9,.075],"الحد الشمالي","s"),P([.9,.95],"الحد الجنوبي","n")]},
        {im:1,x:.45,y:.5,z:1,legend:"astro",k:"الموقع الفلكي",t:"خطوط الطول",p:"وتقع بين خطَّي طول <b class=\"ltr\">46.30°</b> و<b class=\"ltr\">48.30°</b> شرق جرينتش. ومن خلالها يُحدَّد <b>التوقيت الرسمي</b> لدولة الكويت وموقعها بالنسبة للجهات الشرقية والغربية.",arrows:[[.02,.06,.02,.97,"c-g"],[.82,.06,.82,.97,"c-g"]],pins:[P([.02,.5],"46.30° شرقًا","e"),P([.82,.5],"48.30° شرقًا","w")]}
      ]})+
      '<section class="band band-cream"><div class="in">'+H.kick("جوانب الموقع · ص 93")+H.h2('جانبان <span class="acc">رئيسان</span>')+
        '<div class="two">'+H.co("def","1. الموقع الفلكي",'<p>موقع الدولة بالنسبة <b>لدوائر العرض وخطوط الطول</b>.</p><ul><li>دوائر العرض ← <b>المناخ الصحراوي الجاف</b>.</li><li>خطوط الطول ← <b>التوقيت الرسمي</b> والجهات الشرقية والغربية.</li></ul>')+
        H.co("note","2. الموقع النسبي",'<p>موقع الدولة بالنسبة إلى ما يحيط بها من <b>دول ومسطحات مائية ومعالم جغرافية</b>.</p><ul><li>الركن الشمالي الشرقي من شبه الجزيرة العربية.</li><li>الجزء الجنوبي الغربي من قارة آسيا.</li></ul>')+'</div>'+
        '<div class="two">'+H.fig(FG+"f094-084.jpg","شكل (16) الموقع الفلكي لدولة الكويت","",93,"","astro")+H.fig(FG+"f094-085.jpg","شكل (17) موقع دولة الكويت بالنسبة لقارة آسيا وشبه الجزيرة العربية والدول المجاورة","",93,"","asia")+'</div>'+
      '</div></section>'+
      H.end(L); },
    scenes:[{id:"g41-loc",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 94",type:"cls",q:"لاحظ خريطة شكل (17) ثم حدّد جهات الأماكن التي تحيط بدولة الكويت:",opts:["شرق","شمال وشمال غرب","جنوب وجنوب غرب","الكويت في جنوبها الغربي"],items:[["الخليج العربي",0],["جمهورية العراق",1],["المملكة العربية السعودية",2],["قارة آسيا",3]]},
      {tag:"نشاط (2) · ص 94",q:"فسّر كيف أسهم موقع دولة الكويت على رأس الخليج العربي في تنوع أنشطتها الاقتصادية عبر العصور.",ans:"<p>لأن موقعها الساحلي جعلها ميناءً طبيعيًا ومحطة للسفن وحلقة وصل للتجارة بين شبه الجزيرة العربية والعراق وفارس والهند والشام، فازدهرت التجارة البحرية وصيد الأسماك والغوص على اللؤلؤ.</p>"},
      {tag:"نشاط (3) · ص 94",q:"استنتج أثر الموقع الفلكي لدولة الكويت في خصائص مناخها، موضحًا سبب ارتفاع درجات الحرارة صيفًا.",ans:"<p>وقوعها بين دائرتي العرض المذكورتين شمال خط الاستواء جعلها ضمن نطاق المناخ الصحراوي الجاف، فترتفع الحرارة صيفًا (لشدة الإشعاع الشمسي وطول النهار وصفاء السماء) وتقل الأمطار شتاءً.</p>"},
      {tag:"تقويم الوحدة · علّل",q:"علّل: أهمية الموقع الجغرافي لدولة الكويت.",ans:"<p>لوقوعها عند رأس الخليج العربي حلقةَ وصل وممرًا للتجارة بين شبه الجزيرة العربية والعراق وبلاد فارس والهند وبلاد الشام، ولأن موقعها الساحلي جعلها ميناءً طبيعيًا ومحطة للسفن، فازدهرت الأنشطة البحرية.</p>"}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [4-2] مظاهر سطح الأرض في الكويت (ص 95–99) ======================= */
  DEFS["4-2"]={
    html:function(H,L){ return H.hero({title:'سطح <span class="acc">الكويت</span>',sub:'سطح منبسط في معظمه، ينحدر بهدوء من الغرب إلى الشرق نحو الخليج العربي… لكنه يخفي هضابًا وتلالًا ووديانًا وجزرًا.',
        chips:[{n:9,l:"جزر كويتية"},{n:137,u:"م",l:"أعلى ارتفاع لهضبة الأحمدي تقريبًا"},{n:5,u:"%",l:"مساحة بوبيان من مساحة الكويت"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("مميزات السطح · ص 95")+H.h2('منبسط <span class="acc">ومنحدر</span> بهدوء')+
        H.lead('يتميز سطح الكويت بـ<b>الانبساط والاستواء</b> مع بعض التلال قليلة الارتفاع، و<mark>ينحدر تدريجيًا من الغرب إلى الشرق</mark> باتجاه الخليج العربي، ويعد هذا الانحدار البسيط من أبرز خصائصه.')+
        H.imp('<p>لوقوع الكويت ضمن <b>البيئة الصحراوية</b> تتنوع مظاهر سطحها بين <b>مرتفعات قليلة الارتفاع وسهول واسعة وأودية جافة</b>، إضافة إلى أشكال صحراوية مثل <b>الخباري والكثبان الرملية</b>، وتظهر على سواحلها <b>الجزر والشواطئ والخلجان والرؤوس والأخوار</b>.</p>')+
        '<div class="tiles rv">'+[["land1","الهضاب"],["land3","السهول"],["land2","التلال"],["land4","الوديان"]].map(function(x,i){ return '<div class="tile" style="--c:'+["#5b3a1a","#2f9a5b","#1f6f8b","#e63b19"][i]+'"><img src="'+src(A+x[0]+".jpg")+'" alt="'+x[1]+'" loading="lazy"><div><span class="n">'+(i+1)+'</span><b>'+x[1]+'</b></div></div>'; }).join('')+'</div><p class="muted rv">شكل (18) المظاهر التضاريسية في دولة الكويت · <a href="#book/95" data-book="95">الكتاب ص 95</a></p>'+
      '</div></section>'+
      tourHTML("g42-map",{imgs:[IMG.fig19],legend:"surface",len:12,label:"جولة على خريطة شكل (19)",hint:"جولة على خريطة الكتاب — مرّر أو اضغط «شغّل»",stops:[
        {x:.5,y:.5,z:1,k:"شكل (19)",t:"خريطة المظاهر والأشكال التضاريسية",p:"هذه خريطة الكتاب نفسها. ينحدر السطح من <b>الغرب</b> إلى <b>الشرق</b> نحو الخليج العربي. تابع 11 محطة.",arrows:[[.12,.5,.35,.5,.55,.55,"c-o"]],pins:[P(F19(130,500),"الغرب: أعلى","n"),P(F19(720,420),"الشرق: الخليج","s")]},
        {x:F19(643,461)[0],y:F19(643,461)[1],z:2.4,k:"1. الهضاب",t:"هضبة الأحمدي",p:"أرض مرتفعة عن سطح البحر، سطحها منبسط نسبيًا وتمتد لمساحة واسعة. تقع في <b>جنوب الكويت</b>، وارتفاعها بين <b>125 – 137 م</b> تقريبًا.",pins:[P(F19(643,461),"هضبة الأحمدي","w","125 – 137 م")]},
        {x:.5,y:.38,z:1.8,k:"2. التلال الشمالية",t:"جال الزور وكراع المرو واللياح",p:"<b>جال الزور</b> حافة صخرية تمتد بمحاذاة الساحل الشمالي الغربي لجون الكويت. وتلال <b>كراع المرو واللياح</b> أقل ارتفاعًا منه، وتمتد باتجاه الشمال الشرقي.",pins:[P(F19(597,280),"تلال جال الزور","n"),P(F19(467,316),"كراع المرو","s"),P(F19(376,271),"اللياح","n")]},
        {x:F19(570,484)[0],y:F19(570,484)[1],z:2.4,k:"3. التلال الجنوبية",t:"تل وارة وتلال برقان",p:"تضم التلال الجنوبية عدة تلال، أبرزها <b>تل وارة</b> و<b>تلال برقان</b> (يظهر برقان على الخريطة).",pins:[P(F19(570,484),"تل برقان","w")]},
        {x:.5,y:.55,z:1.5,k:"4. السهول",t:"سهل الدبدبة وسهل العدان",p:"مساحة واسعة من الأراضي المنبسطة قليلة الارتفاع. <b>الدبدبة</b> في الجزء الغربي والجنوبي، و<b>العدان</b> جنوب الكويت.",pins:[P(F19(378,416),"سهل الدبدبة","s"),P(F19(660,417),"سهل العدان","e")]},
        {x:.33,y:.38,z:1.6,k:"5. الوديان",t:"وادي الباطن ومنخفض أم الرمم",p:"مجارٍ مائية قديمة نشأت بجريان الأمطار الغزيرة ثم جفّت. <b>وادي الباطن</b> بمحاذاة الحدود الغربية (شمال شرقي – جنوب غربي)، و<b>منخفض أم الرمم</b> في شمال شرق الكويت.",arrows:[[F19(120,560)[0],F19(120,560)[1],F19(240,263)[0],F19(240,263)[1],F19(340,80)[0],F19(340,80)[1],"c-r"]],pins:[P(F19(240,263),"وادي الباطن","e"),P(F19(618,228),"منخفض أم الرمم","e")]},
        {x:F19(540,140)[0],y:F19(540,160)[1],z:2.3,k:"6. الكثبان الرملية",t:"تجمعات رملية تصنعها الرياح",p:"تظهر تلالًا منفردة أو سلاسل. من أمثلتها: <b>أم نقا</b> (على الخريطة) و<b>الهويملية</b> و<b>الصقيهية</b>.",photo:FG+"f098-088.jpg",pins:[P(F19(540,140),"كثبان أم نقا","w")]},
        {x:F19(560,182)[0],y:F19(560,182)[1],z:2.4,k:"7. الخباري",t:"منخفضات تجمع مياه الأمطار مؤقتًا",p:"تتجمع فيها مياه الأمطار والسيول ثم تتناقص بالتبخر والتسرب إلى التربة. أمثلة: <b>أم العيش</b> و<b>الروضتين</b>.",photo:FG+"f098-089.jpg",pins:[P(F19(597,193),"خبرة أم العيش","e"),P(F19(518,170),"خبرة الروضتين","w")]},
        {x:.75,y:.5,z:1.25,k:"8. الجزر",t:"تسع جزر كويتية",p:"بوبيان، وربة، فيلكا، مسكان، عوهة، أم النمل، أم المرادم، كبر، قاروه. <b>بوبيان أكبرها</b> (نحو 5% من مساحة الكويت) وفيها مشروع ميناء مبارك الكبير، و<b>قاروه أصغرها</b>، و<b>فيلكا</b> كانت مأهولة بالسكان.",pins:[P(F19(736,198),"بوبيان (الأكبر)","e"),P(F19(805,320),"فيلكا","e"),P(F19(937,577),"قاروه (الأصغر)","n"),P(F19(676,90),"وربة","w"),P(F19(817,471),"كبر","w")]},
        {x:F19(620,330)[0],y:F19(620,330)[1],z:2.2,k:"9. الخلجان",t:"جون الكويت",p:"أكبر الخلجان وأبرزها: مسطح مائي <b>ضحل</b> يمتد داخل اليابسة في منتصف الساحل، يتفرع منه <b>خليج كاظمة</b> غربًا و<b>خليج الصليبخات</b> جنوب غرب، وهو موطن لكثير من الكائنات البحرية والطيور.",pins:[P(F19(630,322),"جون الكويت","n")]},
        {x:.72,y:.65,z:1.5,k:"10. الرؤوس",t:"أجزاء من اليابس تمتد داخل البحر",p:"رأس الأرض، ورأس عجوزة قرب أبراج الكويت، ورأس كاظمة، ورأس الصبية، ورأس عشيرج، ورأس الجليعة، ورأس الزور.",pins:[P(F19(665,378),"رأس الأرض","w"),P(F19(740,573),"رأس الجليعة","w"),P(F19(782,632),"رأس الزور","e")]},
        {x:.74,y:.5,z:1.2,k:"11. الأخوار",t:"ممرات مائية ضيقة",p:"تمتد من البحر إلى داخل اليابسة. <b>خور عبدالله</b> من أكبرها، وخور الصبية وخور بوبيان وخور المفتح وخور العمي. أهميتها: تنوع الحياة البحرية والفطرية، والملاحة، والمشاريع السياحية مثل <b>منتزه الخيران</b>.",pins:[P(F19(778,158),"خور عبدالله","e"),P(F19(765,652),"خور العمي","w")]}
      ]})+
      '<section class="band band-sand"><div class="in">'+H.kick("الأشكال الصحراوية · ص 97")+H.h2('ماذا يحدث <span class="acc">بعد المطر</span>؟')+
        '<div class="cols"><div>'+H.co("def","الخباري",'<p>منخفضات صحراوية تتجمع فيها مياه الأمطار والسيول <b>بصورة مؤقتة</b>، ثم تتناقص مياهها تدريجيًا بفعل <b>التبخر</b> و<b>التسرب إلى التربة</b>.</p><p class="muted">أمثلة: خباري أم العيش والروضتين.</p>')+
        H.co("def","الكثبان الرملية",'<p>تجمعات رملية تتكون <b>بفعل الرياح</b>، تظهر على شكل تلال منفردة أو سلاسل.</p><p class="muted">أمثلة: الهويملية وأم نقا والصقيهية.</p>')+
        '<p class="rv">اسحب المقبض: الخبرة نفسها <b>جافة</b> ثم <b>بعد هطول الأمطار</b>.</p></div>'+
        H.cmp(A+"khabra_dry.jpg",A+"khabra_wet.jpg","قبل المطر: جافة","بعد المطر: شكل (21) خبرة","الصورة الجافة توضيحية مولّدة من صورة الكتاب · الكتاب ص 97")+'</div>'+
        H.kick("الساحل · ص 97 – 98")+H.h2('ساحل <span class="acc">متنوع</span>')+
        H.fig(FG+"f098-090.jpg","شكل (22) الأشكال الساحلية في دولة الكويت: خور · رأس · خليج · جزيرة","الأشكال الساحلية",98)+
        H.co("note","مظاهر ساحلية أخرى",'<p>ومن المظاهر الساحلية الأخرى <b>السبخات والشواطئ الرملية</b>؛ ويمكنك البحث عن أمثلة لها في الموقع الإلكتروني للهيئة العامة للبيئة.</p>')+
      '</div></section>'+
      H.end(L); },
    scenes:[{id:"g42-map",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 99",q:"ماذا سيحدث للأودية الجافة في المناطق الصحراوية عند هطول أمطار غزيرة عليها؟",ans:"<p>تجري فيها مياه الأمطار والسيول من جديد وتتجمع في المنخفضات (الخباري) بصورة مؤقتة، ثم تتناقص المياه تدريجيًا بالتبخر والتسرب إلى التربة.</p>"},
      {tag:"نشاط (2) · ص 99",type:"cls",q:"صنّف المناطق التالية حسب مظهر وأشكال السطح:",opts:["وادي","خبرة","تل","سهل"],items:[["الدبدبة",3],["الباطن",0],["أم العيش",1],["جال الزور",2]]},
      {tag:"نشاط (3) · ص 99",q:"لاحظ خريطة الكويت ثم نفّذ: أ- ضع (×) على رأس الأرض. ب- ضع (#) على أكبر الجزر. ج- ظلّل تلال جال الزور.",ans:"<p>أ- رأس الأرض: جنوب جون الكويت (شرق مدينة الكويت).<br>ب- أكبر الجزر: <b>بوبيان</b> في الشمال الشرقي.<br>ج- تلال جال الزور: الساحل الشمالي الغربي لجون الكويت.</p><p class=\"muted\">راجع المحطات 2 و8 و10 في جولة الخريطة أعلاه.</p>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"الجزيرة الأصغر مساحة في دولة الكويت اسمها:",opts:["قاروه","بوبيان","فيلكا","وربة"]},
      {tag:"تقويم الوحدة · طابق",type:"cls",q:"اختر من المجموعة (أ) ما يناسبها من المجموعة (ب):",opts:["الخلجان","الأخوار","الرؤوس"],items:[["الصليبخات",0],["العمي",1],["عشيرج",2]]},
      {tag:"صواب أم خطأ",type:"tf",q:"حدّد الصواب والخطأ:",items:[{s:"ينحدر سطح الكويت تدريجيًا من الشرق إلى الغرب.",ok:false,why:"ينحدر من الغرب إلى الشرق باتجاه الخليج العربي."},{s:"عدد الجزر الكويتية تسع جزر.",ok:true,why:"بوبيان، وربة، فيلكا، مسكان، عوهة، أم النمل، أم المرادم، كبر، قاروه."},{s:"وادي الباطن يمتد بمحاذاة الحدود الغربية لدولة الكويت.",ok:true,why:"باتجاه شمال شرقي وجنوب غربي."}]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [4-3] مناخ دولة الكويت (ص 100–103) ======================= */
  var NW=[[.06,.1,.36,.42,"c-o"],[.14,.4,.44,.68,"c-o"],[.3,.03,.58,.32,"c-o"]];
  DEFS["4-3"]={
    html:function(H,L){ return H.hero({title:'مناخ <span class="acc">الكويت</span>',sub:'صيف طويل حار جاف، وشتاء قصير معتدل إلى بارد نسبيًا قليل المطر. مناخ يعكس الموقع والبيئة الصحراوية.',
        chips:[{n:50,u:"°C",l:"قد تبلغها الحرارة في يوليو وأغسطس (45 – 50)"},{n:8,u:"°C",l:"قد تنخفض الصغرى دونها في يناير"},{n:4,l:"أنواع للرياح"},{n:2,l:"نوعان للأمطار"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("خمسة عناصر · ص 100")+H.h2('ماذا يصنع <span class="acc">المناخ</span>؟')+
        H.lead('ندرس مناخ الكويت من خلال عناصره الرئيسة: <b>درجة الحرارة</b>، و<b>الضغط الجوي</b>، و<b>الرياح</b>، و<b>الرطوبة</b>، و<b>الأمطار</b>. شاهد السنة شهرًا بشهر:')+
      '</div></section>'+
      H.track("g43-chart",1.9,'<div class="g34-chart"><div class="ttl">الحرارة والأمطار في مدينة الكويت خلال السنة</div><div class="g34-lgd"><span><i style="background:#e63b19"></i>العظمى</span><span><i style="background:#2563eb"></i>الصغرى</span><span><i style="background:#20b8ff"></i>المطر (mm)</span><span style="font-weight:400">معدلات تقريبية للتوضيح — ليست من الكتاب</span></div><svg class="cl" aria-label="رسم بياني للحرارة والأمطار"></svg></div>'+sidePanel()+H.hint(),"رسم بياني لمناخ الكويت")+
      '<section class="band band-cream"><div class="in">'+H.kick("أولًا · درجة الحرارة · ص 100")+H.h2('لماذا هذا <span class="acc">الحر</span>؟')+
        H.chain([["شدة الإشعاع الشمسي",""],["طول ساعات النهار",""],["صفاء السماء",""]])+
        '<p class="rv center" style="font-weight:900;font-size:1.3em;color:var(--acc)">↓ ارتفاع الحرارة 45 – 50°C في يوليو وأغسطس ↓</p>'+
        H.chain([["زيادة التبخر",""],["جفاف التربة وتفككها",""],["تطاير التربة بالرياح",""],["العواصف الترابية",""]])+
        H.imp('<p>مع بداية <b>نوفمبر</b> تبدأ الحرارة بالانخفاض تدريجيًا، ويعد <b>يناير</b> أبرد الشهور وقد تنخفض فيه الصغرى إلى <b>أقل من 8°C</b>.</p>')+
        H.kick("ثانيًا · الضغط الجوي · ص 100 – 101")+H.h2('نظامان <span class="acc">للضغط</span>')+
        '<div class="two">'+H.co("imp","الصيف",'<p>تقع الكويت تحت تأثير <b>منخفض الهند الموسمي</b>. ويؤدي ازدياد فرق الضغط بينه وبين المرتفعات الجوية غرب الكويت وحوض البحر المتوسط إلى نشاط <b>الرياح الشمالية الغربية</b> المثيرة للأتربة والرمال والعواصف الترابية.</p>')+
        H.co("note","الشتاء",'<p>تتأثر الكويت بـ<b>المرتفع الجوي الآسيوي</b>، فتسود <b>رياح شمالية باردة وجافة</b> تؤدي إلى انخفاض الحرارة في بعض الأيام.</p>')+'</div>'+
      '</div></section>'+
      tourHTML("g43-wind",{imgs:[IMG.winds],legend:"winds",label:"الرياح السائدة في الكويت",stops:[
        {x:.5,y:.5,z:1,k:"ثالثًا · الرياح · ص 101",t:"أنواع الرياح في دولة الكويت",p:"أربعة أنواع كما في جدول الكتاب. الأسهم على <b>خريطة شكل (23)</b> ص 101 تبيّن الاتجاهات السائدة. تابع كل نوع."},
        {x:.36,y:.34,z:1.7,k:"1",t:"الرياح الشمالية الغربية",p:"تهب من جهة <b>الشمال الغربي</b>، وهي <b>الرياح السائدة</b> في الكويت. جافة، ونشطة <b>شديدة الحرارة في الصيف</b>، و<b>باردة في الشتاء</b>. الأسهم الخضراء على خريطة الكتاب.",pins:[P([.32,.32],"شمالية غربية","s")]},
        {x:.36,y:.34,z:1.7,k:"2",t:"رياح السموم",p:"رياح شمالية غربية <b>جافة</b> تنشط في <b>فصل الصيف</b>، مسببة ارتفاع درجات الحرارة وإثارة <b>العواصف الترابية</b>. (نفس اتجاه الأسهم الخضراء في شكل 23).",photo:A+"dust_storm.jpg",pins:[P([.32,.32],"السموم","s","صيفًا")]},
        {x:.72,y:.56,z:1.7,k:"3",t:"رياح الكوس (الجنوبية الشرقية)",p:"رياح <b>جنوبية شرقية رطبة ودافئة</b>؛ ترتفع معها نسبة الرطوبة ودرجات الحرارة صيفًا، وتتكاثر السحب وتتساقط الأمطار شتاءً. الأسهم البرتقالية على خريطة الكتاب.",pins:[P([.74,.56],"الكوس","w","جنوبية شرقية")]},
        {x:.5,y:.5,z:1,k:"4",t:"السرايات",p:"عواصف <b>رعدية محلية مفاجئة</b>، تحدث غالبًا من أواخر الربيع حتى أوائل الصيف، مصحوبة بالغبار والرياح القوية والأمطار الغزيرة. <span class=\"muted\">لا يظهر لها رمز مستقل على خريطة شكل (23).</span>",photo:FG+"f103-095.jpg"}
      ]})+
      '<section class="band band-imm"><img class="bg" src="'+src(A+"dust_storm.jpg")+'" alt="" loading="lazy"><div class="in">'+H.kick("الرياح كما في الكتاب · ص 101")+H.h2('جدول <span class="acc">الرياح</span>')+
        H.fig(A+"winds_map.jpg","شكل (23) اتجاهات الرياح السائدة التي تهب على دولة الكويت","",101,"","winds")+H.fig(A+"winds_table.jpg","أنواع الرياح في دولة الكويت","جدول أنواع الرياح",101,"contain")+'</div></section>'+
      '<section class="band band-cream"><div class="in">'+H.kick("رابعًا · الرطوبة · ص 102")+H.h2('الساحل <span class="acc">أرطب</span>')+
        '<div class="cols"><div>'+H.lead('تزداد الرطوبة في <mark>المناطق الساحلية</mark> المطلة على الخليج العربي خاصة في الصيف، وتقل في <b>المناطق الداخلية الصحراوية</b>.')+'</div>'+
        '<div class="two">'+H.tiles([{h:"المناطق الساحلية",p:"رطوبة أعلى، خاصة صيفًا (قرب المسطح المائي ورياح الكوس الرطبة).",c:"#20b8ff"},{h:"المناطق الداخلية",p:"رطوبة أقل؛ بيئة صحراوية جافة.",c:"#d99a06"}])+'</div></div>'+
        H.kick("خامسًا · الأمطار · ص 102")+H.h2('قليلة <span class="acc">وغير منتظمة</span>')+
        H.lead('تتميز أمطار الكويت، كما في الأقاليم الصحراوية، بـ<b>قلّتها وعدم انتظامها</b> زمانًا ومكانًا، وتنقسم إلى نوعين:')+
        '<div class="cols"><div>'+H.co("note","1. الأمطار الإعصارية",'<p>ترتبط بـ<b>المنخفضات الجوية</b> في الشتاء، وغالبًا تهطل في <b>ديسمبر ويناير وفبراير</b>، وتكون عادة <b>مستمرة</b> قد تشمل معظم مناطق الكويت.</p>')+
        H.co("imp","2. الأمطار الرعدية",'<p>تحدث نتيجة <b>عدم الاستقرار الجوي</b>، وقد تصحبها عواصف رعدية وغبارية تُعرف محليًا بـ<b>(السرايات)</b>، وتنشط غالبًا في <b>مارس وأبريل ومايو</b>.</p>')+'</div>'+
        H.fig(FG+"f103-095.jpg","شكل (24) هطول الأمطار في دولة الكويت","",102)+'</div>'+
      '</div></section>'+
      H.end(L); },
    scenes:[{id:"g43-chart",type:"chart",dur:9000,cfg:{months:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
      tmax:[20,22,27,34,41,46,47,47,44,37,28,21],tmin:[8,10,14,19,25,28,30,29,26,21,14,9],rain:[30,11,18,12,2,0,0,0,0,2,18,26],hi:[6,7],notes:[
      {a:0,b:1,h:"<b>يناير أبرد الشهور</b>، وقد تنخفض الصغرى إلى أقل من 8°C. يسود <b>المرتفع الجوي الآسيوي</b> برياح شمالية باردة جافة، وتهطل <b>الأمطار الإعصارية</b> (ديسمبر – فبراير)."},
      {a:2,b:4,h:"<b>الأمطار الرعدية</b> تنشط في مارس وأبريل ومايو، وقد تصحبها عواصف رعدية وغبارية تعرف بـ<b>السرايات</b>."},
      {a:5,b:5,h:"يبدأ تأثير <b>منخفض الهند الموسمي</b>، فتنشط <b>الرياح الشمالية الغربية</b> المثيرة للأتربة والرمال."},
      {a:6,b:7,h:"<b>الذروة!</b> قد تتراوح الحرارة بين <b>45 – 50°C</b> بسبب شدة الإشعاع الشمسي وطول النهار وصفاء السماء. التبخر يجفف التربة فتزداد العواصف الترابية."},
      {a:8,b:9,h:"صيف <b>طويل حار وجاف</b>، والرطوبة أعلى في المناطق الساحلية."},
      {a:10,b:10,h:"مع بداية <b>نوفمبر</b> تبدأ درجات الحرارة بالانخفاض تدريجيًا."},
      {a:11,b:11,h:"شتاء <b>قصير معتدل إلى بارد نسبيًا</b>، وتبدأ <b>الأمطار الإعصارية</b> المرتبطة بالمنخفضات الجوية."}]}},
      {id:"g43-wind",type:"tour"}],
    qa:function(L){ return [
      {tag:"نشاط (1) أ · ص 103",q:"علّل: ارتفاع درجات الحرارة في دولة الكويت خلال فصل الصيف.",ans:"<p>لوقوعها ضمن نطاق الصحاري الجافة، ولشدة الإشعاع الشمسي وطول ساعات النهار وصفاء السماء في معظم أيام الصيف.</p>"},
      {tag:"نشاط (1) ب · ص 103",q:"علّل: ارتفاع نسبة الرطوبة في المناطق الساحلية مقارنة بالمناطق الداخلية.",ans:"<p>لقربها من مياه الخليج العربي (المسطح المائي يزيد الرطوبة)، خاصة في الصيف، بينما المناطق الداخلية صحراوية جافة.</p>"},
      {tag:"نشاط (2) · ص 103",q:"صمّم نشرة جوية قصيرة عن طقس دولة الكويت في شهر نوفمبر.",ans:"<p><b>نشرة نموذجية:</b> «طقس معتدل نهارًا يميل إلى البرودة ليلًا، مع بدء انخفاض درجات الحرارة تدريجيًا، ورياح شمالية غربية خفيفة إلى معتدلة، وفرصة لأمطار متفرقة مع بداية موسم الأمطار.»</p><p class=\"muted\">مثال؛ تقبل أي نشرة توضح الحرارة والرياح وحالة الجو.</p>"},
      {tag:"نشاط (3) · ص 103",q:"اقترح وسيلتين للتقليل من آثار العواصف الترابية في دولة الكويت.",ans:"<ul><li>التشجير وإنشاء الأحزمة الخضراء حول المدن.</li><li>حماية الغطاء النباتي في البر ومنع التعديات والرعي الجائر.</li></ul><p class=\"muted\">إجابة مقترحة.</p>"},
      {tag:"نشاط (4) · ص 103",q:"تخيّل أن مناخ دولة الكويت أصبح ممطرًا طوال العام. كيف ستتغير حياة الناس؟",ans:"<p>تتسع الزراعة والمراعي ويزيد الغطاء النباتي، وتتغير المساكن والملابس وأوقات العمل، وتقل العواصف الترابية، وتحتاج المدن إلى شبكات لتصريف مياه الأمطار.</p><p class=\"muted\">إجابة مفتوحة.</p>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"الأمطار التي ترتبط بحالات عدم الاستقرار والعواصف اسمها:",opts:["الأمطار الرعدية (السرايات)","الأمطار الإعصارية","أمطار الكوس","الأمطار الموسمية"],ans:"صُحّحت صياغة السؤال: في الكتاب ص 111 وردت «الإعصارية» بينما نص الدرس ص 102 ينسب عدم الاستقرار إلى <b>الأمطار الرعدية</b>."},
      {tag:"صنّف",type:"cls",q:"صنّف كل رياح حسب خصائصها:",opts:["الشمالية الغربية","السموم","الكوس","السرايات"],items:[["الرياح السائدة في الكويت",0],["جافة صيفية تثير العواصف الترابية",1],["جنوبية شرقية رطبة ودافئة",2],["عواصف رعدية محلية مفاجئة",3]]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [4-4] حدود الكويت (ص 104–106) ======================= */
  DEFS["4-4"]={
    html:function(H,L){ return H.hero({title:'حدود <span class="acc">الكويت</span>',sub:'حدود برية وبحرية رسّختها الاتفاقيات الدولية، وصمدت أمام التحديات حتى ترسيمها النهائي عام 1993م.',
        chips:[{n:685,u:"كم",l:"إجمالي طول الحدود تقريبًا"},{n:490,u:"كم",l:"الحدود البرية"},{n:500,u:"كم",l:"السواحل مع الجزر"},{n:12,u:"ميلًا",l:"البحر الإقليمي (ميل بحري)"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("تمهيد · ص 104")+H.h2('موقع <span class="acc">استراتيجي</span>… وحدود مهمة')+
        H.lead('أكسب الموقع حدود الكويت البرية والبحرية <b>أهمية إقليمية ودولية</b>؛ فهي تشترك بحدود برية مع <b>السعودية والعراق</b>، وتطل حدودها البحرية على <b>الخليج العربي</b> بما يوفر <mark>منافذ بحرية حيوية للتجارة والملاحة</mark>.')+
      '</div></section>'+
      tourHTML("g44-b",{imgs:[IMG.base],legend:"neighbors",label:"حدود دولة الكويت",stops:[
        {x:.5,y:.5,z:1,ov:["iq","sa","coast"],k:"أولًا · ص 104",t:"نحو 685 كم من الحدود",p:"يبلغ إجمالي طول حدود الكويت نحو <b>685 كم</b> تتوزع بين حدود برية وبحرية."},
        {x:.4,y:.5,z:1,ov:["iq","sa"],k:"1. الحدود البرية",t:"نحو 490 كم",p:"من المقومات الجغرافية والسيادية المهمة؛ تحدد نطاق الدولة وتفصلها عن الدول المجاورة.",pins:[P([.25,.3],"الحدود البرية","e","490 كم تقريبًا")]},
        {x:.35,y:.3,z:1.5,ov:["iq"],k:"مع العراق",t:"شمالًا وشمال غرب",p:"تمتد الحدود مع <b>جمهورية العراق</b> شمالًا وشمال غرب.",pins:[P([.4,.06],"جمهورية العراق","s")],arrows:[[.36,.4,.28,.2,"c-o"],[.45,.3,.45,.1,"c-o"]]},
        {x:.35,y:.72,z:1.5,ov:["sa"],k:"مع السعودية",t:"جنوبًا وجنوب غرب",p:"وتمتد مع <b>المملكة العربية السعودية</b> جنوبًا وجنوب غرب.",pins:[P([.35,.85],"المملكة العربية السعودية","n")],arrows:[[.3,.6,.22,.66,"c-y"],[.45,.8,.45,.92,"c-y"]]},
        {x:.68,y:.5,z:1.25,ov:["coast"],k:"2. الحدود البحرية",t:"سواحل نحو 500 كم",p:"يبلغ طول سواحل الكويت نحو <b>500 كم</b> بما في ذلك <b>سواحل الجزر</b>، وتوفر موارد طبيعية وممرات ملاحية وتدعم الأنشطة الاقتصادية والتجارية.",pins:[P([.74,.24],"سواحل بوبيان","e"),P([.75,.43],"فيلكا","e")]},
        {x:.68,y:.55,z:1.15,ov:["sea12","coast"],legend:"territorial",k:"البحر الإقليمي",t:"12 ميلًا بحريًا",p:"يُحدَّد البحر الإقليمي لدولة الكويت بمسافة <b>اثني عشر ميلًا بحريًا</b> تقاس من خطوط الأساس للبر الرئيسي والجزر الكويتية.<br><span class=\"muted\">النطاق الأزرق تقريبي للتوضيح.</span>",pins:[P([.86,.62],"البحر الإقليمي","w","12 ميلًا بحريًا")]}
      ]})+
      framesHTML("g44-time",{bg:FG+"f107-097.jpg",len:6,label:"التحديات الحدودية",rail:["1922","1932","1961","1973","1990","1991","1993"],frames:[
        '<p class="yr">1922</p><h3>مؤتمر العقير</h3><p>جرى فيه تحديد حدود الكويت بوضوح.</p>',
        '<p class="yr">1932</p><h3>استقلال العراق</h3><p>ظهرت مشكلة الحدود الكويتية العراقية عندما بدأت بعض الأنظمة الحاكمة فيه بإثارة <b>ادعاءات</b> تجاه الكويت رغم وضوح حدودها.</p>',
        '<p class="yr">1961</p><h3>ادعاء عبدالكريم قاسم</h3><p>ادّعى رئيس الوزراء العراقي عبدالكريم قاسم تبعية الكويت للعراق (كما سبق في الوحدة الأولى).</p>',
        '<p class="yr">1973</p><h3>الاعتداء على مركز الصامتة</h3><p>اعتداء عراقي على مركز الصامتة الحدودي بعد رفض الكويت التنازل عن أي جزء من أرضها، فاستشهد <b>اثنان من حرس الحدود</b> وأصيب آخرون.</p><img class="ph" src="'+src(FG+"f106-096.jpg")+'" alt="تشييع شهداء الواجب في حادثة الصامتة" loading="lazy">',
        '<p class="yr">1990</p><h3>2 أغسطس: الغزو العراقي الغاشم</h3><p>اجتاح الطاغية صدام حسين الكويت في <b>انتهاك صارخ</b> لسيادتها واستقلالها، فوقعت خسائر بشرية ومادية كبيرة. وتمسكت القيادة الكويتية بحق استعادة السيادة بمساندة الشعب وصموده.</p>',
        '<p class="yr">1991</p><h3>26 فبراير: التحرير</h3><p>بقيادة أمير الكويت الشيخ جابر الأحمد الجابر الصباح وولي عهده الشيخ سعد العبدالله السالم الصباح – رحمهما الله – وبدعم الدول الشقيقة والصديقة تحررت الكويت في حرب <b>(عاصفة الصحراء)</b>.</p>',
        '<p class="yr">1993</p><h3>ترسيم الحدود والقرار 833</h3><p>استكملت لجنة الأمم المتحدة ترسيم الحدود بين الكويت والعراق، وأصدر <b>مجلس الأمن القرار رقم (833)</b> الذي أكد اعتماد الحدود وضرورة احترامها، بما يؤكد سيادة كل دولة على أراضيها.</p>'
      ]})+
      '<section class="band band-cream"><div class="in">'+H.imp('<p><b>القرار 833 (1993م)</b> أكّد اعتماد الحدود التي رسمتها لجنة الأمم المتحدة وضرورة احترامها، فحمى سيادة الكويت ورسّخ الاستقرار في المنطقة.</p>')+
        '<div class="two">'+H.fig(FG+"f106-096.jpg","شكل (25) تشييع شهداء الواجب في حادثة الصامتة","",105)+H.fig(FG+"f107-097.jpg","شكل (26) فرحة تحرير دولة الكويت","",106)+'</div></div></section>'+
      H.end(L); },
    scenes:[{id:"g44-b",type:"tour"},{id:"g44-time",type:"frames",dur:11000}],
    qa:function(L){ return [
      {tag:"نشاط (1) · ص 106",type:"mcq",q:"تشترك دولة الكويت بحدود برية مع دولتين هما:",opts:["المملكة العربية السعودية وجمهورية العراق","العراق وإيران","السعودية وقطر","إيران والسعودية"]},
      {tag:"نشاط (2) · ص 106",q:"استنتج دور الحدود البرية والبحرية في دعم حركة التجارة والتواصل بين الكويت والدول المجاورة.",ans:"<p>الحدود البرية تنظم حركة الأفراد والبضائع عبر المنافذ (العبدلي، السالمي، النويصيب) وتربط شبه الجزيرة العربية بالعراق، والحدود البحرية توفر منافذ وممرات ملاحية حيوية للتجارة على الخليج العربي.</p>"},
      {tag:"نشاط (3) · ص 106",q:"كيف أسهم قرار مجلس الأمن رقم (833) في حماية سيادة الكويت وتعزيز الاستقرار في المنطقة؟",ans:"<p>أكّد اعتماد الحدود التي رسمتها لجنة الأمم المتحدة عام 1993م وضرورة احترامها، فأصبحت الحدود معترفًا بها دوليًا، مما يحمي سيادة الكويت على أراضيها ويمنع الادعاءات ويعزز الاستقرار.</p>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"يبلغ طول حدود دولة الكويت البرية والبحرية نحو:",opts:["685 كم","490 كم","500 كم","17,818 كم"]},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"حرب تحرير دولة الكويت من غزو النظام العراقي الغاشم عام 1991م اسمها:",opts:["عاصفة الصحراء","درع الجزيرة","الصامتة","العقير"]},
      {tag:"رتّب",type:"cls",q:"اربط كل حدث بعامه:",opts:["1922","1973","1990","1993"],items:[["مؤتمر العقير",0],["الاعتداء على مركز الصامتة",1],["الغزو العراقي الغاشم",2],["القرار 833 وترسيم الحدود",3]]}
    ].concat(quizFrom(L)); }
  };

  /* ======================= [4-5] سكان الكويت (ص 107–110) ======================= */
  DEFS["4-5"]={
    html:function(H,L){ return H.hero({title:'سكان <span class="acc">الكويت</span>',sub:'من أول تعداد رسمي عام 1957م إلى أكثر من خمسة ملايين نسمة: نمو وتركيبة وتحديات.',
        chips:[{n:5237375,l:"نسمة (31/12/2025)"},{n:1957,l:"أول تعداد سكاني رسمي"},{n:2.35,dec:2,u:"ضعف",l:"غير الكويتيين مقارنة بالكويتيين"}]},L)+
      '<section class="band band-cream"><div class="in">'+H.kick("مفهوم · ص 107")+H.h2('ما <span class="acc">التركيبة السكانية</span>؟')+
        H.def("التركيبة السكانية","خصائص السكان في الدولة من حيث العدد والعمر والجنس والجنسية ومكان السكن والتعليم والعمل والتوزيع الجغرافي.",107)+
        H.fig(A+"pop_traits.jpg","خصائص التركيبة السكانية الثمانية","خصائص التركيبة السكانية",108,"contain")+
        H.imp('<p>بمعرفة خصائص التركيبة السكانية تفهم مؤسسات الدولة <b>طبيعة المجتمع واحتياجاته</b>، وتخطط بصورة أفضل لـ<mark>التعليم والصحة والإسكان</mark> وتوفير فرص العمل.</p>')+
      '</div></section>'+
      '<section class="band band-sand"><div class="in">'+H.kick("أولًا · النمو السكاني · ص 108")+H.h2('عاملان <span class="acc">للنمو</span>')+
        '<div class="two">'+H.fig(A+"inc1.jpg","<b>1. الزيادة الطبيعية:</b> الفرق بين عدد المواليد وعدد الوفيات.","الزيادة الطبيعية",108,"contain")+H.fig(A+"inc2.jpg","<b>2. الزيادة غير الطبيعية:</b> الزيادة الناتجة عن الهجرة الوافدة إلى الدولة.","الزيادة غير الطبيعية",108,"contain")+'</div>'+
        '<div class="two">'+H.co("ex","أسهم النمو في",'<ul><li>توفير الأيدي العاملة</li><li>تنشيط الحركة الاقتصادية</li><li>تعدد الخبرات</li><li>دعم خطط التنمية</li></ul>')+H.co("imp","واحتاج إلى",'<ul><li>مزيد من الخدمات التعليمية والصحية والإسكانية</li><li>توفير فرص العمل</li><li>تنظيم التخطيط العمراني</li></ul>')+'</div>'+
      '</div></section>'+
      H.track("g45-pop",2,'<div class="g34-pop"><div class="lgd"><span><i style="background:#2fd27a"></i>كويتيون</span><span><i style="background:#ff5a1f"></i>غير كويتيين</span><span><i style="background:#5b78b8"></i>الإجمالي</span></div>'+
        [["1990",[["k"],["n"]]],["1995",[["t"]]],["2025",[["k"],["n"]]]].map(function(c){ return '<div class="col"><div class="val"></div><div class="bar" style="height:0">'+c[1].map(function(s){return '<div class="seg '+s[0]+'"></div>';}).join('')+'</div><div class="yr">'+c[0]+'</div></div>'; }).join('')+
        '</div>'+sidePanel()+H.hint(),"نمو سكان الكويت")+
      '<section class="band band-cream"><div class="in">'+H.kick("ثانيًا · التحديات · ص 108 – 109")+H.h2('اختلال <span class="acc">التركيبة</span>')+
        '<div class="tiles rv">'+[[2141465,"قبيل الغزو 1990م","#5b78b8"],[72,"% غير كويتيين عام 1990م","#ff5a1f"],[1577598,"أول تعداد بعد التحرير 1995م","#1f6f8b"],[1562943,"كويتيون (2025م)","#2f9a5b"],[3674432,"غير كويتيين (2025م)","#e63b19"]].map(function(x){ return '<div class="tile" style="--c:'+x[2]+'"><b class="ltr" style="font-size:1.6em;color:'+x[2]+'" data-count="'+x[0]+'">0</b><p>'+x[1]+'</p></div>'; }).join('')+'</div>'+
        H.imp('<p>عدد غير الكويتيين يعادل نحو <b>2.35 ضعف</b> عدد الكويتيين؛ وهذا مؤشر واضح على <mark>اختلال التركيبة السكانية</mark>، لأنه يؤثر في توازن المجتمع من حيث الجنسية والعمل والخدمات، فترتب عليه <b>ضغط متزايد على المرافق العامة والخدمات</b>، وازدادت الحاجة إلى <b>تنظيم سوق العمل</b>.</p>')+
        '<div class="cols"><div>'+H.def("العمالة الهامشية","عمالة زائدة أو قليلة المهارة لا يحتاجها سوق العمل.",109)+
        H.co("ex","الحل",'<p>الحد من العمالة الهامشية، وتشجيع <b>إحلال الكوادر الوطنية</b> في بعض القطاعات، بما يحقق توازنًا سكانيًا واجتماعيًا واقتصاديًا أفضل ويحافظ على <b>استقرار المجتمع وهويته الوطنية</b>.</p>')+'</div>'+
        H.fig(FG+"f110-100.jpg","شكل (27) عمال دون عمل واضح","",109)+'</div>'+
      '</div></section>'+
      H.end(L); },
    scenes:[{id:"g45-pop",type:"pop",dur:9000,cfg:{max:5600000,bars:[
        {total:2141465,parts:[{v:599610},{v:1541855}]},{total:1577598,parts:[{v:1577598}]},{total:5237375,parts:[{v:1562943},{v:3674432}]}],notes:[
        '<div class="cnt">قبيل الغزو · ص 108</div><h3>1990م: نحو 2,141,465 نسمة</h3><div class="tx">شكّل غير الكويتيين نحو <b>72%</b> من السكان (≈ 1,541,855). التقسيم في العمود محسوب من النسبة.</div>',
        '<div class="cnt">بعد التحرير · ص 109</div><h3>1995م: نحو 1,577,598 نسمة</h3><div class="tx">خروج أعداد كبيرة، ولا سيما العمالة الوافدة، أثناء الغزو وبعده؛ فانخفض الإجمالي بنحو <b class="ltr">563,867</b> نسمة عن 1990م (أول تعداد رسمي بعد التحرير).</div>',
        '<div class="cnt">الهيئة العامة للمعلومات المدنية · 31/12/2025</div><h3>2025م: نحو 5,237,375 نسمة</h3><div class="tx">كويتيون <b class="ltr">1,562,943</b> · غير كويتيين <b class="ltr">3,674,432</b>.</div>',
        '<div class="cnt">النتيجة</div><h3>غير الكويتيين ≈ 2.35 ضعف</h3><div class="tx">عادت أعداد غير الكويتيين إلى الارتفاع مع توسع النشاط الاقتصادي وزيادة الحاجة إلى الأيدي العاملة، فبرز <b>اختلال التركيبة السكانية</b> تحديًا مهمًا.</div>']}}],
    qa:function(L){ return [
      {tag:"نشاط (1) أ · ص 110",q:"عدّد نقطتين من خصائص التركيبة السكانية.",ans:"<p>العدد – العمر – الجنس – الجنسية – مكان السكن – التعليم – العمل – التوزيع الجغرافي (يكفي اثنتان).</p>"},
      {tag:"نشاط (1) ب · ص 110",q:"عدّد نقطتين من الآثار السلبية لزيادة عدد السكان غير الكويتيين.",ans:"<ul><li>ضغط متزايد على المرافق العامة والخدمات.</li><li>اختلال توازن المجتمع من حيث الجنسية والعمل، وظهور العمالة الهامشية.</li></ul>"},
      {tag:"نشاط (2) · ص 110",type:"mcq",q:"بلغ عدد سكان دولة الكويت (5,237,375) نسمة حسب إحصائية عام:",opts:["2025م","2022م","2023م","2024م"]},
      {tag:"نشاط (3) · ص 110",q:"فرّق بين الزيادة الطبيعية والزيادة غير الطبيعية من حيث المفهوم.",ans:"<table><tr><th>الزيادة الطبيعية</th><th>الزيادة غير الطبيعية</th></tr><tr><td>الفرق بين عدد المواليد وعدد الوفيات.</td><td>الزيادة الناتجة عن الهجرة الوافدة إلى الدولة.</td></tr></table>"},
      {tag:"تقويم الوحدة · أكمل",type:"mcq",q:"العام الذي أجري فيه أول تعداد رسمي للسكان في دولة الكويت:",opts:["1957م","1961م","1995م","1990م"]},
      {tag:"تقويم الوحدة · علّل",q:"علّل: اختلال التركيبة السكانية في دولة الكويت عام 1990م.",ans:"<p>لأن غير الكويتيين شكّلوا نحو 72% من إجمالي السكان قبيل الغزو، ثم خرجت أعداد كبيرة من السكان ولا سيما العمالة الوافدة مع وقوع الغزو العراقي الغاشم، فتغيرت التركيبة وانخفض العدد.</p>"}
    ].concat(quizFrom(L)); }
  };

  /* ======================= مجسّمات ثلاثية الأبعاد لكل درس ======================= */
  function KP(lat,lon){ var k=KB(lat,lon); return [k[0]*1600,k[1]*1191]; }
  function SP(id,ll,l,h,tx,d){ var k=KB(ll[0],ll[1]); return {id:id,x:k[0],y:k[1],l:l,h:h,tx:tx,d:d}; }
  function CD(id,ll,o){ var k=KB(ll[0],ll[1]); o.id=id; o.x=k[0]; o.y=k[1]; return o; }
  function arrowSVG(id,col,lines){
    return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+col+'"/></marker></defs>'+
      lines.map(function(L){ var a=KP(L[0],L[1]), b=KP(L[2],L[3]), m=L[4]?KP(L[4],L[5]):[(a[0]+b[0])/2,(a[1]+b[1])/2];
        return '<path d="M'+a[0].toFixed(0)+','+a[1].toFixed(0)+' Q'+m[0].toFixed(0)+','+m[1].toFixed(0)+' '+b[0].toFixed(0)+','+b[1].toFixed(0)+'" fill="none" stroke="'+col+'" stroke-width="16" stroke-linecap="round" stroke-dasharray="40 26" marker-end="url(#'+id+')"/>'; }).join('');
  }
  var BASE={tex:A+"map_base.jpg",w:1600,h:1191,alt:"مجسّم خريطة دولة الكويت"};
  function dcfg(o){ for(var k in BASE) if(o[k]==null) o[k]=BASE[k]; return o; }
  var LL={city:[29.36,48.0],shw:[29.355,47.925],shu:[29.03,48.165],mub:[29.87,48.2],bay:[29.45,47.86],ahm:[29.03,48.05],jah:[29.34,47.66],abd:[30.06,47.72],sal:[29.07,46.75],nuw:[28.56,48.38],fai:[29.44,48.33],iq:[29.95,47.1],sa:[28.75,47.2],gulf:[29.1,48.62]};
  var DIOS={
  "3-1":{before:"شاهد من دولة الكويت",id:"g31-dio",cfg:dcfg({label:"المكان وحدة متكاملة",bg:"radial-gradient(ellipse at 35% 30%,#3b5bd1 0,#1b2f74 45%,#0a1236 100%)",
    layers:[{id:"nat",label:"خصائص طبيعية: السطح",c:"#7ee081",src:A+"dio_relief.png",ty:4},{id:"hum",label:"خصائص بشرية: السكان والعمران",c:"#ff8fb3",src:A+"dio_pop.png",ty:14}],
    spots:[SP("bay",LL.bay,"جون الكويت","جون الكويت (خاصية طبيعية)","مسطح مائي ضحل يمتد داخل اليابسة في منتصف الساحل. <b>الجغرافي يسأل:</b> ما الذي يميز هذا المكان؟","b"),
      SP("city",LL.city,"مدينة الكويت","مدينة الكويت (خاصية بشرية)","تجمّع السكان والعمران على الساحل. <b>الجغرافي يسأل:</b> لماذا ظهرت هذه الخصائص هنا؟ وكيف أثرت في حياة الإنسان؟"),
      SP("ahm",LL.ahm,"هضبة الأحمدي","هضبة الأحمدي (خاصية طبيعية)","أرض مرتفعة منبسطة نسبيًا جنوب الكويت (125 – 137 م تقريبًا · ص 96). <b>الجغرافي يسأل:</b> ما العوامل التي أثرت في هذا المكان؟")],
    steps:[{cam:[0,0,.95],cnt:"نظرة الجغرافي إلى المكان · ص 69",h:"خريطة مسطحة… أم مكان حيّ؟",tx:"يدرس الجغرافي <b>المكان</b> بوصفه <b>وحدة متكاملة</b>. مرّر لترى خريطة الكويت تتحول إلى مجسّم."},
      {cam:[56,-34,1],h:"دولة الكويت: مكان واحد",tx:"جزء من سطح الأرض له <b>خصائص طبيعية وبشرية</b> تجعله مختلفًا عن غيره."},
      {cam:[58,-40,1],lift:{nat:110},h:"1. ما الذي يميز هذا المكان؟",tx:"طبقة <b>الخصائص الطبيعية</b>: السطح ينحدر من الغرب إلى الشرق نحو الخليج (ص 95)."},
      {cam:[60,-46,1],lift:{nat:90,hum:210},h:"2. لماذا ظهرت هذه الخصائص هنا؟",tx:"فوقها طبقة <b>الخصائص البشرية</b>: السكان والعمران (توزيع توضيحي)."},
      {cam:[54,-30,1.05],lift:{nat:4,hum:10},h:"3 و 4. العوامل وأثرها في الإنسان",tx:"تنطبق الطبقات معًا: المكان <b>وحدة متكاملة</b>. <b>المس النقاط النابضة</b> لترى أسئلة الجغرافي على أماكن حقيقية."}]})},
  "3-2":{before:"شاهد من دولة الكويت",id:"g32-dio",cfg:dcfg({label:"موانئ الكويت على المجسّم",bg:"radial-gradient(ellipse at 60% 30%,#0e7490 0,#0b3b66 50%,#06142e 100%)",
    layers:[{id:"rt",label:"طرق التجارة",c:"#ffd166",ty:4,svg:arrowSVG("g32a","#ffd166",[[29.36,47.98,29.25,48.85,29.5,48.5],[29.03,48.17,28.75,48.85,28.9,48.6],[29.87,48.2,29.75,48.85,29.9,48.6]])}],
    spots:[SP("shw",LL.shw,"ميناء الشويخ","ميناء الشويخ","قريب من مدينة الكويت، ومن <b>الموانئ التجارية الرئيسة</b> في استقبال البضائع والسلع."),
      SP("shu",LL.shu,"ميناء الشعيبة","ميناء الشعيبة والأحمدي","لتصدير <b>النفط ومشتقاته</b> والأنشطة الصناعية."),
      SP("mub",LL.mub,"ميناء مبارك الكبير","ميناء مبارك الكبير","مشروع في <b>جزيرة بوبيان</b> يتمتع بموقع استراتيجي في <b>شمال الخليج العربي</b>.")],
    steps:[{cam:[50,-24,1],cnt:"الموقع والتجارة · ص 72 – 73",h:"منفذ بحري على الخليج العربي",tx:"منح الموقع النسبي دولة الكويت <b>منفذًا بحريًا</b> ربطها بالأسواق العالمية."},
      {cam:[58,-38,1.05],hot:["shw"],h:"ميناء الشويخ",tx:"<b>المس النقطة النابضة</b> لقراءة بطاقة الميناء."},
      {cam:[58,-44,1.05],hot:["shu"],h:"ميناء الشعيبة والأحمدي",tx:"لتصدير <b>النفط ومشتقاته</b>."},
      {cam:[56,-50,1.05],hot:["mub"],h:"ميناء مبارك الكبير",tx:"في <b>جزيرة بوبيان</b> شمال الخليج العربي."},
      {cam:[60,-36,1],lift:{rt:70},h:"موانئ تربط الكويت بالعالم",tx:"ترتفع طبقة <b>طرق التجارة</b>: تسهيل الاستيراد والتصدير وتنشيط النقل البحري."}]})},
  "3-3":{before:"ثالثًا · ص 77",id:"g33-dio",cfg:dcfg({label:"طبقات البيئة الطبيعية والإنسان",bg:"radial-gradient(ellipse at 40% 30%,#6d3fd1 0,#2a1f6e 50%,#0b0a2a 100%)",
    layers:[{id:"rel",label:"التضاريس",c:"#7ee081",src:A+"dio_relief.png",ty:4},{id:"heat",label:"المناخ: الحرارة",c:"#ff7a45",src:A+"dio_heat.png",ty:12},{id:"hum",label:"الإنسان ونشاطه",c:"#ff8fb3",src:A+"dio_pop.png",ty:20}],
    steps:[{cam:[56,-36,1],cnt:"الجغرافيا الطبيعية · ص 75 – 77",h:"البيئة الطبيعية طبقات",tx:"مثال على مجسّم دولة الكويت: نفصل <b>عناصر البيئة الطبيعية</b> طبقةً طبقة."},
      {cam:[58,-40,1],lift:{rel:100},h:"طبقة التضاريس",tx:"الشكل الطبيعي لسطح الأرض."},
      {cam:[60,-44,1],lift:{rel:80,heat:180},h:"طبقة المناخ",tx:"الحرارة وغيرها من عناصر المناخ فوق التضاريس."},
      {cam:[61,-48,1],lift:{rel:70,heat:150,hum:240},h:"طبقة الإنسان",tx:"الإنسان يعيش فوق هذه الطبقات ويتأثر بها <b>ويؤثر فيها</b> (توزيع توضيحي)."},
      {cam:[54,-32,1.05],lift:{rel:4,heat:10,hum:16},h:"العلاقة المتبادلة",tx:"تنطبق الطبقات: لا يمكن فهم أي عنصر بمعزل عن غيره."}]})},
  "3-4":{before:"ثالثًا · ص 82",id:"g34-dio",cfg:dcfg({label:"حدود الكويت على المجسّم",bg:"radial-gradient(ellipse at 40% 30%,#b91c1c 0,#4c1022 50%,#12060f 100%)",
    layers:[{id:"iq",label:"حدود برية: العراق",c:"#ff9a3c",src:A+"ov_iraq.png",ty:4},{id:"sa",label:"حدود برية: السعودية",c:"#ffd23c",src:A+"ov_saudi.png",ty:12},{id:"sea",label:"حدود بحرية",c:"#4cc9f0",src:A+"ov_sea12.png",ty:20}],
    spots:[SP("abd",LL.abd,"منفذ العبدلي","منفذ العبدلي","بين دولة الكويت و<b>جمهورية العراق</b>."),SP("sal",LL.sal,"منفذ السالمي","منفذ السالمي","بين دولة الكويت و<b>المملكة العربية السعودية</b>."),SP("nuw",LL.nuw,"منفذ النويصيب","منفذ النويصيب","بين دولة الكويت و<b>المملكة العربية السعودية</b>، ويسهم في تسهيل التجارة وحركة النقل.")],
    steps:[{cam:[54,-30,1],cnt:"الحدود السياسية · ص 81 – 83",h:"دولة لها حدود",tx:"الحدود خطوط تحدد نطاق الدولة وتفصلها عن جيرانها."},
      {cam:[58,-38,1],lift:{iq:90},h:"مع جمهورية العراق",tx:"من <b>الشمال والشمال الغربي</b>."},
      {cam:[58,-44,1],lift:{iq:70,sa:150},h:"مع المملكة العربية السعودية",tx:"من <b>الجنوب والجنوب الغربي</b>."},
      {cam:[60,-48,1],lift:{iq:50,sa:110,sea:200},h:"على الخليج العربي",tx:"تحمي الحدود البحرية <b>الثروات الطبيعية والمياه الإقليمية</b>."},
      {cam:[56,-34,1.05],lift:{iq:4,sa:8,sea:12},h:"المنافذ الحدودية",tx:"<b>المس النقاط النابضة</b>: العبدلي والسالمي والنويصيب."}]})},
  "3-5":{before:"أنماط التوزيع · ص 85",id:"g35-dio",cfg:dcfg({label:"الكثافة السكانية على المجسّم",bg:"radial-gradient(ellipse at 40% 30%,#be185d 0,#4a1251 50%,#12061f 100%)",
    layers:[{id:"pop",label:"توزيع السكان (توضيحي)",c:"#ff8fb3",src:A+"dio_pop.png",ty:4}],
    cards:[CD("p",[29.9,47.35],{type:"num",t:"عدد السكان",v:["5,237,375"],lb:["نسمة · 31/12/2025"]}),CD("a",[29.0,47.0],{type:"num",t:"المساحة",v:["17,818"],lb:["كم²"]}),CD("d",LL.city,{type:"num",t:"الكثافة السكانية",v:["≈ 294"],lb:["نسمة / كم²"]})],
    steps:[{cam:[56,-34,1],cnt:"الكثافة السكانية · ص 84",h:"كم شخصًا في كل كم²؟",tx:"الكثافة السكانية = عدد السكان ÷ المساحة."},
      {cam:[58,-38,1],cards:["p"],h:"البسط: عدد السكان",tx:"نحو <b class=\"ltr\">5,237,375</b> نسمة."},
      {cam:[58,-42,1],cards:["p","a"],h:"المقام: المساحة",tx:"نحو <b class=\"ltr\">17,818</b> كم²."},
      {cam:[60,-46,1.05],cards:["d"],h:"الناتج",tx:"5,237,375 ÷ 17,818 ≈ <b>294 نسمة/كم²</b>."},
      {cam:[58,-40,1.05],lift:{pop:120},h:"لكن التوزيع ليس متساويًا",tx:"ترتفع طبقة السكان: يتركز معظمهم قرب الساحل (توزيع توضيحي). وهذا ما تشرحه <b>أنماط التوزيع</b>."}]})},
  "4-1":{before:"جوانب الموقع · ص 93",id:"g41-dio",cfg:dcfg({label:"موقع الكويت على المجسّم",bg:"radial-gradient(ellipse at 40% 30%,#0f766e 0,#0b3a4a 50%,#05141f 100%)",
    layers:[{id:"grid",label:"دوائر العرض وخطوط الطول",c:"#ffd166",ty:4,svg:(function(){ var s=""; [28.5,29,29.5,30].forEach(function(la){ var a=KP(la,46.5),b=KP(la,48.75); s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#ffd166" stroke-width="5"/>'; }); [46.5,47,47.5,48,48.5].forEach(function(lo){ var a=KP(30.2,lo),b=KP(28.4,lo); s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#ffd166" stroke-width="5"/>'; }); return s; })()}],
    spots:[SP("iq",LL.iq,"العراق","جمهورية العراق","تحد الكويت من <b>الشمال والشمال الغربي</b>."),SP("sa",LL.sa,"السعودية","المملكة العربية السعودية","تحد الكويت من <b>الجنوب والجنوب الغربي</b>."),SP("gulf",LL.gulf,"الخليج العربي","الخليج العربي","يحد الكويت من <b>الشرق</b>.")],
    cards:[CD("ar",[29.05,47.5],{type:"num",t:"المساحة",v:["17,818"],lb:["كم² تقريبًا"]})],
    steps:[{cam:[50,-20,.95],cnt:"الموقع · ص 92 – 93",h:"أين تقع الكويت؟",tx:"في <b>الجزء الجنوبي الغربي من قارة آسيا</b>، وفي <b>الركن الشمالي الشرقي من شبه الجزيرة العربية</b>."},
      {cam:[56,-32,1],cards:["ar"],h:"مساحتها نحو 17,818 كم²",tx:"بطاقة المساحة تقفز من قلب الخريطة."},
      {cam:[58,-42,1],h:"الموقع النسبي",tx:"<b>المس النقاط النابضة</b>: العراق والسعودية والخليج العربي."},
      {cam:[62,-50,1],lift:{grid:120},h:"الموقع الفلكي",tx:"ترتفع شبكة <b>دوائر العرض وخطوط الطول</b> التي تحدد الموقع الفلكي."},
      {cam:[0,0,.95],lift:{grid:6},h:"من الأعلى",tx:"تعود الشبكة إلى الخريطة: الكويت بين دائرتي عرض <b class=\"ltr\">28.6</b> و<b class=\"ltr\">30.6</b> شمالًا كما في الكتاب."}]})},
  "4-2":{before:"الساحل · ص 97 – 98",id:"g42-dio",cfg:{tex:A+"map_fig19.jpg",w:1663,h:1239,alt:"مجسّم شكل (19)",legend:"surface",label:"مجسّم المظاهر التضاريسية",bg:"radial-gradient(ellipse at 40% 30%,#a16207 0,#4a2c0b 50%,#140b03 100%)",
    layers:[{id:"rel",label:"ينحدر السطح من الغرب إلى الشرق",c:"#7ee081",src:A+"dio_relief.png",ty:4}],
    spots:[["ahm",643,461,"هضبة الأحمدي","أرض مرتفعة منبسطة نسبيًا جنوب الكويت، ارتفاعها <b>125 – 137 م</b> تقريبًا."],["zor",597,280,"جال الزور","حافة صخرية بمحاذاة الساحل الشمالي الغربي لجون الكويت."],["bat",240,263,"وادي الباطن","مجرى مائي قديم بمحاذاة الحدود الغربية."],["kh",597,193,"خبرة أم العيش","منخفض تتجمع فيه مياه الأمطار مؤقتًا."],["bub",736,198,"بوبيان","أكبر الجزر الكويتية (نحو 5% من مساحة الكويت)."],["fai",805,320,"فيلكا","جزيرة كانت مأهولة بالسكان."]].map(function(q){ return {id:q[0],x:q[1]/1024,y:q[2]/763,l:q[3],h:q[3],tx:q[4]}; }),
    steps:[{cam:[54,-30,1],cnt:"مميزات السطح · ص 95",h:"خريطة الكتاب مجسّمة",tx:"شكل (19) يتحول إلى قطعة أرض عائمة."},
      {cam:[62,-60,1.05],lift:{rel:120},h:"الانحدار العام",tx:"ينحدر السطح من <b>الغرب</b> (الأعلى) إلى <b>الشرق</b> نحو الخليج العربي."},
      {cam:[56,-36,1.05],lift:{rel:4},hot:["ahm","zor","bat","kh"],h:"أشكال اليابس",tx:"<b>المس النقاط النابضة</b>: هضبة، وتلال، ووادٍ، وخبرة."},
      {cam:[56,-46,1.05],hot:["bub","fai"],h:"الجزر",tx:"بوبيان أكبرها، وفيلكا كانت مأهولة."}]}},
  "4-3":{before:"خامسًا · الأمطار · ص 102",id:"g43-dio",cfg:dcfg({label:"طبقات مناخ الكويت",bg:"radial-gradient(ellipse at 40% 30%,#ea580c 0,#5c1d0b 50%,#160703 100%)",
    layers:[{id:"heat",label:"الحرارة",c:"#ff7a45",src:A+"dio_heat.png",ty:4},{id:"wind",label:"الرياح الشمالية الغربية",c:"#e9f1ff",ty:12,svg:arrowSVG("g43w","#e9f1ff",[[30.0,46.9,29.2,47.9],[29.6,46.7,28.8,47.7],[30.05,47.5,29.4,48.4],[29.2,46.7,28.6,47.5]])},{id:"rain",label:"الأمطار (شتاءً وربيعًا)",c:"#5aa9ff",src:A+"dio_rain.png",ty:20}],
    cards:[CD("t",[29.2,47.4],{type:"bar",t:"درجة الحرارة (من الكتاب)",v:[50,8],max:50,lb:["يوليو – أغسطس","يناير"],fmt:["45 – 50°C","< 8°C"],c:["#e63b19","#2563eb"]})],
    steps:[{cam:[56,-34,1],cnt:"عناصر المناخ · ص 100 – 102",h:"مناخ الكويت طبقات",tx:"نرفع عناصر المناخ عن المجسّم واحدًا تلو الآخر."},
      {cam:[58,-40,1],lift:{heat:110},cards:["t"],h:"الحرارة",tx:"قد تبلغ <b>45 – 50°C</b> في يوليو وأغسطس، ويناير أبرد الشهور (الصغرى أقل من 8°C)."},
      {cam:[60,-46,1],lift:{heat:80,wind:180},h:"الرياح",tx:"تسود <b>الرياح الشمالية الغربية</b> المثيرة للأتربة والرمال."},
      {cam:[61,-50,1],lift:{heat:60,wind:140,rain:240},h:"الأمطار",tx:"<b>إعصارية</b> في الشتاء و<b>رعدية</b> في الربيع (توزيع البقع توضيحي)."},
      {cam:[54,-32,1.05],lift:{heat:4,wind:10,rain:16},h:"تجتمع العناصر",tx:"صيف طويل حار جاف، وشتاء قصير معتدل قليل المطر."}]})},
  "4-4":{before:"تمهيد · ص 104",after:true,id:"g44-dio",cfg:dcfg({label:"أطوال حدود الكويت",bg:"radial-gradient(ellipse at 40% 30%,#1d4ed8 0,#14205e 50%,#060a24 100%)",
    layers:[{id:"land",label:"الحدود البرية ≈ 490 كم",c:"#ffb03c",src:A+"ov_iraq.png",ty:4},{id:"land2",label:"",c:"#ffb03c",src:A+"ov_saudi.png",ty:4},{id:"coast",label:"السواحل ≈ 500 كم",c:"#4cc9f0",src:A+"ov_coast.png",ty:12},{id:"sea",label:"البحر الإقليمي 12 ميلًا بحريًا",c:"#a78bfa",src:A+"ov_sea12.png",ty:20}],
    cards:[CD("len",[29.6,47.2],{type:"bar",t:"أطوال الحدود (كم)",v:[490,500],max:500,lb:["برية","سواحل"],fmt:["490","500"],c:["#ff9a3c","#2196f3"],u:"كما في الكتاب · ص 104"}),CD("nm",LL.gulf,{type:"num",t:"البحر الإقليمي",v:["12"],lb:["ميلًا بحريًا"]})],
    steps:[{cam:[54,-28,1],cnt:"حدود الكويت · ص 104",h:"نحو 685 كم من الحدود",tx:"تتوزع بين حدود برية وبحرية."},
      {cam:[58,-38,1],lift:{land:100,land2:100},cards:["len"],h:"الحدود البرية ≈ 490 كم",tx:"مع العراق شمالًا وشمال غرب، ومع السعودية جنوبًا وجنوب غرب."},
      {cam:[60,-46,1],lift:{land:70,land2:70,coast:170},cards:["len"],h:"السواحل ≈ 500 كم",tx:"بما في ذلك <b>سواحل الجزر</b>."},
      {cam:[61,-50,1],lift:{land:50,land2:50,coast:130,sea:230},cards:["nm"],h:"البحر الإقليمي",tx:"<b>12 ميلًا بحريًا</b> من خطوط الأساس (النطاق المرسوم تقريبي)."},
      {cam:[55,-32,1.05],lift:{land:4,land2:4,coast:8,sea:12},h:"تجتمع الحدود",tx:"ملاحظة: مجموع 490 + 500 لا يساوي 685 كما ورد في الكتاب."}]})},
  "4-5":{before:"ثانيًا · التحديات · ص 108 – 109",id:"g45-dio",cfg:dcfg({label:"سكان الكويت على المجسّم",bg:"radial-gradient(ellipse at 40% 30%,#16a34a 0,#0c3b2a 50%,#04140d 100%)",
    layers:[{id:"pop",label:"توزيع السكان (توضيحي)",c:"#ff8fb3",src:A+"dio_pop.png",ty:4}],
    spots:[
      SP("city",LL.city,"مدينة الكويت","مدينة الكويت","يتركز أغلب سكان دولة الكويت في <b>مدينة الكويت والمناطق القريبة منها</b> لعدة عوامل أبرزها: توافر الخدمات الصحية والتعليمية، وتركز الأنشطة الاقتصادية والمؤسسات الحكومية، وتوفر فرص العمل.<br><span class=\"muted\">الكتاب ص 85</span>"),
      SP("coast",[29.22,48.08],"المناطق الساحلية","المناطق الساحلية والقريبة","يتركز معظم سكان دولة الكويت في <b>المناطق الساحلية</b>. كما ساعدت طبيعة السطح السهلية ووجود الموانئ والمناطق التجارية في جذب السكان نحو هذه المناطق.<br><span class=\"muted\">الكتاب ص 85</span>"),
      SP("des",[29.35,47.35],"المناطق الصحراوية","المناطق الصحراوية البعيدة","تقل الكثافة السكانية في <b>المناطق الصحراوية البعيدة</b> بسبب قلة الخدمات وصعوبة الظروف البيئية.<br><span class=\"muted\">الكتاب ص 85</span>"),
      SP("comp",[29.08,48.07],"التركيبة 2025م","التركيبة السكانية (31/12/2025م)","بلغ عدد الكويتيين نحو <b class=\"ltr\">1,562,943</b> نسمة، وعدد غير الكويتيين نحو <b class=\"ltr\">3,674,432</b> نسمة، أي ما يعادل نحو <b>2.35 ضعف</b> عدد الكويتيين، ويُعد هذا التفاوت مؤشرًا واضحًا على وجود اختلال في التركيبة السكانية.<br><span class=\"muted\">الكتاب ص 109 · الهيئة العامة للمعلومات المدنية</span>")
    ],
    cards:[CD("g",[29.85,47.05],{type:"bar",t:"نمو السكان · ص 108 – 109",v:[2141465,1577598,5237375],lb:["1990","1995","2025"],fmt:["2.14M","1.58M","5.24M"],c:["#5b78b8","#1f6f8b","#2f9a5b"]}),CD("pie",[28.75,46.95],{type:"pie",t:"التركيبة 2025 · ص 109",v:[1562943,3674432],lb:["كويتيون","غير كويتيين"],c:["#2fd27a","#ff5a1f"]})],
    steps:[{cam:[56,-34,1],cnt:"السكان · ص 85 و 107 – 109",h:"أين يتركّز السكان؟",tx:"<b>المس النقاط النابضة</b> لتقرأ نص الكتاب عن تركز السكان في مدينة الكويت والمناطق الساحلية."},
      {cam:[58,-40,1],cards:["g"],h:"النمو السكاني",tx:"2,141,465 (1990م) ← 1,577,598 (1995م) ← 5,237,375 (31/12/2025م). <span class=\"muted\">الكتاب ص 108 – 109</span>"},
      {cam:[60,-46,1],cards:["pie"],h:"التركيبة السكانية",tx:"غير الكويتيين نحو <b>2.35 ضعف</b> الكويتيين: اختلال في التركيبة. <span class=\"muted\">الكتاب ص 109</span>"},
      {cam:[58,-40,1.05],lift:{pop:120},h:"من الساحل إلى الصحراء",tx:"ترتفع طبقة توزيع السكان كما في الكتاب ص 85: تركز في <b>المناطق الساحلية</b> ومدينة الكويت، وكثافة منخفضة في <b>المناطق الصحراوية البعيدة</b>."}]})}
  };
  Object.keys(DIOS).forEach(function(id){
    var o=DIOS[id], d=DEFS[id]; if(!d) return; var h0=d.html;
    d.html=function(H,L){ var s=h0(H,L), i=s.indexOf(o.before); if(i<0) return s+H.dio(o.id,o.cfg);
      var j=s.lastIndexOf('<section class="band',i); if(o.after){ j=s.indexOf('</section>',i)+10; }
      return s.slice(0,j)+H.dio(o.id,o.cfg)+s.slice(j); };
    d.scenes=(d.scenes||[]).concat([{id:o.id,type:"dio",dur:o.cfg.steps.length*2300}]);
  });

  /* ======================= التركيب (نافذة المتصفح هي التي تتمرّر) ======================= */
  function makeLesson(id){
    var state=null;
    return {
      mount:function(el,ctx){
        if(state) this.unmount();
        var def=DEFS[id], L=(ctx&&ctx.lesson)||{}; if(!def) return;
        var unit=+String(id).charAt(0);
        el.innerHTML='<div class="g34 u'+unit+'" id="g34-'+id.replace(".","-")+'"><div class="g34-progress"><i></i></div>'+def.html(H,L)+'</div>';
        var root=el.firstChild, $=function(s){return root.querySelector(s);}, $$=function(s){return [].slice.call(root.querySelectorAll(s));};
        var timers=[], ls=[];
        function on(t,ev,fn,o){ t.addEventListener(ev,fn,o||false); ls.push([t,ev,fn,o||false]); }
        if(window.BANK && window.BANK.mountQA){ window.BANK.mountQA($(".g34-qa"), L.id); } else { var qa=(def.qa?def.qa(L):[]); buildQA($(".g34-qa"),qa); }
        /* روابط الكتاب وورقة العمل والدرس التالي */
        on(root,"click",function(e){
          var b=e.target.closest("[data-book]"); if(b){ e.preventDefault(); var n=+b.getAttribute("data-book"); if(ctx&&ctx.openBookPage) ctx.openBookPage(n); else location.hash="#book/"+n; return; }
          var nx=e.target.closest("[data-next]"); if(nx){ e.preventDefault(); if(ctx&&ctx.next) ctx.next(); return; }
          var r=e.target.closest(".rev"); if(r){ var s=r.nextElementSibling, o=s.classList.toggle("show"); r.setAttribute("aria-expanded",o); r._l=r._l||r.textContent; r.textContent=o?"إخفاء":r._l; return; }
          var n2=e.target.closest("[data-row]"); if(n2){ var row=root.querySelector("#"+n2.getAttribute("data-row")); var w=row.firstElementChild.getBoundingClientRect().width+20; row.scrollBy({left:(+n2.getAttribute("data-dir"))*w*(-1),behavior:reduce?"auto":"smooth"}); return; }
          var g=e.target.closest("[data-go='next']"); if(g){ var hero=root.querySelector(".hero"), nn=hero&&hero.nextElementSibling; if(nn) window.scrollTo({top:nn.getBoundingClientRect().top+scrollY-topH()+2,behavior:reduce?"auto":"smooth"}); }
        });
        /* المقارنة قبل/بعد */
        $$("[data-cmp]").forEach(function(c){ var inp=c.querySelector("input"), top=c.querySelector(".top"), bar=c.querySelector(".bar");
          var f=function(){ var v=+inp.value; top.style.clipPath="inset(0 0 0 "+v+"%)"; top.style.webkitClipPath="inset(0 0 0 "+v+"%)"; bar.style.left=v+"%"; }; on(inp,"input",f); f(); });

        /* القياسات: الشريط العلوي والسفلي الثابتان في الموقع */
        function topH(){ var t=document.getElementById("topbar"); if(!t) return 0; var r=t.getBoundingClientRect(); return Math.max(0,Math.round(r.bottom)); }
        function botH(){ var d=document.getElementById("dock"); if(!d) return 0; var cs=getComputedStyle(d); if(cs.display==="none"||cs.visibility==="hidden") return 0; var r=d.getBoundingClientRect(); return r.height?Math.max(0,Math.round(innerHeight-r.top)):0; }
        var TH=74,BH=90,SH=600;
        function measure(){ TH=topH(); BH=botH(); SH=Math.max(320,innerHeight-TH-BH); root.style.setProperty("--g34top",TH+"px"); root.style.setProperty("--g34bot",BH+"px"); root.style.setProperty("--g34h",SH+"px"); }
        measure();

        /* المشاهد المتحرّكة */
        var scr=[];
        (def.scenes||[]).forEach(function(sd){
          var track=root.querySelector("#"+sd.id); if(!track) return;
          var stage=track.querySelector(".g34-stage");
          var api=ENGINES[sd.type](stage,sd.cfg||CFG[sd.id]||{});
          scr.push({track:track,stage:stage,api:api,s0:sd.s0==null?0.04:sd.s0,s1:sd.s1==null?0.94:sd.s1,key:"",slider:stage.querySelector("[data-slider]"),play:stage.querySelector("[data-play]"),dur:sd.dur||(sd.cfg&&sd.cfg.stops?sd.cfg.stops.length*1700:7000),anim:0});
        });
        var tTop=function(o){ return o.track.getBoundingClientRect().top+scrollY-TH; };
        var span=function(o){ return Math.max(1,o.track.offsetHeight-SH); };
        var pOf=function(o){ return clamp((scrollY-tTop(o))/span(o),0,1); };
        var scrollFor=function(o,tp){ return tTop(o)+(o.s0+tp*(o.s1-o.s0))*span(o); };
        var bar=$(".g34-progress i");
        function renderAll(force){
          scr.forEach(function(o){
            var r=o.track.getBoundingClientRect();
            if(!force && (r.bottom<-80 || r.top>innerHeight+80)) return;
            var p=pOf(o), tp=clamp((p-o.s0)/(o.s1-o.s0),0,1), key=Math.round(p*4000)+"|"+o.W+"|"+o.H;
            if(key===o.key && !force) return; o.key=key;
            o.api.render(tp,p); if(o.slider) o.slider.value=Math.round(tp*1000);
          });
          var rr=root.getBoundingClientRect(), tot=root.offsetHeight-innerHeight;
          bar.style.width=(tot>0?clamp(-rr.top/tot,0,1)*100:0).toFixed(1)+"%";
        }
        function layoutAll(){ measure(); scr.forEach(function(o){ o.W=o.stage.clientWidth; o.H=o.stage.clientHeight; if(o.api.layout) o.api.layout(o.W,o.H); o.key=""; }); renderAll(true); }
        function stopAnim(o){ if(o.anim){ cancelAnimationFrame(o.anim); o.anim=0; } if(o.play) o.play.textContent="شغّل"; }
        scr.forEach(function(o){
          if(o.slider) on(o.slider,"input",function(){ stopAnim(o); window.scrollTo(0,scrollFor(o,+o.slider.value/1000)); });
          if(o.play) on(o.play,"click",function(){
            if(o.anim){ stopAnim(o); return; }
            if(reduce){ window.scrollTo(0,scrollFor(o,1)); return; }
            var tp0=clamp((pOf(o)-o.s0)/(o.s1-o.s0),0,1); if(tp0>=0.995) tp0=0;
            window.scrollTo(0,scrollFor(o,tp0));
            var D=(1-tp0)*o.dur+1, t0=performance.now(); o.play.textContent="إيقاف";
            (function f(now){ var k=clamp((now-t0)/D,0,1); window.scrollTo(0,scrollFor(o,tp0+(1-tp0)*k)); if(k<1) o.anim=requestAnimationFrame(f); else stopAnim(o); })(t0);
          });
        });
        var stopAll=function(){ scr.forEach(function(o){ if(o.anim) stopAnim(o); }); };
        ["wheel","touchstart","keydown"].forEach(function(ev){ on(window,ev,stopAll,{passive:true}); });
        var ticking=false;
        on(window,"scroll",function(){ if(ticking) return; ticking=true; requestAnimationFrame(function(){ ticking=false; if(state) renderAll(false); }); },{passive:true});
        var rT=0; on(window,"resize",function(){ clearTimeout(rT); rT=setTimeout(layoutAll,90); timers.push(rT); });

        /* ظهور تدريجي + count-up */
        var ios=[];
        if("IntersectionObserver" in window && !reduce){
          var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("on"); io.unobserve(e.target); } }); },{threshold:0.06});
          $$(".rv").forEach(function(n){ io.observe(n); });
          var io2=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ countUp(e.target); io2.unobserve(e.target); } }); },{threshold:0.4});
          $$("[data-count]").forEach(function(n){ io2.observe(n); });
          ios=[io,io2];
        } else { $$(".rv").forEach(function(n){ n.classList.add("on"); }); $$("[data-count]").forEach(function(n){ countUp(n); }); }
        /* الطبقات المتحرّكة داخل مشاهد ثابتة تُعرض دائمًا */
        $$(".g34-stage .rv").forEach(function(n){ n.classList.add("on"); });

        state={root:root,ls:ls,timers:timers,ios:ios,stopAll:stopAll};
        layoutAll();
        if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(state&&document.body.contains(root)) layoutAll(); });
        $$(".g34-stage img").forEach(function(im){ if(!im.complete) on(im,"load",function(){ if(state) layoutAll(); }); });
        timers.push(setTimeout(function(){ if(state) layoutAll(); },400));
      },
      unmount:function(){
        if(!state) return;
        state.stopAll();
        state.ls.forEach(function(l){ l[0].removeEventListener(l[1],l[2],l[3]); });
        state.timers.forEach(function(t){ clearTimeout(t); });
        state.ios.forEach(function(o){ o.disconnect(); });
        state=null;
      }
    };
  }

  /* التسجيل عبر العقد المتفق عليه */
  var Q=(window.GEO_LESSONS_QUEUE=window.GEO_LESSONS_QUEUE||[]);
  Object.keys(DEFS).forEach(function(id){ Q.push([id, makeLesson(id)]); });
})();
