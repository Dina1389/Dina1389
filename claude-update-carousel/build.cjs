// Generates the 12 editable slide files (HTML) and the shared stylesheet.
// Run: node build.cjs   then   node export.cjs   to render PNGs.
const fs = require('fs');
const path = require('path');
const root = __dirname;
const slidesDir = path.join(root, 'slides');
fs.mkdirSync(slidesDir, { recursive: true });

const CSS = `
:root{--or:#D97757;--cr:#F5F0E8;--bk:#191919;--wh:#FFFFFF}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#8a8a8a;padding:40px 0}
.slide{width:1080px;height:1350px;position:relative;overflow:hidden;margin:0 auto;background:var(--cr);color:var(--bk);font-family:'Cairo',sans-serif;direction:rtl}
.slide::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(25,25,25,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(25,25,25,.045) 1px,transparent 1px);background-size:60px 60px;pointer-events:none}
.slide.dark{background:var(--bk);color:var(--wh)}
.slide.dark::before{background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)}
.slide>*{position:relative;z-index:1}
.slide>.scene{position:absolute;z-index:1}

.top{position:absolute;top:56px;left:80px;right:80px;display:flex;justify-content:space-between;align-items:center;z-index:2}
.brand{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:800;letter-spacing:.01em}
.brand img{width:44px;height:44px;border-radius:12px;display:block}
.num{font-size:24px;font-weight:700;opacity:.55;direction:ltr}
.foot{position:absolute;bottom:50px;left:80px;right:80px;display:flex;justify-content:space-between;font-size:21px;font-weight:600;opacity:.7;z-index:2}

.content{position:absolute;top:200px;left:80px;right:80px;bottom:150px;display:flex;flex-direction:column;z-index:1}
.eyebrow{font-size:38px;font-weight:800;color:var(--or)}
.name{align-self:flex-end;font-size:104px;font-weight:900;line-height:1.02;direction:ltr;text-align:left;width:620px;letter-spacing:-.02em;margin-top:18px}
.name.lg{font-size:84px;width:920px}
.badges{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.badge{border:2px solid var(--bk);border-radius:999px;padding:8px 22px;font-size:24px;font-weight:700;line-height:1.3}
.badge.o{background:var(--or);border-color:var(--or);color:#fff}
.dark .badge{border-color:#fff}
.dark .badge.o{border-color:var(--or)}
.desc{font-size:40px;line-height:1.6;font-weight:600;margin-top:44px;max-width:920px}
.avail{font-size:24px;font-weight:700;color:var(--or);margin-top:22px}

.mock{margin-top:auto;position:relative;background:#FFFFFF;color:var(--bk);border-radius:36px;padding:44px 40px 40px;box-shadow:0 40px 80px -24px rgba(25,25,25,.22);display:flex;flex-direction:column;gap:22px}
.mlabel{position:absolute;top:-18px;left:40px;background:var(--bk);color:#fff;padding:6px 18px;border-radius:999px;font-size:20px;font-weight:700}
.bu{align-self:flex-start;background:var(--or);color:#fff;border-radius:26px 26px 6px 26px;padding:22px 28px;font-size:30px;font-weight:700;line-height:1.5;max-width:82%}
.bc{align-self:flex-end;background:var(--cr);border-radius:26px 26px 26px 6px;padding:22px 28px;font-size:29px;font-weight:600;line-height:1.6;max-width:88%}
.bc b{color:var(--or)}

.grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:28px}
.card{background:#FFFFFF;border-radius:30px;padding:26px 30px 28px;box-shadow:0 24px 50px -28px rgba(25,25,25,.25)}
.card h3{font-size:44px;font-weight:900;direction:ltr;text-align:left;color:var(--bk)}
.card p{font-size:28px;line-height:1.55;font-weight:600;margin-top:12px}
.card .tag{display:inline-block;width:56px;height:6px;border-radius:3px;background:var(--or);margin-bottom:18px}

/* 3D cube */
.scene{position:absolute;width:var(--s);height:var(--s);perspective:1100px}
.cube{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateX(-18deg) rotateY(-32deg)}
.face{position:absolute;inset:0;border-radius:calc(var(--s)*.14);display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;font-size:calc(var(--s)*.3);border:1px solid rgba(255,255,255,.18);direction:ltr}
.f-front{transform:translateZ(calc(var(--s)/2));background:linear-gradient(145deg,#E38A6A,#D97757 55%,#C36546)}
.f-back{transform:rotateY(180deg) translateZ(calc(var(--s)/2));background:#A9513A}
.f-right{transform:rotateY(90deg) translateZ(calc(var(--s)/2));background:#B65C40}
.f-left{transform:rotateY(-90deg) translateZ(calc(var(--s)/2));background:#9E4E36}
.f-top{transform:rotateX(90deg) translateZ(calc(var(--s)/2));background:#EFA487}
.f-bottom{transform:rotateX(-90deg) translateZ(calc(var(--s)/2));background:#7A3F2D}
.cube.alt .f-front{background:linear-gradient(145deg,#3A3A3A,#191919 60%);color:var(--or)}
.cube.alt .f-back,.cube.alt .f-bottom{background:#0E0E0E}
.cube.alt .f-right{background:#111}
.cube.alt .f-left{background:#0A0A0A}
.cube.alt .f-top{background:#4A4A4A}
.cube.cream .f-front{background:linear-gradient(145deg,#FFFFFF,#F5F0E8 60%,#E6DED0);color:var(--bk)}
.cube.cream .f-back,.cube.cream .f-bottom{background:#D9CFBE}
.cube.cream .f-right{background:#E2D9C8}
.cube.cream .f-left{background:#CFC5B2}
.cube.cream .f-top{background:#FFFFFF}

.strip{margin-top:auto;background:#FFFFFF;border-radius:30px;padding:36px 40px;font-size:32px;line-height:1.6;font-weight:600;box-shadow:0 30px 60px -24px rgba(25,25,25,.2)}
.strip b{color:var(--or)}
.cover-title{font-size:124px;font-weight:900;line-height:1.02;direction:ltr;text-align:left;letter-spacing:-.03em;margin-top:auto}
.cover-title span{color:var(--or)}
.stack-title{font-size:98px;font-weight:900;line-height:1.1;margin-top:auto}
.stack-title span{color:var(--or);display:block;font-size:72px;margin-top:14px}
`;
fs.writeFileSync(path.join(slidesDir, '..', 'styles.css'), CSS.trimStart());

