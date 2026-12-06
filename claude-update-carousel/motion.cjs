// Builds a vertical motion-graphics reel (1080x1350) from the 12 slides.
// Run: node motion.cjs   -> video/claude-update-reel.mp4
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const root = __dirname;
const slidesDir = path.join(root, 'slides');
const motionDir = path.join(root, 'motion');
const videoDir = path.join(root, 'video');
fs.mkdirSync(motionDir, { recursive: true });
fs.mkdirSync(videoDir, { recursive: true });

const DUR = 4500; // ms per slide

// Pull each slide's <main> block from the generated slide files.
const files = fs.readdirSync(slidesDir).filter((f) => f.endsWith('.html')).sort();
const stages = files.map((f) => {
  const html = fs.readFileSync(path.join(slidesDir, f), 'utf8');
  const main = html.match(/<main[\s\S]*?<\/main>/)[0];
  return `<div class="stage">${main}</div>`;
}).join('\n');

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>Claude Update — Motion Reel</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../styles.css">
<style>
  html,body{margin:0;padding:0;background:#000;overflow:hidden;width:1080px;height:1350px}
  body{padding:0}
  .stage{position:absolute;inset:0;width:1080px;height:1350px;display:none}
  .stage > .slide{margin:0}
  .stage.on{display:block;animation:fadeIn .7s ease both}
  .stage.on .content > *{animation:rise .8s cubic-bezier(.2,.7,.2,1) both}
  .stage.on .content > *:nth-child(2){animation-delay:.12s}
  .stage.on .content > *:nth-child(3){animation-delay:.24s}
  .stage.on .content > *:nth-child(4){animation-delay:.36s}
  .stage.on .content > *:nth-child(5){animation-delay:.48s}
  .stage.on .content > *:nth-child(6){animation-delay:.6s}
  .stage.on .scene{animation:drop 1.1s cubic-bezier(.2,.7,.2,1) both}
  .stage.on .cube{animation:spin 9s linear infinite}
  .stage.on .scene:nth-of-type(2) .cube{animation-duration:12s}
  .stage.on .scene:nth-of-type(3) .cube{animation-duration:7s}
  @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  @keyframes rise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
  @keyframes drop{from{opacity:0;transform:translateY(-60px) scale(.9)}to{opacity:1;transform:none}}
  @keyframes spin{from{transform:rotateX(-18deg) rotateY(-32deg)}to{transform:rotateX(-18deg) rotateY(328deg)}}
</style>
</head>
<body>
${stages}
<script>
  const list = [...document.querySelectorAll('.stage')];
  let i = 0;
  function show() {
    list.forEach((s, k) => s.classList.toggle('on', k === i));
    i++;
    if (i < list.length) setTimeout(show, ${DUR});
    else setTimeout(() => { window.__done = true; }, ${DUR});
  }
  document.fonts.ready.then(() => setTimeout(show, 400));
</script>
</body>
</html>`;

const htmlPath = path.join(motionDir, 'motion.html');
fs.writeFileSync(htmlPath, html);

(async () => {
  const tmpVideo = path.join(motionDir, 'recording');
  fs.mkdirSync(tmpVideo, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1350 },
    recordVideo: { dir: tmpVideo, size: { width: 1080, height: 1350 } },
  });
  const page = await context.newPage();
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__done === true, null, { timeout: 180000 });
  await page.waitForTimeout(500);
  const webm = await page.video().path();
  await context.close();
  await browser.close();

  const out = path.join(videoDir, 'claude-update-reel.mp4');
  execFileSync('ffmpeg', ['-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', out], { stdio: 'ignore' });
  fs.copyFileSync(webm, path.join(videoDir, 'claude-update-reel-source.webm'));
  console.log('wrote', out);
})();
