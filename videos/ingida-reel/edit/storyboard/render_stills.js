const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({args:['--allow-file-access-from-files']});
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (let n = 1; n <= 9; n++) {
    await p.goto('file://' + __dirname + '/scenes.html?scene=' + n);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: `stills/s${n}.png` });
  }
  await b.close();
})();
