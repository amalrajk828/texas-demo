import { spawn } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const ARTIFACT_DIR = "C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977";

const delay = ms => new Promise(r => setTimeout(r, ms));
const getJson = url => new Promise((ok, err) => http.get(url, r => { let d=''; r.on('data', c=>d+=c); r.on('end', ()=>ok(JSON.parse(d))); }).on('error', err));
const putJson = url => new Promise((ok, err) => {
  const u = new URL(url);
  const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname+u.search, method:'PUT' }, r => { let d=''; r.on('data', c=>d+=c); r.on('end', ()=>ok(JSON.parse(d))); });
  req.on('error', err); req.end();
});

async function runMobileSession(port, userDataDir) {
  console.log("Starting Chrome for Mobile on port", port);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=430,950',
    '--no-first-run',
    '--disable-gpu'
  ], { stdio: 'ignore' });

  for (let i = 0; i < 30; i++) {
    await delay(200);
    try {
      const v = await getJson(`http://127.0.0.1:${port}/json/version`);
      if (v) break;
    } catch(e) {}
  }

  const mobileRequests = [];
  const oldFrameRequests = [];
  const failedRequests = [];

  try {
    const tab = await putJson(`http://127.0.0.1:${port}/json/new`);
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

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
        if (url.includes('hero-v3/mobile')) {
          mobileRequests.push(url);
        }
        if (url.includes('hero-frames')) {
          oldFrameRequests.push(url);
        }
      }
      if (msg.method === 'Network.responseReceived') {
        const { url, status } = msg.params.response;
        if (status >= 400 && (url.includes('hero') || url.includes('frame'))) {
          failedRequests.push({ url, status });
        }
      }
    });

    const screenshot = async (filename) => {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      const outPath = path.join(ARTIFACT_DIR, filename);
      fs.writeFileSync(outPath, Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
      return outPath;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Network.setCacheDisabled', { cacheDisabled: true });

    // Set mobile 390x844 metrics BEFORE navigation
    await send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });
    await send('Emulation.setUserAgentOverride', {
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
    });

    console.log("Navigating to http://localhost:3001/ ...");
    await send('Page.navigate', { url: 'http://localhost:3001/' });

    let trackFound = false;
    for (let i = 0; i < 40; i++) {
      await delay(500);
      const res = await send('Runtime.evaluate', {
        expression: `(() => {
          const track = document.getElementById('hero-track');
          return !!track && track.offsetHeight > 0;
        })()`,
        returnByValue: true
      });
      if (res.result?.value) {
        trackFound = true;
        break;
      }
    }

    if (!trackFound) throw new Error("Could not find #hero-track");
    console.log("Mobile page loaded and hero track detected!");
    await delay(1200);

    const testPercentages = [
      { frame: 1, label: '0pct' },
      { frame: 75, label: '25pct' },
      { frame: 150, label: '50pct' },
      { frame: 225, label: '75pct' },
      { frame: 300, label: '100pct' }
    ];

    // ── 1. Mobile 390x844 Tests ─────────────────────────────────────────────
    console.log("\n=== Testing Mobile at 390x844 ===");
    for (const { frame, label } of testPercentages) {
      await send('Runtime.evaluate', { expression: `window.__setHeroFrame(${frame})` });
      await delay(700);
      await screenshot(`proof_mobile_390x844_${label}.png`);
      console.log(`Mobile 390x844 ${label} (Frame ${frame})`);
    }

    // ── 1b. Mobile Scrubbing Backward (390x844) ─────────────────────────────
    console.log("\n=== Testing Reverse Scrubbing (Mobile 390x844) ===");
    const reverseFrames = [225, 150, 75, 1];
    for (const frame of reverseFrames) {
      await send('Runtime.evaluate', { expression: `window.__setHeroFrame(${frame})` });
      await delay(600);
      await screenshot(`proof_mobile_reverse_frame_${frame}.png`);
      console.log(`Reverse Frame ${frame} captured`);
    }

    // ── 2. Mobile 360x740 Tests ─────────────────────────────────────────────
    console.log("\n=== Testing Mobile at 360x740 ===");
    await send('Emulation.setDeviceMetricsOverride', {
      width: 360,
      height: 740,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });
    await send('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'))` });
    await delay(500);

    for (const { frame, label } of testPercentages) {
      await send('Runtime.evaluate', { expression: `window.__setHeroFrame(${frame})` });
      await delay(700);
      await screenshot(`proof_mobile_360x740_${label}.png`);
      console.log(`Mobile 360x740 ${label} (Frame ${frame})`);
    }

    // ── 3. Additional Mobile Canvas Fit Checks (430x932 & 320x568) ──────────
    console.log("\n=== Testing Canvas Cover Fit on 430x932 & 320x568 ===");
    await send('Emulation.setDeviceMetricsOverride', {
      width: 430,
      height: 932,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });
    await send('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'))` });
    await delay(400);
    await send('Runtime.evaluate', { expression: `window.__setHeroFrame(150)` });
    await delay(700);
    await screenshot(`proof_mobile_430x932_frame_150.png`);
    console.log("Saved 430x932 cover fit check at frame 150");

    await send('Emulation.setDeviceMetricsOverride', {
      width: 320,
      height: 568,
      deviceScaleFactor: 2,
      mobile: true,
      hasTouch: true
    });
    await send('Runtime.evaluate', { expression: `window.dispatchEvent(new Event('resize'))` });
    await delay(400);
    await send('Runtime.evaluate', { expression: `window.__setHeroFrame(150)` });
    await delay(700);
    await screenshot(`proof_mobile_320x568_frame_150.png`);
    console.log("Saved 320x568 cover fit check at frame 150");

    ws.close();
    return { mobileRequests, oldFrameRequests, failedRequests };
  } finally {
    chrome.kill();
  }
}

