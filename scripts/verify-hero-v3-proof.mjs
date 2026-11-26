import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9556;
const USER_DATA = "C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\cprof-hero-v3";
const ARTIFACT_DIR = "C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977";

const delay = ms => new Promise(r => setTimeout(r, ms));
const getJson = url => new Promise((ok, err) => http.get(url, r => { let d=''; r.on('data', c=>d+=c); r.on('end', ()=>ok(JSON.parse(d))); }).on('error', err));
const putJson = url => new Promise((ok, err) => {
  const u = new URL(url);
  const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname+u.search, method:'PUT' }, r => { let d=''; r.on('data', c=>d+=c); r.on('end', ()=>ok(JSON.parse(d))); });
  req.on('error', err); req.end();
});

async function run() {
  console.log("Starting headless Chrome on port", PORT);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${USER_DATA}`,
    '--window-size=1880,810',
    '--no-first-run',
    '--disable-gpu'
  ], { stdio: 'ignore' });

  for (let i = 0; i < 30; i++) {
    await delay(200);
    try {
      const v = await getJson(`http://127.0.0.1:${PORT}/json/version`);
      if (v) break;
    } catch(e) {}
  }

  try {
    const tab = await putJson(`http://127.0.0.1:${PORT}/json/new`);
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

    const networkRequests = [];
    const failedRequests = [];
    const oldFrameRequests = [];
    const v3Requests = [];

    const send = (m, p={}) => new Promise((res, rej) => {
      const id = Math.random()*1e6|0;
      const h = e => {
        const msg = JSON.parse(e.data);
        if (msg.id === id) {
          ws.removeEventListener('message', h);
          msg.error ? rej(msg.error) : res(msg.result);
        }
      };
      ws.addEventListener('message', h);
      ws.send(JSON.stringify({id, method: m, params: p}));
    });

    ws.addEventListener('message', e => {
      const msg = JSON.parse(e.data);
      if (msg.method === 'Network.requestWillBeSent') {
        const url = msg.params.request.url;
        networkRequests.push(url);
        if (url.includes('hero-frames')) {
          oldFrameRequests.push(url);
        }
        if (url.includes('hero-v3')) {
          v3Requests.push(url);
        }
      }
      if (msg.method === 'Network.responseReceived') {
        const { url, status } = msg.params.response;
        if (status >= 400) {
          failedRequests.push({ url, status });
        }
      }
    });

    const ev = async code => {
      const r = await send('Runtime.evaluate', { expression: code, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
      return r.result?.value;
    };

    const screenshot = async (filename) => {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      const outPath = path.join(ARTIFACT_DIR, filename);
      fs.writeFileSync(outPath, Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
      return outPath;
    };

    const setViewport = async (width, height, isMobileDevice = false) => {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: isMobileDevice,
      });
      await ev(`window.dispatchEvent(new Event('resize'));`);
      await delay(250);
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Network.setCacheDisabled', { cacheDisabled: true });

    console.log("Navigating to http://localhost:3000/ ...");
    await send('Page.navigate', { url: 'http://localhost:3000/' });

    let trackFound = false;
    for (let i = 0; i < 40; i++) {
      await delay(400);
      trackFound = await ev(`(() => {
        const track = document.getElementById('hero-track');
        return !!track && track.offsetHeight > 0;
      })()`);
      if (trackFound) break;
    }

    if (!trackFound) throw new Error("Could not find #hero-track");
    console.log("Hero track found!");

    // Wait a moment for initial frame preload
    await delay(1000);

    // ── 1. Desktop Tests (1880x810) at 0%, 25%, 50%, 75%, 100% ─────────────
    console.log("\n=== Testing Desktop at 1880x810 ===");
    await setViewport(1880, 810, false);
    await delay(400);

    const testPercentages = [
      { pct: 0, frame: 1, label: '0pct' },
      { pct: 0.25, frame: 75, label: '25pct' },
      { pct: 0.50, frame: 150, label: '50pct' },
      { pct: 0.75, frame: 225, label: '75pct' },
      { pct: 1.00, frame: 300, label: '100pct' }
    ];

    for (const { frame, label } of testPercentages) {
      await ev(`(() => {
        if (window.__setHeroFrame) {
          window.__setHeroFrame(${frame});
        } else {
          const track = document.getElementById('hero-track');
          const scrollRange = track.offsetHeight - window.innerHeight;
          const targetY = ((${frame} - 1) / 299) * scrollRange;
          window.scrollTo(0, targetY);
        }
      })()`);

      // Allow frame image to decode and paint
      await delay(600);

      const frameInfo = await ev(`(() => {
        const track = document.getElementById('hero-track');
        const scrollRange = track.offsetHeight - window.innerHeight;
        const currentP = Math.min(1, Math.max(0, window.scrollY / scrollRange));
        return { currentP, scrollY: window.scrollY };
      })()`);

      const filename = `proof_desktop_${label}.png`;
      await screenshot(filename);
      console.log(`Desktop ${label} (Frame ${frame})`);
    }

    // ── 2. Mobile Tests (390x844) at 0%, 25%, 50%, 75%, 100% ────────────────
    console.log("\n=== Testing Mobile at 390x844 ===");
    await setViewport(390, 844, true);
    await delay(500);

    for (const { frame, label } of testPercentages) {
      await ev(`(() => {
        if (window.__setHeroFrame) {
          window.__setHeroFrame(${frame});
        } else {
          const track = document.getElementById('hero-track');
          const scrollRange = track.offsetHeight - window.innerHeight;
          const targetY = ((${frame} - 1) / 299) * scrollRange;
          window.scrollTo(0, targetY);
        }
      })()`);

      await delay(600);

      const filename = `proof_mobile_${label}.png`;
      await screenshot(filename);
      console.log(`Mobile ${label} (Frame ${frame})`);
    }

    // ── 3. Network Audit Summary ─────────────────────────────────────────────
    console.log("\n=== Network Audit Summary ===");
    console.log(`Total hero-v3 frame requests: ${v3Requests.length}`);
    console.log(`Old /hero-frames/ requests: ${oldFrameRequests.length}`);
    console.log(`HTTP 4xx/5xx failures: ${failedRequests.length}`);

    if (oldFrameRequests.length > 0) {
      console.error("WARNING: Old frame requests detected:", oldFrameRequests.slice(0, 5));
    } else {
      console.log("PASS: Zero requests to old /hero-frames/!");
    }

    if (failedRequests.length > 0) {
      console.error("WARNING: Failed HTTP requests:", failedRequests);
    } else {
      console.log("PASS: Zero 404 or failed requests!");
    }

    // Verify sample v3 request contains ?v=3
    const nonV3 = v3Requests.filter(u => !u.includes('?v=3'));
    if (nonV3.length > 0) {
      console.warn("Some hero-v3 requests missing ?v=3:", nonV3.slice(0, 3));
    } else {
      console.log("PASS: All hero-v3 requests correctly appended ?v=3 query parameter!");
    }

    ws.close();
  } finally {
    chrome.kill();
  }
}

run().catch(err => {
  console.error("Verification script error:", err);
  process.exit(1);
});
