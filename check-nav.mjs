import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
await page.evaluate(() => {
  document.querySelectorAll('*').forEach(el => {
    el.style.animationDuration = '0.01s';
    el.style.animationDelay = '0s';
  });
});
await new Promise(r => setTimeout(r, 200));

const info = await page.evaluate(() => {
  const wm = document.querySelector('nav img[alt="OfficeSpace"]');
  if (!wm) return null;
  return { natural: wm.naturalWidth + 'x' + wm.naturalHeight, rendered: wm.offsetWidth + 'x' + wm.offsetHeight };
});
console.log('wordmark dimensions:', JSON.stringify(info));

await page.screenshot({ path: path.join(__dirname, 'temporary screenshots', 'nav-52.png'), clip: { x: 0, y: 0, width: 500, height: 80 } });
await browser.close();
