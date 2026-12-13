/* SS101 جغرافيا — سجل الدروس المشترك.
   كل ملف درس يسجّل عارضه هكذا (ويعمل سواء حُمّل قبل هذا الملف أو بعده):
   (window.GEO_LESSONS_QUEUE = window.GEO_LESSONS_QUEUE || []).push([lessonId, {mount(el, ctx), unmount()}])
   ctx = {lesson, openBookPage(n), next()}  — انظر API.md */
(function(){
  "use strict";
  var store = {};
  var api = {
    register: function(id, def){
      id = String(id || "");
      if(!id || !def || typeof def.mount !== "function"){
        if(window.console) console.warn("GEO_LESSONS: mount(el, ctx) مطلوب للدرس", id);
        return false;
      }
      store[id] = def;
      if(typeof api.onRegister === "function"){ try{ api.onRegister(id); }catch(e){ if(window.console) console.error(e); } }
      return true;
    },
    get: function(id){ return store[String(id)] || null; },
    has: function(id){ return !!store[String(id)]; },
    list: function(){ return Object.keys(store); },
    onRegister: null /* يضبطه app.js ليعيد عرض الدرس المفتوح إن سُجّل متأخرًا */
  };
  var q = window.GEO_LESSONS_QUEUE;
  window.GEO_LESSONS = api;
  /* بعد التحميل: push يسجّل فورًا */
  window.GEO_LESSONS_QUEUE = { push: function(){ for(var i=0;i<arguments.length;i++){ var it=arguments[i]; if(it) api.register(it[0], it[1]); } return 0; }, length: 0 };
  if(q && q.length){ for(var i=0;i<q.length;i++){ if(q[i]) api.register(q[i][0], q[i][1]); } }

  /* openBookPage(n): يفتح عارض الكتاب على صفحة الكتاب المطبوعة n (0..117، الكتاب كاملًا من الغلاف إلى الغلاف).
     opts.pdf=true يعني أن n رقم صفحة ملف PDF (= صفحة الكتاب + 1). */
  window.openBookPage = function(n, opts){
    n = parseInt(n, 10);
    if(opts && opts.pdf) n = n - 1;
    var B = window.BOOK || {firstPage:0, lastPage:117};
    if(!n || n < B.firstPage) n = B.firstPage;
    if(n > B.lastPage) n = B.lastPage;
    location.hash = "#book/" + n;
  };
})();
