const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
// Использование: node android/smoke_test.js <папка www из APK> <папка для скриншотов>
// Открывает страницы так же, как приложение (https://appassets.androidplatform.net/), без интернета.
const WWW = path.resolve(process.argv[2] || 'android/.cache/work/assets/www'), SH = path.resolve(process.argv[3] || 'android/.cache/shots');
fs.mkdirSync(SH, { recursive: true });
const HOST = 'https://appassets.androidplatform.net';
const mime = f => ({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'})[path.extname(f)] || 'application/octet-stream';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['Pixel 7'] });
  const external = new Set(), errors = [];
  await ctx.route('**/*', r => {
    const u = new URL(r.request().url());
    if (u.origin === HOST) {
      let p = u.pathname === '/' ? '/index.html' : u.pathname;
      const f = path.join(WWW, p);
      if (fs.existsSync(f)) return r.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': mime(f) } });
      errors.push('404 ' + p); return r.fulfill({ status: 404, body: 'nf' });
    }
    external.add(u.host); return r.abort();
  });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errors.push('JS ' + pg.url() + ': ' + e.message));
  const shot = async n => pg.screenshot({ path: path.join(SH, n + '.png') });
  await pg.goto(HOST + '/index.html'); await pg.waitForTimeout(800);
  const font = await pg.evaluate(() => document.fonts.check('16px "Alegreya Sans"') && [...document.fonts].filter(f => f.status === 'loaded').length);
  console.log('index title:', await pg.title(), '| fonts loaded:', font);
  await shot('1-glavnaya');
  // open biti quiz via link, answer 2 questions
  await pg.click('a.tt[href="biti-quiz.html"]'); await pg.waitForLoadState('load'); await pg.waitForTimeout(500);
  console.log('quiz url:', pg.url());
  await shot('2-test');
  for (let i = 0; i < 2; i++) {
    const opts = pg.locator('#opts button, .opts button, button.opt');
    const n = await opts.count(); console.log('options:', n);
    if (!n) break;
    await opts.first().click(); await pg.waitForTimeout(300);
    if (i === 0) await shot('3-posle-otveta');
    const nx = pg.locator('#nextbar button, .next-bar button').first();
    if (await nx.isVisible().catch(() => false)) await nx.click();
    await pg.waitForTimeout(200);
  }
  // add a word to dictionary
  const ls1 = await pg.evaluate(() => Object.keys(localStorage));
  console.log('localStorage keys after quiz:', ls1.join(', '));
  // back to index via "← Все тесты"
  await pg.click('a[href="index.html"]'); await pg.waitForLoadState('load'); await pg.waitForTimeout(500);
  console.log('resume card:', await pg.locator('.resume').count());
  await shot('4-glavnaya-prodolzhit');
  // overlay cheat sheet
  const sh = pg.locator('button', { hasText: 'Шпаргалка' }).first();
  await sh.click(); await pg.waitForTimeout(1200);
  const fr = pg.frameLocator('iframe').first();
  console.log('overlay iframe h-text:', (await fr.locator('body').innerText()).slice(0, 60).replace(/\n/g, ' '));
  await shot('5-shpargalka');
  await pg.keyboard.press('Escape'); await pg.locator('#ov-x').click().catch(() => {});
  // persistence: reload in a new page of same context
  await pg.goto(HOST + '/recnik.html'); await pg.waitForTimeout(500); await shot('6-slovar');
  const p2 = await ctx.newPage(); await p2.goto(HOST + '/index.html'); await p2.waitForTimeout(400);
  console.log('resume after new page:', await p2.locator('.resume').count());
  // dark theme toggle
  await p2.click('#theme-tg'); await p2.waitForTimeout(200); await p2.screenshot({ path: path.join(SH, '7-temnaya.png') });
  for (const f of ['gramatika.html', 'pravila.html', 'mix-quiz.html', 'ai.html', 'sync.html', 'ucebnik.html', 'padezi-tablica.html', 'futur-quiz.html']) {
    await p2.goto(HOST + '/' + f); await p2.waitForTimeout(300);
  }
  await p2.goto(HOST + '/ai.html'); await p2.waitForTimeout(400); await p2.screenshot({ path: path.join(SH, '8-ai.png') });
  console.log('external hosts tried (blocked = offline):', [...external].join(', ') || 'none');
  console.log('errors:', errors.length ? errors.join('\n') : 'none');
  await b.close();
  if (errors.length) process.exitCode = 1;
})();