const head = (title) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080">
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
`;

const top = (n, dark, total = 12) =>
  `<div class="top"><div class="brand"><img src="../assets/brand-icon.png" alt="" width="44" height="44">Claude Update</div><div class="num">${n} / ${total}</div></div>`;
const foot = (right) =>
  `<div class="foot"><span>Claude Update</span><span>${right || ''}</span></div>`;
const cube = (label, cls, size, pos) =>
  `<div class="scene ${cls}" style="--s:${size}px;${pos}"><div class="cube ${cls}"><div class="face f-front">${label}</div><div class="face f-back"></div><div class="face f-right"></div><div class="face f-left"></div><div class="face f-top"></div><div class="face f-bottom"></div></div></div>`;

const mock = (prompt, reply, label = 'مثال توضيحي') =>
  `<div class="mock"><span class="mlabel">${label}</span><div class="bu">${prompt}</div><div class="bc">${reply}</div></div>`;

const badges = (list) => `<div class="badges">${list.map((b, i) => `<span class="badge${i === 0 ? ' o' : ''}">${b}</span>`).join('')}</div>`;

// ---------- Slide content ----------
const products = [
  { n: '02', file: 'slide-02-claude-chat', en: 'Claude Chat', ar: 'المحادثة والذكاء الاصطناعي',
    badges: ['الواجهة الأساسية'],
    desc: 'نقطة البداية: اطرح سؤالًا، ولخّص الملفات، واكتب، وحلّل الصور والمستندات في محادثة واحدة.',
    prompt: 'لخّص هذا التقرير في ثلاث نقاط، واذكر أهم رقم فيه.',
    reply: '1) نمو الإيرادات 12٪ في الربع الثالث<br>2) تراجع تكلفة الشحن 7٪<br>3) توسّع الفريق إلى ثلاث مدن',
    avail: 'الإتاحة: حسب خطتك الحالية' },
  { n: '03', file: 'slide-03-claude-cowork', en: 'Claude Cowork', ar: 'تنفيذ الأعمال المكتبية',
    badges: ['يُدمج ضمن Claude', 'قيد الطرح التدريجي'],
    desc: 'أعطِ Claude مهمة متعددة الخطوات على ملفاتك وأدواتك، ثم راجع النتيجة قبل اعتمادها. صار Cowork جزءًا من Claude نفسه.',
    prompt: 'رتّب فواتير هذا الشهر في جدول، وأرسل لي ملخصًا للمراجعة.',
    reply: '<b>✓</b> أنشأت جدولًا من 42 فاتورة، والملخص بانتظار مراجعتك.',
    avail: 'الإتاحة: Pro · Max · Ultra، مع توسّع لاحقًا إلى خطط أخرى' },
  { n: '04', file: 'slide-04-claude-code', en: 'Claude Code', ar: 'البرمجة وتطوير التطبيقات',
    badges: ['للمطورين', 'يعمل داخل المشروع'],
    desc: 'وكيل برمجة يقرأ مشروعك، ويعدّل الملفات، ويشغّل الاختبارات، وأنت صاحب القرار في كل خطوة.',
    prompt: 'أصلح خطأ تسجيل الدخول وشغّل الاختبارات.',
    reply: '<b>✓</b> عدّلت ملفين، ونجحت 38 اختبارًا من أصل 38.',
    avail: 'الإتاحة: حسب خطتك، وراجع الصفحة الرسمية للتفاصيل' },
  { n: '05', file: 'slide-05-claude-design', en: 'Claude Design', ar: 'التصميم والإبداع',
    badges: ['Research preview', 'Anthropic Labs'],
    desc: 'حوّل فكرة أو ملفًا إلى نموذج أولي أو عرض أو بطاقة، وطبّق نظام التصميم الخاص بفريقك. يُصدَّر إلى PPTX · PDF · Canva · HTML.',
    prompt: 'صمّم عرضًا من 5 شرائح بهوية شركتي.',
    reply: 'تم إنشاء 5 شرائح بنظام التصميم الخاص بالفريق، وجاهزة للتصدير.',
    avail: 'الإتاحة: Pro · Max · Team · Enterprise (research preview)' },
  { n: '06', file: 'slide-06-claude-motion', en: 'Claude Motion', ar: 'الرسوم المتحركة',
    badges: ['Beta', 'Team · Enterprise'],
    desc: 'يحوّل النصوص والأرقام والرسوم البيانية إلى رسوم متحركة قصيرة مبنية على كود، وليس فيديو مولّدًا بالذكاء الاصطناعي. يُصدَّر بصيغة MP4.',
    prompt: 'حوّل جدول المبيعات إلى رسم متحرك قصير.',
    reply: 'تم إنشاء الرسم. غيّر أي رقم بطلب في المحادثة، ثم صدّره MP4.',
    avail: 'الإتاحة: Team · Enterprise (beta)' },
  { n: '07', file: 'slide-07-claude-science', en: 'Claude Science', ar: 'البحث والتحليل العلمي',
    badges: ['Beta', 'مساحة عمل للباحثين'],
    desc: 'تجمع البحث في الأدبيات وأدوات مثل Jupyter و R، وتنتج أشكالًا ومخطوطات مع الكود الذي أنشأها. ويراجع وكيل مستقل الاستشهادات والحسابات.',
    prompt: 'حلّل ملف التجربة وقارن بين المجموعتين.',
    reply: 'أنشأت الشكل والكود المستخدم. تحقّق من النتائج قبل الاعتماد عليها في أي نشر أو قرار.',
    avail: 'الإتاحة: Pro · Max · Ultra · Team · Enterprise (beta)' },
  { n: '08', file: 'slide-08-claude-data', en: 'Claude Data', ar: 'لوحات المعلومات',
    badges: ['كان يُسمى Claude Dashboards', 'Beta لبعض الميزات'],
    desc: 'اسأل عن بياناتك بلغة عادية واحصل على لوحة حية. اضغط أي رقم لترى الاستعلام الذي أنتجه، واتصل بمستودعات البيانات مثل Snowflake و BigQuery.',
    prompt: 'قارن تسجيلات هذا الأسبوع بالأسبوع الماضي.',
    reply: 'لوحة حية جاهزة. اضغط أي رقم لعرض الاستعلام الذي أنتجه.',
    avail: 'الإتاحة: Pro · Max · Ultra · Team · Enterprise' },
  { n: '09', file: 'slide-09-claude-artifacts', en: 'Claude Artifacts', ar: 'إنشاء التطبيقات والأدوات التفاعلية',
    badges: ['داخل المحادثة'],
    desc: 'أدوات وتطبيقات وصفحات تفاعلية تُنشأ داخل المحادثة. عدّلها بطلب جديد، وتجد فيها مخرجات مثل الرسوم المتحركة في تبويب Artifacts.',
    prompt: 'أنشئ حاسبة تقسيط تفاعلية بحقل للمبلغ وزر للحساب.',
    reply: 'تم إنشاء الأداة. اطلب تغيير نسبة الفائدة وسيتحدّث التطبيق مباشرة.',
    avail: 'الإتاحة: حسب خطتك' },
  { n: '10', file: 'slide-10-claude-microsoft-365', en: 'Claude for Microsoft 365', ar: 'داخل تطبيقات Microsoft Office',
    badges: ['Excel · Word · PowerPoint: متاحة', 'Outlook: بيتا عامة'],
    desc: 'يبني نماذج Excel بصيغ حقيقية، ويصمم شرائح PowerPoint بقالب شركتك، ويكتب مسودات Word بتعديلات متعقبة.',
    prompt: 'غيّر نسبة النمو في Excel إلى 15٪.',
    reply: 'تم تحديث الصيغ، وسيتحدّث الرسم في PowerPoint تلقائيًا.',
    avail: 'الإتاحة: الخطط المدفوعة، ويمكن للمسؤولين النشر من AppSource' },
];

const slides = [];

// 01 Cover
slides.push(head('Claude Is More Than a Chatbot.') + `
<main class="slide dark">
${top('01', true)}
${cube('', 'alt', 300, 'top:300px;right:110px')}
${cube('', 'cream', 170, 'top:480px;right:420px')}
${cube('', '', 120, 'top:330px;right:470px')}
<section class="content">
  <div class="eyebrow">جولة في منظومة Claude</div>
  <h1 class="cover-title">Claude Is<br>More Than<br><span>a Chatbot.</span></h1>
  <p class="desc">Claude ليس مجرد دردشة. هذه جولة بصرية سريعة على أدواته الأساسية، وما تفعله كل أداة بمثال عملي.</p>
