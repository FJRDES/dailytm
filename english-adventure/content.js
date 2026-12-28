// Original teaching examples based on Top Goal 3, 1448 scope and sequence.
// word|Arabic|visual; all sentences and practice are independently written.
const W=s=>s.trim().split('\n').map(x=>x.split('|'));
const G=(title,ar,rule,examples,items)=>({title,ar,rule,examples:examples.map(x=>x.split('|')),items:items.map(x=>x.split('|'))});
const R=(title,ar,text,translation,questions)=>({title,ar,text,translation,questions:questions.map(x=>x.split('|'))});
const units=[
{id:0,term:1,title:"Welcome!",ar:"أهلاً بالعودة",icon:"🎒",color:"#7254c7",page:4,scene:["🏫","🚌","👋","📚"],v1:W(`cookie|بسكويت|🍪
gate|بوابة|🚪
helmet|خوذة|⛑️
journalist|صحفي|📰
storyboard|لوحة تخطيط القصة|🎬
taxi|سيارة أجرة|🚕
tie|ربطة عنق|👔
agree|أوافق|🤝
at the moment|في هذه اللحظة|⏱️
glass|كوب زجاجي|🥛
go away|ابتعد|👋
if you want|إذا أردت|🙋
in a minute|بعد دقيقة|⌛
last name|اسم العائلة|🪪
No problem!|لا مشكلة!|👍`),
g1:G("Every day or right now?","المضارع البسيط والمستمر","عادة متكررة: الفعل العادي، مع he/she/it نضيف غالباً s. يحدث الآن: am/is/are + الفعل ing.",["I read every day.|أقرأ كل يوم.","She is reading now.|هي تقرأ الآن.","He plays on Fridays.|يلعب أيام الجمعة."],["I ___ books every day.|read|am reading|reads","She ___ a book now.|is reading|reads|read","He usually ___ football.|plays|play|is playing"]),
g2:G("Yesterday or at that moment?","الماضي والمقارنة والمستقبل","حدث انتهى: الماضي البسيط. حدث كان مستمراً في وقت ماضٍ: was/were + ing. للمقارنة بين اثنين: -er أو more، وللأفضل بين مجموعة: the -est أو the most. will قرار/توقع، going to خطة، may/might احتمال.",["I walked home yesterday.|مشيت إلى البيت أمس.","I was walking when it rained.|كنت أمشي عندما أمطرت.","A bus is bigger than a taxi.|الحافلة أكبر من سيارة الأجرة.","I am going to visit my aunt.|أخطط لزيارة عمتي."],["I ___ when you called.|was studying|study|am studying","A train is ___ than a bike.|faster|fastest|fast","I might ___ tomorrow.|travel|travels|traveling"]),
story:R("A new friend","صديق جديد","Sami has a new classmate. He says, “Hello! What's your last name?” His friend answers, “Ali.” They agree to read together after class.","لسامي زميل جديد. يسأله عن اسم عائلته، ويتفقان على القراءة بعد الحصة.",["Who is new?|Sami's classmate|A teacher|A driver","What will they do?|Read together|Play tennis|Go away"]),
listen:["Hi, I am Noura. What is your name?","I am Sara. Nice to meet you.","Shall we sit together?","Yes, of course!"],listenAr:"نورة تتعرف على سارة وتقترح الجلوس معها.",lq:["What is the second girl's name?|Sara|Noura|Maha","What do they want to do?|Sit together|Run away|Buy food"],
write:["Introduce yourself","عرّف بنفسك","Hi! My name is Sami. I am eleven years old. I like drawing.","مرحبًا! اسمي سامي. عمري أحد عشر عامًا. أحب الرسم."],integrated:["Classroom kindness","اللطف في الصف","Say please and thank you. If you agree, say: I agree.","قل من فضلك وشكرًا. عند الموافقة استخدم I agree."]},
{id:1,term:1,title:"Living Things",ar:"الكائنات الحية",icon:"🦋",color:"#16855b",page:10,scene:["🌳","🦋","🐢","🐦"],v1:W(`beetle|خنفساء|🪲
butterfly|فراشة|🦋
creature|كائن حي|🐾
dinosaur|ديناصور|🦕
extinct|منقرض|🦴
furry|مغطى بالفرو|🐻
heavy|ثقيل|🏋️
insect|حشرة|🐜
look like|يشبه|👀
quiet|هادئ|🤫
tortoise|سلحفاة برية|🐢
touch|يلمس|👆
wild|بري|🌳
wing|جناح|🪽
scratch|يخدش|🐾`),v2:W(`camel|جمل|🐪
desert|صحراء|🏜️
eagle|نسر|🦅
fur|فرو|🐻
journey|رحلة|🧳
look after|يعتني بـ|🤲
nest|عش|🪹
octopus|أخطبوط|🐙
pond|بركة|🌊
swan|بجعة|🦢`),
g1:G("Present passive","المبني للمجهول في المضارع","نهتم بالشيء الذي وقع عليه الفعل، وليس بمن فعله. مفرد = is + التصريف الثالث؛ جمع = are + التصريف الثالث. النفي: isn’t / aren’t.",["A keeper feeds the bird. → The bird is fed.|الحارس يطعم الطائر → يُطعَم الطائر.","Bees make honey. → Honey is made by bees.|النحل يصنع العسل → يُصنع العسل.","Eggs are kept warm.|يُحافظ على دفء البيض."],["Honey ___ made by bees.|is|are|am","Birds ___ fed each morning.|are|is|am","The nest is ___ by the bird.|built|build|building","These insects ___ seen at night.|aren't|isn't|am not"]),
g2:G("Where clauses","جمل المكان باستخدام where","where تعني المكان الذي. نبدأ بالمكان، ثم where، ثم الفاعل والفعل.",["A pond is where frogs swim.|البركة هي المكان الذي تسبح فيه الضفادع.","A library is where we read.|المكتبة مكان نقرأ فيه.","A den is where a fox sleeps.|الجحر مكان ينام فيه الثعلب."],["The ocean is ___ fish swim.|where|who|when","A nest is where birds ___ eggs.|lay|laid yesterday|are laid","A school is where children ___.|learn|fly|swim"]),
story:R("A quiet garden","هدوء الحديقة","Sami saw a butterfly near a tortoise. His little brother wanted to touch it. Sami said, “Let's watch quietly.” They saw the butterfly fly away. They felt happy.","رأى سامي فراشة قرب سلحفاة. أراد أخوه لمسها، فاقترح سامي مراقبتها بهدوء. طارت الفراشة وشعرا بالسعادة.",["What did Sami see?|A butterfly and a tortoise|A camel and a fish|A dinosaur","What did they do?|Watched quietly|Touched everything|Cried"]),
listen:["What animal do you look after?","I look after an eagle.","Where does it sleep?","It sleeps in a nest."],listenAr:"مقابلة مع شخص يعتني بنسر ويسأل عن مكان نومه.",lq:["Which animal is mentioned?|An eagle|A camel|A swan","Where does it sleep?|In a nest|In a pond|In a bag"],
reading:R("Homes in nature","مواطن الحيوانات","A camel can live in a dry desert. An octopus lives in the sea. A swan swims in a pond. Each animal needs a suitable home, food and water.","يعيش الجمل في الصحراء الجافة، والأخطبوط في البحر، والبجعة في البركة. كل حيوان يحتاج موطنًا مناسبًا وغذاء وماء.",["Where does the octopus live?|In the sea|In a nest|In a desert","Which animal can live in a dry desert?|Camel|Swan|Octopus","What do animals need?|A suitable home, food and water|A school bag|A computer"]),
word:["Passive sentence order","ترتيب جملة المبني للمجهول","The eggs + are + protected.","الشيء أولًا، ثم is/are، ثم التصريف الثالث.",["protected","The eggs","are"],"The eggs are protected."],
write:["Describe an animal home","صف موطن حيوان","A camel lives in the desert. The desert is hot and dry. A camel can walk a long way.","الجمل يعيش في الصحراء. الصحراء حارة وجافة. يستطيع الجمل المشي لمسافة طويلة."],
integrated:["Animal traits","صفات الحيوانات","Birds have wings. Camels have wide feet. These traits help animals live in their environments.","للطيور أجنحة وللجمال أقدام عريضة تساعدها في بيئتها."],iq:["Which trait helps a bird fly?|Wings|Fur|A nest","Which animal has wide feet?|Camel|Octopus|Butterfly"]},
{id:2,term:1,title:"Lifestyles",ar:"أنماط الحياة",icon:"🥗",color:"#d16c21",page:22,scene:["🍎","🥛","🩹","🥣"],v1:W(`bandage|ضماد|🩹
break|يكسر|💔
broken|مكسور|🦴
burn|حرق أو يحرق|🔥
elbow|مرفق|💪
fall over|يسقط|🤸
finger|إصبع اليد|☝️
hand|يد|✋
knee|ركبة|🦵
knife|سكين|🔪
medicine|دواء|💊
pharmacy|صيدلية|🏪
soap|صابون|🧼
sore|مؤلم|🤕
toe|إصبع القدم|🦶
cut|جرح|🩹
X-ray|أشعة سينية|🩻
restaurant|مطعم|🍽️`),v2:W(`bread|خبز|🍞
cereal|حبوب الإفطار|🥣
egg|بيضة|🥚
fork|شوكة|🍴
jam|مربى|🍓
milk|حليب|🥛
olive|زيتون|🫒
pepper|فلفل|🌶️
pizza|بيتزا|🍕
salt|ملح|🧂
spoon|ملعقة|🥄
strawberry|فراولة|🍓
delicious|لذيذ|😋`),
g1:G("If: zero and first conditional","الشرط الصفري والأول","إذا كانت حقيقة معتادة: If + مضارع بسيط، مضارع بسيط. إذا كانت نتيجة ممكنة في المستقبل: If + مضارع بسيط، will + الفعل الأصلي.",["If you heat ice, it melts.|إذا سخنت الثلج يذوب: حقيقة.","If I feel ill tomorrow, I will rest.|إذا شعرت بالمرض غدًا فسأرتاح.","If we drink water, we feel better.|إذا شربنا الماء نشعر بتحسن."],["If you heat water enough, it ___.|boils|boil|boiling","If it rains tomorrow, we ___ indoors.|will stay|stayed|are stay","If I ___ early tomorrow, I will call you.|finish|will finish|finishing"]),
g2:G("A few / a little","قليل من المعدود وغير المعدود","a few مع أشياء نستطيع عدّها (جمع). a little مع شيء لا نعدّه وحده مثل الماء والحليب والملح.",["a few eggs|بضع بيضات","a little water|قليل من الماء","I need a few apples and a little milk.|أحتاج بضع تفاحات وقليلًا من الحليب."],["Add ___ salt.|a little|a few|many","We have ___ eggs.|a few|a little|much","Pour ___ milk.|a little|a few|three"]),
story:R("Breakfast together","إفطار مشترك","Maha wants to make breakfast. She finds bread, eggs and milk. She cannot open the jam, so she asks her father for help. They eat together.","مها تريد إعداد الإفطار. وجدت خبزًا وبيضًا وحليبًا، وطلبت مساعدة والدها لفتح المربى.",["What cannot Maha open?|The jam|The door|The milk","Who helps Maha?|Her father|A doctor|Her friend"]),
listen:["What do you eat for breakfast?","I eat cereal with milk.","Do you drink water?","Yes, every morning."],listenAr:"حوار عن وجبة الإفطار وشرب الماء.",lq:["What does the student eat?|Cereal with milk|Pizza|Salt","When does the student drink water?|Every morning|Never|At midnight"],
reading:R("A food trip","رحلة الطعام","On Friday, we ate rice at home. On Saturday, we tried a vegetable pizza. I liked the fresh olives. My sister enjoyed the fruit salad. I want to try another dish next week.","يوم الجمعة أكلنا الأرز في البيت. السبت جرّبنا بيتزا بالخضار. أحببت الزيتون وأختي أحبت سلطة الفواكه.",["What did they try on Saturday?|Vegetable pizza|Cereal|Fish","Who liked the fruit salad?|The writer's sister|The father|A doctor","What does the writer want to do?|Try another dish|Buy a car|Play chess"]),
word:["Word families","عائلات الكلمات","health → healthy; help → helpful; pain → painful","نحوّل الاسم إلى صفة بإضافة نهاية مناسبة، فيتغير دور الكلمة.",["healthy","is","This meal"],"This meal is healthy."],
write:["Write a food blog","اكتب تدوينة عن الطعام","Yesterday I tried a new dish. It was delicious. I liked the vegetables. I will eat it again.","أمس جربت طبقًا جديدًا. كان لذيذًا. أحببت الخضار. سآكله مرة أخرى."],
integrated:["Food around the world","أطعمة حول العالم","Many countries have traditional dishes. Kabsa is a rice dish. Sushi often uses rice. Try a balanced meal.","لكل بلد أطباق تقليدية. الكبسة طبق أرز والسوشي يستعمل الأرز غالبًا. اختر طعامًا متوازنًا."],iq:["What is a rice dish?|Kabsa|A bandage|A drum","Which is a balanced choice?|Fruit and vegetables|Only salt|Only sweets"]},
{id:3,term:1,title:"Interests",ar:"الاهتمامات والهوايات",icon:"🎻",color:"#a34791",page:34,scene:["🎻","🥁","♟️","🏆"],v1:W(`bored|يشعر بالملل|🥱
classical|كلاسيكي|🎼
concert|حفل موسيقي|🎤
drum|طبل|🥁
festival|مهرجان|🎪
instrument|آلة موسيقية|🎻
invitation|دعوة|💌
jazz|موسيقى الجاز|🎷
member|عضو|👥
online|عبر الإنترنت|💻
oud|عود|🪕
prize|جائزة|🏆
traditional|تقليدي|🏺
violin|كمان|🎻
tune|لحن|🎵`),v2:W(`chess|شطرنج|♟️
collect|يجمع|🗂️
experiment|تجربة|🧪
magazine|مجلة|📰
midday|منتصف النهار|☀️
midnight|منتصف الليل|🌙
poetry|شعر|📜
puzzle|لغز|🧩
pyramid|هرم|🔺
stamp|طابع بريدي|📮
join|ينضم|🤝
program|برنامج|📋`),
g1:G("Present perfect: since and for","المضارع التام مع since و for","have/has + التصريف الثالث. since = بداية محددة (since Monday)، for = مدة (for three days). How long للسؤال عن المدة.",["I have played chess for two years.|ألعب الشطرنج منذ سنتين.","She has lived here since 2021.|تعيش هنا منذ 2021.","How long have you collected stamps?|منذ متى تجمع الطوابع؟"],["I have studied English ___ three years.|for|since|at","She has played violin ___ Monday.|since|for|in","How long ___ you lived here?|have|has|are","He ___ collected stamps since June.|has|have|is"]),
g2:G("Just: recent actions","just للأحداث التي حدثت للتو","المضارع التام يتحدث عن حدث حديث له أثر الآن: have/has + just + التصريف الثالث. الماضي البسيط يستخدم وقتًا منتهيًا، وjust مع الماضي شائع في الإنجليزية الأمريكية.",["I have just finished my puzzle.|أنهيت اللغز للتو.","I finished my puzzle yesterday.|أنهيته أمس.","She has just arrived.|وصلت للتو."],["She has just ___ the letter.|written|write|writing","I ___ a prize yesterday.|won|have won yesterday|win","We have just ___ home.|arrived|arrive|arriving"]),
story:R("Lina's hobby","هواية لينا","Lina loves chess. Her friend prefers drawing. At first, Lina wants everyone to play chess. Then she learns that friends can like different things. They draw a chessboard together.","لينا تحب الشطرنج وصديقتها تفضل الرسم. تتعلم أن الأصدقاء قد يحبون أشياء مختلفة، وترسمان لوحة شطرنج معًا.",["What does Lina love?|Chess|Cycling|Swimming","What does she learn?|People can like different things|Everyone must like chess|Drawing is wrong"]),
listen:["How long have you collected stamps?","For three months.","Have you joined the art club?","Yes, I have just joined it."],listenAr:"حوار عن جمع الطوابع والانضمام لنادي الفن.",lq:["How long has the student collected stamps?|Three months|Three days|Three years","Which club did the student join?|Art club|Football club|Cooking club"],
reading:R("An invitation","دعوة عبر البريد","Hi Omar! Our art club has a show on Thursday at four. I have worked on a picture for two weeks. Please come with your brother. See you there, Ali.","مرحبًا عمر! لدى نادي الفن معرض الخميس الساعة الرابعة. عملت على صورة مدة أسبوعين. تعال مع أخيك. أراك هناك، علي.",["When is the show?|Thursday at four|Sunday at five|Monday at two","How long has Ali worked on a picture?|Two weeks|Two hours|One year","Who is invited?|Omar and his brother|A doctor|A police officer"]),
word:["Suffix -ion","اللاحقة ion","invite → invitation; collect → collection; act → action","نضيف أو نغير نهاية بعض الأفعال لتصبح أسماء. انتبه للإملاء.",["an invitation","sent","I"],"I sent an invitation."],
write:["Write an email about interests","اكتب بريدًا عن هواية","Hi Ali! I have joined a chess club. I have played chess for one year. What do you like doing? See you soon!","مرحبًا علي! انضممت لنادي الشطرنج. ألعب منذ عام. ماذا تحب أن تفعل؟ أراك قريبًا!"],
integrated:["Traditions and festivals","التقاليد والمهرجانات","People celebrate different traditions. At some festivals, people play instruments or tell stories. Respect different interests.","يحتفل الناس بتقاليد مختلفة، ويعزف بعضهم على الآلات أو يروون القصص. احترم الاهتمامات المختلفة."],iq:["What can people do at a festival?|Tell stories|Ignore everyone|Always sleep","What should we do with different interests?|Respect them|Mock them|Ban them"]},
{id:4,term:1,title:"Professions",ar:"المهن",icon:"🚀",color:"#356bba",page:46,scene:["🚀","🤖","🚒","🚑"],v1:W(`AI specialist|متخصص ذكاء اصطناعي|🤖
artificial intelligence|ذكاء اصطناعي|💻
astronaut|رائد فضاء|🧑‍🚀
cybersecurity analyst|محلل أمن سيبراني|🔐
design|يصمم|✏️
Earth|الأرض|🌍
planet|كوكب|🪐
robotics engineer|مهندس روبوتات|🤖
rocket|صاروخ فضائي|🚀
satellite|قمر صناعي|🛰️
space|فضاء|🌌
video message|رسالة فيديو|📹`),v2:W(`ambulance|سيارة إسعاف|🚑
business|عمل تجاري|🏢
fire|حريق|🔥
firefighter|رجل إطفاء|🧑‍🚒
fire station|محطة إطفاء|🚒
fire truck|سيارة إطفاء|🚒
missing|مفقود|🔍
police officer|ضابط شرطة|👮
police station|مركز شرطة|🚓
worried|قلق|😟`),
g1:G("Past simple & past progressive","الماضي البسيط والمستمر","حدث طويل كان مستمراً: was/were + ing. حدث قصير وقع أثناءه: الماضي البسيط. نستخدم when/while لربط الحدثين.",["I was reading when the phone rang.|كنت أقرأ عندما رن الهاتف.","While we were walking, it started to rain.|بينما كنا نمشي بدأ المطر.","She was working at 9 yesterday.|كانت تعمل الساعة 9 أمس."],["I ___ when the bell rang.|was reading|am reading|read every day","While they were walking, it ___ to rain.|started|starts|starting","They ___ working at 8 yesterday.|were|was|are"]),
g2:G("Who, which, that","أسماء الوصل","who للأشخاص. which للأشياء والحيوانات. that يمكن أن يحل محل who أو which في الجملة التي تحدد المقصود.",["A doctor is a person who helps patients.|الطبيب شخص يساعد المرضى.","A robot is a machine which can do tasks.|الروبوت آلة تقوم بمهام.","A truck that carries water is useful.|شاحنة تحمل الماء مفيدة."],["A firefighter is a person ___ puts out fires.|who|where|when","A satellite is an object ___ travels around Earth.|which|who|where","A police officer is someone ___ helps keep people safe.|who|when|where"]),
story:R("Visit from an engineer","زيارة مهندس","An engineer came to Sami's school. He showed a small robot that could move. Sami was asking questions when the robot stopped. The engineer fixed it. Everyone clapped.","زار مهندس مدرسة سامي وعرض روبوتًا صغيرًا. بينما كان سامي يسأل توقف الروبوت، فأصلحه المهندس وصفق الجميع.",["Who visited the school?|An engineer|A baker|A swan","What stopped moving?|The robot|The school|The bell"]),
listen:["What is your job?","I am a firefighter.","What were you doing this morning?","I was checking the fire truck."],listenAr:"مقابلة مع رجل إطفاء يتحدث عما كان يفعله صباحًا.",lq:["What is the speaker's job?|Firefighter|Astronaut|Teacher","What was he checking?|The fire truck|A satellite|A computer"],
reading:R("A surprising message","رسالة مفاجئة","Yesterday, Sara was studying when a message arrived. It was from her cousin, who works at a space center. He sent a photo of a satellite. Sara was excited and showed it to her class.","أمس كانت سارة تذاكر حين وصلتها رسالة من قريبها الذي يعمل في مركز فضائي. أرسل صورة قمر صناعي ففرحت وعرضتها على صفها.",["Who sent the message?|Her cousin|Her teacher|A stranger","What was in the message?|A satellite photo|A recipe|A chess puzzle","How did Sara feel?|Excited|Angry|Bored"]),
word:["Compound nouns","الأسماء المركبة","fire + fighter = firefighter; fire + truck = fire truck; police + station = police station","كلمتان تعطيان معنى جديدًا، وقد تكتبان معًا أو منفصلتين.",["fire","truck"],"fire truck"],
write:["Write an anecdote","اكتب موقفًا قصيرًا","I was walking to school when I saw an ambulance. A paramedic helped someone. I learned that every job matters.","كنت أمشي للمدرسة عندما رأيت سيارة إسعاف. ساعد مسعف شخصًا. تعلمت أن كل مهنة مهمة."],
integrated:["Changing careers","تغيّر الاهتمام بالمهن","Some students like science; others like art. A class can count votes for each job and compare them using a chart.","بعض الطلبة يحبون العلوم وبعضهم الفن. يمكن عد الأصوات لكل مهنة ومقارنتها في رسم بياني."],iq:["What can a chart show?|How many students choose each job|A person's exact future|Only the weather","Which job involves robots?|Robotics engineer|Chef|Firefighter"]},
{id:5,term:2,title:"World Sports",ar:"الرياضات العالمية",icon:"🏅",color:"#237b88",page:58,scene:["🏟️","🏐","🚴","⛷️"],v1:W(`competition|مسابقة|🏆
enter|يشارك أو يدخل|🚪
match|مباراة|⚽
quiz|اختبار قصير|❓
race|سباق|🏁
sell|يبيع|💵
soon|قريبًا|⌚
stadium|ملعب|🏟️
team|فريق|👥
tickets|تذاكر|🎫
tire|إطار|🛞
volleyball|كرة الطائرة|🏐
whistle|صافرة|📣
winner|فائز|🥇`),v2:W(`cycle|يركب الدراجة|🚲
cycling|ركوب الدراجات|🚴
golf|غولف|⛳
hotel|فندق|🏨
ice skating|تزلج على الجليد|⛸️
race|يتسابق|🏁
skiing|التزلج على الثلج|⛷️
sled|زلاجة|🛷
snowboard|لوح تزلج|🏂
snowboarding|التزلج باللوح|🏂`),
g1:G("Comparatives & superlatives","المقارنة والتفضيل","بين اثنين نستخدم -er أو more + than. بين ثلاثة فأكثر the -est أو most. good → better → best. للأحوال الطويلة: more quickly / most quickly.",["A car is faster than a bike.|السيارة أسرع من الدراجة.","This is the longest race.|هذا أطول سباق.","Sara runs more quickly than I do.|سارة تجري أسرع مني."],["A bike is ___ than a bus.|smaller|smallest|small","This is ___ expensive ticket.|the most|more|most than","Omar runs ___ than Ali.|faster|fastest|fast"]),
g2:G("As ... as","المساواة في المقارنة","as + صفة عادية + as = بنفس الدرجة. not as ... as = ليس بنفس الدرجة.",["My team is as strong as your team.|فريقي قوي مثل فريقك.","A bike is not as fast as a car.|الدراجة ليست بسرعة السيارة.","Ali runs as quickly as Sami.|علي يجري بسرعة سامي."],["Maha is as tall ___ Sara.|as|than|like","A scooter is not as ___ as a train.|fast|faster|fastest","My bag is ___ heavy as yours.|as|more|than"]),
story:R("The team race","سباق الفريق","Our team entered a race. Ali wanted to run very fast, but he was tired. We slowed down and helped him. We finished together and felt proud.","شارك فريقنا في سباق. تعب علي فأبطأنا وساعدناه. أنهينا السباق معًا وشعرنا بالفخر.",["Why did they slow down?|Ali was tired|They lost a ticket|It was midnight","How did they feel?|Proud|Bored|Angry"]),
listen:["Which sport do you prefer?","I prefer cycling.","Why?","It is as exciting as a race."],listenAr:"يسأل أحدهم عن الرياضة المفضلة، فيختار الآخر ركوب الدراجات.",lq:["Which sport does the student prefer?|Cycling|Golf|Skiing","Why?|It is exciting|It is boring|It is a job"],
reading:R("Two sports","رياضتان","I tried swimming and cycling last weekend. Swimming was cooler, but cycling was more exciting for me. My friend liked swimming best. I want to cycle again.","جربت السباحة والدراجات. السباحة أبرد لكن الدراجات أكثر إثارة بالنسبة لي. صديقي أحب السباحة أكثر.",["Which sport was more exciting for the writer?|Cycling|Swimming|Golf","Which did the friend like best?|Swimming|Cycling|Skiing","When did they try them?|Last weekend|Tomorrow|Every day"]),
word:["Compound words","الكلمات المركبة","snow + board = snowboard; foot + ball = football; basket + ball = basketball","نضم كلمتين لتصبحا اسمًا جديدًا.",["snow","board"],"snowboard"],
write:["Compare sports","قارن رياضتين","I like tennis and cycling. Cycling is faster. Tennis is as fun as cycling. Both are good exercise.","أحب التنس والدراجات. الدراجات أسرع. التنس ممتع مثل الدراجات. كلاهما تمرين جيد."],
integrated:["Forces in sports","القوى في الرياضة","A push moves a ball. Friction slows it down. Gravity pulls it toward the ground.","الدفع يحرك الكرة والاحتكاك يبطئها والجاذبية تسحبها نحو الأرض."],iq:["What pulls a ball toward the ground?|Gravity|A ticket|A whistle","What slows a moving ball?|Friction|A medal|A stadium"]},
{id:6,term:2,title:"Environments",ar:"البيئات",icon:"🏞️",color:"#288656",page:70,scene:["🌉","🏔️","🌊","🌫️"],v1:W(`adventure|مغامرة|🧭
air|هواء|💨
bridge|جسر|🌉
castle|قلعة|🏰
cave|كهف|🕳️
deep|عميق|🌊
east|شرق|➡️
fog|ضباب|🌫️
hill|تل|⛰️
north|شمال|⬆️
ocean|محيط|🌊
south|جنوب|⬇️
stream|جدول ماء|🏞️
west|غرب|⬅️`),v2:W(`dark|مظلم|🌑
foggy|ضبابي|🌫️
high|مرتفع|🏔️
path|مسار|🥾
stone|حجر|🪨
storm|عاصفة|⛈️
turn left|انعطف يسارًا|⬅️
turn right|انعطف يمينًا|➡️
environment|بيئة|🌎
save|يحافظ على|🤲
believe|يعتقد|💭`),
g1:G("Future plans","طرق التعبير عن المستقبل","going to = خطة مسبقة. will = قرار الآن أو توقع. المضارع المستمر = ترتيب محدد. المضارع البسيط = جدول ثابت.",["I'm going to visit a castle.|أنوي زيارة قلعة.","I'll carry your bag.|سأحمل حقيبتك.","We're meeting at nine tomorrow.|لدينا ترتيب للقاء التاسعة.","The bus leaves at eight.|الحافلة تغادر الثامنة حسب الجدول."],["The bus ___ at 8 tomorrow (timetable).|leaves|leave|leaving","Look at the clouds! It is going to ___.|rain|raining|rains","I have a plan. I ___ going to visit the lake.|am|is|are"]),
g2:G("May / might / could","الاحتمال","may أو might أو could + الفعل الأصلي = قد يحدث شيء، لكننا غير متأكدين منه.",["It might rain later.|قد تمطر لاحقًا.","We may see a fox.|قد نرى ثعلبًا.","The road could be wet.|قد يكون الطريق مبللًا."],["It might ___ cold tonight.|be|is|being","We may ___ a bridge.|cross|crosses|crossing","Could it ___ tomorrow?|snow|snows|snowing"]),
story:R("A family walk","نزهة عائلية","We went for a walk near a hill. Fog covered the path. Dad stopped and checked the map. We followed him across a bridge and returned safely.","خرجنا لنزهة قرب تل. غطى الضباب الطريق، فراجع الأب الخريطة. تبعناه عبر جسر وعدنا بأمان.",["What covered the path?|Fog|Snowboards|Books","What did Dad check?|A map|A pizza|A magazine"]),
listen:["What will the weather be like tomorrow?","It might be foggy in the morning.","Will it rain?","It could rain in the evening."],listenAr:"توقعات الطقس: ضباب صباحًا واحتمال المطر مساءً.",lq:["When might it be foggy?|In the morning|At midnight|In summer only","When could it rain?|In the evening|Yesterday|Never"],
reading:R("A changing world","عالم يتغير","The climate is changing over time. Some places may become hotter and drier. We can save energy and use less water. Small actions can help protect our environment.","يتغير المناخ مع الوقت، وقد تصبح أماكن أكثر حرارة وجفافًا. يمكن توفير الطاقة وتقليل استهلاك الماء.",["What may happen to some places?|They may become hotter and drier|They will become schools|They may become robots","What can we save?|Energy and water|Only tickets|Only stones","What is the main idea?|Climate change and protecting the environment|A sports competition|A birthday"]),
word:["Noun to adjective","من اسم إلى صفة","fog → foggy; storm → stormy; cloud → cloudy; rain → rainy","نضيف y إلى بعض أسماء الطقس لنصف الحالة.",["foggy","is","It"],"It is foggy."],
write:["Predict future weather","اكتب توقعات مستقبلية","Our town may have hotter summers. We will plant trees. We could save water at home.","قد يصبح صيف بلدتنا أشد حرارة. سنزرع الأشجار وقد نوفر الماء في المنزل."],
integrated:["Climate change","تغير المناخ","Weather describes today. Climate describes patterns over many years. Saving energy can help reduce emissions.","الطقس يصف اليوم. المناخ يصف الأنماط عبر سنوات كثيرة. توفير الطاقة يساعد في تقليل الانبعاثات."],iq:["Climate describes what?|Patterns over many years|Only this minute|A shirt size","What can save energy?|Turn off unused lights|Leave every light on|Waste water"]},
{id:7,term:2,title:"Styles",ar:"الملابس والأناقة",icon:"👕",color:"#b24776",page:82,scene:["👕","🧤","👟","🕶️"],v1:W(`bracelet|سوار|📿
fall|الخريف|🍂
flip-flops|صندل خفيف|🩴
gloves|قفازات|🧤
pajamas|ملابس نوم|🛌
pocket|جيب|👖
spots|نقاط|🔵
spring|الربيع|🌷
stripes|خطوط|🟦
summer|الصيف|☀️
sunglasses|نظارة شمسية|🕶️
sneakers|حذاء رياضي|👟
warm|دافئ|🧣
winter|الشتاء|❄️`),v2:W(`baggy|فضفاض|👖
cheap|رخيص|🏷️
expensive|غالي|💰
fit|يناسب المقاس|📏
handkerchief|منديل قماشي|🧻
oversized|كبير أكثر من المعتاد|👕
size|مقاس|📐
slim|ضيق أو نحيل|👖
tank top|قميص بلا أكمام|🎽
tracksuit|بدلة رياضية|🏃`),
g1:G("Reported speech: statements","الكلام المنقول: الجمل","ننقل كلام شخص آخر: said (that) أو told + شخص. عندما يكون فعل النقل ماضيًا، غالبًا يتحول simple present إلى simple past، وpresent progressive إلى past progressive، وتتغير الضمائر.",["Ali: “I like blue.” → Ali said he liked blue.|علي قال إنه يحب الأزرق.","Sara: “I am buying shoes.” → Sara told me she was buying shoes.|أخبرتني سارة أنها كانت تشتري حذاء.","He said he needed a coat.|قال إنه يحتاج معطفًا."],["She said she ___ the red coat. (likes)|liked|liking|like","Ali told ___ he was shopping.|me|said|that me","He said he ___ looking for shoes.|was|were|am"]),
g2:G("Reported questions","نقل الأسئلة","Yes/No: asked + if/whether + فاعل + فعل. Wh: نحتفظ بكلمة السؤال ثم نضع الفاعل قبل الفعل. لا نقلب ترتيب السؤال في الكلام المنقول.",["“Do you like it?” → She asked if I liked it.|سألتني إن كنت أحبه.","“Where do you live?” → He asked where I lived.|سأل أين أعيش.","“What are you buying?” → He asked what I was buying.|سأل ماذا كنت أشتري."],["She asked ___ I liked the shirt.|if|who|that do","He asked where I ___.|lived|did live?|live I","She asked what I ___ buying.|was|am I|were I"]),
story:R("A special outfit","ملابس مناسبة","Noura chose a dress for a celebration. Her sister said it looked nice. Noura noticed a missing button and fixed it instead of buying another dress. She felt pleased.","اختارت نورة ثوبًا للمناسبة. قالت أختها إنه جميل. لاحظت زرًا مفقودًا فأصلحته بدل شراء ثوب جديد.",["What was missing?|A button|A shoe|A ticket","What did Noura do?|Fixed the dress|Threw it away|Bought ten dresses"]),
listen:["What size are you looking for?","A small, please.","Do you like stripes?","Yes, I like blue stripes."],listenAr:"في متجر ملابس، يسأل البائع عن المقاس والنقشة المفضلة.",lq:["Which size does the customer want?|Small|Large|Medium","What color stripes?|Blue|Red|Green"],
reading:R("A fashion problem","مشكلة في الملابس","Before the party, Faisal found a hole in his pocket. His brother helped him sew it. Faisal said he was happy because he could wear his favorite jacket again.","قبل الحفل اكتشف فيصل ثقبًا في جيبه. ساعده أخوه على خياطته وفرح لأنه يستطيع ارتداء سترته المفضلة ثانية.",["What was the problem?|A hole in a pocket|A broken phone|A flat tire","Who helped?|His brother|A driver|A doctor","How did Faisal feel?|Happy|Sad|Bored"]),
word:["Categorize clothes","تصنيف الكلمات","Winter: gloves, coat. Summer: shorts, flip-flops. Accessories: bracelet, sunglasses.","نجمع الكلمات في فئات لتصبح أسهل للحفظ.",["for winter","Gloves","are"],"Gloves are for winter."],
write:["Write a clothing anecdote","اكتب موقفًا عن الملابس","I was getting ready when I lost my gloves. My friend asked if I needed help. We found them in my bag.","كنت أستعد عندما فقدت قفازاتي. سألني صديقي إن كنت أحتاج مساعدة. وجدناهما في حقيبتي."],
integrated:["Clothes and waste","الملابس والنفايات","Repair clothes, reuse them, or donate suitable items. Buying fewer clothes reduces waste.","أصلح الملابس أو أعد استخدامها أو تبرع بالمناسب منها. شراء ملابس أقل يقلل النفايات."],iq:["What reduces clothes waste?|Repair and reuse|Throw good clothes away|Buy more every day","What can you do with suitable unwanted clothes?|Donate them|Burn them|Hide them forever"]},
{id:8,term:2,title:"Recent Events",ar:"الأحداث الأخيرة",icon:"🎓",color:"#4e65c7",page:94,scene:["🎓","📋","🏃","💡"],v1:W(`advertisement|إعلان|📣
athletics|ألعاب القوى|🏃
classmate|زميل صف|👥
decide|يقرر|🤔
exams|اختبارات|📝
follow|يتابع|👣
grades|درجات|📊
graduate|يتخرج|🎓
gymnastics|جمباز|🤸
instead|بدلًا من|🔄
interested|مهتم|💡
presentation|عرض تقديمي|📽️
semester|فصل دراسي|📅
sign up|يسجل|✍️`),v2:W(`application|طلب تقديم|📄
apply|يقدم طلبًا|📝
assistant|مساعد|🤝
improve|يحسن|📈
interesting|ممتع أو مثير للاهتمام|💡
invent|يخترع|💡
keep|يحتفظ|📦
scholarship|منحة دراسية|🎓
several|عدة|🔢
teenager|مراهق|🧑
champion|بطل|🏆
consider|يفكر في|🤔
decision|قرار|✅
pressured|يشعر بالضغط|😣`),
g1:G("Present perfect: already, ever, just, never, yet","المضارع التام وظروف الزمن","have/has + التصريف الثالث. already = بالفعل، just = للتو، ever = في أي وقت، never = لم يحدث قط، yet = حتى الآن (غالبًا في السؤال والنفي، في نهاية الجملة).",["I have already finished.|لقد انتهيت بالفعل.","Have you ever tried golf?|هل جربت الغولف من قبل؟","She hasn't finished yet.|لم تنته بعد.","I have never seen a whale.|لم أر حوتًا قط."],["Have you ___ tried skiing?|ever|yet at|never not","He hasn't applied ___.|yet|already|ever at","I have ___ finished the exam. (للتو)|just|yet|never","She has ___ visited a castle. (أبداً)|never|yet|ever"]),
g2:G("Modal verbs","الأفعال الناقصة","can قدرة؛ could قدرة ماضية أو اقتراح مهذب؛ must/have to ضرورة؛ should نصيحة. بعد can/could/must/should نستخدم الفعل الأصلي دون to.",["I can swim.|أستطيع السباحة.","You should study.|ينبغي أن تذاكر.","We must follow the rules.|يجب أن نتبع القواعد.","She has to finish her work.|يجب عليها إنهاء عملها."],["You should ___ for the test.|study|studies|to study","We ___ wear seat belts. (ضرورة)|must|might|could","He can ___ a bike.|ride|rides|riding"]),
story:R("A club decision","قرار الانضمام لنادٍ","Hamad saw an advertisement for a science club. His friends wanted him to join football instead. He considered both choices and decided to join science because he loved experiments.","رأى حمد إعلانًا لنادي العلوم. أراد أصدقاؤه منه الانضمام لكرة القدم. فكر في الخيارين واختار العلوم لأنه يحب التجارب.",["What club did Hamad choose?|Science club|Football club|Cooking club","Why?|He loved experiments|He was hungry|He lost his shoes"]),
listen:["Have you signed up for a club yet?","Yes, I have just joined the art club.","What will you do next?","I will prepare a presentation."],listenAr:"طالب انضم لنادي الفن ويخطط لتقديم عرض.",lq:["Which club?|Art club|Science club|Chess club","What will the student prepare?|A presentation|A pizza|A race"],
reading:R("An email to an old friend","بريد لصديق قديم","Hi Faisal! I have already started a new semester. I have joined a robotics club, but I haven't finished my first project yet. How are your exams going? Write soon, Hamad.","مرحبًا فيصل! بدأت فصلًا جديدًا وانضممت لنادي الروبوتات، لكني لم أنه مشروعي الأول بعد. كيف اختباراتك؟ اكتب قريبًا، حمد.",["What club has Hamad joined?|Robotics club|Chess club|Sports club","Has he finished the project?|No, not yet|Yes, last year|He never started school","Who is the email for?|Faisal|A doctor|A teacher"]),
word:["Categorizing words","تصنيف الكلمات","School: grades, exams, semester. Sports: athletics, gymnastics, champion. Plans: decide, apply, sign up.","نصنف الكلمات بحسب الموضوع حتى نتذكرها بسهولة.",["for the club","signed up","I"],"I signed up for the club."],
write:["Catch up with a friend","اكتب لصديق عن أخبارك","Hi Sara! I have just finished my exams. I have already joined a club. I haven't started my project yet. How are you?","مرحبًا سارة! أنهيت اختباراتي للتو. انضممت لنادٍ، ولم أبدأ مشروعي بعد. كيف حالك؟"],
integrated:["Social norms","العادات الاجتماعية","Different places may have different customs. Listen, ask politely and respect other people's choices.","قد تختلف عادات الأماكن. استمع واسأل بأدب واحترم اختيارات الآخرين."],iq:["What should you do when you don't know a custom?|Ask politely|Mock it|Ignore everyone","What is a respectful choice?|Listen to others|Pressure them|Make fun of them"]},
{id:9,term:2,title:"Goodbye!",ar:"المراجعة الختامية",icon:"🌟",color:"#b57618",page:106,scene:["🏆","🌟","🎒","📚"],v1:W(`adventure|مغامرة|🧭
ambulance|سيارة إسعاف|🚑
castle|قلعة|🏰
concert|حفل|🎤
embarrassed|محرج|😳
explode|ينفجر|💥
festival|مهرجان|🎪
fire truck|سيارة إطفاء|🚒
foggy|ضبابي|🌫️
hill|تل|⛰️
magazine|مجلة|📰
north|شمال|⬆️
microphone|ميكروفون|🎙️
puzzle|لغز|🧩
race|سباق|🏁
snacks|وجبات خفيفة|🍿
snowboard|لوح ثلجي|🏂
snowy|مثلج|❄️
storm|عاصفة|⛈️
stormy|عاصف|🌩️
sunglasses|نظارات شمسية|🕶️
warm|دافئ|🧣`),g1:G("Mix and review","راجع القواعد","إذا رأيت since أو for، فكّر بالمضارع التام. when مع حدث مستمر في الماضي: was/were + ing. If للحقيقة أو المستقبل. must/should للفعل الأصلي.",["I have lived here for a year.|أعيش هنا منذ سنة.","I was studying when she called.|كنت أذاكر عندما اتصلت.","If it rains, I will stay home.|إذا أمطرت سأبقى في البيت.","You should rest.|ينبغي أن ترتاح."],["She hasn't finished ___.|yet|for|since","I was sleeping when he ___.|called|calls|calling","If it rains tomorrow, I ___ stay home.|will|was|have","You must ___ carefully.|listen|listens|to listen"]),
g2:G("One more challenge","تحدي القواعد الأخير","قارن باستخدام as ... as أو -er than، وانقل كلام الآخرين بـ said / asked if، واستخدم going to للتخطيط.",["My bag is as big as yours.|حقيبتي بحجم حقيبتك.","She said she liked chess.|قالت إنها تحب الشطرنج.","I'm going to read tonight.|أخطط للقراءة الليلة."],["My bike is as fast ___ yours.|as|than|like","He asked ___ I liked football.|if|where do|that do","I'm going to ___ a book.|read|reads|reading"]),
story:R("A mountain adventure","مغامرة في الجبل","Our family went to a hill on a cold day. We were walking when fog appeared. We looked at our map, helped each other, and returned home safely. What a day!","ذهبت عائلتنا إلى تل في يوم بارد. ظهر الضباب أثناء المشي. نظرنا للخريطة وساعد بعضنا بعضًا وعدنا بأمان.",["What appeared during the walk?|Fog|A concert|A robot","How did they return?|Safely|Sadly|Never"]),
listen:["What have you learned this year?","I have learned new English words.","What are you going to do next?","I am going to read English stories."],listenAr:"طالب يتحدث عن إنجازه وخطته القادمة.",lq:["What has the student learned?|New English words|New dances only|Only numbers","What will the student read?|English stories|Only menus|No books"],
write:["Tell a short story","اكتب قصة قصيرة","Yesterday, I went to a festival. I was watching a show when the lights went out. We waited quietly, and the lights came back.","أمس ذهبت إلى مهرجان. كنت أشاهد عرضًا عندما انطفأت الأنوار. انتظرنا بهدوء وعادت الأنوار."],integrated:["Celebrate progress","احتفل بتقدمك","Practice a little every day. Read aloud, listen carefully, and be brave when speaking.","تدرّب قليلًا كل يوم. اقرأ بصوت مسموع واستمع جيدًا ولا تخف من المحادثة."]}
];
