import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });

// Complete all animations instantly
await page.evaluate(() => {
  document.querySelectorAll('*').forEach(el => {
    el.style.animationDuration = '0.01s';
    el.style.animationDelay = '0s';
    el.style.transitionDuration = '0.01s';
  });
});
await new Promise(r => setTimeout(r, 200));

await page.screenshot({
  path: path.join(__dirname, 'temporary screenshots', 'screenshot-19-hero-final.png'),
  clip: { x: 0, y: 0, width: 1440, height: 900 }
});
await browser.close();
console.log('done');
