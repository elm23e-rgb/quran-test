// رابط Google Apps Script (Web app) الذي يحفظ البيانات في جوجل شيت
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwN5AlK6gSg4QXlGReF4VJej5dMusSoFaqEpsG-jBoVZpkKyFqOXw2aekthq4P_C7Um/exec";

const R = [
  {k:"ex", t:"ممتاز"}, {k:"vg", t:"جيد جداً"}, {k:"hs", t:"تردد"}, {k:"re", t:"إعادة"}
];
const RT = Object.fromEntries(R.map(r=>[r.k,r.t]));

// Plan 1: one juz from Yunus–Isra (cycle of 5) + 4 from the rest of the mushaf (cycle over 25 juz)
const FOCUS = ["الجزء 11 (يونس)","الجزء 12 (هود – يوسف)","الجزء 13 (يوسف – إبراهيم)","الجزء 14 (الحجر – النحل)","الجزء 15 (الإسراء – الكهف)"];
const REST = [1,2,3,4,5,6,7,8,9,10,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
function p1row(d){
  const i=(d-1)*4, parts=[0,1,2,3].map(j=>REST[(i+j)%25]);
  return {a:FOCUS[(d-1)%5], b:"الأجزاء: "+parts.join("، ")};
}
// Plan 2: 4 juz from Baqara–Qasas (5-day cycle) + 1 from Ankabut–Nas (10-day cycle)
const RANGES=["1 – 4","5 – 8","9 – 12","13 – 16","17 – 20"];
function p2row(d){
  return {a:"الأجزاء ("+RANGES[(d-1)%5]+")", b:"الجزء "+(21+(d-1)%10)};
}

const PLANS = {
  t1:{
    title:"خطة اختبار القرآن الكريم كاملاً خلال شهر",
    short:"خطة يونس – الإسراء",
    sub:"النصاب اليومي: 5 أجزاء — جزء من يونس إلى الإسراء + 4 أجزاء من بقية المصحف",
    colA:"نصاب التركيز (يونس – الإسراء)", colB:"بقية المصحف (4 أجزاء)",
    row:p1row,
    sections:[
      {title:"أولاً: النصف الأول من الشهر", from:1, to:15, foot:"إنجاز النصف الأول: 3 دورات كاملة لنصاب (يونس – الإسراء) + دورتان ونصف لبقية المصحف"},
      {title:"ثانياً: النصف الثاني من الشهر", from:16, to:30}
    ],
    criteria:[
      ["ممتاز","تسميع متقن خالٍ من الأخطاء الجلية، مع سلاسة في الأداء وضبط المتشابهات (لا يتجاوز خطأً واحداً يُستدرك ذاتياً)."],
      ["جيد جداً","حفظ متماسك مع فتح واحد إلى فتحين في كامل النصاب (5 أجزاء) دون توقف طويل."],
      ["تردد","تلكؤ أو تداخل في المتشابهات (خاصة بين يونس وهود ويوسف)؛ يُنصح بمراجعة مواضع التردد قبل نوم اليوم نفسه."],
      ["إعادة","تجاوز الأخطاء 3 فتحات في الجزء الواحد أو ضعف الربط؛ يُعاد اختبار الجزء المتعثر في اليوم التالي أو يوم الراحة."]
    ],
    guide:[
      "ثمرة الجدول: بنهاية اليوم الثلاثين تكون قد أتممت اختبار 150 جزءً (ما يعادل 5 ختمات)، منها 6 دورات كاملة للأجزاء الخمسة المركّزة وقرابة 5 دورات لبقية المصحف.",
      "ضبط يونس إلى الإسراء: يكثر التداخل اللفظي في خواتيم الآيات وقصص الأنبياء؛ خصّص 10 دقائق قبل الاختبار لقراءة سريعة للروابط الموضوعية ورؤوس الأرباع.",
      "تقسيم الجهد: ابدأ باختبار جزء التركيز في وقت الصفاء الذهني (بعد الفجر مثلاً)، ثم وزّع الأجزاء الأربعة على فترتين: جزآن صباحاً وجزآن مساءً.",
      "اليوم 30: لمن أراد إتمام الختمة الخامسة لبقية المصحف، تُضاف الأجزاء (26 – 30) في اليوم 31 كاختبار ختامي."
    ],
    summary:[{k:"weak", t:"أبرز المواضع التي تحتاج تثبيتاً"}]
  },
  t2:{
    title:"جدول اختبار القرآن الكريم (الثلاثين جزءً) خلال شهر",
    short:"خطة البقرة – القصص",
    sub:"بمعدل 5 أجزاء يومياً — 4 أجزاء من البقرة إلى القصص + جزء واحد من العنكبوت إلى الناس",
    colA:"البقرة – القصص (4 أجزاء)", colB:"العنكبوت – الناس",
    row:p2row,
    sections:[
      {title:"الدورة الأولى", from:1, to:10},
      {title:"الدورة الثانية", from:11, to:20},
      {title:"الدورة الثالثة", from:21, to:30}
    ],
    criteria:null,
    guide:[
      "الهدف: إتمام 3 دورات خلال الشهر.",
      "خلال 30 يوماً تُختبر الأجزاء من 1 إلى 20 ست مرات، والأجزاء من 21 إلى 30 ثلاث مرات، بإجمالي 150 جزءً."
    ],
    summary:[
      {k:"weak", t:"الأجزاء التي تحتاج إلى تركيز وإعادة"},
      {k:"notes", t:"ملاحظات وتوصيات عامة"},
      {k:"grade", t:"التقدير النهائي للشهر", short:true}
    ]
  }
};

const app = document.getElementById("app");
const PAGE = app.dataset.page; // "t1" | "t2" | "dash"
const saveEl = document.createElement("div");
saveEl.className="save"; saveEl.setAttribute("role","status"); document.body.appendChild(saveEl);

let all = {};            // everything stored: {t1:{...}, t2:{...}, note_t1:{text}, note_t2:{text}}
let loaded = false, loadError = false;

function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function todayISO(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function fmtDate(iso){if(!iso)return"";try{return new Date(iso+"T12:00:00").toLocaleDateString("ar-SA-u-ca-gregory",{day:"numeric",month:"short"})}catch(e){return iso}}
function flash(t){saveEl.textContent=t;saveEl.classList.add("show");clearTimeout(flash.t);flash.t=setTimeout(()=>saveEl.classList.remove("show"),1800)}
function countOf(s,k){return Object.values(s.marks||{}).filter(v=>v===k).length}
function blankDoc(id){return {plan:id,name:"",start:"",marks:{},dates:{},weak:"",notes:"",grade:"",updatedAt:""}}

/* ---------- storage (Google Sheet via Apps Script) ---------- */
async function loadAll(){
  if(!SCRIPT_URL){ loadError=true; return; }
  try{
    const r = await fetch(SCRIPT_URL+"?t="+Date.now());
    all = await r.json() || {};
    loaded = true; loadError = false;
  }catch(e){ loadError = true; }
}
// one write at a time per key; bursts are coalesced
const writers = {};
function writer(key){
  if(writers[key]) return writers[key];
  const w = {dirty:false, saving:false, timer:null, get:null,
    schedule(getter, delay=600){ w.get=getter; w.dirty=true; clearTimeout(w.timer); w.timer=setTimeout(w.flush, delay); flash("جارٍ الحفظ…"); },
    async flush(){
      if(w.saving){ clearTimeout(w.timer); w.timer=setTimeout(w.flush,500); return; }
      if(!w.dirty) return;
      w.dirty=false; w.saving=true;
      try{
        const r = await fetch(SCRIPT_URL,{method:"POST",body:JSON.stringify({key, value:w.get()})});
        const j = await r.json();
        flash(j && j.ok ? "تم الحفظ ✓" : "تعذّر الحفظ");
      }catch(e){ flash("تعذّر الحفظ، تحقق من الاتصال"); w.dirty=true; setTimeout(w.flush, 5000); }
      w.saving=false;
    },
    busy(){return w.dirty||w.saving}
  };
  return writers[key]=w;
}
window.addEventListener("beforeunload",e=>{ if(Object.values(writers).some(w=>w.busy())){ e.preventDefault(); e.returnValue=""; } });

function statusNotice(){
  if(!SCRIPT_URL) return `<p class="notice">الحفظ غير مفعّل بعد.</p>`;
  if(loadError) return `<p class="notice">تعذّر الاتصال، تحقق من الإنترنت ثم حدّث الصفحة.</p>`;
  if(!loaded) return `<p class="notice">جاري تحميل البيانات…</p>`;
  return "";
}

/* ---------- student page ---------- */
let local = null;
function renderStudent(id){
  const P = PLANS[id], s = local;
  const dis = loaded ? "" : "disabled";
  const done = Object.keys(s.marks).length;
  let h = `<header class="top"><h1>${esc(P.title)}</h1><p class="sub">${esc(P.sub)}</p></header>`;
  h += statusNotice();
  h += `<div class="fields">
    <label class="f" for="f-name">اسم المختبِر/ة<input type="text" id="f-name" value="${esc(s.name)}" ${dis} autocomplete="name"></label>
    <label class="f" for="f-start">تاريخ البدء<input type="date" id="f-start" value="${esc(s.start)}" ${dis}></label>
  </div>`;
  h += `<p class="num"><b>${done}</b> من 30 يوماً · <b>${done*5}</b> من 150 جزءً</p>`;
  if(P.criteria) h += `<div class="criteria"><h3>معايير التقييم اليومي</h3>${P.criteria.map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join("")}</div>`;
  else h += `<div class="legend">${R.map(r=>`<span class="chip c-${r.k}">${r.t}</span>`).join("")}</div>`;
  for(const sec of P.sections){
    h += `<section class="block"><div class="sec-head"><h2>${sec.title}</h2><span class="muted num">اليوم ${sec.from} – ${sec.to}</span></div>
      <div class="days"><div class="colhead"><span>اليوم</span><span>${esc(P.colA)}</span><span>${esc(P.colB)}</span><span>التقييم</span></div>`;
    for(let d=sec.from; d<=sec.to; d++){
      const row=P.row(d), m=s.marks[d], dt=s.dates[d];
      h += `<div class="day"><span class="n num">${d}</span>
        <span class="a">${row.a}${dt?`<span class="date">${esc(fmtDate(dt))}</span>`:""}</span>
        <span class="b">${row.b}</span>
        <span class="rate" role="group" aria-label="تقييم اليوم ${d}">${R.map(r=>`<button type="button" class="${r.k}" data-day="${d}" data-r="${r.k}" aria-pressed="${m===r.k}" ${dis}>${r.t}</button>`).join("")}</span>
      </div>`;
    }
    h += `</div>${sec.foot?`<p class="foot">${sec.foot}</p>`:""}</section>`;
  }
  h += `<section class="block"><h2>توجيهات</h2><ul class="guide">${P.guide.map(g=>`<li>${g}</li>`).join("")}</ul></section>`;
  h += `<section class="block"><h2>ملخص الشهر</h2><div class="counts">${R.map(r=>`<span class="chip c-${r.k} num">${r.t}: ${countOf(s,r.k)}</span>`).join("")}</div>
    ${P.summary.map(f=> f.short
      ? `<label class="f" for="f-${f.k}">${f.t}<input type="text" id="f-${f.k}" value="${esc(s[f.k])}" ${dis}></label>`
      : `<label class="f" for="f-${f.k}">${f.t}<textarea id="f-${f.k}" ${dis}>${esc(s[f.k])}</textarea></label>`).join("")}
  </section>`;
  app.innerHTML = h;

  app.querySelectorAll(".rate button").forEach(b=>b.addEventListener("click",()=>{
    const d=b.dataset.day, r=b.dataset.r;
    if(local.marks[d]===r){ delete local.marks[d]; delete local.dates[d]; }
    else { local.marks[d]=r; if(!local.dates[d]) local.dates[d]=todayISO(); }
    saveStudent(id, 400); renderStudent(id);
  }));
  const bind=(elId,key)=>{const el=document.getElementById(elId); if(!el)return;
    el.addEventListener("input",()=>{local[key]=el.value; saveStudent(id, 1200);});};
  bind("f-name","name"); bind("f-start","start");
  P.summary.forEach(f=>bind("f-"+f.k,f.k));
}
function saveStudent(id, delay){
  local.updatedAt = new Date().toISOString();
  const snap = JSON.parse(JSON.stringify(local));
  writer(id).schedule(()=>snap, delay);
}

/* ---------- teacher dashboard ---------- */
function expectedDay(s){
  if(!s||!s.start) return null;
  const d = Math.floor((new Date(todayISO()+"T12:00:00") - new Date(s.start+"T12:00:00"))/864e5)+1;
  return Math.max(0, Math.min(30, d));
}
function renderDash(){
  let h = `<header class="top"><h1>متابعة اختبار القرآن الكريم</h1>
    <p class="muted">تقدّم الطالبين في جدولي الاختبار الشهري. تتحدث الصفحة تلقائياً كل نصف دقيقة.</p></header>`;
  h += statusNotice();
  h += `<div class="cards">`;
  for(const id of ["t1","t2"]){
    const P=PLANS[id], raw=all[id], s=Object.assign(blankDoc(id), raw||{}), marks=s.marks||{};
    const done=Object.keys(marks).length, exp=expectedDay(raw);
    let pill;
    if(!raw||(!done&&!s.start)) pill=`<span class="pill p-idle">لم يبدأ</span>`;
    else if(exp!==null && exp-done>1) pill=`<span class="pill p-late num">متأخر ${exp-done} أيام</span>`;
    else if(exp!==null && exp-done===1) pill=`<span class="pill p-idle">تأشير اليوم لم يُسجَّل</span>`;
    else pill=`<span class="pill p-ok">على المسار</span>`;
    const upd = s.updatedAt ? new Date(s.updatedAt).toLocaleString("ar-SA-u-ca-gregory",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"}) : "—";
    const note = (all["note_"+id]||{}).text||"";
    h += `<article class="card">
      <div class="card-head"><div><h3>${esc(s.name)||"(لم يُكتب الاسم بعد)"}</h3><p class="muted">${P.short}</p></div>${pill}</div>
      <div class="big num"><strong>${done}</strong><span class="muted">/ 30 يوماً · ${done*5} من 150 جزءً</span></div>
      <div class="bar" aria-hidden="true"><span style="width:${done/30*100}%"></span></div>
      <div class="strip" aria-label="أيام الشهر">${Array.from({length:30},(_,i)=>{const d=i+1,m=marks[d];
        return `<span class="cell num ${m||""} ${exp===d?"today":""}" title="اليوم ${d}${m?" — "+RT[m]:""}">${d}</span>`}).join("")}</div>
      <div class="counts">${R.map(r=>`<span class="chip c-${r.k} num">${r.t}: ${countOf(s,r.k)}</span>`).join("")}</div>
      <div class="fields">
        <div class="kv"><span>تاريخ البدء</span><span class="num">${s.start?esc(fmtDate(s.start)):"—"}</span></div>
        <div class="kv"><span>آخر تحديث</span><span class="num">${esc(upd)}</span></div>
      </div>
      ${s.weak?`<div class="kv"><span>${P.summary[0].t}</span><span>${esc(s.weak)}</span></div>`:""}
      ${s.notes?`<div class="kv"><span>ملاحظات</span><span>${esc(s.notes)}</span></div>`:""}
      ${s.grade?`<div class="kv"><span>التقدير النهائي</span><span>${esc(s.grade)}</span></div>`:""}
      <label class="f" for="n-${id}">ملاحظات المعلم<textarea id="n-${id}" ${loaded?"":"disabled"}>${esc(note)}</textarea></label>
      <a class="btn" href="${id}.html" target="_blank" rel="noopener">فتح جدول الطالب</a>
    </article>`;
  }
  app.innerHTML = h + `</div>`;
  for(const id of ["t1","t2"]){
    const el=document.getElementById("n-"+id);
    el.addEventListener("input",()=>{ const v=el.value; all["note_"+id]={text:v}; writer("note_"+id).schedule(()=>({text:v}),1200); });
  }
}

/* ---------- boot ---------- */
(async()=>{
  document.documentElement.dir="rtl"; document.documentElement.lang="ar";
  if(PAGE==="dash"){
    renderDash();
    await loadAll(); renderDash();
    setInterval(async()=>{
      const typing = document.activeElement && document.activeElement.tagName==="TEXTAREA";
      if(typing || Object.values(writers).some(w=>w.busy())) return;
      await loadAll(); renderDash();
    }, 30000);
  } else {
    local = blankDoc(PAGE); renderStudent(PAGE);
    await loadAll();
    local = Object.assign(blankDoc(PAGE), all[PAGE]||{});
    local.marks = local.marks||{}; local.dates = local.dates||{};
    renderStudent(PAGE);
  }
})();
