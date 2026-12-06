/* مفاتيح الخرائط: ألفاظ الكتاب ورموزه كما في المخططات المطبوعة */
window.MAP_KEYS = {
  winds:{
    title:"مفتاح الخريطة",
    cap:"اتجاهات الرياح السائدة التي تهب على دولة الكويت",
    fig:"شكل (23)", page:101,
    groups:[{items:[
      {sym:"arrow", color:"#6f8c38", label:"الرياح الشمالية الغربية"},
      {sym:"arrow", color:"#1f6fa8", label:"الرياح الشمالية الشرقية"},
      {sym:"arrow", color:"#c45a28", label:"الرياح الجنوبية الشرقية"}
    ]}]
  },
  surface:{
    title:"مفتاح الخريطة",
    cap:"المظاهر والأشكال التضاريسية في دولة الكويت",
    fig:"شكل (19)", page:96,
    groups:[
      {h:"المظاهر التضاريسية", items:[
        {sym:"dot", color:"#171717", label:"الهضاب"},
        {sym:"dot", color:"#1c4ea0", label:"التلال"},
        {sym:"dot", color:"#2a9a38", label:"السهول"},
        {sym:"dot", color:"#e03a9a", label:"الوديان"}
      ]},
      {h:"الأشكال التضاريسية", items:[
        {sym:"dot", color:"#7a2e9a", label:"الكثبان الرملية"},
        {sym:"dot", color:"#c16920", label:"الخباري"},
        {sym:"tri", color:"#7a2e9a", label:"الجزر"},
        {sym:"sq", color:"#c62828", label:"الرؤوس"},
        {sym:"sq-empty", color:"#333333", label:"الأخوار"},
        {sym:"hatch", color:"#c62828", label:"الخلجان"}
      ]}
    ]
  },
  borders:{
    title:"مفتاح الخريطة",
    cap:"حدود دولة الكويت السياسية والمنافذ البرية",
    fig:"شكل (12)", page:82,
    groups:[{items:[
      {sym:"line", color:"#e10600", label:"حدود دولة الكويت السياسية"},
      {sym:"dot", color:"#1558b0", label:"المنافذ الحدودية لدولة الكويت"}
    ]}]
  },
  archaeo:{
    title:"مفتاح الخريطة",
    cap:"المناطق الأثرية والتاريخية في دولة الكويت",
    fig:"شكل (4)", page:38,
    groups:[{items:[
      {sym:"dot", color:"#b42318", label:"المناطق الأثرية والتاريخية في دولة الكويت"}
    ]}]
  },
  utub:{
    title:"مفتاح الخريطة",
    cap:"خط سير رحلة العتوب واستقرارهم في القرين (دولة الكويت حاليًا)",
    fig:"شكل (1)", page:42,
    groups:[{items:[
      {sym:"dash", color:"#c0392b", label:"خط سير هجرة العتوب"},
      {sym:"dot", color:"#2a6fbf", label:"الهدار موطن العتوب في نجد"},
      {sym:"dot", color:"#c0392b", label:"الكويت موطن الاستقرار النهائي"}
    ]}]
  },
  asia:{
    title:"مفتاح الخريطة",
    cap:"موقع دولة الكويت بالنسبة لقارة آسيا وشبه الجزيرة العربية والدول المجاورة",
    fig:"شكل (17)", page:93,
    groups:[{items:[
      {sym:"fill", color:"#9a1c1c", label:"دولة الكويت"},
      {sym:"arrow", color:"#9a1c1c", label:"السهم يشير إلى دولة الكويت"},
      {sym:"ring", color:"#c0392b", label:"تكبير موقع دولة الكويت والدول المجاورة"}
    ]}]
  },
  astro:{
    title:"مفتاح الخريطة",
    cap:"الموقع الفلكي لدولة الكويت",
    fig:"شكل (16)", page:93,
    groups:[{items:[
      {sym:"dash", color:"#c0392b", label:"حدود دولة الكويت"},
      {sym:"line-h", color:"#4a5568", label:"دوائر العرض"},
      {sym:"line-v", color:"#4a5568", label:"خطوط الطول"}
    ]}]
  },
  islands:{
    title:"مفتاح الخريطة",
    cap:"الجزر الكويتية على خريطة صمّاء",
    fig:"شكل (21)", page:97,
    groups:[{items:[
      {sym:"dash", color:"#c0392b", label:"حدود دولة الكويت"},
      {sym:"dot-num", color:"#1d5a6e", label:"دائرة مرقّمة لموقع جزيرة"}
    ]}]
  },
  neighbors:{
    title:"مفتاح الخريطة",
    cap:"حدود دولة الكويت والدول والمسطحات المحيطة",
    fig:"", page:93,
    groups:[{items:[
      {sym:"dash", color:"#c0392b", label:"حدود دولة الكويت"},
      {sym:"fill", color:"#f85818", label:"جمهورية العراق"},
      {sym:"fill", color:"#f8c000", label:"المملكة العربية السعودية"},
      {sym:"fill", color:"#00d0f8", label:"الخليج العربي"}
    ]}]
  },
  territorial:{
    title:"مفتاح الخريطة",
    cap:"حدود دولة الكويت والبحر الإقليمي",
    fig:"", page:105,
    groups:[{items:[
      {sym:"dash", color:"#c0392b", label:"حدود دولة الكويت"},
      {sym:"fill", color:"#f85818", label:"جمهورية العراق"},
      {sym:"fill", color:"#f8c000", label:"المملكة العربية السعودية"},
      {sym:"fill", color:"#00d0f8", label:"الخليج العربي"},
      {sym:"fill", color:"#0068f8", label:"البحر الإقليمي (12 ميلًا بحريًا)"}
    ]}]
  }
};


