// Single source of truth: voice-over cues per segment.
// Timing is ESTIMATED (11 chars/s + pauses) until a real voice-over is synced.
// After syncing, set CUE_TIMES = [[start,end],...] (one per cue, in order) from the audio.
const SEGMENTS = [
  {id:'hook', title:'You missed these', cues:[
    'إذا آخر تحديث تعرفه عن Claude هو تحويل الـ Artifacts إلى تطبيقات…',
    'فأنت فوّت أشياء كثيرة!',
    'اليوم بنكتشف آخر التحديثات، وبنشوف كيف تستخدمها فعليًا.'
  ]},
  {id:'projects', title:'New Projects', cues:[
    'نبدأ بأكبر تحديث: Projects الجديدة.',
    'الحين تكتب كل الشغل المرتبط في محادثة وحدة،',
    'وClaude يقسّمه إلى Threads ويشغّلها بالتوازي، ويقول لك وش يحتاج منك.',
    'تلقاها في الشريط الجانبي تحت Projects،',
    'تضغط New project، تكتب الاسم والهدف، وبعدها Create project.',
    'ولو كتبت أكثر من مهمة في رسالة وحدة، كل مهمة تصير Thread مستقل.',
    'ومن Overview تشوف وش اللي Waiting on you، ووش اللي Ready for review.',
    'الميزة Beta في Team وEnterprise، ويفعّلها مالك الحساب من Organization settings.'
  ]},
  {id:'plugins', title:'Plugins Page', cues:[
    'التحديث الثاني: صفحة Plugins،',
    'مكان واحد تلاقي فيه الـ Skills والـ Connectors، وتضيفها وتديرها.',
    'في الشريط الجانبي، Customize صار اسمها Plugins.',
    'تصفّح حسب الفئة، أو فلتر على Skills أو Connectors،',
    'وبعد ما تضيف Skill، تستدعيه من زر + أو بكتابة / في المحادثة.',
    'الصفحة بدأت توصل لخطط Team من ثلاثين نوفمبر، وEnterprise بعدها.'
  ]},
  {id:'design', title:'Claude Design', cues:[
    'ثالثًا: Claude Design صار داخل Claude نفسه،',
    'كنوع من الـ Artifacts، ومتاح لكل الخطط.',
    'افتح صفحة Artifacts، وتلاقي بطاقة Design تحت Make something new.',
    'وإذا عندك مشاريع في الموقع القديم، افتح المشروع واختر Move to Claude، أو نزّله ملف ZIP.',
    'انتبه: الموقع القديم يقفل أربعة عشر ديسمبر.'
  ]},
  {id:'science', title:'Claude Science', cues:[
    'رابعًا: Claude Science بدأ ينتقل داخل Claude، على الويب وتطبيق الكمبيوتر.',
    'روح إلى claude.ai/science، واضغط Turn on Claude Science عشان تضيف الـ Plugin.',
    'بعدها اكتب طلبك بلغة عادية، مثلًا: قارن بين المجموعتين وطلّع لي رسم بياني.',
    'وClaude يكتب الكود ويشغّله، ويرجّع لك الرسوم والجداول.',
    'يبدأ مع Pro وMax وUltra، وبعدها Team وEnterprise. والتطبيق المستقل يقفل ستة عشر ديسمبر.'
  ]},
  {id:'watch', title:'Claude for Apple Watch', cues:[
    'خامسًا: Claude صار على Apple Watch، ولكل الخطط.',
    'حدّث تطبيق Claude على الآيفون، وافتح Claude في الساعة والآيفون قريب منك.',
    'وإذا ما ظهر، ثبّته من تطبيق Watch في الآيفون.',
    'بعدها اضغط New session وكلّمه بصوتك،',
    'وتقدر توافق على الإجراءات من ساعتك مباشرة. وتحتاج watchOS 26 أو أحدث.'
  ]},
  {id:'mcp', title:'Smarter Connectors (MCP)', cues:[
    'سادسًا: تحديثات الـ Connectors اللي تعتمد على MCP.',
    'أولًا، الـ Connector صار يقدر يجيب معه Skills جاهزة، وClaude يحمّلها بس لما يحتاجها.',
    'ثانيًا، المهام الطويلة صارت تشتغل في الخلفية، وClaude يكمل شغله ويرجع للنتيجة لما تجهز.',
    'وثالثًا، الـ Connector يقدر يوقف ويسألك قبل خطوة مهمة، مثل تأكيد تكلفة أو حذف بيانات.'
  ]},
  {id:'code', title:'Claude Code', cues:[
    'سابعًا: للمبرمجين، Claude Code.',
    'صار تقدر تثبّت أي Plugin مباشرة من رابط Git:',
    'اكتب /plugin install، وبعدها عنوان المستودع، والـ Plugin يصير جاهز على طول.',
    'وتقدر تشغّل أي Skill في الخلفية بـ Run in background.',
    'وPlugin الأمان Claude Security صار يفرز نتائج الفحص ويراجع الـ Pull requests.'
  ]},
  {id:'mobile', title:'On Mobile', cues:[
    'ثامنًا: على الجوال، Claude صار يرد ببطاقات اختبار وترجمة وروابط، مثل الويب.',
    'وملخصك الشهري صار يفتح من الجوال: من Settings، ثم Wellbeing، ثم Reflect.'
  ]},
  {id:'enterprise', title:'For Teams & Developers', cues:[
    'وللشركات والمطورين بسرعة:',
    'Auto-connect صار متاح للجميع: الموظف يتصل بتطبيقات الشركة بدون شاشة تسجيل دخول.',
    'المالك يقدر يقيّد أو يمنع الدخول من تطبيقات الجوال.',
    'وClaude ما يقرأ الملفات اللي عليها تصنيفات حساسية محظورة في Microsoft 365.',
    'وفي Enterprise، الشركة تقدر تفحص الملفات المرفوعة وترفضها قبل ما تنحفظ.',
    'وللمطورين: Managed Agents صار على Amazon Bedrock،',
    'وفيه Terraform provider عشان تدير موارد Claude Platform ككود. والاثنين Beta.'
  ]},
  {id:'dates', title:'Save the Dates', cues:[
    'وقبل لا أختم، احفظ هذي التواريخ:',
    'ثمانية ديسمبر، Sonnet 4.6 يطلع من قائمة النماذج، فحوّل محادثاتك إلى Sonnet 5.5.',
    'أربعة عشر ديسمبر، يقفل موقع Claude Design القديم.',
    'وستة عشر ديسمبر، يقفل تطبيق Claude Science المستقل.'
  ]},
  {id:'outro', title:'Claude Update', cues:[
    'أي تحديث فيهم بتجربه أول؟ اكتب لي في التعليقات.',
    'ولا تنسى تتابع Claude Update، عشان يوصلك كل جديد أول بأول.',
    'Claude Update — Discover. Learn. Stay Updated.'
  ]}
];
const CUE_TIMES = null; // filled by sync_voiceover.py
const AUDIO_DURATION = null;

