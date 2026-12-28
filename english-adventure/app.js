"use strict";
const $=s=>document.querySelector(s);
const el=$("#app"), KEY="english-adventure-topgoal3-1448-v1";
const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let state={done:{},last:"",term:"1",drafts:{},motion:false}, activeQuiz=null, activeTab="learn", statusTimer;
try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==="object")state={...state,...v,done:v.done||{},drafts:v.drafts||{}}}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{toast("المتصفح لا يسمح بحفظ التقدم؛ يمكنك متابعة الدروس الآن.")}}
function toast(t){clearTimeout(statusTimer);$("#toast").textContent=t;$("#toast").style.display="block";statusTimer=setTimeout(()=>$("#toast").style.display="none",3000)}
function motion(){document.body.classList.toggle("no-motion",state.motion);$("#motion").setAttribute("aria-pressed",String(state.motion));$("#motion").textContent=state.motion?"▶ الحركة":"⏸ الحركة"}
motion();$("#motion").onclick=()=>{state.motion=!state.motion;motion();save()};
$("#stop").onclick=()=>{if("speechSynthesis"in window)speechSynthesis.cancel();toast("تم إيقاف الصوت")};
let voices=[];if("speechSynthesis"in window){voices=speechSynthesis.getVoices();speechSynthesis.addEventListener("voiceschanged",()=>voices=speechSynthesis.getVoices())}
function speak(t,slow=false){if(!("speechSynthesis"in window)){toast("النطق الصوتي غير متاح على هذا المتصفح. اقرأ النص المعروض.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=slow?.68:.9;u.pitch=1;const voice=voices.find(v=>v.lang.toLowerCase()==="en-us")||voices.find(v=>v.lang.toLowerCase().startsWith("en"));if(voice)u.voice=voice;u.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted")toast("تعذر تشغيل النطق. جرّب متصفحًا آخر.")};speechSynthesis.speak(u)}
function say(t,label="🔊 اسمع",slow=false){return `<button class="speak" data-say="${esc(t)}" data-slow="${slow?1:0}">${label}</button>`}
function mk(u,type,title,ar,page,icon,data){return {id:u.id+"-"+type,type,title,ar,page,icon,data,u}}
const LESSONS=units.flatMap(u=>{
const p=u.page;
if(u.id===0)return [
mk(u,"v1","Welcome & conversation","كلمات الترحيب والحوار",4,"👋",u.v1),
mk(u,"g1",u.g1.title,u.g1.ar,8,"🧠",u.g1),
mk(u,"g2",u.g2.title,u.g2.ar,8,"⏳",u.g2)];
if(u.id===9)return [
mk(u,"v1","Vocabulary revision","مراجعة المفردات",106,"🃏",u.v1),
mk(u,"g1",u.g1.title,u.g1.ar,108,"🧠",u.g1),
mk(u,"g2",u.g2.title,u.g2.ar,109,"⏳",u.g2),
mk(u,"story",u.story.title,u.story.ar,110,"📖",u.story),
mk(u,"listen","Listen & speak","استماع ومحادثة",111,"🎧",null),
mk(u,"write",u.write[0],u.write[1],111,"✍️",u.write)];
return [
mk(u,"v1","Vocabulary 1","كلمات جديدة • ١",p,"🖼️",u.v1),
mk(u,"g1",u.g1.title,u.g1.ar,p+2,"🧠",u.g1),
mk(u,"story",u.story.title,u.story.ar,p+4,"📖",u.story),
mk(u,"listen","Listen & speak","استماع ومحادثة",p+5,"🎧",null),
mk(u,"v2","Vocabulary 2","كلمات جديدة • ٢",p+6,"🖼️",u.v2),
mk(u,"g2",u.g2.title,u.g2.ar,p+7,"🧠",u.g2),
mk(u,"reading",u.reading.title,u.reading.ar,p+8,"📚",u.reading),
mk(u,"write",u.write[0],u.write[1],p+9,"✍️",u.write),
mk(u,"integrated",u.integrated[0],u.integrated[1],p+10,"🧪",u.integrated)];
});
const byUnit=u=>LESSONS.filter(l=>l.u.id===u.id), done=l=>Boolean(state.done[l.id]?.passed);
const count=ls=>ls.filter(done).length, pct=(a,b)=>b?Math.round(a/b*100):0;
function progress(n,total){return `<div class="progress" role="progressbar" aria-valuenow="${pct(n,total)}" aria-valuemin="0" aria-valuemax="100" aria-label="نسبة الإتقان"><span style="width:${pct(n,total)}%"></span></div>`}
function scene(u){return `<div class="scene" style="--theme:${u.color}" aria-label="رسم توضيحي للوحدة"><svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true"><circle cx="83" cy="37" r="24" fill="#ffe27b"/><g fill="#fff" opacity=".78"><ellipse cx="300" cy="38" rx="46" ry="15"/><ellipse cx="270" cy="31" rx="24" ry="12"/><ellipse cx="535" cy="53" rx="35" ry="13"/></g><path d="M0 131 Q96 76 180 129 T360 121 T600 124 V180 H0Z" fill="#82c997"/><path d="M0 150 Q110 116 220 151 T450 146 T600 150 V180 H0Z" fill="#62b589"/><path d="M194 180 Q260 135 316 180Z" fill="#fae2b6"/></svg><span class="scene-label">${esc(u.title)}</span>${u.scene.map(x=>'<span class="object" aria-hidden="true">'+x+'</span>').join("")}</div>`}
function home(){
activeQuiz=null;
const total=LESSONS.length,n=count(LESSONS),term=state.term,ls=term==="all"?LESSONS:LESSONS.filter(l=>l.u.term===Number(term)),uList=units.filter(u=>term==="all"||u.term===Number(term));
let next=LESSONS.find(l=>l.id===state.last&&!done(l))||ls.find(l=>!done(l))||ls[0]||LESSONS[0];
el.innerHTML=`<section class="hero"><div><span class="eyebrow">TOP GOAL 3 · 1448</span><h1>إنجليزي خطوة بخطوة<br><span class="en">English Adventure</span></h1><p>أسمع الكلمة، أشاهد معناها، أجرّب الجملة ثم أختبر نفسي. خذ درسًا واحدًا في كل مرة، ولا تستعجل.</p><div class="btnrow"><a class="primary" href="#lesson/${next.id}">${n?"واصل الرحلة":"ابدأ رحلتك"} ←</a><button class="mini" data-say="Hello! Welcome to your English adventure." data-slow="1">🔊 Hello!</button></div></div><div class="hero-art" aria-hidden="true"><div class="planet">🌍</div><span class="orbit a">📚</span><span class="orbit b">🎧</span><span class="orbit c">⭐</span></div></section>
<div class="dash"><section class="card"><div class="row"><h2>🎯 تقدّمك</h2><span class="metric">${pct(n,total)}%</span></div>${progress(n,total)}<span>${n} من ${total} درسًا تم إتقانها</span><p class="hint">احصل على 80% على الأقل لإكمال الدرس. تُحفظ أفضل نتيجة على هذا الجهاز.</p><button class="danger" id="reset">↻ إعادة الرحلة من البداية</button><div id="resetArea"></div></section>
<section class="card"><h2>🗺️ كيف تتعلّم؟</h2><div class="row"><span>١. شاهد واسمع</span><span>٢. افهم وجرب</span></div><div class="row"><span>٣. اختبر نفسك</span><span>٤. راجع أخطاءك</span></div><p class="hint">النطق بالإنجليزية من صوت جهازك؛ استعمل السرعة البطيئة وكرّر بصوتك. لا نطلب بياناتك ولا ميكروفونك.</p></section></div>
<div class="row"><h2 style="margin:0">اختر محطة في الرحلة</h2><span class="tag">${count(ls)} / ${ls.length} درسًا</span></div>
<div class="terms" role="group" aria-label="الفصل الدراسي">${[["1","الفصل الأول"],["2","الفصل الثاني"],["all","الكتاب كاملًا"]].map(([id,t])=>`<button class="chip ${term===id?"active":""}" data-term="${id}" aria-pressed="${term===id}">${t}</button>`).join("")}</div>
<div class="unitgrid">${uList.map(u=>{let ls=byUnit(u);return `<a class="unit" href="#unit/${u.id}" style="--theme:${u.color}"><div class="cover"><span>${u.icon}</span></div><small>${u.id===0?"تمهيد":u.id===9?"مراجعة":"UNIT "+u.id} • ص ${u.page}</small><h3 class="en">${esc(u.title)}</h3><div class="ar">${esc(u.ar)}</div>${progress(count(ls),ls.length)}<small>${count(ls)} من ${ls.length} دروس</small></a>`}).join("")}</div>
<div class="footerlinks"><a href="https://iencontent.ien.edu.sa/books/1448-GE-PE-K06-SM1-ENMG.pdf" target="_blank" rel="noopener">الكتاب المدرسي الأصلي</a> · <a href="https://manahij.darh.net/grade6-books/143/" target="_blank" rel="noopener">نسخة مرجعية للفهرس والمنهج</a></div>`;
el.querySelectorAll("[data-term]").forEach(b=>b.onclick=()=>{state.term=b.dataset.term;save();home()});
$("#reset").onclick=()=>{$("#resetArea").innerHTML='<div class="resetbox">هل تريد حذف نتائجك ومسوداتك على هذا الجهاز فقط؟<div class="btnrow"><button class="danger" id="confirmReset">نعم، ابدأ من الصفر</button><button class="secondary" id="cancelReset">إلغاء</button></div></div>';$("#cancelReset").onclick=()=>$("#resetArea").innerHTML="";$("#confirmReset").onclick=()=>{state={done:{},last:"",term:"1",drafts:{},motion:state.motion};save();home();toast("بدأت رحلة جديدة!")}};
}
function unitPage(u){activeQuiz=null;let ls=byUnit(u);el.innerHTML=`<div style="--theme:${u.color}"><div class="pagehead"><a href="#home" class="back">← خريطة الرحلة</a><span class="tag">الفصل ${u.term===1?"الأول":"الثاني"}</span></div><div class="unithero"><div><span>${u.id>0&&u.id<9?"UNIT "+u.id:""}</span><h1 class="en">${u.title}</h1><p>${u.ar}</p></div><span class="big">${u.icon}</span></div>${scene(u)}<div class="panel" style="margin:14px 0"><div class="row"><h2>دروس المحطة</h2><span class="tag">${count(ls)} / ${ls.length}</span></div>${progress(count(ls),ls.length)}<div class="lessons">${ls.map((l,i)=>`<a class="lessonlink" href="#lesson/${l.id}"><div class="lessonicon">${l.icon}</div><div class="name"><strong>${i+1}. ${esc(l.ar)}</strong><div class="eng en">${esc(l.title)}</div><small class="hint">ص ${l.page} تقريبًا</small></div><span class="pill">${done(l)?"✓ متقن":state.done[l.id]?"أعد التدريب":"ابدأ"}</span></a>`).join("")}</div></div></div>`}
function lessonPage(l){activeQuiz=null;activeTab="learn";state.last=l.id;save();const idx=LESSONS.indexOf(l),list=byUnit(l.u),step=list.indexOf(l)+1;el.innerHTML=`<article style="--theme:${l.u.color}"><div class="pagehead"><a href="#unit/${l.u.id}" class="back">← ${esc(l.u.ar)}</a><span class="tag">الدرس ${step} / ${list.length} • ص ${l.page} تقريبًا</span></div><div class="lessonhead"><span class="tag">${l.icon} ${l.u.title}</span><h1>${esc(l.ar)}</h1><h2 class="en">${esc(l.title)}</h2><div>${done(l)?"✓ اجتزت هذا الدرس": "تعلم بخطوات صغيرة"}</div></div><div class="lessonbody">${scene(l.u)}<nav class="tabs" aria-label="مراحل الدرس"><button class="tab active" data-tab="learn">١. افهم 📘</button><button class="tab" data-tab="play">٢. جرّب 🎮</button><button class="tab" data-tab="test">٣. اختبر ⭐</button></nav><div id="stage"></div></div><div class="btnrow" style="margin-top:18px">${idx>0?'<a class="secondary" href="#lesson/'+LESSONS[idx-1].id+'">الدرس السابق</a>':""}<a class="secondary" href="#unit/${l.u.id}">فهرس الوحدة</a>${idx<LESSONS.length-1?'<a class="primary dark" href="#lesson/'+LESSONS[idx+1].id+'">الدرس التالي ←</a>':""}</div></article>`;
el.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{if(activeTab==="test"&&activeQuiz&&!activeQuiz.finished&&activeQuiz.answered>0&&b.dataset.tab!=="test"){if(!confirm("هل تريد مغادرة المحاولة الحالية؟"))return}activeTab=b.dataset.tab;activeQuiz=null;el.querySelectorAll("[data-tab]").forEach(x=>x.classList.toggle("active",x===b));renderStage(l)});renderStage(l)}
const grammar=l=>l.type.startsWith("g"), voc=l=>l.type.startsWith("v"), story=l=>l.type==="story"||l.type==="reading";
function wordCards(ws){return `<div class="words">${ws.map(([w,a,p])=>`<div class="word"><div class="pic" aria-hidden="true">${p}</div><div class="en">${esc(w)}</div><div class="meaning">${esc(a)}</div>${say(w,"🔊 نطق")}</div>`).join("")}</div>`}
function card(title,body){return `<section class="panel"><h2>${title}</h2>${body}</section>`}
function translation(t){return `<details><summary>اعرض المعنى بالعربية</summary><p>${esc(t)}</p></details>`}
function readBlock(t,a){return `<div class="reading"><div class="sentence">${esc(t)}</div><div class="btnrow">${say(t)}${say(t,"🐢 ببطء",true)}</div></div>${translation(a)}`}
const patterns={
"0-g1":["every day|عادة","read / reads|مضارع بسيط","now|الآن","am/is/are + ing|مضارع مستمر"],
"0-g2":["yesterday|أمس","past verb|حدث انتهى","while|أثناء","was/were + ing|حدث مستمر"],
"1-g1":["The bird|الشيء","is / are|حسب العدد","fed|التصريف الثالث"],
"1-g2":["A pond|المكان","is where|هو المكان الذي","frogs swim|ماذا يحدث فيه"],
"2-g1":["If + present|الشرط","present|حقيقة","will + verb|نتيجة مستقبلية"],
"2-g2":["a few + eggs|أشياء تُعدّ","a little + milk|كمية لا تُعدّ"],
"3-g1":["have / has|الفعل المساعد","played|التصريف الثالث","for + duration|مدة","since + start|نقطة البداية"],
"3-g2":["have / has|المساعد","just|للتو","finished|التصريف الثالث"],
"4-g1":["was/were + ing|حدث كان مستمرًا","when|عندما","rang|حدث قصير"],
"4-g2":["who|شخص","which|شيء / حيوان","that|شخص أو شيء"],
"5-g1":["fast|صفة","faster than|مقارنة اثنين","the fastest|تفضيل مجموعة"],
"5-g2":["as|مثل","fast|صفة عادية","as|مثل"],
"6-g1":["going to|خطة","will|قرار / توقع","am/is/are + ing|ترتيب","present simple|جدول"],
"6-g2":["may / might / could|احتمال","be / rain / go|الفعل الأصلي"],
"7-g1":["said|قال","told + person|أخبر شخصًا","was / liked|ننقل للماضي غالبًا"],
"7-g2":["asked|سأل","if / where|كلمة السؤال","I liked / I lived|ترتيب جملة عادية"],
"8-g1":["have / has|المساعد","just / already / never|زمن","finished|التصريف الثالث","yet|آخر الجملة"],
"8-g2":["can|قدرة","must|ضرورة","should|نصيحة","verb|فعل أصلي"],
"9-g1":["since / for|مضارع تام","when|ماضٍ بسيط/مستمر","if|شرط"],
"9-g2":["as ... as|مساواة","said / asked|كلام منقول","going to|خطة"]
};
function formula(l){return '<div class="formula">'+(patterns[l.id]||[]).map(x=>{let [a,b]=x.split("|");return '<div class="formula-piece"><strong class="en">'+esc(a)+'</strong><small>'+esc(b)+'</small></div>'}).join("")+'</div>'}
function learn(l){const d=l.data,u=l.u;
if(voc(l))return card("🖼️ شاهد واسمع الكلمات",'<p class="hint">انظر للصورة، اقرأ الكلمة بالإنجليزي، اضغط النطق وكررها بصوتك ثلاث مرات.</p>'+wordCards(d)+(u.id===0?'<div class="focus"><strong>حوار بسيط للتعارف</strong></div>'+u.listen.map(t=>'<div class="example"><div class="sentence">'+esc(t)+'</div>'+say(t)+'</div>').join(""): ""));
if(grammar(l))return card("💡 القاعدة ببساطة",`<div class="focus">${esc(d.rule)}</div>${formula(l)}<p class="hint">اقرأ الأمثلة واحدة واحدة. اضغط النطق لتسمع الجملة الصحيحة.</p>${d.examples.map(([a,b])=>`<div class="example"><div class="row"><div class="sentence">${esc(a)}</div>${say(a.replace("→"," then "))}</div><small>${esc(b)}</small></div>`).join("")}`);
if(story(l))return card(l.type==="story"?"📖 حكاية قصيرة":"📚 اقرأ وافهم",'<p class="hint">هذه فقرة تدريبية أصلية على فكرة الدرس. اقرأ أولًا، ثم اسمع، وبعدها افتح الترجمة إن احتجت.</p>'+readBlock(d.text,d.translation));
if(l.type==="listen")return card("🎧 استمع للحوار",`<p>اسمع الحوار أولًا دون النظر إلى النص. حاول معرفة من يتحدث وعن ماذا.</p><div class="btnrow">${say(u.listen.join(" "),"🔊 تشغيل الحوار كاملًا")}${say(u.listen.join(" "),"🐢 ببطء",true)}</div><details><summary>👁️ اعرض نص الحوار بعد الاستماع</summary><div class="conversation">${u.listen.map((t,i)=>`<div class="bubble"><small>${i%2?"B":"A"}</small><div class="sentence">${esc(t)}</div>${say(t)}</div>`).join("")}</div>${translation(u.listenAr)}</details><div class="focus">🎤 دورك: قل الجملة الأولى بصوتك ثم أجب عنها مثل المتحدث الثاني.</div>`);
if(l.type==="write"){return card("✍️ تعلّم الكتابة",`${u.word?`<div class="focus"><strong>${esc(u.word[1])}</strong><div class="sentence">${esc(u.word[2])}</div><div>${esc(u.word[3])}</div></div>`:""}<p>اقرأ هذا النموذج. لاحظ ترتيب الجمل، واكتب فكرتك الخاصة في مرحلة جرّب.</p>${readBlock(u.write[2],u.write[3])}`)}
return card("🌎 الإنجليزي من حولنا",readBlock(d[2],d[3]));
}
function qObj(q,correct,wrong,ex,opts={}){return {q,correct,options:shuf([correct,...wrong.filter(w=>w!==correct)]),ex,...opts}}
const qArr=a=>a.map(x=>typeof x==="string"?x.split("|"):x).map(([q,c,...w])=>qObj(q,c,w,"الإجابة الصحيحة: "+c));
function vocabQs(ws,n=5){
const all=[...ws], picks=shuf(all).slice(0,n);
return picks.map(([w,a,p],i)=>{
const other=shuf(all.filter(x=>x[0]!==w&&x[1]!==a&&x[2]!==p)).slice(0,2);
if(i%3===0)return qObj("ما معنى هذه الكلمة؟",a,other.map(x=>x[1]),w+" = "+a,{prompt:w,pic:p,audio:w});
if(i%3===1)return qObj("اختر الكلمة الإنجليزية المناسبة",w,other.map(x=>x[0]),w+" = "+a,{prompt:a,pic:p});
return qObj("اسمع الكلمة واختر معناها",a,other.map(x=>x[1]),w+" = "+a,{audio:w});
})}
function questions(l,practice=false){
const u=l.u,d=l.data,vs=[...u.v1,...(u.v2||[])];
let a=[];
if(voc(l)){a=vocabQs(d,practice?Math.min(d.length,8):5); if(!practice&&d.length>2){const [w,m]=shuf(d)[0],other=d.find(x=>x[1]!==m);a[4]=qObj("صح أم خطأ؟", "خطأ",["صح"],w+" تعني "+m+"، وليست "+other[1],{prompt:w+" = "+other[1]})}return a}
if(grammar(l)){a=qArr(d.items);let ex=d.examples[0][0];a.push(qObj("صح أم خطأ؟ الجملة أو العبارة التالية صحيحة.", "صح",["خطأ"],d.rule,{prompt:ex.includes("→")?ex.split("→").at(-1).trim():ex}));if(a.length<5)a.push(qObj("اختر المثال الإنجليزي الصحيح",d.examples[1][0],["He are going every day.","She have wrote yesterday."],d.rule));return a.slice(0,5)}
if(story(l))a=qArr(d.questions);
else if(l.type==="listen"){a=qArr(u.lq).map(q=>({...q,audio:u.listen.join(" ")}))}
else if(l.type==="integrated")a=qArr(u.iq||[]);
else if(l.type==="write"){if(u.word){
let correct=u.word[4].join(" ");correct=u.word[5]||correct;
a.push(qObj("اختر الترتيب الصحيح",correct,[u.word[4].slice().reverse().join(" "),u.word[4].join(" ")].filter(x=>x.toLowerCase().replace(/[. ]/g,"")!==correct.toLowerCase().replace(/[. ]/g,"")).slice(0,2),"الترتيب الصحيح: "+correct))}
a.push(qObj("أي علامة تنتهي بها الجملة الخبرية؟",".",["?",","],"الجملة الخبرية الإنجليزية تبدأ بحرف كبير وتنتهي بنقطة."));a.push(qObj("أي جملة تبدأ بحرف كبير؟","I like English.",["i like English.","i Like english."],"ابدأ الجملة الإنجليزية بحرف كبير."))}
return [...a,...vocabQs(vs,Math.max(0,5-a.length))].slice(0,5)}
function renderQuestion(q,i,total,after){
const box=document.createElement("div");box.className="quiz";box.innerHTML=`<div class="question-index">السؤال ${i+1} من ${total}</div><h3>${esc(q.q)}</h3>${q.pic?'<div style="font-size:54px;text-align:center" aria-hidden="true">'+q.pic+'</div>':""}${q.prompt?'<div class="focus sentence">'+esc(q.prompt)+'</div>':""}${q.audio?'<div class="btnrow" style="margin-bottom:12px">'+say(q.audio)+say(q.audio,"🐢 ببطء",true)+'</div>':""}<div class="opts">${q.options.map((o,j)=>`<button class="option" data-o="${j}" dir="auto">${esc(o)}</button>`).join("")}</div><p class="feedback" aria-live="polite"></p>`;
const buttons=[...box.querySelectorAll(".option")];buttons.forEach(b=>b.onclick=()=>{if(b.disabled)return;const ok=q.options[Number(b.dataset.o)]===q.correct;buttons.forEach(x=>{x.disabled=true;if(q.options[Number(x.dataset.o)]===q.correct)x.classList.add("correct")});if(!ok)b.classList.add("wrong");const f=box.querySelector(".feedback");f.textContent=(ok?"✓ أحسنت! ":"حاول مرة أخرى في التدريب التالي. ")+q.ex;f.classList.toggle("bad",!ok);after(ok)});return box}
function builder(l,words,answer){const root=document.createElement("div");root.className="panel";let tokens=shuf(words.map((w,i)=>[w,i])),chosen=[];root.innerHTML=`<h2>🧩 رتّب الكلمات</h2><p>اضغط الكلمات بالترتيب الصحيح من اليسار لليمين.</p><div class="answerbox" aria-live="polite">Tap words...</div><div class="choices">${tokens.map(([w,i])=>'<button class="token" data-token="'+i+'">'+esc(w)+'</button>').join("")}</div><div class="btnrow"><button class="primary dark" data-check>تحقق</button><button class="secondary" data-clear>امسح</button>${say(answer,"🔊 استمع للنموذج")}</div><p class="feedback" aria-live="polite"></p>`;
function redraw(){root.querySelector(".answerbox").textContent=chosen.map(i=>words[i]).join(" ")||"Tap words...";root.querySelectorAll("[data-token]").forEach(b=>b.disabled=chosen.includes(Number(b.dataset.token)))}
root.querySelectorAll("[data-token]").forEach(b=>b.onclick=()=>{chosen.push(Number(b.dataset.token));redraw()});root.querySelector("[data-clear]").onclick=()=>{chosen=[];redraw();root.querySelector(".feedback").textContent=""};root.querySelector("[data-check]").onclick=()=>{const normalize=s=>s.toLowerCase().replace(/[.!?]/g,"").replace(/\s+/g," ").trim();let ok=normalize(chosen.map(i=>words[i]).join(" "))===normalize(answer);root.querySelector(".feedback").textContent=ok?"✓ ممتاز! رتّبتها بشكل صحيح.":"جرّب ثانية، أو استمع للنموذج.";root.querySelector(".feedback").classList.toggle("bad",!ok)};return root}
function play(l){const stage=$("#stage"),u=l.u,d=l.data;stage.innerHTML="";
if(l.type==="write"){let w=u.word;if(w)stage.appendChild(builder(l,w[4],w[5]));const block=document.createElement("section");block.className="panel";block.innerHTML=`<h2>📝 اكتب بنفسك</h2><p>اكتب 2–4 جمل عن موضوع الدرس. يمكنك تغيير الكلمات من النموذج. تُحفظ مسودتك محليًا.</p><textarea class="writing" placeholder="Write your English sentences here..." aria-label="اكتب بالإنجليزية">${esc(state.drafts[l.id]||"")}</textarea><div class="btnrow"><button class="secondary" data-read-draft>🔊 اسمع ما كتبت</button></div><p class="hint">راجع: حرف كبير في بداية الجملة، نقطة في النهاية، وفكرة واضحة. هذا تدريب مفتوح وليس تصحيحًا آليًا.</p><details><summary>اعرض نموذجًا للمقارنة</summary><div class="sentence">${esc(u.write[2])}</div></details>`;block.querySelector("textarea").oninput=e=>{state.drafts[l.id]=e.target.value;save()};block.querySelector("[data-read-draft]").onclick=()=>speak(block.querySelector("textarea").value);stage.append(block)}
else if(grammar(l)){let ex=d.examples.find(x=>!x[0].includes("→"))||d.examples[0];let sentence=ex[0].split("→").at(-1).trim();let words=sentence.replace(/^\s+/,"").split(/\s+/);stage.appendChild(builder(l,words,sentence))}
else if(l.type==="listen"){let b=document.createElement("section");b.className="panel";b.innerHTML="<h2>🎤 لعبة الأدوار</h2><p>استمع إلى السؤال ثم أجب بصوتك. افتح النموذج إن احتجت.</p>"+u.listen.map((t,i)=>i%2===0?`<div class="example"><div class="sentence">${esc(t)}</div>${say(t)}</div>`:`<details><summary>اعرض إجابة المتحدث الآخر</summary><div class="sentence">${esc(t)}</div>${say(t)}</details>`).join("");stage.append(b)}
else if(voc(l)){let b=document.createElement("section");b.className="panel";let ws=shuf(d),at=0,flipped=false;b.innerHTML='<h2>🃏 لعبة البطاقات</h2><p>خمّن المعنى قبل قلب البطاقة. يمكنك الاستماع للنطق.</p><div id="flash"></div><div class="btnrow"><button class="secondary" id="prevCard">السابق</button><button class="primary dark" id="flipCard">اقلب البطاقة</button><button class="secondary" id="nextCard">التالي</button></div>';stage.append(b);function show(){let [w,a,p]=ws[at];$("#flash").innerHTML=`<div class="word" style="min-height:178px;margin:12px 0"><small>${at+1} / ${ws.length}</small><div class="pic">${p}</div><div class="en">${esc(w)}</div><div class="meaning">${flipped?esc(a):"ما المعنى؟"}</div>${say(w,"🔊 نطق")}</div>`}$("#flipCard").onclick=()=>{flipped=!flipped;show()};$("#prevCard").onclick=()=>{at=(at+ws.length-1)%ws.length;flipped=false;show()};$("#nextCard").onclick=()=>{at=(at+1)%ws.length;flipped=false;show()};show()}
const h=document.createElement("section");h.className="panel";h.innerHTML='<h2>🎮 تمرين فوري</h2><p class="hint">هنا تدرب بدون درجات. اختر الإجابة وستظهر لك مباشرة.</p>';stage.append(h);questions(l,true).forEach((q,i,a)=>h.append(renderQuestion(q,i,a.length,()=>{})))}
function test(l){let qs=questions(l),stage=$("#stage");activeQuiz={qs,answered:0,score:0,finished:false};stage.innerHTML=`<section class="panel"><h2>⭐ اختبار الدرس</h2><p>أجب عن ${qs.length} أسئلة. تحصل على شرح لكل إجابة. تحتاج 80% لإتقان الدرس.</p><div id="qs"></div><div id="res"></div><div class="quizbar"><span id="qprogress">0 / ${qs.length} إجابات</span><span id="qscore">0 صحيحة</span></div></section>`;qs.forEach((q,i)=>$("#qs").append(renderQuestion(q,i,qs.length,ok=>{let a=activeQuiz;a.answered++;if(ok)a.score++;$("#qprogress").textContent=`${a.answered} / ${qs.length} إجابات`;$("#qscore").textContent=a.score+" صحيحة";if(a.answered===qs.length){a.finished=true;const score=pct(a.score,qs.length),old=state.done[l.id]||{};state.done[l.id]={best:Math.max(old.best||0,score),passed:Boolean(old.passed||score>=80),attempts:(old.attempts||0)+1};save();let next=LESSONS[LESSONS.indexOf(l)+1];$("#res").innerHTML=`<div class="result"><strong>${a.score}/${qs.length} • ${score}%</strong><p>${score>=80?"🌟 رائع! أتقنت الدرس وتم حفظ تقدمك.":"💪 أنت تتعلم! ارجع للشرح ثم حاول مرة أخرى."}</p><div class="btnrow" style="justify-content:center"><button class="secondary" id="retry">محاولة جديدة</button>${next?'<a class="primary dark" href="#lesson/'+next.id+'">تابع الدرس التالي ←</a>':'<a class="primary dark" href="#home">خريطة الرحلة</a>'}</div></div>`;$("#retry").onclick=()=>{test(l);$("#stage").scrollIntoView({behavior:state.motion?"auto":"smooth"})}}})))}
function renderStage(l){const stage=$("#stage");if(activeTab==="play")play(l);else if(activeTab==="test")test(l);else{stage.innerHTML=learn(l)+'<div class="btnrow" style="margin:15px 0"><button class="primary dark" id="goPlay">فهمت! خلني أجرّب 🎮</button></div>';$("#goPlay").onclick=()=>el.querySelector('[data-tab="play"]').click()}}
document.body.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)speak(b.dataset.say,b.dataset.slow==="1")});
function route(){if("speechSynthesis"in window)speechSynthesis.cancel();const [p,id]=location.hash.slice(1).split("/");if(p==="unit"){const u=units.find(x=>String(x.id)===id);u?unitPage(u):home()}else if(p==="lesson"){const l=LESSONS.find(x=>x.id===id);l?lessonPage(l):home()}else home();window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
