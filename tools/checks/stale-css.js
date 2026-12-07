// A stale stylesheet heals itself. Mum's phone showed the Match strip as two
// huge black cards: v30+ scripts beside a stylesheet from before Match. Here
// the first app.css the page asks for is this one with the Match strip's
// rules and the version marker taken out (this repo's history starts after
// Match, so there is no older file to serve); app.js must see the version marker missing and fetch it again
// (`fresh`), and the strip must come out styled. And the marker in app.css
// must agree with js/version.js and sw.js, or the guard refetches every boot.
const fs = require("fs");
const path = require("path");
const { open, tally } = require("./lib.js");
const { ok, done } = tally("stale-css");

const root = path.join(__dirname, "..", "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const version = read("docs/js/version.js").match(/VERSION = "(v\d+)"/)[1];
const swVersion = read("docs/sw.js").match(/VERSION = "dadolingo-(v\d+)"/)[1];
const cssVersion = read("docs/app.css").match(/--css-version:\s*"(v\d+)"/)?.[1];
ok(version === swVersion && version === cssVersion, `app.css, version.js and sw.js agree (${cssVersion}, ${version}, ${swVersion})`);

const stale = read("docs/app.css")
  .replace(/^\.match-strip[^{]*\{[^}]*\}/gm, "")
  .replace(/^:root \{ --css-version[^}]*\}/m, "");

(async () => {
  const requests = [];
  const { browser, page, errors } = await open().then(async (o) => {
    // open() has already loaded the page; route and go again from scratch.
    await o.page.route(/\/app\.css(\?.*)?$/, async (route) => {
      const url = route.request().url();
      requests.push(url);
      if (url.includes("fresh=")) return route.continue();
      return route.fulfill({ status: 200, contentType: "text/css", body: stale });
    });
    await o.page.reload();
    return o;
  });

  await page.waitForSelector(".match-strip");
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".match-strip")).display === "flex", null, { timeout: 4000 }).catch(() => {});
  const r = await page.evaluate(() => {
    const svg = document.querySelector(".match-strip-mark svg").getBoundingClientRect();
    return {
      display: getComputedStyle(document.querySelector(".match-strip")).display,
      svg: Math.round(svg.width),
      links: document.querySelectorAll('link[rel="stylesheet"]').length,
    };
  });
  ok(requests.some((u) => !u.includes("fresh=")), "the stale stylesheet was served first");
  ok(requests.some((u) => u.includes("fresh=")), "app.js asked for a fresh one");
  ok(r.display === "flex" && r.svg === 20, `the strip is styled (display ${r.display}, icon ${r.svg}px)`);
  ok(r.links === 1, "the stale stylesheet was removed");
  if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });

  // And with the right stylesheet, nothing is fetched twice.
  const again = [];
  await page.unroute(/\/app\.css(\?.*)?$/);
  await page.route(/\/app\.css(\?.*)?$/, (route) => { again.push(route.request().url()); route.continue(); });
  await page.reload();
  await page.waitForSelector(".match-strip");
  await page.waitForTimeout(300);
  ok(!again.some((u) => u.includes("fresh=")), "a current stylesheet is not fetched again");

  await done(browser, errors);
})();
