const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { loadConfig } = require("../tools/config");

describe("loadConfig", () => {
  it("uses defaults when environment variables are unset", () => {
    assert.deepEqual(loadConfig({}), {
      port: 3000,
      siteDir: "out",
      appEnv: "development",
      dbUrl: null,
      banner: "",
    });
  });
  it("reads PORT, SITE_DIR, APP_ENV, DB_URL, and BANNER from the environment", () => {
    assert.deepEqual(
      loadConfig({
        PORT: "8080",
        SITE_DIR: "custom-out",
        APP_ENV: "staging",
        DB_URL: "postgres://u:p@db:5432/site",
        BANNER: "Hello",
      }),
      {
        port: 8080,
        siteDir: "custom-out",
        appEnv: "staging",
        dbUrl: "postgres://u:p@db:5432/site",
        banner: "Hello",
      }
    );
  });
  it("throws on an invalid PORT", () => {
    for (const bad of ["eighty", "70000", "-1"]) {
      assert.throws(() => loadConfig({ PORT: bad }), /PORT must be a whole number/);
    }
  });
});