</section>
${foot('1 / 12 · مرّر للمتابعة ←')}
</main>
</body></html>`);

// 02-10 product slides
products.forEach((p) => {
  slides.push(head(`${p.en} — Claude Update`) + `
<main class="slide">
${top(String(products.indexOf(p) + 1).padStart(2, "0"), false, 11)}
${p.n === '10' ? '' : cube(p.n, p.n === '02' ? '' : (['04', '07', '09'].includes(p.n) ? 'alt' : ''), 200, 'top:290px;right:110px')}
<section class="content">
  <div class="eyebrow">${p.ar}</div>
  <h2 class="name${p.n === '10' ? ' lg' : ''}">${p.en}</h2>
  ${badges(p.badges)}
  <p class="desc">${p.desc}</p>
  <p class="avail">${p.avail}</p>
  ${mock(p.prompt, p.reply)}
</section>
${foot('Claude Update')}
</main>
</body></html>`);
});

// 11 Ecosystem
slides.push(head('Plugins, Skills, Connectors & MCP — Claude Update') + `
<main class="slide">
${top('11', false, 11)}
<section class="content">
  <div class="eyebrow">توسيع Claude</div>
  <h2 class="name lg">Plugins, Skills, Connectors &amp; MCP</h2>
  <div class="grid2">
    <div class="card"><span class="tag"></span><h3>Connectors</h3><p>اربط Claude بتطبيقاتك وبياناتك التي تعمل عليها يوميًا.</p></div>
    <div class="card"><span class="tag"></span><h3>Skills</h3><p>تعليمات إجرائية يستدعيها Claude عند الحاجة لمهمة متكررة.</p></div>
    <div class="card"><span class="tag"></span><h3>Plugins</h3><p>حزم تجمع Skills و Connectors وأدوات أخرى في مكان واحد.</p></div>
    <div class="card"><span class="tag"></span><h3>MCP</h3><p>بروتوكول مفتوح لربط Claude بأدوات وخدمات خارجية.</p></div>
  </div>
  <div class="strip">مثال: استخدم <b>Skill</b> للتنسيق، ثم <b>Connector</b> لجلب الملفات، فيتحوّل طلب واحد إلى تقرير أسبوعي جاهز.</div>