(function build(){
  const RATE=11, PAUSE=0.35, SEG_GAP=0.5, LEAD=0.4;
  let t=LEAD, k=0;
  for(const s of SEGMENTS){
    s.start=t; s.cueT=[];
    for(const c of s.cues){
      let a,b;
      if(CUE_TIMES){[a,b]=CUE_TIMES[k];} else {a=t;b=t+c.replace(/\s+/g,' ').length/RATE;}
      s.cueT.push([a,b]); t=b+PAUSE; k++;
    }
    s.end=CUE_TIMES? s.cueT[s.cueT.length-1][1]+0.3 : t+SEG_GAP-PAUSE;
    if(!CUE_TIMES) t=s.end;
  }
  // segment boundaries: each segment lasts until next starts
  for(let i=0;i<SEGMENTS.length;i++){const s=SEGMENTS[i];s.start=i===0?0:Math.min(s.start,s.cueT[0][0]-0.25);}
  for(let i=0;i<SEGMENTS.length-1;i++) SEGMENTS[i].end=SEGMENTS[i+1].start;
  const last=SEGMENTS[SEGMENTS.length-1];
  last.end=Math.max(last.end+2.2, AUDIO_DURATION? AUDIO_DURATION+0.5 : 0);
})();
const DURATION = SEGMENTS[SEGMENTS.length-1].end;
// Subtitle cues: long lines are split in two (at a comma/space near the middle), timed by length.
const SUBCUES=[];
for(const s of SEGMENTS) s.cues.forEach((c,j)=>{
  const [a,b]=s.cueT[j];
  if(c.length<=62){SUBCUES.push({a,b,text:c});return;}
  const mid=c.length/2; let best=-1,bd=1e9;
  for(let i=0;i<c.length;i++){ if(c[i]==='،'||c[i]===':'){const d=Math.abs(i-mid)*0.6; if(d<bd){bd=d;best=i+1}} else if(c[i]===' '){const d=Math.abs(i-mid)+8; if(d<bd){bd=d;best=i}} }
  const x=c.slice(0,best).trim(), y=c.slice(best).trim(), m=a+(b-a)*x.length/(x.length+y.length);
  SUBCUES.push({a,b:m,text:x}); SUBCUES.push({a:m,b,text:y});
});
if(typeof module!=='undefined') module.exports={SEGMENTS,DURATION,SUBCUES};
