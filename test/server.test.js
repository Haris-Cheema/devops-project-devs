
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
    tmpDir = fs.mkdtempSync(
      path.join(os.tmpdir(), 'twelve-factor-site-')
    );

    fs.writeFileSync(
      path.join(tmpDir, 'notes.html'),
      '<h1>Notes</h1>\n'
    );

    fs.writeFileSync(
      path.join(tmpDir, 'hello.html'),
      '<h1>Hello</h1>\n'
    );

    fs.writeFileSync(
      path.join(tmpDir, 'secret.txt'),
      'hidden\n'
    );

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

  it('returns health JSON on /health', async () => {
    const res = await fetch(`${baseUrl}/health`);

    assert.equal(res.status, 200);

    const body = await res.json();

    assert.equal(body.status, 'ok');
    assert.equal(body.env, 'test');
    assert.ok(body.version);
  });

  it('serves an existing HTML page', async () => {
    const res = await fetch(`${baseUrl}/hello.html`);

    assert.equal(res.status, 200);

    assert.match(
      res.headers.get('content-type'),
      /text\/html/
    );

    assert.match(
      await res.text(),
      /<h1>Hello<\/h1>/
    );
  });

  it('lists HTML pages on the home page', async () => {
    const res = await fetch(`${baseUrl}/`);

    assert.equal(res.status, 200);

    const html = await res.text();

    assert.match(html, /hello\.html/);
    assert.match(html, /notes\.html/);
    assert.doesNotMatch(html, /secret\.txt/);
  });

  it('returns 404 for a missing page', async () => {
    const res = await fetch(`${baseUrl}/nope.html`);

    assert.equal(res.status, 404);
  });

  it('does not serve non-HTML files', async () => {
    const res = await fetch(`${baseUrl}/secret.txt`);

    assert.equal(res.status, 404);
  });

  it('does not expose package.json', async () => {
    const res = await fetch(`${baseUrl}/../package.json`);

    assert.equal(res.status, 404);
  });
});

