const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const {
  CLOSURE_HEADLINE,
  FACEBOOK_ANNOUNCEMENT_POSTS,
  FACEBOOK_STORY_FBID,
  FACEBOOK_POST_EMBED_SRC,
} = require("../lib/closure-announcement.js");

function read(relPath) {
  return fs.readFileSync(path.join(PROJECT_ROOT, relPath), "utf8");
}

test("closure constants include the new Facebook announcement post", () => {
  assert.match(CLOSURE_HEADLINE, /will not be reopening/i);
  assert.equal(FACEBOOK_STORY_FBID, "pfbid0DEsv1iZjYEHUKTGHEdHDoffKzPqGC9EzaXnjNXTStz59feWctvbrwv4nzgmRSHeTl");
  assert.match(FACEBOOK_POST_EMBED_SRC, /facebook\.com\/plugins\/post\.php/);
  assert.match(FACEBOOK_POST_EMBED_SRC, /pfbid0DEsv1iZjYEHUKTGHEdHDoffKzPqGC9EzaXnjNXTStz59feWctvbrwv4nzgmRSHeTl/);
  assert.equal(FACEBOOK_ANNOUNCEMENT_POSTS.length, 2);
  assert.match(
    FACEBOOK_ANNOUNCEMENT_POSTS[1].embedSrc,
    /pfbid02ueXU6Wdy5TRmkLYoyceDG2qiwPHCmg3KcV4GfJJ9rH49Yk99JYRcSkPnw6KFHXSVl/,
  );
  assert.equal(FACEBOOK_ANNOUNCEMENT_POSTS[1].embedHeight, 451);
});

test("contact email and party forms are removed from the app", () => {
  assert.equal(fs.existsSync(path.join(PROJECT_ROOT, "app/components/ContactSection.tsx")), false);
  assert.equal(fs.existsSync(path.join(PROJECT_ROOT, "app/api/contact/route.ts")), false);
  assert.equal(fs.existsSync(path.join(PROJECT_ROOT, "lib/contact-form.js")), false);

  const header = read("app/components/Header.tsx");
  assert.doesNotMatch(header, /\/party/);
  assert.doesNotMatch(header, /Parties/);

  const home = read("app/page.tsx");
  assert.doesNotMatch(home, /ContactSection/);
});

test("site banner and layout reference permanent closure", () => {
  const banner = read("app/components/LocationClosingBanner.tsx");
  assert.match(banner, /CLOSURE_HEADLINE/);
  assert.match(banner, /closure-announcement/);

  const layout = read("app/layout.tsx");
  assert.match(layout, /Permanently Closed|will not be reopening/i);
});