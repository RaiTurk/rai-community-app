// CI only, not part of the app: does the packaged runtime start the cat on this platform?
// Uses a temporary profile and a random test network, never the real community or the real cat.
// usage: node smoke-cat.cjs <electron or node binary> <assets directory> [node_modules directory]
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { createHash, randomUUID } = require('node:crypto');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { createInterface } = require('node:readline');
const { createRequire } = require('node:module');
const { pathToFileURL } = require('node:url');
const os = require('node:os');
const path = require('node:path');

const CAT = '3c30e234c8fccb3d9c41bd50b7cc2bb0e84791425484596c6a4cadc8e8bc981d';
const MAIN = '4aaf180aa6ec3137ed9648a711d91cf74b065759075444906bb21ebd66e61f22';
const [binary, assets, base = process.cwd()] = process.argv.slice(2);
const sha = name => createHash('sha256').update(readFileSync(path.join(assets, name))).digest('hex');
const profile = mkdtempSync(path.join(os.tmpdir(), 'rai-cat-smoke-'));
const password = randomUUID(), seed = 'rai-cat-smoke-' + randomUUID();
let child, sequence = 0;
const pending = new Map();
const pass = text => console.log('PASS ' + text);

function request(method, value) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { pending.delete(id); reject(Error('Timed out: ' + method)); }, 150000);
    pending.set(id, { resolve, reject, timer });
    child.stdin.write(JSON.stringify({ id, method, value }) + '\n');
  });
}
async function start(setup) {
  child = spawn(binary, [path.join(assets, 'runtime.mjs'), profile, seed],
    { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, stdio: ['pipe', 'pipe', 'inherit'], cwd: assets, windowsHide: true });
  child.stdin.on('error', () => {});
  child.once('close', () => { for (const entry of pending.values()) { clearTimeout(entry.timer); entry.reject(Error('Runtime closed.')); } pending.clear(); });
  createInterface({ input: child.stdout }).on('line', line => {
    let message; try { message = JSON.parse(line); } catch { return; }
    const entry = pending.get(message.id); if (!entry) return;
    pending.delete(message.id); clearTimeout(entry.timer);
    message.error ? entry.reject(Error(message.error)) : entry.resolve(message.value);
  });
  return request('startup', { password, setup });
}
async function stop() {
  if (!child) return;
  const current = child; child = undefined;
  await new Promise(resolve => {
    if (current.exitCode !== null) return resolve();
    const timer = setTimeout(() => { current.kill(); resolve(); }, 8000);
    current.once('close', () => { clearTimeout(timer); resolve(); });
    current.stdin.end();
  });
}
async function open(WsClient, { appPort, token }) {
  const client = await WsClient.connect(new URL('ws://127.0.0.1:' + appPort), { origin: 'https://rai-community.localhost' });
  await client.authenticate({ token });
  return client;
}
const wire = value => ({ $bytes: Array.from(value) });
async function call(client, cell, zome_name, fn_name, payload) {
  const signed = await request('sign', { cell_id: cell.map(wire), provenance: wire(cell[1]), zome_name, fn_name, payload });
  const answer = await client.request({ type: 'call_zome', value: { bytes: Uint8Array.from(signed.bytes), signature: Uint8Array.from(signed.signature) } });
  assert.equal(answer.type, 'zome_called');
  return answer.value;
}

async function main() {
  const { WsClient } = await import(pathToFileURL(createRequire(path.join(path.resolve(base), 'x.cjs')).resolve('@holochain/client')));
  assert.equal(sha('rai-cat.happ'), CAT); assert.equal(sha('rai-community.happ'), MAIN);
  pass('The installed rai-cat.happ and rai-community.happ have the expected SHA-256.');
  try {
    const main = await start(true);
    const first = await request('startCat');
    assert.equal(first.appId, 'rai-cat'); assert.equal(first.installed, true);
    pass(`The cat app installs and starts next to the main app (${first.tookMs} ms).`);
    const client = await open(WsClient, first);
    const info = (await client.request({ type: 'app_info', value: null })).value;
    const cell = info.cell_info.cat[0].value.cell_id;
    const pokes = await call(client, cell, 'rai_cat', 'latest_pokes', 100);
    assert.deepEqual(Array.from(pokes), [0x90]); // msgpack for an empty list
    pass('A signed call reaches the cat zome: nobody has woken this test cat.');
    const mainClient = await open(WsClient, main);
    const mainCell = (await mainClient.request({ type: 'app_info', value: null })).value.cell_info.community[0].value.cell_id;
    assert.deepEqual(Array.from(mainCell[1]), Array.from(cell[1]));
    assert.notDeepEqual(Array.from(mainCell[0]), Array.from(cell[0]));
    pass('Same device key, separate network (different DNA hash).');
    await stop();
    await start(false);
    const again = await request('startCat');
    assert.equal(again.installed, false);
    const reopened = await open(WsClient, again);
    assert.deepEqual(Array.from((await reopened.request({ type: 'app_info', value: null })).value.cell_info.cat[0].value.cell_id[0]), Array.from(cell[0]));
    pass('After a restart the same cat comes back without a new install.');
    assert.equal(await request('stopCat'), true);
    assert.equal((await request('getNetwork')).fullCopy, true);
    pass('The cat can be turned off and the main runtime keeps answering.');
  } finally { await stop(); rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); }
}
main().then(() => process.exit(0), error => { console.error(error); process.exit(1); });
