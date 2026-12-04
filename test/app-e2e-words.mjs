// End to end test of pairing with six words through the real public MQTT brokers.
//   1. A (the PC) picks a file on the start screen, and the QR code and six words appear right
//      away. B (the phone) opens the QR link, as a camera scan would, and both are connected with
//      nothing typed and nothing to confirm. The file picked first goes to B by itself.
//   2. Both devices remember each other. After a disconnect each taps the other under "Your
//      devices": they connect again with no words at all, and a text goes across. Then the
//      connection drops and both reconnect by themselves.
//   3. The reverse: B shows a code, A types B's words (prefixes, one typo) and both are
//      connected. Then a file goes from B to A.
//   4. A used code does not let a third device in.
// Needs network access to the public brokers. If none answers, the test says so and fails.
//
// Usage: node test/app-e2e-words.mjs
// Env: FILEFINCH_BROWSER, FILEFINCH_URL (test a published build, for example
//      https://kwy404.github.io/filefinch/app/)

import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { startServer } from '../scripts/serve.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const work = join(root, '.e2e');

function findBrowser() {
  return [
    process.env.FILEFINCH_BROWSER,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].find((p) => p && existsSync(p));
}

function check(name, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
  if (!ok) process.exitCode = 1;
  return ok;
}

const words = (page, sel) => page.$eval(sel, (el) => (el.dataset.words || '').split(' ').filter(Boolean));

async function typeWords(page, prefix, list) {
  for (let i = 0; i < 6; i++) await page.fill(`#${prefix}-${i}`, list[i]);
}

function makeFile(name, size) {
  const data = randomBytes(size);
  const path = join(work, name);
  writeFileSync(path, data);
  return { path, hash: createHash('sha256').update(data).digest('hex') };
}

async function sendAndCheck(from, to, name, size) {
  const { path, hash } = makeFile(name, size);
  await from.click('[data-go="send"]');
  await from.setInputFiles('#pick-files', path);
  return receiveAndCheck(to, name, hash);
}

async function receiveAndCheck(to, name, hash) {
  await to.locator('#offer-dialog').waitFor({ state: 'visible', timeout: 30000 });
  await to.check('#offer-dests input[value="memory"]');
  await to.click('#offer-accept');
  const got = await to
    .waitForFunction(
      (label) => {
        const tr = [...window.filefinch.engine.incoming.values()].find((x) => x.label === label);
        return tr && ['done', 'failed'].includes(tr.state) ? { state: tr.state, hash: tr.files[0].hash, verified: !!tr.files[0].verified } : null;
      },
      name,
      { timeout: 120000, polling: 200 },
    )
    .then((h) => h.jsonValue());
  return got.state === 'done' && got.verified && got.hash === hash;
}

