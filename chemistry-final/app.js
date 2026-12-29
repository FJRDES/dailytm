"use strict";
const STORAGE="chemistry-final-1448-v1";
const $=id=>document.getElementById(id);
const sourceURL="https://www.kottby.net/wp-content/uploads/2026/12/"+encodeURIComponent("اختبار-نهائي-الكيمياء-اول-ثانوي-الفصل-الاول-1448-موقع-كتبي.pdf");
const modelNames=["النموذج الأول","النموذج الثاني","النموذج الثالث","النموذج الرابع"];
const modelPages=["2–5","10–12","16–19","24–27"];
let saved={models:{},motion:false},active=null,current=null,resetTarget=null,reviewIDs=null,exReturn=null;
try{const s=JSON.parse(localStorage.getItem(STORAGE)||"null");if(s&&typeof s.models==="object")saved=s}catch(e){}
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(saved))}catch(e){}}
function bank(m){return Q.filter(q=>q.model===m)}
function state(m){
 if(!saved.models[m]||!saved.models[m].answers)saved.models[m]={index:0,answers:{},seed:Math.floor(Math.random()*0x7fffffff)};
 return saved.models[m]
}
function stats(m){const qs=bank(m),a=state(m).answers;let good=0,bad=0,review=0,empty=0;qs.forEach(q=>{const r=a[q.id];if(!r)empty++;else if(r.status==="good")good++;else if(r.status==="review")review++;else bad++});return{total:qs.length,good,bad,review,empty,done:qs.length-empty}}
function normalize(x){
 return String(x??"").toLowerCase().normalize("NFKC").replace(/[٠-٩]/g,m=>"٠١٢٣٤٥٦٧٨٩".indexOf(m)).replace(/[۰-۹]/g,m=>"۰۱۲۳۴۵۶۷۸۹".indexOf(m)).replace(/[\u064b-\u065f\u0670ـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ؤئ]/g,"ء").replace(/[^\p{L}\p{N}+×.^−-]+/gu," ").replace(/\s+/g," ").trim()
}
function parseNumeric(s){
 const raw=String(s).replace(/[٠-٩]/g,m=>"٠١٢٣٤٥٦٧٨٩".indexOf(m)).replace(/[۰-۹]/g,m=>"۰۱۲۳۴۵۶۷۸۹".indexOf(m)).replace(/٫/g,".").replace(/٬/g,"").replace(/,/g,".").replace(/−/g,"-").replace(/\s+/g," ").trim();
 const supers={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-"};
 const finalRaw=raw.includes("=")?raw.split("=").pop():raw.includes("≈")?raw.split("≈").pop():raw;
 const n=finalRaw.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)/g,m=>"^"+[...m].map(x=>supers[x]).join(""));
 const sci=n.match(/([-+]?\d+(?:\.\d+)?)\s*(?:[×xX*]\s*10\s*\^?\s*|[eE]\s*)([-+]?\d+)/);
 if(sci)return Number(sci[1])*Math.pow(10,Number(sci[2]));
 if(/^(مولان|مولين|اثنان|اثنين|اثنتان|اثنتين)$/.test(normalize(n)))return 2;
 const val=n.match(/[-+]?\d+(?:\.\d+)?/g);return val&&val.length===1?Number(val[0]):NaN;
}
function grade(q,value){
 if(value==="__unknown__")return{status:"bad",value:"لا أعرف بعد"};
 if(q.options)return{status:value===q.answer?"good":"bad",value};
 if(q.type==="number"){let n=parseNumeric(value);return {status:Number.isFinite(n)&&Math.abs(n-q.value)<=q.tol+Number.EPSILON?"good":"bad",value}}
 const normalized=normalize(value),joined=normalized.replace(/\s/g,"");
 const matches=q.keys.map(g=>g.some(k=>{let key=normalize(k);return key.length>0&&(normalized.includes(key)||joined.includes(key.replace(/\s/g,"")))}));
 const count=matches.filter(Boolean).length;
 // Free text is a concept check, not semantic AI grading. Avoid confidently accepting explicit contradiction or very short comparisons.
 let contradiction=/لا\s+(?:يوجد|يتساوى|تتساوى|يساوي|تساوي|يحفظ|يحمي|يحتوي|تحتوي|تتركز|يتاثر)/.test(normalized);
 let enough=count>=(q.minGroups||matches.length)&&normalized.length>=2&&!contradiction;
 return{status:enough?"good":"review",value,matched:count,required:q.minGroups||matches.length,approx:true}
}
function shuffle(options,id,seed){let a=[...options],v=seed;for(let i=0;i<id.length;i++){v=(v*33+id.charCodeAt(i))>>>0}for(let i=a.length-1;i>0;i--){v=(Math.imul(1664525,v)+1013904223)>>>0;let j=v%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const pct=(a,b)=>b?Math.round(100*a/b):0;
const bar=(a,b)=>'<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+b+'" aria-valuenow="'+a+'"><span style="width:'+pct(a,b)+'%"></span></div>';
function home(){active=null;current=null;reviewIDs=null;let all=Q.length;
 $("app").innerHTML='<div class="wrap"><section class="hero"><div><span class="eyebrow">الفصل الأول · 1448 هـ</span><h1>تدرّب اليوم،<br>وافهم الكيمياء ببساطة.</h1><p>أربعة نماذج من ملف الاختبار. جاوب بطريقتك، وشاهد التصحيح فورًا. إذا أخطأت، افتح مختبر الفهم وشاهد الرسم المتحرك خطوة بخطوة.</p></div><div class="hero-art">'+atomPic()+'</div></section><div class="subhead"><h2>اختر نموذج الاختبار</h2><span class="small">'+all+' فقرة تدريبية</span></div><div class="grid">'+modelNames.map((name,i)=>{let m=i+1,s=stats(m);return '<article class="model"><span class="number">نموذج '+m+' · صفحات '+modelPages[i]+'</span><h2>'+name+'</h2><p>'+s.total+' فقرة · '+(m===3?'اختيارات وصح وخطأ':m===4?'اختيارات وصح وخطأ ومقالي':'اختيارات ومسائل ومقالي وتوصيل')+'</p>'+bar(s.done,s.total)+'<div class="small">أجبت عن '+s.done+' من '+s.total+(s.done?' · '+s.good+' صحيحة / مفاهيم مكتملة':'')+'</div><div class="model-actions"><button class="primary" data-start="'+m+'">'+(s.done?'متابعة الاختبار':'ابدأ الاختبار')+'</button>'+(s.done?'<button class="secondary" data-results="'+m+'">نتيجتي</button><button class="quiet" data-reset="'+m+'">إعادة ↻</button>':'')+'</div></article>'}).join("")+'</div><div class="source"><p>نص الأسئلة من <a href="'+sourceURL+'" target="_blank" rel="noopener">ملف النماذج المرسل (كتبي)</a>؛ عُرضت فقرات التوصيل والتصنيف والرسم بشكل فردي. قد تختلف درجة التدريب عن توزيع درجات الورقة. صححنا أخطاء المفتاح الواضحة ونبهنا عليها في السؤال.</p><p>التصحيح النصي للمقالي مساعد يعتمد على المفاهيم والكلمات الدالة، وليس حكمًا نهائيًا على صياغتك. قارن الحل النموذجي عند الحاجة.</p><a href="../chemistry-story/" target="_blank" rel="noopener">📚 العودة إلى الكيمياء حكاية: شرح المنهج كاملًا</a></div></div>';
 document.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>start(+b.dataset.start));document.querySelectorAll("[data-results]").forEach(b=>b.onclick=()=>showResults(+b.dataset.results));document.querySelectorAll("[data-reset]").forEach(b=>b.onclick=()=>askReset(+b.dataset.reset));window.scrollTo(0,0)
}
function start(m,i=null){active=m;reviewIDs=null;let a=state(m),qs=bank(m);if(i!==null)a.index=i;else if(a.index>=qs.length||a.index<0)a.index=0;if(qs.every(q=>a.answers[q.id])){showResults(m);return}persist();render()}
function getCurrent(){return bank(active)[state(active).index]}
function render(){
 if(!active){home();return}
 const m=active,st=state(m),qs=bank(m);current=getCurrent();if(!current){showResults(m);return}
 const q=current,s=stats(m),r=st.answers[q.id],lesson=LESSONS[q.lesson],old=r?.value??"",idx=st.index;let options="";
 if(q.options){let opts=q.type==="tf"?["صح","خطأ"]:shuffle(q.options,q.id,st.seed);options='<div class="options">'+opts.map((x,j)=>{let cls=r?(x===q.answer?" good":x===r.value?" wrong":" muted"):"";return '<button class="option'+cls+'" data-opt="'+j+'" '+(r?"disabled":"")+'><span class="letter">'+(q.type==="tf"?(j===0?"✓":"×"):["أ","ب","ج","د","هـ"][j])+'</span><bdi>'+esc(x)+'</bdi>'+(r&&x===q.answer?'<span class="mark">✓</span>':r&&x===r.value?'<span class="mark">×</span>':'')+'</button>'}).join("")+'</div>';q._opts=opts}
 else{let p=q.type==="number";options='<div class="written"><label for="entry">'+(q.instruction|| (p?"اكتب الناتج الرقمي (يمكن كتابة الصيغة العلمية مثل 1.5e24).":"اكتب إجابتك بأسلوبك. لا يشترط التطابق الحرفي."))+'</label>'+(p?'<input id="entry" type="text" autocomplete="off" placeholder="اكتب الناتج'+(q.unit?' ('+esc(q.unit)+')':'')+'" value="'+esc(old)+'" '+(r?"disabled":"")+'/>':'<textarea id="entry" placeholder="اكتب الإجابة هنا..." '+(r?"disabled":"")+'>'+esc(old)+'</textarea>')+(!r?'<button class="primary" id="submit">صحّح إجابتي</button>':'')+'<div class="small">'+(p?"التصحيح يقبل التقريب المناسب حسب المسألة.":"التصحيح النصي تقريبي، وسيعرض لك نموذج الإجابة للمقارنة.")+'</div></div>'}
 let feedback=r?feedbackHTML(q,r):'<button id="unknown" class="quiet">لا أعرف الإجابة، علّمني</button>';
 let lessonLink=q.lesson==="3E"?"3-3":q.lesson[0]+"-"+q.lesson[1];
 $("app").innerHTML='<div class="wrap"><div class="testbar"><span class="count">'+modelNames[m-1]+'</span><div><button class="quiet" id="homeBtn">⌂ النماذج</button><button class="quiet" id="resetBtn">↻ إعادة</button><button class="quiet" id="resultsBtn">النتيجة</button></div></div>'+bar(s.done,s.total)+'<div class="progress-meta"><span>السؤال '+(idx+1)+' من '+qs.length+'</span><span>أجبت '+s.done+' / '+s.total+' · ✓ '+s.good+'</span></div><article class="question"><div class="section">'+esc(q.section)+' · صفحة '+q.page+'</div><h1>'+esc(q.q)+'</h1>'+(q.diagram?'<div class="diagram">'+atomPic(q.diagram,true)+'<div class="figcaption">انظر إلى الجزء المحدد بعلامة الاستفهام.</div></div>':'')+options+'<div id="feedback">'+feedback+'</div><div class="lesson"><div><span>الفصل: '+esc(lesson[0])+'</span><strong>الدرس: '+esc(lesson[1])+'</strong></div><a href="../chemistry-story/#'+lessonLink+'" target="_blank" rel="noopener">📖 راجع الدرس ↗</a></div></article><div class="nav"><button class="secondary" id="prev" '+(idx===0?"disabled":"")+'>→ السابق</button><span class="small">'+(r?"تم التصحيح":"اختر أو اكتب إجابتك")+'</span><button class="primary" id="next">'+(idx===qs.length-1?"إنهاء النموذج":"التالي ←")+'</button></div></div>';
 document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>submitAnswer(q,q._opts[+b.dataset.opt]));
 if($("submit")){$("submit").onclick=()=>{let v=$("entry").value.trim();if(!v){$("entry").focus();return}submitAnswer(q,v)};if(q.type==="number")$("entry").addEventListener("keydown",e=>{if(e.key==="Enter")$("submit").click()})}
 if($("unknown"))$("unknown").onclick=()=>submitAnswer(q,"__unknown__");
 if($("exBtn"))$("exBtn").onclick=()=>showExplanation(q);
 if($("tryAgain"))$("tryAgain").onclick=()=>{delete st.answers[q.id];persist();render();};
 if($("selfCheck"))$("selfCheck").onclick=()=>{st.answers[q.id]={...r,status:"good",self:true};persist();render()}
 $("homeBtn").onclick=home;$("resetBtn").onclick=()=>askReset(m);$("resultsBtn").onclick=()=>showResults(m);
 $("prev").onclick=()=>go(-1);$("next").onclick=()=>go(1);
}
function feedbackHTML(q,r){
 const good=r.status==="good",review=r.status==="review";let intro=good?(r.self?"تم تسجيل مراجعتك الذاتية ✓":r.approx?"إجابتك تتضمن المفاهيم المطلوبة ✓":"إجابة صحيحة! أحسنت ✓"):review?"راجع إجابتك مع الحل النموذجي":"إجابة غير صحيحة، ولا يهمك!";
 let helper=review?'<p>تحقق النظام من '+r.matched+' من '+r.required+' مفاهيم مطلوبة. قد تكون صياغتك صحيحة بطريقة مختلفة؛ قارن بالنموذج.</p>':'';
 return '<div class="feedback '+(good?"":review?"review":"bad")+'" role="status"><h3>'+intro+'</h3><p><strong>الإجابة الصحيحة / النموذجية:</strong> <bdi>'+esc(q.answer)+'</bdi></p>'+helper+(q.note?'<p class="note">'+esc(q.note)+'</p>':'')+'<div class="actions"><button class="primary" id="exBtn">💡 شرح الإجابة</button>'+(!good?'<button class="secondary" id="tryAgain">حاول مرة أخرى</button>':'')+(review?'<button class="secondary" id="selfCheck">قارنتها وكانت صحيحة</button>':'')+'</div></div>';
}
function submitAnswer(q,value){let s=state(q.model);if(s.answers[q.id])return;s.answers[q.id]=grade(q,value);persist();render();if($("feedback"))$("feedback").scrollIntoView({block:"nearest",behavior:saved.motion?"instant":"smooth"})}
function go(step){let s=state(active);s.index+=step;if(s.index>=bank(active).length){s.index=bank(active).length-1;persist();showResults(active);return}s.index=Math.max(0,s.index);persist();render();window.scrollTo(0,0)}
function showResults(m){active=m;current=null;let s=stats(m),st=state(m),qs=bank(m),need=qs.filter(q=>!st.answers[q.id]||st.answers[q.id].status!=="good"),chapter={};qs.forEach(q=>{let name=LESSONS[q.lesson][0],c=chapter[name]||(chapter[name]={good:0,total:0});c.total++;if(st.answers[q.id]?.status==="good")c.good++});
 $("app").innerHTML='<div class="wrap"><div class="testbar"><span class="count">'+modelNames[m-1]+'</span><button class="quiet" id="backHome">⌂ النماذج</button></div><section class="summary"><span class="eyebrow">نتيجة التدريب</span><div class="big">'+s.good+' / '+s.total+'</div><h2>'+(s.empty?"باقي "+s.empty+" سؤال":"أحسنت، أنهيت النموذج!")+'</h2><p class="small">كل فقرة = نقطة تدريبية واحدة، لا تعادل بالضرورة درجات الورقة الأصلية.</p><div class="scores"><div><strong style="color:var(--good)">'+s.good+'</strong>صحيحة / مكتملة</div><div><strong style="color:var(--bad)">'+s.bad+'</strong>غير صحيحة</div><div><strong style="color:var(--warn)">'+(s.review+s.empty)+'</strong>تحتاج مراجعة</div></div><div class="chapreview"><h3>أين تحتاج مراجعة؟</h3>'+Object.entries(chapter).map(([n,v])=>'<div class="small">'+esc(n)+' · '+v.good+' / '+v.total+'</div>'+bar(v.good,v.total)).join("")+'</div><div class="actions"><button class="primary" id="resume">'+(s.empty?"أكمل الاختبار":"راجع الأسئلة")+'</button><button class="secondary" id="restart">↻ أعد النموذج</button></div>'+(need.length?'<h3>الأسئلة التي تحتاج مراجعة</h3><div class="wronglist">'+need.map(q=>'<button data-jump="'+(q.n-1)+'">س '+q.n+' · '+esc(q.q)+' <small>('+(!st.answers[q.id]?"لم تجب":st.answers[q.id].status==="review"?"راجع النص":"خطأ")+')</small></button>').join("")+'</div>':"<p>✨ كل الفقرات مكتملة. يمكنك إعادة الرحلة في أي وقت.</p>")+'</section></div>';
 $("backHome").onclick=home;$("restart").onclick=()=>askReset(m);$("resume").onclick=()=>{let idx=need[0]?.n-1;st.index=Number.isInteger(idx)?idx:0;persist();render();window.scrollTo(0,0)};document.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>{st.index=+b.dataset.jump;persist();render();window.scrollTo(0,0)});window.scrollTo(0,0)
}
function showExplanation(q){exReturn=document.activeElement;let lesson=LESSONS[q.lesson],v=lesson[2];$("exTitle").textContent="شرح الإجابة";$("exBody").innerHTML='<p class="small">'+esc(lesson[0])+' · '+esc(lesson[1])+'</p>'+diagramFor(q)+'<div class="learnstep"><b>1</b><div><strong>نبدأ من الصفر</strong><p>'+esc(BASICS[v])+'</p></div></div><div class="learnstep"><b>2</b><div><strong>نطبقها على هذا السؤال</strong><p>'+esc(q.explanation)+'</p></div></div><div class="answerbox">3 · الإجابة: <bdi>'+esc(q.answer)+'</bdi></div>'+(q.note?'<div class="note">'+esc(q.note)+'</div>':'');$("explain").showModal();$("explain").scrollTop=0;$("replay").onclick=()=>{let el=$("exBody").querySelector(".diagram");if(el){el.replaceWith(document.createRange().createContextualFragment(diagramFor(q)));}};$("read").onclick=()=>{if(!("speechSynthesis" in window)){$("read").textContent="الصوت غير متاح على جهازك";return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(BASICS[v]+" "+q.explanation+" الإجابة "+q.answer);u.lang="ar-SA";u.rate=.8;speechSynthesis.speak(u)}}
function closeExplanation(){if("speechSynthesis"in window)speechSynthesis.cancel();if($("explain").open)$("explain").close();if(exReturn)exReturn.focus()}
$("closeExplain").onclick=closeExplanation;$("doneExplain").onclick=closeExplanation;$("explain").addEventListener("cancel",e=>{e.preventDefault();closeExplanation()});
function askReset(m){resetTarget=m;$("confirmText").textContent="سيتم حذف تقدم "+modelNames[m-1]+" من جهازك فقط. لن تتأثر النماذج الأخرى.";$("confirm").showModal()}
$("cancelReset").onclick=()=>{$("confirm").close();resetTarget=null};
$("doReset").onclick=()=>{if(resetTarget!==null){let m=resetTarget;delete saved.models[m];persist();$("confirm").close();resetTarget=null;active=m;render();window.scrollTo(0,0)}};
function motion(){document.body.classList.toggle("no-motion",!!saved.motion);$("motion").textContent=saved.motion?"تشغيل الحركة":"إيقاف الحركة";$("motion").setAttribute("aria-pressed",String(!!saved.motion))}
$("motion").onclick=()=>{saved.motion=!saved.motion;persist();motion()};motion();
document.querySelector(".brand").onclick=e=>{e.preventDefault();home()};home();
