import http from 'http';
import { spawn } from 'child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  '--remote-debugging-port=9560',
  '--user-data-dir=C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\test-inspect3',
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
  await delay(1000);
  const tab = await putJson('http://127.0.0.1:9560/json/new');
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
      console.log('BROWSER CONSOLE:', msg.params.args.map(a => a.value || a.description));
    }
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: 'http://localhost:3000/' });
  await delay(3000);

  const result = await send('Runtime.evaluate', {
    expression: `(() => {
      return {
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        isPortrait: window.innerHeight >= window.innerWidth,
        mobileShowcase: !!document.getElementById('hero-showcase-mobile'),
        desktopShowcase: !!document.getElementById('hero-showcase'),
        isMobileClass: document.querySelector('.hero-showcase-card') ? 'found' : 'not found'
      };
    })()`,
    returnByValue: true
  });
  console.log('Result:', result.result.value);
  ws.close();
  chrome.kill();
})();
