# Setup, and Add phrases (Dad-o-lingo's own)

## Why a Setup page

Mum's keys were two cards in Settings, each with its own Save and test, and a
failure came back as whatever the SDK said. That was fine with Fin standing
next to her. The brief for Dad was: setup must be super easy, it must be
obvious where the keys go and in what order, and he must be told what to do
when something is wrong. So:

- **The keys live on Setup and nowhere else.** Settings shows "n of 3 steps
  done" and an Open Setup button. Two places to type a key is one too many.
- **Three numbered steps, in order**, each turning green: Home Screen, then
  the code, then the microphone. Home Screen comes first because on iOS the
  Home Screen web app keeps its own storage apart from Safari's. A key pasted
  in Safari is not there when he opens the icon. This is the likeliest way to
  get setup wrong, so it is step 1 and it carries a warning. Headless
  Chromium is never standalone, so there is a "skip this step" link for
  computers (and for the checks).
- **One thing to paste.** `DAD1-` + base64url(JSON `{k, r, u, p}`). The
  parser strips all whitespace (Messages wraps long lines), ignores anything
  before the prefix and any punctuation after it, so pasting the whole message
  works. Each failure has its own sentence: empty, not a code, cut off.
- **Inputs are cleaned rather than rejected**: region lowercased with spaces
  removed ("North Europe" → `northeurope`), the address gets `https://` and
  loses any trailing slash, and the key loses all whitespace.
- **Every check names the box to fix.** The Azure check synthesises "Hola".
  401/Authentication means box 1 or 2. 1006 or "Unable to contact" means the
  region (or offline, if `navigator.onLine` is false). The Worker check is
  `/health`: 401/403 means box 4, 404 means box 3, and unreachable means box 3
  or offline. `card-assistant.js` now puts `status` / `unreachable` on its
  errors for this. That is a small divergence from the sister apps' copy.
- **Results are remembered** (`setupVoiceOk`, `setupBuilderOk`, `setupMicOk`
  in settings), so the home banner can say "2 of 3" without re-testing on
  every render. They are only ever set by a check.
- **Boot opens Setup** when neither key is present, or when the URL carries
  `#setup=…`. The fragment fills the code box and is wiped with
  `history.replaceState`. Once anything is set, home shows the red banner
  instead.
- **Fin makes the code in the app**: fill the four boxes, Save and check, then
  "For Fin: copy these as a setup code". No separate tool to keep in step.

## Add phrases (was Quick)

The same `/complete-card` call as Mum's Quick, still sending `deck`,
`languageCode` and `languageName`; `notes/quick.md` explains why that matters.
Two changes:

- **Its cards go on the Practice path.** `ownUnit` in `path.js` no longer
  filters out `QUICK_DECK` (now named "My phrases"), and the unit is called
  **Your phrases**. The course starts small, and this is how it grows.
- **"Type it in yourself"**: a Spanish box and an English box that save a card
  with no Worker call. It is open by default when the card builder isn't set up.

The list on the page uses the same filter as `ownUnit`, so it shows every
phrase he has added, including replies he kept from a drill.

## Checked

`tools/checks/setup.js` covers: a fresh profile lands on Setup; the three bad
code cases; a good code wrapped in message text with a line break in it fills
all four boxes, normalises region and address, and passes both checks; a
refused passcode names box 4 and a refused key names box 1; the microphone
step with a fake device; the banner goes away when all three steps are green;
"For Fin" round-trips; and a `#setup=` link fills the box and leaves the
address bar. All of it runs headless against a fake Azure synthesiser and a
stubbed Worker. **None of it has been tried on an iPhone**, and that includes
the clipboard Paste button, which asks for permission on iOS.

## v2: a slow Gemini is not a failed setup

The Worker checks the passcode before anything else, and `/health` then asks
Gemini for one word inside a 20-second budget. On the first real setup Gemini
timed out, the check went red, and the message ("The card builder said:
Gemini took too long…") looked like the address or passcode was wrong. Both
were right. Any 5xx from `/health` now counts as connected: the step goes
green and says the AI was slow just now. A 401, 403 or 404, or no answer at
all, still names the box to fix. Checked in `setup.js` against a stubbed 504.
