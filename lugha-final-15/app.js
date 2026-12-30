"use strict";
const $=id=>document.getElementById(id), app=$("app");
const SOURCE="https://www.wajibatis.com/wp-content/uploads/2026/12/"+encodeURIComponent("اختبار-لغتي-نهائي-سادس-ابتدائي-ف1-1448-موقع-واجباتي.pdf");
$("source").href=SOURCE;$("source").target="_blank";$("source").rel="noopener";
const PART=Number(document.body.dataset.part); const STORAGE="lugha-final-1448-part"+PART+"-v1";
let saved={models:{},archive:{},motion:false}, BANK={}, ARCH=[],model=null,idx=0,mode="home",pageIx=0,reviewOnly=false,lastExplain=null,resetMode=null,activeInput=null;
try{let s=JSON.parse(localStorage.getItem(STORAGE)||"null");if(s?.models&&s?.archive)saved=s}catch(e){}
const esc=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t]));
const ar=n=>Number(n).toLocaleString("ar-SA");
const letters=["أ","ب","ج","د","هـ","و"];
const sectionIcon=s=>s.includes("المقروء")?"📚":s.includes("النحو")?"⚖️":s.includes("الإملاء")?"✍️":s.includes("الصنف")?"🧩":s.includes("الأسلوب")?"💬":"🖊️";
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(saved))}catch(e){}}
function bank(m=model){return BANK[String(m)]||[]}
function ms(m=model){return saved.models[m]??=( {answers:{},index:0} )}
function ps(m=model,p=ARCH.find(x=>x.id===m)?.pages[pageIx]?.page){return ((saved.archive[m]??={})[p]??={answers:{},extra:[]})}
function goTop(){window.scrollTo({top:0,behavior:"instant"})}
function sound(t){if(!("speechSynthesis" in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="ar-SA";u.rate=.84;speechSynthesis.speak(u)}catch(e){}}
function motion(){document.body.classList.toggle("animation-off",saved.motion);$("motion").textContent=saved.motion?"◉ تفعيل الحركة":"◉ إيقاف الحركة"}motion();
$("motion").onclick=()=>{saved.motion=!saved.motion;motion();persist()};
$("home").onclick=()=>{mode="home";model=null;home();goTop()};
function stats(m){const q=bank(m),a=ms(m).answers;let good=0,bad=0,review=0,done=0;for(let v of q){let r=a[v.id];if(r){done++;if(r.status==="good")good++;else if(r.status==="bad")bad++;else review++}}return {good,bad,review,done,total:q.length}}
function archiveStats(m){let done=0,total=0,good=0;const M=ARCH.find(x=>x.id===m);for(const p of M.pages){const s=ps(m,p.page);total+=p.cards.length+s.extra.length;for(const r of Object.values(s.answers)){if(r.status){done++;if(r.status==="good")good++}}}return{total,done,good}}
function progress(done,total){return '<div class="progress" aria-label="نسبة التقدم"><span style="width:'+Math.round(done/Math.max(total,1)*100)+'%"></span></div>'}
function home(){
 mode="home";
 let cards=ARCH.filter(m=>m.verified).map(m=>{const st=stats(m.id);return '<article class="card"><span class="chip">✓ تصحيح معتمد على المفتاح</span><strong>النموذج '+ar(m.id)+' · '+esc(m.name)+'</strong><p>'+ar(st.total)+' فقرة، شرح وتدريبات على التشكيل</p>'+progress(st.done,st.total)+'<p>أنجزت '+ar(st.done)+' من '+ar(st.total)+'</p><button class="primary" data-start="'+m.id+'">'+(st.done?"أكمل التدريب":"ابدأ الآن")+'</button></article>'}).join("");
 let originals=ARCH.map(m=>{const st=archiveStats(m.id);return '<article class="card"><span class="chip '+(m.hasKey?"":"alt")+'">'+(m.hasKey?"نموذج مع مفتاح":"لا يوجد مفتاح مرفق")+'</span><strong>النموذج '+ar(m.id)+'</strong><p>صفحات الملف '+ar(m.pages[0].page)+'–'+ar(m.pages.at(-1).page)+'</p><p>الصفحة الأصلية + بطاقات وإجابات محفوظة</p>'+progress(st.done,Math.max(st.total,1))+'<button class="btn" data-paper="'+m.id+'">افتح النموذج المصوّر</button></article>'}).join("");
 const m=ARCH[0], count=bank(m.id).length, auto=m.pages.reduce((n,p)=>n+p.cards.filter(c=>c.auto).length,0);
 const nav='<div class="row" style="margin:16px 0;justify-content:space-between"><a class="small" href="../lugha-final-parts/">جميع النماذج</a>'+(PART>1?'<a class="small" href="../lugha-final-'+(PART-1)+'/">الجزء السابق</a>':'')+(PART<22?'<a class="small" href="../lugha-final-'+(PART+1)+'/">الجزء التالي</a>':'')+'</div>';
 app.innerHTML=nav+'<section class="hero"><p class="eyebrow">السادس الابتدائي • الفصل الأول • ١٤٤٨هـ</p><h1>رحلة لغتي الجميلة · الجزء '+ar(PART)+'</h1><p>اقرأ السؤال، جرّب الإجابة، وتعلّم من الخطأ.</p><div class="chips"><span class="chip">النموذج '+ar(PART)+' من ٢٢</span><span class="chip">'+(count?ar(count)+' فقرة تفاعلية':auto?ar(auto)+' اختيارًا مصححًا آليًا':'التدريب من الصفحة الأصلية')+'</span><span class="chip">شرح بصري ملون</span></div></section>'+(cards?'<h2 class="section-title">ابدأ بالتدريب المصحّح</h2><p class="subtle">النموذج كاملًا مع اختيارات وكتابة وتصنيف ورسم حسب الأسئلة.</p><div class="grid">'+cards+'</div>':'')+'<h2 class="section-title">النموذج الأصلي المصوّر</h2><p class="subtle">الأسئلة المصوّرة كما وردت في الملف. بعض الإجابات تحتاج المقارنة بالمفتاح؛ لا نحكم عليها خطأ دون يقين.</p><div class="grid">'+originals+'</div><div class="note">التصحيح الإملائي لا يستبدل الهمزة أو التاء المربوطة بحرف آخر. المقالي المفتوح والخط اليدوي يحتاجان أحيانًا إلى مراجعتك مع النموذج.</div>'+nav;
 app.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>start(+b.dataset.start));app.querySelectorAll("[data-paper]").forEach(b=>b.onclick=()=>startPaper(+b.dataset.paper))
}
function start(m){model=m;mode="quiz";reviewOnly=false;idx=Math.min(ms().index,bank().length-1);renderQuiz();goTop()}
function normalize(s,{strict=false,vowels=false}={}){
 let t=String(s??"").normalize("NFC").replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[۰-۹]/g,c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/ـ/g,"").replace(/[،؛:!؟?."«»()\[\]\n]/g," ").replace(/\s+/g," ").trim();
 if(!vowels)t=t.replace(/[\u064b-\u065f\u0670]/g,"");
 if(!strict)t=t.replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي");
 return t;
}
function hasEndingMark(s){return /[\u064b-\u0652]/.test(s)}
function grade(q,value){
 if(value==="__unknown__")return {status:"bad",value:"لا أعرف بعد"};
 if(q.type==="choice")return {status:value===q.answer?"good":"bad",value};
 if(q.type==="draw")return {status:"review",value};
 if(q.type==="match"){
  if(!Array.isArray(value))return {status:"bad",value};
  const ok=q.parts.map((s,i)=>normalize(value[i],{strict:true})===normalize(s,{strict:true}));
  return {status:ok.every(Boolean)?"good":ok.some(Boolean)?"review":"bad",value};
 }
 const opt={strict:q.strict||q.section.includes("الإملائية"),vowels:false};
 const v=normalize(value,opt),accepted=(q.answers||[]).some(a=>normalize(a,opt)===v);
 // Grading a specifically requested case ending is not the same as matching bare letters.
 if(q.vowels&&accepted){
  const target=String(q.answers[0]);let req=target.split(/\s+/).slice(-Math.min(2,target.split(/\s+/).length)).filter(x=>/[\u064b-\u0652]$/.test(x));let actual=String(value);
  if(req.length&&!req.every(x=>actual.includes(x))){
   return{status:"review",value,note:"الكلمات متوافقة، لكن راجع ضبط الحركات المطلوبة."}
  }
 }
 if(accepted)return {status:"good",value};
 if(q.type==="essay"){
  const matches=(q.keys||[]).map(g=>g.some(k=>normalize(value).includes(normalize(k))));
  if(matches.length&&matches.every(Boolean)&&v.length>3&&!/^لا\s/.test(v))return {status:"review",value,note:"وجدت بعض المفاهيم المطلوبة. قارن إجابتك الكاملة بالنموذج."};
  return {status:"review",value};
 }
 if(!v)return {status:"review",value};
 // Very short unambiguous spelling/choice answers can safely receive immediate wrong feedback.
 return {status:(q.strict||q.section.includes("الإملائية")||q.answers?.[0]?.length<=18)?"bad":"review",value};
}
function writeAnswer(q,val){if(typeof val==="string"&&!val.trim())return;ms().answers[q.id]=grade(q,val);persist();renderQuiz()}
function marks(id){return '<div class="marks" aria-label="حركات التشكيل">'+["َ","ُ","ِ","ْ","ّ","ً","ٌ","ٍ","أ","إ","ؤ","ئ","ء","ة","ى"].map(c=>'<button type="button" data-mark="'+c+'" data-target="'+id+'" title="إضافة '+c+'">'+(/^[\u064b-\u0652]$/.test(c)?"◌"+c:c)+'</button>').join("")+'</div>'}
function bindMarks(root=document){root.querySelectorAll("[data-mark]").forEach(b=>b.onclick=()=>{let el=$(b.dataset.target);if(!el)return;el.focus();let p=el.selectionStart??el.value.length,e=el.selectionEnd??p;el.value=el.value.slice(0,p)+b.dataset.mark+el.value.slice(e);el.setSelectionRange(p+b.dataset.mark.length,p+b.dataset.mark.length)})}
function context(q){return q.context?'<details class="context" '+(q.num===1?'open':'')+'><summary>📖 اقرأ النص / الفهرس أو الأبيات</summary><div class="passage">'+esc(q.context)+'</div><button class="small" id="readContext">🔊 استمع للنص</button></details>':""}
function questionNav(qs,s){return '<div class="qnav">'+qs.map((q,i)=>'<button data-jump="'+i+'" class="'+(i===idx?"active ":"")+(s.answers[q.id]?.status||"")+'">'+ar(i+1)+'</button>').join("")+'</div>'}
function feedback(q,r){
 if(!r)return "";
 const good=r.status==="good",bad=r.status==="bad";
 let h='<div class="feedback '+r.status+'" role="status"><h3>'+(good?"أحسنت! إجابة صحيحة ✓":bad?"ليست الإجابة الصحيحة بعد ✕":"راجع إجابتك مع النموذج")+'</h3>';
 if(r.note)h+='<p>'+esc(r.note)+'</p>';
 if(!good||q.type==="draw")h+='<p><strong>الإجابة النموذجية:</strong> '+esc(q.modelAnswer)+'</p>';
 h+='<div class="row"><button class="primary" id="showExplain">💡 شرح الإجابة</button><button class="small" id="retry">↻ حاول مرة أخرى</button>';
 if(r.status==="review")h+='<button class="small" id="selfGood">✓ إجابتي مطابقة</button><button class="small" id="selfBad">✕ تحتاج مراجعة</button>';
 return h+'</div></div>'
}
function renderQuiz(){
 mode="quiz";const qs=bank(),q=qs[idx],s=ms(),r=s.answers[q.id],st=stats(model);s.index=idx;persist();
 const head='<div class="meta"><button class="small" id="backHome">↩ النماذج</button><strong>النموذج '+ar(model)+' · سؤال '+ar(idx+1)+' / '+ar(qs.length)+'</strong><span class="chip">✓ '+ar(st.good)+' صحيحة</span></div>'+progress(st.done,st.total)+questionNav(qs,s);
 let options="";
 if(q.type==="choice"){
  options='<div class="choices">'+q.options.map((o,i)=>'<button data-option="'+i+'" class="choice '+(r?(i===q.answer?"correct":r.value===i?"incorrect":""):"")+'" '+(r?"disabled":"")+'><span class="letter">'+letters[i]+'</span><span>'+esc(o)+'</span></button>').join("")+'</div>'
 }else if(q.type==="match"){
  options='<div class="rule"><p>اختر إجابة كل خانة أو اكتبها.</p>'+q.labels.map((l,i)=>'<label><strong>'+esc(l)+'</strong><input class="input" id="match'+i+'" placeholder="اكتب هنا" value="'+esc(r?.value?.[i]||"")+'" '+(r?"disabled":"")+'></label>'+(!r?marks("match"+i):"")).join("")+'</div>'+(!r?'<button id="checkMatch" class="primary">تحقق من الإجابة</button>':"")
 }else if(q.type==="draw"){
  options='<div class="rule"><div class="modelanswer">'+esc(q.prompt||q.modelAnswer)+'</div><p>ارسم العبارة بإصبعك أو قلمك مع مراعاة خط الأساس.</p><canvas id="drawing" class="draw" width="900" height="260"></canvas><div class="row"><button class="small" id="clearDrawing">مسح الكتابة</button><button class="primary" id="checkDrawing">قارن كتابتي</button></div><p class="subtle">الرسم يحتاج مراجعة بصرية، لا يُقيّم آليًا.</p></div>'
 }else{
  options='<label for="answer" class="subtle">'+(q.type==="essay"?"اكتب إجابتك بأسلوبك":"اكتب الإجابة هنا")+'</label><textarea class="input" id="answer" rows="'+(q.type==="essay"?3:2)+'" placeholder="اكتب إجابتك…" '+(r?"disabled":"")+'>'+esc(r?.value||"")+'</textarea>'+(!r?marks("answer")+'<button class="primary" id="checkText">تحقق من الإجابة</button>':"")
 }
 app.innerHTML='<section class="panel">'+head+'<div class="section">'+sectionIcon(q.section)+' '+esc(q.section)+'</div>'+context(q)+'<h1 class="question">'+esc(q.text)+'</h1>'+(q.picture?'<div class="picture" aria-label="رسم الآلة">'+esc(q.picture)+'</div>':"")+options+(q.body?.length&&q.type!=="draw"?'<p class="subtle">'+esc(q.body.join(" "))+'</p>':"")+feedback(q,r)+(!r?'<div class="row more"><button id="unknown" class="small">لا أعرف، علّمني</button></div>':'')+'<div class="navbuttons"><button class="small" id="prev" '+(idx===0?"disabled":"")+'>السابق</button><button class="primary" id="next">'+(idx===qs.length-1?"النتيجة":"السؤال التالي ←")+'</button></div><p class="subtle">المهارة: '+esc(q.section)+' • صفحة '+ar(q.page)+' من الملف الأصلي</p></section>';
 $("backHome").onclick=()=>{home();goTop()};app.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{idx=+b.dataset.jump;renderQuiz();goTop()});app.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>writeAnswer(q,+b.dataset.option));bindMarks(app);
 if($("readContext"))$("readContext").onclick=()=>sound(q.context);
 if($("checkText"))$("checkText").onclick=()=>{const v=$("answer").value;if(v.trim())writeAnswer(q,v);else $("answer").focus()};
 if($("checkMatch"))$("checkMatch").onclick=()=>{let a=q.labels.map((_,i)=>$("match"+i).value);if(a.every(v=>v.trim()))writeAnswer(q,a)};
 if($("drawing"))bindDrawing(q,r);
 if($("unknown"))$("unknown").onclick=()=>{writeAnswer(q,"__unknown__");explain(q)};
 if(r){$("showExplain").onclick=()=>explain(q);$("retry").onclick=()=>{delete s.answers[q.id];persist();renderQuiz()};if($("selfGood"))$("selfGood").onclick=()=>{r.status="good";r.self=true;persist();renderQuiz()};if($("selfBad"))$("selfBad").onclick=()=>{r.status="bad";r.self=true;persist();renderQuiz()}}
 $("prev").onclick=()=>{if(idx>0){idx--;renderQuiz();goTop()}};
 $("next").onclick=()=>{if(idx<qs.length-1){idx++;renderQuiz();goTop()}else results()};
}
function bindDrawing(q,r){
 const c=$("drawing"),ctx=c.getContext("2d");ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="#1b514b";ctx.lineWidth=5;
 if(r?.value?.startsWith?.("data:image/")){let i=new Image;i.onload=()=>ctx.drawImage(i,0,0,c.width,c.height);i.src=r.value}
 let down=false,ink=Boolean(r?.value?.startsWith?.("data:image/"));function pt(e){let rect=c.getBoundingClientRect();return [(e.clientX-rect.left)*c.width/rect.width,(e.clientY-rect.top)*c.height/rect.height]}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);down=true;ink=true;ctx.beginPath();ctx.moveTo(...pt(e))};c.onpointermove=e=>{if(down){ctx.lineTo(...pt(e));ctx.stroke()}};c.onpointerup=c.onpointercancel=()=>{down=false};
 $("clearDrawing").onclick=()=>{ctx.clearRect(0,0,c.width,c.height);ink=false};$("checkDrawing").onclick=()=>{if(ink)writeAnswer(q,c.toDataURL("image/png"));else c.focus()}
}
function results(){mode="results";const s=stats(model),qs=bank();let groups={};for(const q of qs){let g=groups[q.section]??={total:0,good:0};g.total++;if(ms().answers[q.id]?.status==="good")g.good++}
 app.innerHTML='<section class="panel"><h1>أحسنت يا بطل!</h1><p>نتيجة تدريب النموذج '+ar(model)+'</p><div class="stats-grid"><div><div class="stat">'+ar(s.good)+'</div>صحيحة</div><div><div class="stat" style="color:var(--rose)">'+ar(s.bad)+'</div>خاطئة</div><div><div class="stat" style="color:var(--amber)">'+ar(s.review)+'</div>للمراجعة</div></div>'+progress(s.done,s.total)+'<p>أجبت عن '+ar(s.done)+' من '+ar(s.total)+' فقرة.</p>'+Object.entries(groups).map(([k,v])=>'<div class="rule">'+esc(k)+' <strong>'+ar(v.good)+' / '+ar(v.total)+'</strong>'+progress(v.good,v.total)+'</div>').join("")+'<div class="row"><button class="primary" id="mistakes">راجع سؤالًا يحتاج تدريبًا</button><button class="small" id="again">↻ أعد النموذج</button><button class="small" id="returnHome">النماذج</button></div></section>';goTop();$("mistakes").onclick=()=>{const n=qs.findIndex(q=>ms().answers[q.id]?.status!=="good");if(n>=0){idx=n;renderQuiz()}else home()};$("again").onclick=()=>openReset("quiz");$("returnHome").onclick=()=>{home();goTop()}
}
function tok(t,sub,cls,i){return '<div class="token '+cls+'" style="--i:'+i+'">'+esc(t)+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'}
function visual(items){return '<div class="visual">'+items.map((x,i)=>tok(x[0],x[1]||"",x[2]||"",i)).join('<span class="arrow">←</span>')+'</div>'}
function ruleFor(q){
 const s=q.section||q.topic||"",t=(q.text||q.hint||"")+" "+(q.modelAnswer||"");
 if(s.includes("المقروء")||s.includes("التعبير")){
   if(/مرادف|معنى|ضد|مضاد/.test(t))return{title:"المفردات والمعنى",ex:"اقرأ الجملة كاملة. المرادف كلمة تحمل المعنى نفسه، والضد عكسه. جرّب استبدال الكلمة المطلوبة بالخيار ثم اقرأ الجملة.",v:[["واسعة","الكلمة","blue"],["ضيّقة","الضد","red"],["أنصت","مرادف أصغى","green"]]};
   return {title:"فهم المقروء والتعبير",ex:"اقرأ السؤال أولًا لتعرف المطلوب ثم عد إلى النص. ابحث عن الكلمات الدالة وحدد المكان أو السبب أو النتيجة. استخدم الدليل في إجابتك.",v:[["١","اقرأ السؤال","blue"],["٢","ابحث عن الدليل","gold"],["٣","اكتب إجابتك","green"]]};
 }
 if(/همزة|همز|شاطئ|مؤمن|فئة|ملجأ|هدوء|ابن|ابنة|بن الخطاب|بن الوليد/.test(t)||s.includes("الإملاء")){
  if(/ابن|ابنة|بن الخطاب|بن الوليد|يا بن/.test(t))return {title:"همزة ابن وابنة",ex:"تُحذف ألف ابن إذا جاءت بين علمين، ثانيهما أب للأول، ولم تقع أول السطر. وتُحذف كذلك بعد يا النداء. في غير ذلك نكتب ابن بألف الوصل.",v:[["خالد","العلم الأول","blue"],["بن","حذف الألف","red"],["الوليد","أبوه","blue"]]};
  if(/متطرف|متطرّف|شاط|ملجأ|هدوء|دفء|يقرأ|يقرَء/.test(t))return {title:"الهمزة المتطرفة",ex:"انظر إلى حركة الحرف الذي قبل الهمزة الأخيرة فقط: كسرة → ئ، ضمة → ؤ، فتحة → أ، سكون أو حرف مد → ء.",v:[["ـِ","كسرة ← ئ","blue"],["ـُ","ضمة ← ؤ","green"],["ـَ","فتحة ← أ","red"],["ـْ","سكون ← ء","gold"]]};
  if(/متوسط|متوسّط|مؤمن|بئر|فئة|سؤال|سأل|ذئب/.test(t))return {title:"الهمزة المتوسطة",ex:"قارن حركة الهمزة بحركة الحرف قبلها. الأقوى تحدد كرسي الهمزة: الكسرة على نبرة، الضمة على واو، الفتحة على ألف. السكون أضعف.",v:[["ِ ئ","الأقوى: كسرة","blue"],["ُ ؤ","ضمة","green"],["َ أ","فتحة","red"],["ْ","سكون","gold"]]};
  return {title:"همزة الوصل وهمزة القطع",ex:"همزة القطع تُنطق عند البدء والوصل، وترسم أ أو إ. همزة الوصل تُنطق عند بدء الكلام فقط، وترسم ألفًا بلا همزة. جرّب إضافة الواو قبل الكلمة واسمع الفرق.",v:[["أَحْمَد","قطع: أوَأحمد","red"],["اسْتَمَعَ","وصل: واستمع","green"],["اسم","من الأسماء السماعية","blue"]]}
 }
 if(/كان|صار|ليس|إنّ|إنَّ|إن\s|لعل|ليت|كأن|الحروف الناسخة|الناسخة/.test(t)||s.includes("النحوية")){
  let isIn=/إنَّ|إنّ|إن\s|لعل|ليت|كأن|حرف ناسخ/.test(t)&&!(/اسم «كان»|صارَ الماء|ليس الطريق|صارَ الغصن/.test(t))
  if(isIn)return{title:"إنّ وأخواتها",ex:"ندخل إنّ أو إحدى أخواتها على جملة اسمية. تنصب المبتدأ (اسمها)، وترفع الخبر. المفرد يُنصب بالفتحة، والمثنى وجمع المذكر السالم بالياء. ليت للتمنّي، لعل للترجّي، كأن للتشبيه.",v:[["إنَّ","حرف ناسخ","gold"],["الطَّالِبَ","اسم منصوب َ","red"],["مُجْتَهِدٌ","خبر مرفوع ٌ","blue"]]};
  return{title:"كان وأخواتها",ex:"كان وصار وليس أفعال ناسخة تدخل على الجملة الاسمية فترفع الاسم وتنصب الخبر. صار تفيد التحوّل، وليس تفيد النفي. فتحة المفرد والياء في المثنى وجمع المذكر السالم علامتا نصب.",v:[["كانَ","فعل ناسخ","gold"],["الجَوُّ","اسم مرفوع ُ","blue"],["مُعْتَدِلًا","خبر منصوب ً","red"]]}
 }
 if(/فاعل|مفعول|آلة|الميزان|وزن|مشتق/.test(t)||s.includes("الصنف")){
  return {title:"أسماء المشتقات والميزان",ex:"اسم الفاعل يدل على من قام بالفعل: كَتَبَ → كاتِب. اسم المفعول يدل على من وقع عليه الفعل: كَتَبَ → مَكْتُوب. اسم الآلة يدل على الأداة، مثل مِفْتاح ومِنْشار. نزن الحروف الأصلية بف، ع، ل.",v:[["كَتَبَ","الفعل","gold"],["كَاتِب","فَاعِل • الشخص","blue"],["مَكْتُوب","مَفْعُول • الشيء","red"],["مِفْتَاح","مِفْعَال • أداة","green"]]}
 }
 if(/نعم|نِعْم|بئس|إيّاك|إياك|اغراء|إغراء|تحذير|مدح|الذم/.test(t)||s.includes("الأسلوب"))return {title:"المدح والذم والإغراء والتحذير",ex:"نِعْمَ للمدح، وبِئْسَ للذم. المخصوص هو الذي نمدحه أو نذمه. الإغراء يحث على شيء حسن، والتحذير ينبه من شيء ضار. اقرأ آخر كلمة وحدد المقصود.",v:[["نِعْمَ","مدح","green"],["بِئْسَ","ذم","red"],["القراءةَ القراءةَ","إغراء","blue"],["إيّاكَ والغِشَّ","تحذير","gold"]]}
 if(/خطّ النسخ|خط النسخ|نقط|السطر|الرسم الكتابي/.test(t)||s.includes("الرسم"))return {title:"خط النسخ",ex:"تأمّل خط الأساس. بعض الحروف مثل ب ود تستقر على السطر، وبعضها مثل ج وح وخ ينزل جزء منها أسفل السطر عند كتابتها منفردة. اترك مسافة بين الكلمات وارسم النقاط منفصلة حسب القاعدة.",v:[["ب د","على السطر","blue"],["ج ح خ","جزء تحت السطر","red"],["ت ق","نقطتان منفصلتان","green"]]}
 if(/مرادف|معنى|ضد|مضاد/.test(t))return{title:"المفردات والمعنى",ex:"اقرأ الجملة كاملة. المرادف كلمة تحمل المعنى نفسه، والضد عكسه. جرّب استبدال الكلمة المطلوبة بالخيار ثم اقرأ الجملة: هل بقي المعنى أم انعكس؟",v:[["واسعة","الكلمة","blue"],["ضيّقة","الضد","red"],["أنصت","مرادف أصغى","green"]]}
 return {title:"فهم المقروء والتعبير",ex:"اقرأ السؤال أولًا لتعرف المطلوب ثم عد إلى النص. ابحث عن الكلمات الدالة، وحدد السبب أو النتيجة أو الفكرة الرئيسة. إذا طُلب رأيك، اذكره وعلّله بجملة من فهمك.",v:[["١","اقرأ السؤال","blue"],["٢","ابحث عن الدليل","gold"],["٣","اكتب إجابتك","green"]]}
}
function explain(q,sourcePage=null,r=null){
 const rule=ruleFor(q);lastExplain={q,sourcePage,r,rule};$("exTitle").textContent=rule.title;
 let answer=q.modelAnswer?'<div class="modelanswer"><strong>الإجابة النموذجية: </strong>'+esc(q.modelAnswer)+'</div>':"";
 if(sourcePage&&q.auto&&q.opts?.[q.correct]){const o=q.opts[q.correct];answer+='<p><strong>الخيار الصحيح من الورقة:</strong></p>'+crop(sourcePage.page,o.x1,o.x2,o.y1,o.y2,sourcePage.width,sourcePage.height);}
 if(sourcePage?.key&&q.keyY){
  const [y1,y2]=q.keyY;answer+='<p><strong>مقطع من مفتاح المصدر (الصفحة '+ar(sourcePage.key)+'):</strong></p>'+crop(sourcePage.key,0,sourcePage.width,y1,y2,sourcePage.width,sourcePage.height)
 }else if(sourcePage?.key)answer+='<p class="note">افتح المفتاح الكامل من نهاية صفحة التدريب عند الحاجة.</p>';
 else if(sourcePage)answer+='<p class="note">لا يوجد مفتاح إجابة لهذا النموذج في الملف. استخدم القاعدة وحل السؤال، ثم راجع مع المعلم.</p>';
 let context=q.context||"",modelAns=q.modelAnswer||"";let snippet="";
 if(context&&q.section?.includes("المقروء")){
  let term=modelAns.split(/[؛،.]/)[0].trim();let found=term&&context.includes(term);snippet='<details class="context"><summary>ارجع إلى النص وابحث عن الدليل</summary><div class="passage">'+(found?esc(context).replace(esc(term),'<mark>'+esc(term)+'</mark>'):esc(context))+'</div></details>'
 }
 $("exBody").innerHTML='<p class="subtle">'+esc(q.section||q.topic||"مهارات لغتي")+'</p><p class="question" style="font-size:19px">'+esc(q.text||"تعلّم طريقة الحل")+'</p>'+answer+visual(rule.v)+'<div class="rule"><strong>خلّنا نفهمها من البداية</strong><p>'+esc(rule.ex)+'</p></div>'+snippet+'<p class="subtle">تعلم القاعدة، ثم أغلق النافذة وجرّب مرة ثانية.</p>';
 $("explanation").showModal();
}
function closeEx(){try{speechSynthesis.cancel()}catch(e){};$("explanation").close()}
$("closeEx").onclick=$("doneEx").onclick=closeEx;$("explanation").addEventListener("close",()=>{try{speechSynthesis.cancel()}catch(e){}});
$("replay").onclick=()=>{let el=$("exBody").querySelector(".visual");if(el){let copy=el.cloneNode(true);el.replaceWith(copy)}};$("speak").onclick=()=>{if(lastExplain)sound(lastExplain.rule.title+"، "+lastExplain.rule.ex+"، "+(lastExplain.q.modelAnswer||""))};
function crop(page,x1,x2,y1,y2,w,h){x1=Math.max(0,x1);x2=Math.min(w,x2);y1=Math.max(0,y1);y2=Math.min(h,y2);const cw=Math.max(1,x2-x1),ch=Math.max(1,y2-y1);return '<div class="image-crop" role="img" aria-label="مقطع من الصفحة '+ar(page)+'" style="aspect-ratio:'+cw+'/'+ch+';background-image:url(pages/p'+String(page).padStart(3,'0')+'.webp);background-size:'+w/cw*100+'% '+h/ch*100+'%;background-position:'+((w-cw)?x1/(w-cw)*100:0)+'% '+((h-ch)?y1/(h-ch)*100:0)+'%"></div>'}
function pageImage(p){return '<img class="source-image" alt="صورة الصفحة الأصلية '+ar(p)+'" loading="lazy" src="pages/p'+String(p).padStart(3,"0")+'.webp">'}
function startPaper(m){model=m;mode="paper";pageIx=Math.min(saved.paperIndex?.[m]||0,ARCH.find(x=>x.id===m).pages.length-1);renderPaper();goTop()}
function paperFeedback(q,r,p){if(!r?.status)return "";return '<div class="feedback-small '+r.status+'"><strong>'+(r.status==="good"?"✓ إجابة صحيحة":r.status==="bad"?"✕ تحتاج مراجعة":"قارن إجابتك مع المفتاح")+'</strong><div class="row"><button class="small" data-ex="'+q.id+'">💡 شرح الإجابة</button><button class="small" data-retry="'+q.id+'">↻ أعد</button>'+(r.status==="review"?'<button class="small" data-self="'+q.id+'" data-correct="1">مطابقة ✓</button><button class="small" data-self="'+q.id+'" data-correct="0">غير مطابقة ✕</button>':"")+'</div></div>'}
function renderPaper(){
 mode="paper";const M=ARCH.find(x=>x.id===model),p=M.pages[pageIx],st=ps(model,p.page);saved.paperIndex??={};saved.paperIndex[model]=pageIx;persist();
 const cards=[...p.cards,...st.extra];let done=cards.filter(c=>st.answers[c.id]?.status).length;
 let head='<div class="meta"><button class="small" id="paperHome">↩ النماذج</button><span class="chip">النموذج '+ar(model)+' · صفحة '+ar(p.page)+'</span><span class="subtle">'+ar(pageIx+1)+' / '+ar(M.pages.length)+'</span></div>'+progress(done,cards.length);
 if(M.verified)head+='<button class="primary" id="textMode">✨ التدريب الكامل المصحّح لهذا النموذج</button>';
 let items=cards.map((q,i)=>{
  const r=st.answers[q.id];let question=q.extra?'<p class="question" style="font-size:17px">'+esc(q.label||"سؤال إضافي من الصفحة")+'</p>':crop(p.page,0,p.width,q.y1,q.y2,p.width,p.height);
  let body="";
  if(q.kind==="choice"&&q.auto){
   body='<div class="choices">'+q.opts.map((o,j)=>'<button class="crop-opt '+(r?(j===q.correct?"correct":r.value===j?"incorrect":""):"")+'" data-choice="'+q.id+'" data-idx="'+j+'" '+(r?.status?"disabled":"")+'><span>الخيار '+letters[j]+'</span>'+crop(p.page,o.x1,o.x2,o.y1,o.y2,p.width,p.height)+'</button>').join("")+'</div>'
  }else body='<textarea class="input" rows="2" data-input="'+q.id+'" placeholder="اكتب الإجابة أو رقم الخيار هنا…" '+(r?.status?"disabled":"")+'>'+esc(r?.value||"")+'</textarea>'+(!r?.status?'<details class="more"><summary class="subtle">أو اختر الإجابة بأزرار سريعة</summary><div class="row">'+["أ","ب","ج","د","صواب","خطأ"].map(v=>'<button class="small" data-qquick="'+q.id+'" data-qvalue="'+v+'">'+v+'</button>').join("")+'</div></details><div class="row"><button class="primary" data-papercheck="'+q.id+'">تحقق / قارن</button><button class="small" data-paperunknown="'+q.id+'">لا أعرف</button></div>':'');
  return '<article class="source-card"><h3>'+ar(i+1)+' · '+esc(q.topic||"سؤال من الصفحة")+'</h3>'+question+body+paperFeedback(q,r,p)+'</article>'
 }).join("");
 app.innerHTML='<section class="panel">'+head+'<h1 class="section-title">السؤال كما يظهر في الورقة</h1><p class="subtle">هذه نسخة الصفحة الأصلية دون تغيير. تستطيع تكبيرها وقراءة جميع الأسئلة، ثم الإجابة في البطاقات بالأسفل. الأسئلة التي لم تظهر لها بطاقة يمكنك إضافة إجابة لها.</p><button class="small" id="zoom">🔎 تكبير الصفحة</button><div class="sourcebox" id="sourceBox">'+pageImage(p.page)+'</div><h2>تدرّب على أسئلة الصفحة</h2><p class="subtle">'+(p.key?"يظهر المفتاح بعد الإجابة للمقارنة.":"لم يرفق الموقع مفتاحًا لهذا النموذج؛ سجّل إجابتك وراجع مع المعلم.")+'</p><div class="cards-list">'+items+'</div><div class="rule"><h3>سؤال آخر من الصفحة؟</h3><label>رقم السؤال أو عنوانه<input class="input" id="extraLabel" placeholder="مثلاً: السؤال الثالث (ب)"></label><button class="small more" id="addExtra">＋ إضافة خانة إجابة</button></div>'+(p.key?'<details class="context" id="fullKey"><summary>🔐 عرض مفتاح الصفحة كاملًا بعد المحاولة</summary><p class="subtle">قارن الإجابات التي تحتاج مراجعة. المفتاح مصوّر كما ورد في الملف.</p>'+pageImage(p.key)+(p.extraKey?pageImage(p.extraKey):"")+'</details>':"")+'<div class="navbuttons"><button id="paperPrev" class="small" '+(pageIx===0?"disabled":"")+'>الصفحة السابقة</button><button class="primary" id="paperNext">'+(pageIx===M.pages.length-1?"العودة للنماذج":"الصفحة التالية ←")+'</button></div></section>';
 $("paperHome").onclick=()=>{home();goTop()};if($("textMode"))$("textMode").onclick=()=>start(model);$("zoom").onclick=()=>{$("sourceBox").classList.toggle("zoom");$("zoom").textContent=$("sourceBox").classList.contains("zoom")?"↙ الحجم الطبيعي":"🔎 تكبير الصفحة"};
 function find(id){return cards.find(c=>c.id===id)}
 function set(id,status,value){st.answers[id]={status,value};persist();let y=window.scrollY;renderPaper();window.scrollTo(0,y)}
 app.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{const q=find(b.dataset.choice),i=+b.dataset.idx;set(q.id,i===q.correct?"good":"bad",i)});
 app.querySelectorAll("[data-papercheck]").forEach(b=>b.onclick=()=>{let q=find(b.dataset.papercheck),el=app.querySelector('[data-input="'+q.id+'"]');if(el.value.trim()){set(q.id,"review",el.value.trim());explain(q,p,st.answers[q.id])}else el.focus()});
 app.querySelectorAll("[data-qquick]").forEach(b=>b.onclick=()=>{let q=find(b.dataset.qquick);set(q.id,"review",b.dataset.qvalue);explain(q,p,st.answers[q.id])});
 app.querySelectorAll("[data-paperunknown]").forEach(b=>b.onclick=()=>{let q=find(b.dataset.paperunknown);set(q.id,"review","لا أعرف بعد");explain(q,p,st.answers[q.id])});
 app.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>explain(find(b.dataset.ex),p,st.answers[b.dataset.ex]));
 app.querySelectorAll("[data-retry]").forEach(b=>b.onclick=()=>{delete st.answers[b.dataset.retry];persist();let y=window.scrollY;renderPaper();window.scrollTo(0,y)});
 app.querySelectorAll("[data-self]").forEach(b=>b.onclick=()=>set(b.dataset.self,b.dataset.correct==="1"?"good":"bad",st.answers[b.dataset.self].value));
 $("addExtra").onclick=()=>{const v=$("extraLabel").value.trim()||"سؤال "+ar(st.extra.length+1);st.extra.push({id:"extra-"+p.page+"-"+Date.now(),kind:"text",extra:true,label:v,topic:"مهارات لغتي"});persist();renderPaper();app.querySelector(".cards-list article:last-child")?.scrollIntoView({block:"center"})};
 $("paperPrev").onclick=()=>{if(pageIx>0){pageIx--;renderPaper();goTop()}};
 $("paperNext").onclick=()=>{if(pageIx<M.pages.length-1){pageIx++;renderPaper();goTop()}else{home();goTop()}}
}
function openReset(which){resetMode=which;$("confirm").showModal()}
$("reset").onclick=()=>{if(mode==="home"){resetMode="all";$("confirm").querySelector("p").textContent="سيتم حذف التقدم لجميع النماذج من جهازك فقط. هل تريد المتابعة؟";$("confirm").showModal()}else{$("confirm").querySelector("p").textContent="سيتم حذف الإجابات والتقدم لهذا النموذج من جهازك فقط. هل تريد البدء من جديد؟";openReset(mode==="paper"?"paper":"quiz")}};
$("cancelReset").onclick=()=>$("confirm").close();
$("yesReset").onclick=()=>{let m=resetMode;$("confirm").close();if(m==="all"){saved.models={};saved.archive={};saved.paperIndex={};persist();home()}else if(m==="paper"){delete saved.archive[model];saved.paperIndex[model]=0;pageIx=0;persist();renderPaper()}else{delete saved.models[model];idx=0;persist();renderQuiz()}goTop()};
Promise.all([fetch("verified.json?v=1").then(r=>{if(!r.ok)throw Error("bank");return r.json()}),fetch("archive.json?v=1").then(r=>{if(!r.ok)throw Error("archive");return r.json()})]).then(([b,a])=>{BANK=b;ARCH=a;home()}).catch(e=>app.innerHTML='<div class="panel">تعذر تحميل الأسئلة. <button class="primary" onclick="location.reload()">حاول مرة أخرى</button></div>');
