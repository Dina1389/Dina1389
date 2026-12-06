// Builds one tall infographic (1080px wide) from the same product data as the carousel.
// Run: node infographic.cjs  (writes infographic/infographic.html and png/infographic.png)
const fs = require('fs');
const path = require('path');
const { products } = require('./build.cjs');

const root = __dirname;
const dir = path.join(root, 'infographic');
fs.mkdirSync(dir, { recursive: true });

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#F5F0E8}
.info{width:1080px;background:#F5F0E8;color:#191919;font-family:'Cairo',sans-serif;direction:rtl;position:relative;overflow:hidden}
.info::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(25,25,25,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(25,25,25,.045) 1px,transparent 1px);background-size:60px 60px;pointer-events:none}
.hero{background:#191919;color:#fff;padding:90px 80px 80px;position:relative}
.brand{display:flex;align-items:center;gap:14px;font-size:28px;font-weight:800}
.brand img{width:48px;height:48px;border-radius:13px;display:block}
.hero h1{font-size:112px;font-weight:900;line-height:1.02;direction:ltr;text-align:left;letter-spacing:-.03em;margin-top:60px}
.hero h1 span{color:#D97757}
.hero p{font-size:38px;line-height:1.6;font-weight:600;margin-top:34px;color:#EDE7DB}
.sec{position:relative;padding:70px 80px;border-top:2px solid rgba(25,25,25,.1);display:flex;gap:36px;align-items:flex-start}
.num{flex:0 0 112px;height:112px;border-radius:32px;background:linear-gradient(145deg,#E38A6A,#D97757 55%,#C36546);color:#fff;font-size:52px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 0 #A9513A;direction:ltr}
.body{flex:1}
.eyebrow{font-size:32px;font-weight:800;color:#D97757}
.name{font-size:76px;font-weight:900;line-height:1.05;direction:ltr;text-align:left;margin-top:8px;letter-spacing:-.02em}
.badges{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.badge{border:2px solid #191919;border-radius:999px;padding:6px 18px;font-size:22px;font-weight:700}
.badge.o{background:#D97757;border-color:#D97757;color:#fff}
.desc{font-size:32px;line-height:1.6;font-weight:600;margin-top:22px}
.avail{font-size:23px;font-weight:700;color:#D97757;margin-top:16px}
.ex{margin-top:22px;background:#fff;border-radius:26px;padding:24px 28px;box-shadow:0 20px 40px -22px rgba(25,25,25,.25);display:flex;flex-direction:column;gap:14px}
.bu{align-self:flex-start;background:#D97757;color:#fff;border-radius:20px 20px 6px 20px;padding:14px 22px;font-size:26px;font-weight:700;line-height:1.45;max-width:86%}
.bc{align-self:flex-end;background:#F5F0E8;border-radius:20px 20px 20px 6px;padding:14px 22px;font-size:25px;font-weight:600;line-height:1.5;max-width:90%}
.bc b{color:#D97757}
.lbl{font-size:18px;font-weight:800;color:#777;margin-bottom:-4px}
.end{background:#191919;color:#fff;padding:80px;text-align:center}
.end h2{font-size:84px;font-weight:900;line-height:1.1}
.end h2 span{color:#D97757;display:block;font-size:60px;margin-top:12px}
.end p{font-size:32px;line-height:1.6;margin-top:30px;color:#EDE7DB}
`;

const badges = (list) => `<div class="badges">${list.map((b, i) => `<span class="badge${i === 0 ? ' o' : ''}">${b}</span>`).join('')}</div>`;

const sections = products.map((p, i) => `
<section class="sec">
  <div class="num">${String(i + 1).padStart(2, '0')}</div>
  <div class="body">
    <div class="eyebrow">${p.ar}</div>
    <h2 class="name">${p.en}</h2>
    ${badges(p.badges)}
    <p class="desc">${p.desc}</p>
    <p class="avail">${p.avail}</p>
    <div class="ex"><div class="lbl">مثال توضيحي</div><div class="bu">${p.prompt}</div><div class="bc">${p.reply}</div></div>
  </div>
</section>`).join('\n');

const ecosystem = `
<section class="sec">
  <div class="num">11</div>
  <div class="body">
    <div class="eyebrow">توسيع Claude</div>
    <h2 class="name" style="font-size:60px">Plugins, Skills, Connectors &amp; MCP</h2>
    <p class="desc"><b>Connectors:</b> اربط Claude بتطبيقاتك وبياناتك.<br><b>Skills:</b> تعليمات إجرائية يستدعيها Claude عند الحاجة.<br><b>Plugins:</b> حزم تجمع Skills و Connectors وأدوات أخرى.<br><b>MCP:</b> بروتوكول مفتوح لربط Claude بأدوات خارجية.</p>
    <div class="ex"><div class="lbl">مثال توضيحي</div><div class="bc">مثال: استخدم <b>Skill</b> للتنسيق، ثم <b>Connector</b> لجلب الملفات، فيتحوّل طلب واحد إلى تقرير أسبوعي جاهز.</div></div>
  </div>
</section>`;

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Claude Is More Than a Chatbot. — Infographic</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<main class="info" id="infographic">
  <header class="hero">
    <div class="brand"><img src="../assets/brand-icon.png" alt="">Claude Update</div>
    <h1>Claude Is<br>More Than<br><span>a Chatbot.</span></h1>
    <p>جولة بصرية على أدوات منظومة Claude، وما تفعله كل أداة بمثال عملي.</p>
  </header>
  ${sections}
  ${ecosystem}
  <footer class="end">
    <h2>تابع Claude Update<span>لاكتشاف المزيد</span></h2>
    <p>شروحات وأخبار وتحديثات Claude بالعربية، مبسّطة وعملية.</p>
  </footer>
</main>
</body>
</html>`;

fs.writeFileSync(path.join(dir, 'infographic.html'), html);

// Export as one tall PNG
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(dir, 'infographic.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.join(root, 'png'), { recursive: true });
  await page.locator('#infographic').screenshot({ path: path.join(root, 'png', 'infographic.png') });
  await browser.close();
  console.log('exported png/infographic.png');
})();
