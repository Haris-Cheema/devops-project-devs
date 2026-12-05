const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig } = require('../tools/config');

describe('loadConfig', () => {
  it('uses defaults when env vars are unset', () => {
    const cfg = loadConfig({});
    assert.deepEqual(cfg, {
      port: 3000,
      siteDir: 'out',
      appEnv: 'development',
    });
  });

  it('reads PORT, SITE_DIR, and APP_ENV from the environment', () => {
    const cfg = loadConfig({
      PORT: '8080',
      SITE_DIR: 'custom-out',
      APP_ENV: 'staging',
    });
    assert.deepEqual(cfg, {
      port: 8080,
      siteDir: 'custom-out',
      appEnv: 'staging',
    });
  });

  it('throws on an invalid PORT', () => {
    assert.throws(() => loadConfig({ PORT: 'eighty' }), /PORT must be a whole number/);
    assert.throws(() => loadConfig({ PORT: '70000' }), /PORT must be a whole number/);
    assert.throws(() => loadConfig({ PORT: '-1' }), /PORT must be a whole number/);
  });
});
