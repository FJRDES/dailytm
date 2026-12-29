const esc=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const svg=(s,aria="رسم توضيحي")=>'<svg viewBox="0 0 360 180" role="img" aria-label="'+esc(aria)+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
const circle=(x,y,r,fill,extra="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
const line=(x,y,X,Y,color="#2b8880",extra="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+color+'" stroke-width="3" stroke-linecap="round" '+extra+'/>';
const rect=(x,y,w,h,fill,stroke="#cee3e2",r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const txt=(x,y,s,size=15,fill="#193d49")=>'<text x="'+x+'" y="'+y+'" font-family="Tahoma,Arial,sans-serif" font-size="'+size+'" fill="'+fill+'" text-anchor="middle" dominant-baseline="middle" direction="ltr">'+esc(s)+'</text>';
const path=(d,stroke,fill="none",extra="")=>'<path d="'+d+'" stroke="'+stroke+'" stroke-width="3" fill="'+fill+'" stroke-linecap="round" '+extra+'/>';
const blue="#40a4d7", green="#4eb989",orange="#f1aa43", red="#de626a",purple="#8679bf";
function atomPic(target="",question=false){
 let st='<ellipse cx="180" cy="91" rx="113" ry="62" fill="none" stroke="#9bbdcf" stroke-width="2.5" transform="rotate(-20 180 91)"/><ellipse cx="180" cy="91" rx="113" ry="62" fill="none" stroke="#9bbdcf" stroke-width="2.5" transform="rotate(58 180 91)"/>';
 st+=circle(180,91,39,"#edf2ff",'stroke="#a6b8d8" stroke-width="2"');
 const ps=[[166,80,red,"+"],[191,71,green,"0"],[195,96,red,"+"],[169,104,green,"0"]];
 ps.forEach(([x,y,c,t])=>{st+=circle(x,y,14,c);if(!question)st+=txt(x,y,t,14,"white")});
 for(const [x,y] of [[79,75],[273,115],[216,32]]){st+=circle(x,y,9,blue,'class="float"');if(!question)st+=txt(x,y,"−",12,"white")}
 const points={nucleus:[180,91],proton:[166,80],neutron:[169,104],electron:[273,115]};
 if(target){const [x,y]=points[target];st+=circle(x,y,target==="nucleus"?43:17,"none",'stroke="#df9924" stroke-width="3" stroke-dasharray="5 4"');st+=line(x,y,55,145,"#d58a18");st+=rect(18,130,70,30,"white","#e0b875");st+=txt(53,145,question?"؟":({nucleus:"النواة",proton:"بروتون",neutron:"نيوترون",electron:"إلكترون"})[target],13);}
 return svg(st,"نموذج مبسط للذرة؛ النواة في الوسط والإلكترونات حولها");
}
function scene(items){return '<div class="scene-grid">'+items.map((v,i)=>(i?'<span class="scene-arrow" aria-hidden="true">→</span>':'')+'<div class="scene-card reveal"><div class="symbol">'+esc(v[0])+'</div><strong>'+esc(v[1])+'</strong></div>').join("")+'</div>'}
function ozonePic(){let st=circle(180,250,151,"#79c5e5")+circle(180,250,129,"#65bf92")+path("M39 195 Q180 12 321 195","#2aa88f","none",'stroke-width="12" opacity=".6"');st+=circle(49,36,21,"#ffc64d");for(let i=0;i<4;i++)st+=line(67+i*14,26+i*9,117+i*18,76+i*9,"#f29e45",'class="beam" stroke-dasharray="7 5"');st+=txt(230,37,"UV",18,"#a75917")+txt(180,83,"O₃",21,"#145b57")+txt(180,146,"🌍",25);return svg(st,"أشعة الشمس تصطدم بطبقة الأوزون التي تمتص كثيرًا من UV")}
function particlePic(){let st="";for(let i=0;i<3;i++){const x=10+i*117;st+=rect(x,18,106,126,"white");for(let j=0;j<12;j++){let u=i===0?x+20+(j%4)*22:i===1?x+15+(j%4)*23+(j%3)*2:x+13+(j*37)%78;let v=i===0?65+Math.floor(j/4)*22:i===1?74+Math.floor(j/4)*20+(j%2)*6:30+(j*31)%100;st+=circle(u,v,6,i===0?purple:i===1?blue:orange,'class="'+(i===0?"pulse":i===1?"float":"slide")+'" style="animation-delay:'+j*.09+'s"')}st+=txt(x+53,161,["صلب","سائل","غاز"][i],16)}return svg(st,"تقارب الجسيمات في الصلب، حركة السائل، انتشار الغاز")}
function filtration(q){let s=q.q+" "+q.answer+" "+q.explanation;if(/كروماتو|الحبر/.test(s))return svg(rect(115,10,130,150,"#fff")+rect(121,133,118,21,"#d9f1f7")+line(180,146,180,35,"#7b9cbd",'stroke-dasharray="5 5"')+circle(180,124,11,purple)+circle(180,92,8,red,'class="float"')+circle(180,61,8,blue,'class="float"')+txt(180,20,"ورق الفصل",13),"الأصباغ تتحرك مسافات مختلفة على الورق");
 if(/مغناطيس|برادة/.test(s))return svg(rect(38,106,284,45,"#e8d1a5")+path("M130 25V62 Q130 104 180 104 Q230 104 230 62V25","#b74b69","none",'stroke-width="18"')+Array.from({length:10},(_,i)=>circle(72+i*24,110+(i%3)*8,4,i%2?"#334c53":"#bf9a4b",i%2?'class="float"':'')).join("")+txt(180,15,"🧲",18),"المغناطيس يجذب برادة الحديد فقط");
 if(/تبلور|التسامي|تبخر/.test(s)&&!/ترشيح/.test(q.answer))return scene([["🧂","مادة ومذيب"],["☀️","يتبخر المذيب / تسامي الصلب"],["◇","فصل المكونات"]]);
 let st=path("M80 15 H280 L215 85 V105 H145 V85 Z","#7b9db1","#e1f0fc")+path("M90 25 H270 L210 71 H150 Z","#a6bfd4","#f4dfb3");
 for(let i=0;i<9;i++)st+=circle(129+i*13,33+(i%3)*9,5,"#b1996a");
 st+=rect(118,123,124,48,"#fff","#9ab6cc",5)+rect(125,146,110,20,"#bde9fb","none",2)+circle(180,111,6,blue,'class="drop"')+txt(180,159,"ماء",13);
 return svg(st,"المصفاة تحتجز الحبيبات الصلبة والسائل يمر");
}
function combinePic(q){let t=q.answer+" "+q.q;let type=/تفكك/.test(t)&&!/تكوين/.test(q.answer)?"decomp":/مزدوج/.test(q.answer)?"swap":/احتراق/.test(q.answer)?"burn":"combine";
 if(type==="decomp")return scene([["🔵🟠","AB"],["🔵 + 🟠","A + B"]]);
 if(type==="swap")return scene([["🔴🔵 + 🟢🟠","AB + CD"],["🔴🟠 + 🟢🔵","AD + CB"]]);
 if(type==="burn")return scene([["CH₄ + O₂","وقود وأكسجين"],["🔥","طاقة"],["CO₂ + H₂O","نواتج"]]);
 return scene([["🔵 + 🟠","A + B"],["🔵🟠","AB: ناتج"]]);
}
function sciencePic(q){if(/متغير|حرارة|قياسات|القياس|السكر/.test(q.q))return scene([["🌡️","نغيّر الحرارة"],["🥄","نثبت كمية السكر"],["⏱️","نقيس زمن الذوبان"]]);if(/نوعي|كمي|كتلة العينة|جرام/.test(q.q))return scene([["🎨","وصف: اللون أزرق"],["⚖️ 3 g","قياس: رقم ووحدة"]]);return scene([["❓","سؤال"],["💭","فرضية"],["🧪","تجربة"],["📊","نتائج"]])}
function scalePic(q){if(/وزن|القمر|الجاذب/.test(q.q))return scene([["🌍 1 kg","على الأرض"],["🌙 1 kg","على القمر"],["⚖️","نفس الكتلة، وزن مختلف"]]);return scene([["⚖️","قياس الكتلة"],["📏","قياس الحجم"],["🔬","دراسة المادة"]])}
function moleculePic(q){return svg(rect(10,14,108,133,"white")+rect(126,14,108,133,"white")+rect(242,14,108,133,"white")+circle(42,52,12,blue)+circle(80,71,12,blue)+circle(53,112,12,blue)+circle(155,53,12,blue)+circle(176,53,12,orange)+circle(190,108,12,blue)+circle(211,108,12,orange)+circle(268,54,12,blue)+circle(312,82,12,orange)+circle(277,112,12,green)+txt(64,163,"عنصر",15)+txt(180,163,"مركب",15)+txt(296,163,"مخلوط",15),"العنصر نوع واحد والمركب ذرات مرتبطة والمخلوط أنواع غير مرتبطة");
}
function changePic(q){let s=q.q+" "+q.answer; if(/صدأ|حديد/.test(s)&&!/برادة/.test(s))return scene([["🔩","حديد"],["💧 + O₂","ماء وأكسجين"],["🟤","أكسيد الحديد (صدأ)"]]);if(/ثلج|انصهار/.test(s))return scene([["🧊 H₂O","صلب"],["🌡️","حرارة"],["💧 H₂O","سائل؛ نفس المادة"]]);if(/احتراق|فحم|خشب/.test(s))return scene([["🪵 + O₂","مواد قبل التفاعل"],["🔥","احتراق"],["💨 + 🟤","نواتج جديدة"]]);if(/كتلة|غاز|زئبق/.test(s))return scene([["⚖️","كتلة المتفاعلات"],["🧪","نظام مغلق"],["⚖️","كتلة النواتج نفسها"]]);return scene([["📄","المادة الأصلية"],["✂️","تغير في الشكل"],["📄","نفس التركيب"]])}
function radiationPic(){return svg(circle(46,88,35,"#ced5ef")+circle(34,80,10,red)+circle(57,77,10,green)+circle(43,101,10,red)+line(88,64,263,40,red,'class="beam" stroke-dasharray="6 6"')+circle(224,41,9,red)+circle(238,41,9,green)+line(88,88,298,88,blue,'class="beam" stroke-dasharray="5 6"')+circle(285,88,7,blue)+path("M88 114 Q100 95 112 114 T136 114 T160 114 T184 114 T208 114 T232 114 T256 114 T280 114 T304 114",purple,"none",'class="flash"')+txt(315,40,"α",23)+txt(315,88,"β",23)+txt(315,114,"γ",23)+txt(180,157,"+2      −1      0",16),"ألفا جسيم ثقيل، بيتا جسيم خفيف، وجاما موجة كهرومغناطيسية")}
function shellsPic(q){return scene(/4s|3d/.test(q.q)?[["3p","ممتلئ"],["4s","يملأ قبل 3d"],["3d","بعد 4s"]]:[["1s ↑↓","2 إلكترون"],["2s ↑↓","2 إلكترون"],["2p ↑↓ ↑↓ ↑","5 إلكترونات"]])}
function moleculeMass(q){if(/نسب|مئوي|الهيدروجين/.test(q.q)&&q.lesson==="53")return scene([["🟠","كتلة الجزء"],["🔵🟠","كتلة الكل"],["÷ × 100","النسبة المئوية"]]);if(/عدد ذرات|أفوجادرو|جسيمات/.test(q.q))return scene([["1 mol","مجموعة واحدة"],["6.02×10²³","جسيم في المول"],["× n","عدد الجسيمات"]]);return scene([["⚖️ m","الكتلة بالجرام"],["÷ M","الكتلة المولية"],["n","عدد المولات"]])}
function historyPic(q){let s=q.q+" "+q.answer;if(/مليكان|قطرة/.test(s))return scene([["💧","قطرة زيت"],["⚡","مجال كهربائي"],["e⁻","قياس شحنة الإلكترون"]]);if(/شادويك|بروتون|رذرفورد|المهبط/.test(s))return atomPic();return scene([["🪨","مادة كبيرة"],["▪️","أجزاء أصغر"],["⚛️","ذرات"]])}
function solutionPic(q){if(/متفرج/.test(q.q+" "+q.answer))return scene([["Na⁺ / Cl⁻","أيونات في الماء"],["🔁","تفاعل"],["Na⁺ / Cl⁻","الأيون المتفرج لا يتغير"]]);return svg(rect(68,10,224,160,"#fff","#9bc6d1")+rect(76,60,208,103,"#cdeeff","none",5)+Array.from({length:18},(_,i)=>circle(88+(i*37)%183,73+(i*31)%75,i%4===0?6:4,i%4===0?orange:blue,'class="float" style="animation-delay:'+i*.1+'s"')).join("")+txt(180,37,"ماء + مذاب",17),"جسيمات المذاب موزعة في المذيب الماء")}
function diagramFor(q){
 let d="",v=LESSONS[q.lesson][2],caption="";
 switch(v){
 case "ozone":d=ozonePic();caption="طبقة الأوزون درع في الغلاف الجوي يمتص جزءًا من UV.";break;
 case "matter":d=scalePic(q);caption="خواص المادة يمكن دراستها بالقياس والملاحظة.";break;
 case "science":d=sciencePic(q);caption="نفصل بين ما نغيّره وما نقيسه، ثم نختبر الفكرة.";break;
 case "research":d=scene([["🔎","فهم الظاهرة"],["💡","معرفة جديدة"],["🛠️","حل عملي"]]);caption="البحث النظري يوسع المعرفة، والتطبيقي يوظفها لحل مشكلة.";break;
 case "states":d=particlePic();caption="ترتيب الجسيمات وحركتها يفسران اختلاف أشكال المادة وأحجامها.";break;
 case "change":d=changePic(q);caption="اسأل نفسك: هل تكونت مادة جديدة أم تغير الشكل أو الحالة فقط؟";break;
 case "separate":d=filtration(q);caption="نفصل المخاليط باستغلال اختلاف خواص المكونات دون تغيير هويتها.";break;
 case "compound":d=/تحليل كهرب|الماء النقي/.test(q.q+" "+q.answer)?scene([["H₂O","ماء"],["⚡","تحليل كهربائي"],["H₂ + O₂","غازان"]]):moleculePic(q);caption="العنصر نوع واحد؛ المركب اتحاد كيميائي؛ المخلوط مكونات يمكن فصلها.";break;
 case "history":d=historyPic(q);caption="تغير فهم العلماء لتركيب المادة مع ظهور أدلة وتجارب جديدة.";break;
 case "atom":d=atomPic(q.diagram||"");caption="البروتون (+) والنيوترون (0) داخل النواة، والإلكترون (−) حولها.";break;
 case "radiation":d=radiationPic();caption="ألفا موجبة، بيتا غالبًا سالبة في هذا الدرس، وجاما بلا شحنة.";break;
 case "equation":d=combinePic(q);caption="أعداد الذرات قبل التفاعل وبعده محفوظة؛ يمكن تغيير المعاملات فقط.";break;
 case "reaction":d=combinePic(q);caption="راقب عدد المتفاعلات والنواتج ومن يتبادل الشريك.";break;
 case "solution":d=solutionPic(q);caption="المذيب هو الوسط الذي تنتشر فيه جسيمات المذاب.";break;
 case "mole":case "massmol":case "percent":d=moleculeMass(q);caption="المول يعد الجسيمات، والكتلة المولية تربط العدد بالكتلة.";break;
 case "shells":d=shellsPic(q);caption="نملأ المستويات الفرعية من الأقل طاقة إلى الأعلى، مع مراعاة سعة كل مستوى.";break;
 }
 const calc=q.calc?'<div class="formula-flow">'+q.calc.map((c,i)=>'<span class="reveal">'+esc(c)+'</span>').join('<span class="scene-arrow">→</span>')+'</div>':"";
 return '<div class="diagram sim-motion"><div class="figtitle">شاهد الفكرة</div>'+d+calc+'<div class="figcaption">'+esc(caption)+'</div></div>';
}
const BASICS={ozone:"الأوزون جزيء O₃. يوجد معظمه في الستراتوسفير ويمتص أشعة فوق بنفسجية ضارة.",matter:"المادة لها كتلة وتشغل حيزًا. الكيمياء تدرس خواصها وتركيبها وتغيراتها.",science:"العالم يسأل ويضع تفسيرًا قابلًا للاختبار، ويقيس النتائج بالأرقام أو يصفها.",research:"هناك بحث لفهم الظاهرة وبحث لحل مشكلة عملية.",states:"المادة الصلبة جسيماتها متقاربة؛ السائل ينساب؛ الغاز ينتشر.",change:"في التغير الفيزيائي تبقى المادة نفسها. في الكيميائي تتكون مادة جديدة. الكتلة محفوظة.",separate:"المخلوط مواد محتفظة بخواصها، ونستخدم اختلاف الحجم أو الذوبان أو غير ذلك للفصل.",compound:"العنصر نوع واحد من الذرات. المركب اتحاد عناصر بنسب ثابتة. المخلوط ليس اتحادًا كيميائيًا.",history:"بنى العلماء نموذج الذرة تدريجيًا انطلاقًا من أفكار قديمة وتجارب حديثة.",atom:"الذرة لها نواة تحتوي p⁺ وn⁰ وإلكترونات e⁻ حولها. العدد الذري = p؛ الكتلي = p+n؛ المتعادل p=e.",radiation:"النواة غير المستقرة قد تطلق جسيمات أو طاقة. ألفا 2p+2n، بيتا إلكترون في التحلل β⁻، وجاما طاقة.",equation:"المتفاعلات قبل السهم، والنواتج بعده. نغير المعامل أمام الصيغة عند الموازنة ولا نغير الرقم السفلي.",reaction:"التكوين يجمع، التفكك يفصل، الاحتراق مع O₂، والإحلال المزدوج يتبادل الأيونات.",solution:"في المحلول تذوب مادة تسمى المذاب داخل المذيب. في المائي المذيب هو الماء.",mole:"المول مثل الدزينة، لكنه يساوي نحو 6.02×10²³ جسيمًا. نضرب عدد المولات في عدد أفوجادرو.",massmol:"الكتلة = المولات × الكتلة المولية. عدد المولات = الكتلة ÷ الكتلة المولية. كتلة المركب المولية مجموع كتل ذراته.",percent:"النسبة المئوية بالكتلة = كتلة العنصر ÷ كتلة المركب × 100.",shells:"كل مستوى فرعي له سعة: s إلكترونان، وp ستة؛ نملأ الأقل طاقة أولًا."};
