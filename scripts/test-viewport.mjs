import http from 'http';
import { spawn } from 'child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  '--remote-debugging-port=9562',
  '--user-data-dir=C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\test-viewport',
  '--window-size=390,844',
  '--no-first-run',
  '--disable-gpu'
], { stdio: 'ignore' });

const delay = ms => new Promise(r => setTimeout(r, ms));
const putJson = url => new Promise((ok, err) => {
  const u = new URL(url);
  const req = http.request({ hostname: u.hostname, port: u.port, path: u.pathname+u.search, method:'PUT' }, r => { let d=''; r.on('data', c=>d+=c); r.on('end', ()=>ok(JSON.parse(d))); });
  req.on('error', err); req.end();
});

(async () => {
  for (let i = 0; i < 30; i++) {
    await delay(200);
    try {
      const v = await getJson('http://127.0.0.1:9562/json/version');
      if (v) break;
    } catch(e) {}
  }
  const tab = await putJson('http://127.0.0.1:9562/json/new');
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

  await send('Page.enable');
  await send('Runtime.enable');
  ws.addEventListener('message', e => {
    const msg = JSON.parse(e.data);
    if (msg.method === 'Runtime.consoleAPICalled') {
      console.log('CONSOLE:', msg.params.args.map(a => a.value || a.description));
    }
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'http://localhost:3000/' });
  await delay(3500);

  // Dispatch resize event just in case initial metrics were applied before navigation
  await send('Runtime.evaluate', {
    expression: `window.dispatchEvent(new Event('resize'))`
  });
  await delay(500);

  const res = await send('Runtime.evaluate', {
    expression: `(() => ({
      innerW: window.innerWidth,
      innerH: window.innerHeight,
      isPortrait: window.innerHeight >= window.innerWidth,
      mobilePillFound: !!document.getElementById('hero-showcase-mobile'),
      desktopFound: !!document.getElementById('hero-showcase'),
    }))()`,
    returnByValue: true
  });
  console.log('Browser Evaluation:', res.result.value);
  ws.close();
  chrome.kill();
})();
