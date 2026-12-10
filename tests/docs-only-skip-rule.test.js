const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const RULE_PATH = path.resolve(
  __dirname,
  "..",
  ".cursor",
  "rules",
  "ticket-lifecycle-loop.mdc",
);

test("ticket-lifecycle-loop.mdc documents docs-only TESTS skip and run-the-tests fallback", () => {
  const source = fs.readFileSync(RULE_PATH, "utf8");

  assert.match(source, /docs-only/);
  assert.match(
    source,
    /skip the full test gate.*`npm test`.*`npm run lint`.*`npm run build`/s,
  );
  assert.match(source, /\*\.md.*docs\/\*\*.*README\.md/s);
  assert.match(source, /main.*still runs the full suite after merge/i);
  assert.match(source, /If unsure whether a change is text-only/);
  assert.match(source, /run the tests/i);
});