window.MAP_KIND_COLORS = {
  "هضاب":"#171717","تلال":"#1c4ea0","سهول":"#2a9a38","وديان":"#e03a9a",
  "كثبان رملية":"#7a2e9a","خباري":"#c16920","خلجان":"#c62828","رؤوس":"#c62828","أخوار":"#333333","جزر":"#7a2e9a"
};
window.MAP_KIND_SHAPES = {
  "هضاب":"dot","تلال":"dot","سهول":"dot","وديان":"dot",
  "كثبان رملية":"dot","خباري":"dot","جزر":"tri","رؤوس":"sq","أخوار":"sq-empty","خلجان":"hatch"
};

window.GEO_LEGEND = {
  get:function(id){ return window.MAP_KEYS[id]; },
  html:function(id){
    var L=window.MAP_KEYS[id]; if(!L) return "";
    function mark(it){
      var c=it.color||"#333";
      if(it.sym==="arrow") return '<i class="mk-arrow" style="--mc:'+c+'"></i>';
      if(it.sym==="tri") return '<i class="mk-tri" style="--mc:'+c+'"></i>';
      if(it.sym==="sq") return '<i class="mk-sq" style="--mc:'+c+'"></i>';
      if(it.sym==="sq-empty") return '<i class="mk-sq empty" style="--mc:'+c+'"></i>';
      if(it.sym==="hatch") return '<i class="mk-hatch" style="--mc:'+c+'"></i>';
      if(it.sym==="line") return '<i class="mk-line" style="--mc:'+c+'"></i>';
      if(it.sym==="dash") return '<i class="mk-dash" style="--mc:'+c+'"></i>';
      if(it.sym==="line-h") return '<i class="mk-lineh" style="--mc:'+c+'"></i>';
      if(it.sym==="line-v") return '<i class="mk-linev" style="--mc:'+c+'"></i>';
      if(it.sym==="ring") return '<i class="mk-ring" style="--mc:'+c+'"></i>';
      if(it.sym==="fill") return '<i class="mk-fill" style="--mc:'+c+'"></i>';
      if(it.sym==="dot-num") return '<i class="mk-num" style="--mc:'+c+'">1</i>';
      return '<i class="mk-dot" style="--mc:'+c+'"></i>';
    }
    var body=L.groups.map(function(g){
      return '<div class="map-key-g">'+(g.h?'<div class="map-key-gh">'+g.h+'</div>':'')+
        g.items.map(function(it){ return '<span>'+mark(it)+it.label+'</span>'; }).join("")+"</div>";
    }).join("");
    var src=(L.fig?L.fig+" · ":"")+(L.page?("الكتاب ص "+L.page):"");
    return '<div class="map-key" data-key="'+id+'"><div class="map-key-h"><b>مفتاح الخريطة</b>'+(L.cap?'<span>'+L.cap+'</span>':'')+"</div>"+body+'<div class="map-key-src">'+src+"</div></div>";
  }
};
