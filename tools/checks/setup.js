// Setup: a fresh phone lands on it, a bad code says what is wrong, a good code
// fills every box and both services are checked, a refused passcode and a
// refused speech key each name the box to fix, and the microphone step passes.
//
// Azure is a fake SDK whose synthesiser answers per window.__synth ("ok" or
// "401"), and the Worker is stubbed — this proves the page's wiring and its
// messages, not that the real keys work.
const { open, fakeAzure, tally, STORE } = require("./lib.js");
const { ok, done } = tally("setup");

const init = `(${fakeAzure})();
  window.__synth = "ok";
  window.SpeechSDK.SpeechSynthesizer = function () {
    this.close = () => {};
    this.speakTextAsync = (t, good, bad) => setTimeout(() =>
      window.__synth === "ok"
        ? good({ reason: 9, audioData: new Uint8Array([1, 2, 3]).buffer })
        : bad("WebSocket upgrade failed: Authentication error (401)"), 20);
  };`;

const code = (obj) =>
  "DAD1-" + Buffer.from(JSON.stringify(obj)).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const GOOD = { k: "abc123", r: "North Europe", u: "assistant.invalid", p: "secret" };

(async () => {
  const { browser, page, errors } = await open({
    assistant: false,
    settings: { azureRegion: "northeurope" },
    init,
    args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
  });
  let passcodeOk = true;
  let geminiSlow = false;
  await page.route("https://assistant.invalid/**", (route) => {
    const headers = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    const auth = route.request().headers().authorization;
    if (!passcodeOk || auth !== "Bearer secret") {
      return route.fulfill({ status: 401, headers, contentType: "application/json", body: '{"error":"Unauthorised."}' });
    }
    if (geminiSlow) {
      return route.fulfill({ status: 504, headers, contentType: "application/json", body: '{"error":"Gemini took too long to answer (gemini-x). Try again."}' });
    }
    return route.fulfill({ status: 200, headers, contentType: "application/json", body: '{"ok":true}' });
  });
  const stored = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "{}"), `${STORE}.settings`);
  const resultText = () => page.textContent("#setup-checks");

  // A fresh phone opens on Setup, with the three steps numbered.
  await page.waitForSelector("#setup-code");
  ok((await page.$$(".setup-step")).length === 3, "Setup has three steps");
  ok(/Put it on your Home Screen/.test(await page.textContent("#view")), "step 1 is the Home Screen");

  // Bad codes say what to do.
  await page.click("#setup-apply");
  ok(/box is empty/i.test(await page.textContent("#setup-code-result")), "an empty box says so");
  await page.fill("#setup-code", "hello there");
  await page.click("#setup-apply");
  ok(/should start with DAD1-/.test(await page.textContent("#setup-code-result")), "a non-code says what a code looks like");
  await page.fill("#setup-code", code(GOOD).slice(0, 20));
  await page.click("#setup-apply");
  ok(/cut off/.test(await page.textContent("#setup-code-result")), "a truncated code says it was cut off");

  // A good code, pasted with a message round it and a line break inside.
  const good = code(GOOD);
  await page.fill("#setup-code", `Here you go: ${good.slice(0, 15)}\n${good.slice(15)} — Fin`);
  await page.click("#setup-apply");
  await page.waitForFunction(() => /card builder works/.test(document.getElementById("setup-checks")?.textContent || "") || /✗/.test(document.getElementById("setup-checks")?.textContent || ""));
  let s = await stored();
  ok(s.azureKey === "abc123" && s.assistantPasscode === "secret", "the code fills the key and the passcode");
  ok(s.azureRegion === "northeurope", "'North Europe' becomes northeurope");
  ok(s.assistantEndpoint === "https://assistant.invalid", "the address gets its https://");
  ok(/Voice and scoring work\./.test(await resultText()), "the voice check passes");
  ok(/card builder works/i.test(await resultText()), "the card builder check passes");
  ok(s.setupVoiceOk && s.setupBuilderOk, "both checks are remembered");

  // A refused passcode names box 4; a refused key names box 1.
  passcodeOk = false;
  await page.evaluate(() => (window.__synth = "401"));
  await page.click(".setup-manual summary");
  await page.click("#setup-save");
  await page.waitForFunction(() => (document.getElementById("setup-checks")?.textContent.match(/✗/g) || []).length === 2);
  ok(/passcode wasn't accepted \(box 4\)/.test(await resultText()), "a refused passcode names box 4");
  ok(/speech key was refused.*box 1/s.test(await resultText()), "a refused key names box 1");
  s = await stored();
  ok(!s.setupVoiceOk && !s.setupBuilderOk, "the failures are remembered too");

  // Fix them, and the microphone.
  passcodeOk = true;
  await page.evaluate(() => (window.__synth = "ok"));
  await page.click(".setup-manual summary");
  await page.click("#setup-save");
  await page.waitForFunction(() => (document.getElementById("setup-checks")?.textContent.match(/✓/g) || []).length === 2);
  // A slow Gemini behind a right passcode is still a working setup.
  geminiSlow = true;
  await page.click(".setup-manual summary");
  await page.click("#setup-save");
  await page.waitForFunction(() => /passcode are right/.test(document.getElementById("setup-checks")?.textContent || ""));
  ok(/✓ Card builder/.test(await resultText()) && /slow just now/.test(await resultText()), "a slow Gemini still passes, and says so");
  ok((await stored()).setupBuilderOk, "and is remembered as working");
  geminiSlow = false;

  await page.click("#setup-mic");
  await page.waitForFunction(() => /microphone works/.test(document.getElementById("view").textContent));
  ok((await stored()).setupMicOk, "the microphone step passes");

  // Skip the Home Screen step (headless is never standalone); all done.
  await page.click("#setup-skip-home");
  await page.waitForSelector("#setup-start");
  await page.click("#setup-start");
  await page.waitForSelector("[data-lesson]");
  await page.click("[data-go-home]");
  await page.waitForSelector(".tile");
  ok(!(await page.$(".setup-banner")), "home has no setup banner once all three are done");

  // "For Fin": the four boxes round-trip through a setup code.
  await page.click("[data-open-settings]");
  await page.click("[data-open-setup]");
  await page.click(".setup-manual summary");
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error("no")); });
  await page.click("#setup-make-code");
  const made = (await page.textContent("#setup-made")).replace(/^Copy this:/, "").trim();
  const back = await page.evaluate(async (m) => (await import("./js/setup.js")).readSetupCode(m), made);
  ok(back.azureKey === "abc123" && back.assistantEndpoint === "https://assistant.invalid", "a made code reads back");

  // A #setup= link fills the box and leaves the address bar.
  await Promise.all([
    page.waitForNavigation(),
    page.evaluate((c) => { location.hash = "setup=" + encodeURIComponent(c); location.reload(); }, good),
  ]);
  await page.waitForSelector("#setup-code");
  ok((await page.inputValue("#setup-code")) === good, "a #setup= link fills the code box");
  ok(!page.url().includes("#setup="), "and the code is wiped from the address bar");

  await done(browser, errors);
})().catch((error) => { console.log("setup: crashed —", error.message.split("\n").slice(0, 3).join(" ")); process.exit(1); });
