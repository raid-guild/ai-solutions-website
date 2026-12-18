import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';
import { createRequire } from 'node:module';
import { request } from 'node:http';

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3187'], { stdio: 'ignore' });
const base = 'http://localhost:3187';
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(base)).ok) { ready = true; break; } } catch {}
    await setTimeout(500);
  }
  assert.ok(ready, 'production server started');
  for (const host of ['raidguild.ai', 'www.raidguild.ai']) {
  for (const path of ['/', '/offerings?source=test', '/contact?x=one%20two']) {
    const response = await new Promise((resolve, reject) => {
      const req = request(base + path, { headers: { host } }, res => { res.resume(); resolve(res); });
      req.on('error', reject); req.end();
    });
    assert.equal(response.statusCode, 308);
    assert.equal(new URL(response.headers.location).href, 'https://ai.raidguild.org' + path);
  }
  }
  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assert.equal((xml.match(/<loc>/g) || []).length, 3);
  for (const path of ['/', '/offerings', '/contact']) assert.ok(xml.includes('https://ai.raidguild.org' + path + '</loc>'));
  assert.ok(!/<lastmod>|<priority>|<changefreq>/.test(xml));
  assert.ok((await (await fetch(base + '/robots.txt')).text()).includes('Sitemap: https://ai.raidguild.org/sitemap.xml'));
  for (const path of ['/offerings', '/contact']) {
    const html = await (await fetch(base + path)).text();
    assert.ok(html.includes('rel="canonical" href="https://ai.raidguild.org' + path + '"'));
    for (const property of ['title', 'description', 'url', 'type']) assert.ok(html.includes('property="og:' + property + '"'));
    assert.ok(html.includes('20-minute') && html.includes('30-minute'));
  }
  const home = await (await fetch(base)).text();
  const graph = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(graph['@graph'][0]['@id'], 'https://www.raidguild.org/#organization');
  assert.ok(home.includes('href="https://www.raidguild.org/"'));
  const missing = await fetch(base + '/missing-seo-test');
  assert.equal(missing.status, 404);
  assert.ok((await missing.text()).includes('noindex'));
  if (process.env.PRISM_PLAYWRIGHT_MODULE) {
    const { chromium } = createRequire(import.meta.url)(process.env.PRISM_PLAYWRIGHT_MODULE);
    const browser = await chromium.launch({ executablePath: process.env.PRISM_CHROMIUM_EXECUTABLE, headless: true, args: ['--no-sandbox'] });
    try {
      for (const width of [390, 1440]) {
        const context = await browser.newContext({ viewport: { width, height: 900 } });
        try {
          const page = await context.newPage();
          for (const path of ['/', '/offerings', '/contact']) {
            await page.goto(base + path);
            assert.equal(await page.locator('h1').count(), 1);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
          }
        } finally { await context.close(); }
      }
      console.log('Chromium: 390px and 1440px, all three routes have one H1 and no horizontal overflow.');
    } finally { await browser.close(); }
  }
  console.log('SEO HTTP checks passed: redirects, query strings, sitemap, robots, raw metadata, entity, call lengths and 404.');
} finally {
  server.kill('SIGTERM');
}