async function main() {
  const exe = findBrowser();
  if (!exe) {
    console.log('No Chrome or Edge found; set FILEFINCH_BROWSER.');
    process.exit(1);
  }
  mkdirSync(work, { recursive: true });
  let server = null;
  let base = process.env.FILEFINCH_URL;
  if (!base) {
    server = await startServer(0);
    base = `http://localhost:${server.address().port}/filefinch/app/`;
  }
  console.log(`App: ${base}`);
  const browser = await chromium.launch({ executablePath: exe, headless: true });
  const opts = { locale: 'en-US', viewport: { width: 1280, height: 860 } };
  const ctxA = await browser.newContext(opts);
  const ctxB = await browser.newContext({ ...opts, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  const pages = [];
  const open = async (ctx, who) => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errors.push(`${who} pageerror: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && errors.push(`${who} console: ${m.text()}`));
    pages.push(p);
    return p;
  };
  const A = await open(ctxA, 'A');
  const B = await open(ctxB, 'B');
  try {
    await A.goto(base);
    await B.goto(base);

    // 1. A picks a file before anything else: the code shows at once, a small QR with the
    //    words link and the six words, and the file waits for the connection.
    let t0 = Date.now();
    const first = makeFile('words-a-to-b.bin', 3 * 1024 * 1024 + 7);
    await A.setInputFiles('#start-files', first.path);
    const shown = await Promise.race([
      A.locator('#connect-code').waitFor({ state: 'visible', timeout: 45000 }).then(() => 'code'),
      A.locator('#connect-failed').waitFor({ state: 'visible', timeout: 45000 }).then(() => 'failed'),
    ]);
    if (shown === 'failed') {
      check('reach the public relays', false, (await A.textContent('#fail-text')).trim());
      return;
    }
    const codeWords = await words(A, '#code-words');
    const link = await A.getAttribute('#code-qr', 'data-link');
    const version = Number(await A.getAttribute('#code-qr', 'data-version'));
    const relays = (await A.textContent('#code-relays')).trim();
    check('A shows six words and a small QR code', codeWords.length === 6 && version <= 6 && link.includes(`#w=${codeWords.join('-')}`), `QR version ${version}, ${relays}`);
    const pending = (await A.textContent('#connect-code .ff-pending')).trim();
    check('picking a file first shows the code right away, with the file counted under it', (await A.isVisible('#connect-code .ff-pending')) && /1 file/.test(pending), pending);

    // B "scans": it opens the link from the QR code. Nothing is typed on either device.
    let sawConfirm = false;
    const watchConfirm = (p) => p.evaluate(() => {
      window.__confirmSeen = false;
      new MutationObserver(() => {
        if (document.querySelector('[id^="connect-confirm"]:not([hidden]), #confirm-inputs, #confirm-words')) window.__confirmSeen = true;
      }).observe(document.body, { subtree: true, childList: true, attributes: true });
    });
    await watchConfirm(A);
    await B.goto(link);
    await watchConfirm(B);
    // A has a file waiting, so it shows the Send tab with the file going out.
    await A.locator('#view-send').waitFor({ state: 'visible', timeout: 60000 });
    await B.locator('#connect-status').waitFor({ state: 'visible', timeout: 30000 });
    const handshakeMs = Date.now() - t0;
    sawConfirm = (await A.evaluate(() => window.__confirmSeen)) || (await B.evaluate(() => window.__confirmSeen));
    const both = (await A.evaluate(() => window.filefinch.app.isConnected())) && (await B.evaluate(() => window.filefinch.app.isConnected()));
    check('B joined with the QR link alone: both are connected with nothing typed or confirmed', both && !sawConfirm, `${handshakeMs} ms from code to connected`);
    check('there is no confirmation screen in the app any more', (await A.locator('[id^="connect-confirm"], #confirm-inputs, #confirm-btn').count()) === 0);
    const named = (await A.textContent('#peer-title')).trim();
    const nameB = await B.evaluate(() => window.filefinch.settings.name);
    const pairedNote = await A.$eval('#paired-note', (n) => !n.hidden);
    check('the device that showed the code names the device that joined', named.includes(nameB) && pairedNote, named);
    check('the file picked first goes from the PC to the phone by itself, hash verified', await receiveAndCheck(B, 'words-a-to-b.bin', first.hash));

    // 2. Known devices: both remember each other with the same secret.
    const knownA = await A.evaluate(() => window.filefinch.settings.known);
    const knownB = await B.evaluate(() => window.filefinch.settings.known);
    const idA = await A.evaluate(() => window.filefinch.settings.deviceId);
    const idB = await B.evaluate(() => window.filefinch.settings.deviceId);
    await A.click('[data-go="connect"]');
    check(
      'both devices remember each other with one shared secret',
      knownA.length === 1 && knownB.length === 1 && knownA[0].device === idB && knownB[0].device === idA && knownA[0].key === knownB[0].key && (await A.isChecked('#remember')),
    );
    await B.click('[data-go="connect"]');
    await B.click('#disconnect-btn');
    await A.locator('#connect-start').waitFor({ state: 'visible', timeout: 15000 });
    await B.locator('#connect-start').waitFor({ state: 'visible', timeout: 15000 });
    check('"Your devices" lists the other device on both screens', (await A.isVisible('#known-list .ff-known-btn')) && (await B.isVisible('#known-list .ff-known-btn')));
    t0 = Date.now();
    // Rename a known device from its context menu (the name is kept on this device only).
    await A.click('#known-list .ff-known-item', { button: 'right', position: { x: 30, y: 20 } });
    await A.locator('.ff-menu [role="menuitem"]', { hasText: 'Rename' }).click();
    await A.fill('#known-rename', 'Kitchen phone');
    await A.press('#known-rename', 'Enter');
    const renamed = await A.textContent('#known-list .ff-known-name .font-medium');
    check('a known device can be renamed from its context menu', renamed === 'Kitchen phone', renamed);
    await A.click('#known-list .ff-known-btn');
    await A.locator('#connect-known').waitFor({ state: 'visible', timeout: 45000 });
    await B.click('#known-list .ff-known-btn');
    await A.locator('#connect-status').waitFor({ state: 'visible', timeout: 60000 });
    await B.locator('#connect-status').waitFor({ state: 'visible', timeout: 30000 });
    const keyAfter = await A.evaluate(() => window.filefinch.settings.known[0].key);
    check('known devices connect again with no words at all, and the secret is unchanged', keyAfter === knownA[0].key && !(await A.evaluate(() => window.__confirmSeen)), `${Date.now() - t0} ms`);
    const note = 'https://example.com/boarding-pass';
    await B.click('[data-go="send"]');
    await B.fill('#clip-input', note);
    await B.click('#clip-send');
    await A.waitForFunction((t) => [...document.querySelectorAll('#clips-in .ff-clip-text')].some((e) => e.textContent === t), note, { timeout: 30000 });
    await B.waitForFunction(() => document.querySelector('#clips-out li')?.dataset.state === 'delivered', null, { timeout: 30000 });
    check('a link goes from the phone to the PC as text', true);

    // The connection drops: both known devices meet again by themselves.
    t0 = Date.now();
    const before = await A.evaluate(() => window.filefinch.connection());
    await A.evaluate(() => window.filefinch.connection().lost());
    await A.waitForFunction(() => window.filefinch.app.isConnected(), null, { timeout: 90000, polling: 250 });
    await B.waitForFunction(() => window.filefinch.app.isConnected(), null, { timeout: 30000, polling: 250 });
    check('after a dropped connection both known devices reconnect by themselves', before !== null, `${Date.now() - t0} ms`);
    const note2 = 'back again';
    await A.click('[data-go="send"]');
    await A.fill('#clip-input', note2);
    await A.click('#clip-send');
    await B.waitForFunction((t) => [...document.querySelectorAll('#clips-in .ff-clip-text')].some((e) => e.textContent === t), note2, { timeout: 30000 });
    check('a text goes across on the reconnected link', true);

    // 3. The reverse: the phone shows a code and the PC types it.
    await B.click('[data-go="connect"]');
    await B.click('#disconnect-btn');
    await A.click('[data-go="connect"]');
    await A.locator('#connect-start').waitFor({ state: 'visible', timeout: 15000 });
    await B.locator('#connect-start').waitFor({ state: 'visible', timeout: 15000 });
    t0 = Date.now();
    await B.click('#code-btn');
    await B.locator('#connect-code').waitFor({ state: 'visible', timeout: 45000 });
    const phoneWords = await words(B, '#code-words');
    const typed = phoneWords.map((w, i) => (i === 1 && w.length > 5 ? w.slice(0, 4) + w[5] + w[4] + w.slice(6) : w.slice(0, 4)));
    await typeWords(A, 'join-word', typed);
    if (await A.isVisible('#words-join-btn')) await A.click('#words-join-btn'); // the last full word may have started it
    await A.locator('#connect-status').waitFor({ state: 'visible', timeout: 60000 });
    await B.locator('#connect-status').waitFor({ state: 'visible', timeout: 30000 });
    check('the PC joined by typing the phone code (prefixes and a typo), with nothing to confirm', !(await A.evaluate(() => window.__confirmSeen)), `${Date.now() - t0} ms`);
    check('a file goes from the phone to the PC, hash verified', await sendAndCheck(B, A, 'words-b-to-a.bin', 1024 * 1024));

    // 4. The code cannot be used twice.
    const C = await open(await browser.newContext(opts), 'C');
    await C.goto(base);
    await C.goto(link);
    const reused = await Promise.race([
      C.locator('#connect-status').waitFor({ state: 'visible', timeout: 50000 }).then(() => 'joined'),
      C.locator('#connect-failed').waitFor({ state: 'visible', timeout: 50000 }).then(() => 'refused'),
    ]).catch(() => 'timeout');
    check('a used code does not let a third device in', reused !== 'joined', reused);

    check('no console errors', errors.length === 0, errors.slice(0, 4).join(' | '));
  } catch (err) {
    check('words pairing run', false, err.stack || err.message);
    for (const [i, p] of pages.entries()) await p.screenshot({ path: join(work, `words-fail-${i}.png`) }).catch(() => {});
    if (errors.length) console.log(errors.join('\n'));
  } finally {
    await browser.close();
    server?.close();
  }
}

main();
