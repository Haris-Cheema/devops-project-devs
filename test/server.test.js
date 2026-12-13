const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { once } = require('node:events');
const { start, shutdown } = require('../tools/server');

describe('HTTP server', () => {
  let tmpDir;
  let server;
  let baseUrl;

  before(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'twelve-factor-site-'));
    fs.writeFileSync(path.join(tmpDir, 'notes.html'), '<h1>Notes</h1>\n');
    fs.writeFileSync(path.join(tmpDir, 'secret.txt'), 'hidden\n');

    server = start({
      port: 0,
      siteDir: tmpDir,
      appEnv: 'test',
    });
    await once(server, 'listening');
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    if (server) {
      shutdown(server, 'test');
      await once(server, 'close');
    }
    if (tmpDir) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('returns 200 and health JSON on /health', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.env, 'test');
    assert.ok(body.version);
  });

  it('lists HTML pages on /', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /notes\.html/);
    assert.doesNotMatch(html, /secret\.txt/);
  });

  it('serves an existing HTML page and rejects missing or non-HTML paths with 404', async () => {
    const okRes = await fetch(`${baseUrl}/notes.html`);
    assert.equal(okRes.status, 200);
    assert.match(await okRes.text(), /Notes/);

    const missingRes = await fetch(`${baseUrl}/nope.html`);
    assert.equal(missingRes.status, 404);

    const nonHtmlRes = await fetch(`${baseUrl}/../package.json`);
    assert.equal(nonHtmlRes.status, 404);
  });
});
