
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadConfig } = require('../tools/config');

describe('loadConfig', () => {
  it('uses defaults when environment variables are unset', () => {
    assert.deepEqual(loadConfig({}), {
      port: 3000,
      siteDir: 'out',
      appEnv: 'development',
    });
  });

  it('reads PORT, SITE_DIR, and APP_ENV from the environment', () => {
    assert.deepEqual(
      loadConfig({
        PORT: '8080',
        SITE_DIR: 'custom-out',
        APP_ENV: 'staging',
      }),
      {
        port: 8080,
        siteDir: 'custom-out',
        appEnv: 'staging',
      }
    );
  });

  it('supports other environment overrides', () => {
    assert.deepEqual(
      loadConfig({
        PORT: '8080',
        SITE_DIR: 'public',
        APP_ENV: 'qa',
      }),
      {
        port: 8080,
        siteDir: 'public',
        appEnv: 'qa',
      }
    );
  });

  it('throws on an invalid PORT', () => {
    assert.throws(
      () => loadConfig({ PORT: 'eighty' }),
      /PORT must be a whole number/
    );

    assert.throws(
      () => loadConfig({ PORT: '70000' }),
      /PORT must be a whole number/
    );

    assert.throws(
      () => loadConfig({ PORT: '-1' }),
      /PORT must be a whole number/
    );
  });
});

