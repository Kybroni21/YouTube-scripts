// usage: node render_frames.js <outdir> <fps> [from] [to] [scale]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [out, fps = 30, from = 0, to = 60, scale = 0.5] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: +scale });
  await p.goto('file://' + __dirname + '/viral.html');
  await p.evaluate(() => document.fonts.ready);
  const n0 = Math.round(from * fps), n1 = Math.round(to * fps);
  for (let n = n0; n < n1; n++) {
    await p.evaluate(t => window.render(t), n / fps);
    await p.screenshot({ path: `${out}/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
