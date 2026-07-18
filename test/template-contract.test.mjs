import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const template = readFileSync(new URL("../template.tpl", import.meta.url), "utf8");

function jsonSection(name, next) {
  const expression = new RegExp(`___${name}___\\n\\n([\\s\\S]*?)\\n\\n___${next}___`);
  const match = template.match(expression);
  assert.ok(match, `${name} section exists`);
  return JSON.parse(match[1]);
}

test("exports a Gallery-compatible attribution tag", () => {
  const info = jsonSection("INFO", "TEMPLATE_PARAMETERS");
  assert.equal(info.type, "TAG");
  assert.equal(info.displayName, "Maven Attribution");
  assert.ok(info.categories.includes("ATTRIBUTION"));
  assert.match(info.brand.thumbnail, /^data:image\/png;base64,/);
});

test("accepts only installation and consent-default confirmation fields", () => {
  const parameters = jsonSection("TEMPLATE_PARAMETERS", "SANDBOXED_JS_FOR_WEB_TEMPLATE");
  assert.deepEqual(parameters.map(({ name }) => name), [
    "installationId",
    "consentDefaultsConfigured",
  ]);
});

test("permissions are restricted to Maven injection, consent reads, and Maven global access", () => {
  const permissions = jsonSection("WEB_PERMISSIONS", "TESTS");
  assert.deepEqual(
    permissions.map(({ instance }) => instance.key.publicId),
    ["inject_script", "access_consent", "access_globals"],
  );
  assert.match(JSON.stringify(permissions), /api\.mavendata\.ai\/api\/attribution\/v2\/loader\.js/);
  assert.doesNotMatch(JSON.stringify(permissions), /dataLayer|set_cookie|local_storage|send_pixel/);
});

test("template is consent-gated and does not ingest arbitrary dataLayer events", () => {
  assert.match(template, /isConsentGranted\('analytics_storage'\)/);
  assert.match(template, /isConsentGranted\('ad_storage'\).*isConsentGranted\('ad_user_data'\)/s);
  assert.match(template, /addConsentListener\('analytics_storage'/);
  assert.match(template, /MavenAttributionV4\.setConsent/);
  assert.match(template, /maven-attribution-v4-/);
  assert.doesNotMatch(template, /copyFromDataLayer|createQueue\('dataLayer'\)/);
});

test("includes the required consent lifecycle sandbox scenarios", () => {
  for (const scenario of [
    "Denied analytics consent makes no Maven request",
    "Granted consent loads Maven with the fixed URL and mapped consent",
    "Revoke and regrant synchronize runtime and reuse the loader cache token",
    "Multiple tag invocations load one runtime",
    "Invalid installation IDs fail closed",
  ]) {
    assert.match(template, new RegExp(scenario));
  }
});
