import http from 'http';
import { spawn } from 'child_process';
import fs from 'fs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const chrome = spawn(CHROME_PATH, [
  '--headless=new',
  '--remote-debugging-port=9566',
  '--user-data-dir=C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\scratch\\test-related',
  '--window-size=1400,900',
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
  let connected = false;
  for (let i = 0; i < 20; i++) {
    try {
      await delay(300);
      const tab = await putJson('http://127.0.0.1:9566/json/new');
      var ws = new WebSocket(tab.webSocketDebuggerUrl);
      await new Promise(r => ws.onopen = r);
      connected = true;
      break;
    } catch (e) {}
  }
  if (!connected) {
    console.error('Failed to connect to chrome');
    chrome.kill();
    process.exit(1);
  }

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
  await send('Page.navigate', { url: 'http://localhost:3000/portfolio/helical-tzn/' });
  await delay(3500);

  // Scroll to Related Equipment
  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = Array.from(document.querySelectorAll('h2')).find(h => h.textContent.includes('Related Equipment'));
      if (el) el.scrollIntoView({ block: 'start' });
    })()`
  });
  await delay(2500);

  const cardInfo = await send('Runtime.evaluate', {
    expression: `(() => {
      const cards = Array.from(document.querySelectorAll('.mountain-card'));
      return cards.map(c => {
        const img = c.querySelector('img');
        return {
          href: c.getAttribute('href'),
          title: c.querySelector('.mountain-lab')?.textContent,
          imgSrc: img?.src,
          imgNaturalW: img?.naturalWidth,
          imgNaturalH: img?.naturalHeight,
          imgClientW: img?.clientWidth,
          imgClientH: img?.clientHeight,
          imgComplete: img?.complete
        };
      });
    })()`,
    returnByValue: true
  });
  console.log('Card info:', JSON.stringify(cardInfo.result.value, null, 2));

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('C:\\Users\\amalr\\.gemini\\antigravity\\brain\\68058f7f-3d23-4994-8318-6b2557a7b977\\test_related_equipment.png', Buffer.from(shot.data, 'base64'));
  console.log('Screenshot saved to test_related_equipment.png');
  chrome.kill();
  process.exit(0);
})();