</section>
${foot('Claude Update')}
</main>
</body></html>`);

// 12 Closing
slides.push(head('Claude Update — تابع القناة') + `
<main class="slide dark">
${top('12', true)}
${cube('', 'alt', 280, 'top:200px;right:110px')}
${cube('', '', 150, 'top:470px;right:430px')}
${cube('', 'cream', 110, 'top:300px;right:440px')}
<section class="content">
  <div class="eyebrow">لا تفوّت التحديثات</div>
  <h2 class="stack-title" style="margin-top:auto">تابع Claude Update<span>لاكتشاف المزيد</span></h2>
  <p class="desc">شروحات وأخبار وتحديثات Claude بالعربية، مبسّطة وعملية. احفظ هذه الجولة وشاركها مع من يحتاجها.</p>
  <div class="badges" style="margin-top:36px"><span class="badge o">تابعنا</span><span class="badge">احفظ الكاروسيل</span><span class="badge">شارك مع فريقك</span></div>
</section>
${foot('')}
</main>
</body></html>`);

slides.forEach((html, i) => {
  const name = i === 0 ? 'slide-01-cover' : i === slides.length - 1 ? 'slide-12-closing' : null;
  const file = name || products[i - 1] && i <= 10 ? null : null;
  const fileName = (() => {
    if (i === 0) return 'slide-01-cover.html';
    if (i === 10) return 'slide-11-ecosystem.html';
    if (i === 11) return 'slide-12-closing.html';
    return products[i - 1].file + '.html';
  })();
  fs.writeFileSync(path.join(slidesDir, fileName), html);
});

console.log('Wrote', slides.length, 'slides to', slidesDir);

module.exports = { products };
