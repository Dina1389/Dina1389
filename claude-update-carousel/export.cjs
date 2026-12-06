// Renders every slide in slides/ to a separate 1080x1350 PNG in png/.
// Run after build.cjs:  node export.cjs
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = __dirname;
const slidesDir = path.join(root, 'slides');
const outDir = path.join(root, 'png');
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const files = fs.readdirSync(slidesDir).filter((f) => f.endsWith('.html')).sort();
  for (const f of files) {
    await page.goto('file://' + path.join(slidesDir, f), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.slide').screenshot({ path: path.join(outDir, f.replace('.html', '.png')) });
    console.log('exported', f.replace('.html', '.png'));
  }
  await browser.close();
})();
