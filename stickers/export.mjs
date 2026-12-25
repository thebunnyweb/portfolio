// Exports every sticker in packs.html as a WhatsApp-ready animated WebP (512 x 512, under 500 KB),
// a GIF backup and a 96 x 96 tray icon per pack.
//   npm install && npm run export            all packs
//   npm run export -- coding                 one pack
//   npm run export -- coding/hi              one sticker
// Needs Google Chrome installed (set CHROME_PATH to use another Chromium).
// In a background shell, close stdin (`< /dev/null`) or Chrome stops waiting on the terminal. DEBUG=1 logs timings.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'out');
const FPS = 12, SIZE = 512, MAX_BYTES = 500000;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// tiny static server for the stickers folder
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer(async (req, res) => {
    const file = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();
    let body;
    try { body = await fs.readFile(file); } catch { return res.writeHead(404).end(); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = process.env.STICKERS_BASE || 'http://127.0.0.1:' + server.address().port + '/packs.html';
const T0 = Date.now(), dbg = (...a) => process.env.DEBUG && console.error(((Date.now() - T0) / 1000).toFixed(1) + 's', ...a);

// --no-proxy-server: without it every navigation waits ~16 s on a proxy lookup on some Macs
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars', '--no-proxy-server', '--no-first-run'] });
dbg('launched');
const page = await browser.newPage();
page.setDefaultNavigationTimeout(120000);
await page.setViewport({ width: SIZE, height: SIZE, deviceScaleFactor: 2 });

async function frames(id, dur) {
    dbg('goto', id);
    await page.goto(BASE + '?solo=' + id, { waitUntil: 'load' });
    dbg('loaded');
    await page.evaluate(async () => { await Promise.all([document.fonts.load('700 60px Fredoka'), document.fonts.load('20px "DM Mono"')]); await document.fonts.ready; });
    const out = [];
    for (let i = 0, n = Math.round(dur * FPS); i < n; i++) {
        await page.evaluate(t => window.__frame(t), i / FPS);
        const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: SIZE, height: SIZE } });
        out.push(await sharp(png).resize(SIZE, SIZE, { kernel: 'lanczos3' }).png().toBuffer());
    }
    return out;
}

async function webp(list) {
    for (const [quality, alphaQuality] of [[80, 70], [72, 70], [64, 60], [56, 50], [48, 40], [40, 30]]) {
        const buf = await sharp(list, { join: { animated: true } })
            .webp({ quality, alphaQuality, effort: 5, loop: 0, delay: Array(list.length).fill(Math.round(1000 / FPS)) }).toBuffer();
        if (buf.length <= MAX_BYTES) return { buf, quality };
    }
    throw new Error('could not get under 500 KB');
}

dbg('first goto');
await page.goto(BASE + '?solo=coding/hi', { waitUntil: 'load' });
dbg('first loaded');
const PACKS = await page.evaluate(() => window.PACKS);
const want = process.argv[2];
const jobs = Object.entries(PACKS).flatMap(([pack, list]) => list.map(s => ({ id: pack + '/' + s.key, dur: s.dur })))
    .filter(({ id }) => !want || id === want || id.startsWith(want + '/'));

for (const { id, dur } of jobs) {
    const [pack, key] = id.split('/'), dir = path.join(OUT, pack);
    await fs.mkdir(dir, { recursive: true });
    const list = await frames(id, dur);
    if (process.env.DUMP) { await fs.mkdir(process.env.DUMP, { recursive: true }); await Promise.all(list.map((b, i) => fs.writeFile(path.join(process.env.DUMP, String(i).padStart(3, '0') + '.png'), b))); }
    const { buf, quality } = await webp(list);
    await fs.writeFile(path.join(dir, key + '.webp'), buf);
    const gif = await sharp(list, { join: { animated: true } }).gif({ loop: 0, delay: Array(list.length).fill(Math.round(1000 / FPS)), effort: 7 }).toBuffer();
    await fs.writeFile(path.join(dir, key + '.gif'), gif);
    if (key === PACKS[pack][0].key) await sharp(list[Math.floor(list.length / 2)]).resize(96, 96).png({ compressionLevel: 9 }).toFile(path.join(dir, 'tray.png'));
    console.log(id.padEnd(22), (buf.length / 1024).toFixed(0).padStart(4) + ' KB webp (q' + quality + ')', (gif.length / 1024).toFixed(0).padStart(5) + ' KB gif');
}

await browser.close();
server.close();