async function runDesktopSession(port, userDataDir) {
  console.log("\nStarting Chrome for Desktop on port", port);
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1880,810',
    '--no-first-run',
    '--disable-gpu'
  ], { stdio: 'ignore' });

  for (let i = 0; i < 30; i++) {
    await delay(200);
    try {
      const v = await getJson(`http://127.0.0.1:${port}/json/version`);
      if (v) break;
    } catch(e) {}
  }

  const desktopRequests = [];
  const oldFrameRequests = [];
  const failedRequests = [];

  try {
    const tab = await putJson(`http://127.0.0.1:${port}/json/new`);
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);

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
        if (url.includes('hero-v3') && !url.includes('hero-v3/mobile')) {
          desktopRequests.push(url);
        }
        if (url.includes('hero-frames')) {
          oldFrameRequests.push(url);
        }
      }
      if (msg.method === 'Network.responseReceived') {
        const { url, status } = msg.params.response;
        if (status >= 400 && (url.includes('hero') || url.includes('frame'))) {
          failedRequests.push({ url, status });
        }
      }
    });

    const screenshot = async (filename) => {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      const outPath = path.join(ARTIFACT_DIR, filename);
      fs.writeFileSync(outPath, Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
      return outPath;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Network.setCacheDisabled', { cacheDisabled: true });

    await send('Page.navigate', { url: 'http://localhost:3001/' });
    let trackFound = false;
    for (let i = 0; i < 40; i++) {
      await delay(500);
      const res = await send('Runtime.evaluate', {
        expression: `(() => {
          const track = document.getElementById('hero-track');
          return !!track && track.offsetHeight > 0;
        })()`,
        returnByValue: true
      });
      if (res.result?.value) {
        trackFound = true;
        break;
      }
    }

    if (!trackFound) throw new Error("Could not find #hero-track on desktop");
    await delay(1000);

    const desktopChecks = [
      { frame: 1, label: '0pct' },
      { frame: 150, label: '50pct' },
      { frame: 300, label: '100pct' }
    ];

    for (const { frame, label } of desktopChecks) {
      await send('Runtime.evaluate', { expression: `window.__setHeroFrame(${frame})` });
      await delay(700);
      await screenshot(`proof_desktop_confirm_${label}.png`);
      console.log(`Desktop 1880x810 ${label} (Frame ${frame})`);
    }

    ws.close();
    return { desktopRequests, oldFrameRequests, failedRequests };
  } finally {
    chrome.kill();
  }
}

async function main() {
  const mobileRes = await runMobileSession(9558, "C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\cprof-mobile-session");
  const desktopRes = await runDesktopSession(9559, "C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\cprof-desktop-session");

  console.log("\n=== Complete Network Audit Summary ===");
  console.log(`Total mobile requests: ${mobileRes.mobileRequests.length}`);
  console.log(`Total desktop requests: ${desktopRes.desktopRequests.length}`);
  console.log(`Total old /hero-frames/ requests: ${mobileRes.oldFrameRequests.length + desktopRes.oldFrameRequests.length}`);
  console.log(`Total 4xx/5xx failures: ${mobileRes.failedRequests.length + desktopRes.failedRequests.length}`);

  const mobileWithoutV4 = mobileRes.mobileRequests.filter(u => !u.includes('?v=4'));
  console.log(`Mobile requests with ?v=4: ${mobileRes.mobileRequests.length - mobileWithoutV4.length} / ${mobileRes.mobileRequests.length}`);
  if (mobileWithoutV4.length === 0) {
    console.log("PASS: 100% of mobile frame requests include ?v=4 cache buster!");
  }

  const desktopWithoutV3 = desktopRes.desktopRequests.filter(u => !u.includes('?v=3'));
  console.log(`Desktop requests with ?v=3: ${desktopRes.desktopRequests.length - desktopWithoutV3.length} / ${desktopRes.desktopRequests.length}`);
  if (desktopWithoutV3.length === 0) {
    console.log("PASS: 100% of desktop frame requests include ?v=3!");
  }

  if (mobileRes.oldFrameRequests.length === 0 && desktopRes.oldFrameRequests.length === 0) {
    console.log("PASS: Zero requests to old /hero-frames/ across desktop and mobile!");
  }
  if (mobileRes.failedRequests.length === 0 && desktopRes.failedRequests.length === 0) {
    console.log("PASS: Zero 404 or failed requests across all tests!");
  }
}

main().catch(err => {
  console.error("Main execution error:", err);
  process.exit(1);
});
