# Dad-o-lingo — working notes

A personal Spanish (es-ES) pronunciation trainer for one specific learner,
Dad, who did Spanish at school: five-minute lessons, Duolingo-flavoured UI,
real pronunciation scoring. Forked from Mum-o-lingo at its v30 with a smaller
course, a Setup page, and Quick turned into "Add phrases". Most notes in
`notes/` were written for Mum-o-lingo and still describe the machinery;
`notes/setup.md` is this fork's own.

`README.md` is for the people using it. This file is for whoever works on it.
It is deliberately short: the rules, the map, and an index. The reasoning
behind every feature is in `notes/` — read the relevant file before changing
that feature.

---

## Rules

1. **The phone runs the GitHub Pages build of `main` and nothing else.**
   Deployment is Pages from `main`/`docs`. Work goes in through a pull request
   (use `.github/pull_request_template.md`); until it is on `main` nobody can
   try it.
2. **Bump both version strings on any change under `docs/`**: `VERSION` in
   `docs/js/version.js` (`vNN`) and in `docs/sw.js` (`dadolingo-vNN`) — and
   the `--css-version` marker at the end of `docs/app.css` (`stale-css`
   check fails if it lags). Read
   `main`'s values when you merge and bump past them. A change that ships
   nothing to the phone (this file, `notes/`, `tools/`) needs no bump.
3. **Say the two version numbers** in the pull request and again when you
   report the work done — `js/version.js` first, then `sw.js`'s. Settings →
   *Version* (Running / Installed) is checked against them.
4. **A new file under `docs/js/` must be added to `SHELL` in `docs/sw.js`**,
   or the app breaks offline.
5. **Don't undo the service worker's two guards**: precaching with
   `cache: "reload"`, and network-first navigations. `notes/project.md`.
6. **`docs/js/content.js` is hand-written here** — no generator. **Phrase ids
   are stable** and referenced by saved attempts: never renumber, append
   (array position is what displays). `notes/content.md`.
7. **There is no Worker in this repo.** Every AI call goes to the Worker in
   `dbFSProductions/listen-record-learn`, shared by three apps. It validates
   what it is sent: anything calling `/complete-card` sends `deck`,
   `languageCode` and `languageName`; anything built for `chatContext` needs
   `language` and `deck`. A feature that needs a new endpoint needs a change
   and a deploy over there first.
8. **No build step, no `package.json`, no dependencies in the repo.** Vanilla
   ES modules loaded by the browser. Tooling (Playwright, acorn, ESLint) is
   installed outside it.
9. **Never commit a key.** The Azure key and the assistant passcode live only
   in localStorage. Anything touching Azure or the Worker is tested against
   fakes — say so plainly when reporting.
10. **The three sister apps share one browser origin** (`github.io` paths, not
    subdomains). The `STORE` keys, `DB_NAME`, the cache name in `sw.js` and
    the two cache-prefix reads in the version panel (`settings.js`) are all
    prefixed `dadolingo`; never read or write another prefix.
11. **Run the checks before merging**: `tools/checks/run.sh`. Add to them when
    you add a feature.
12. **Report honestly.** "Passes headless against a fake" is not "works on the
    phone". Name what was not tried.

---

## The map

```
docs/                 The PWA. GitHub Pages serves this folder from main.
  index.html          The shell. All UI is rendered from JS into #view.
  app.css             The one stylesheet. Palette shared with the sister apps.
  sw.js               Service worker: precache list (SHELL) and VERSION.
  js/                 See the table below.
  vendor/             Azure Speech SDK, fonts. Vendored on purpose.
tools/checks/         Headless checks (Playwright). run.sh runs them all.
tools/split-app/      The script and config that split app.js at v29.
notes/                Why things are the way they are. Indexed below.
```

### `docs/js/`

`app.js` was one 4,600-line file until v28. It is now the entry point and one
module per page. Older notes that say "in app.js" mean one of these.

| file | what is in it |
|---|---|
| `app.js` | Entry point. Boot (loads every store), `render()` — the dispatcher that picks a page from `state` — `goHome()`, and the one delegated click listener on `#view`. |
| `core.js` | Shared by everything: `view`, `state`, `player`, `esc`, `toast`, sheets, `armDelete`, `sayAloud`, `noVoice`, `starButton`, `homeLink`, `stopEverything`, `normaliseSentence`, `PASS_GREAT` / `PASS_OK`, the icons and the parrot. **Imports no page module.** |
| `path.js` | The home tiles and the path: `renderPath(section)`, `TILE_UNITS`, `PRACTICE`, `SECTION_TITLES`, the generated units (Lo tuyo, Sobre mí, Your words), `pathUnits` / `unitsFor` / `allUnits`, `findLesson`. |
| `match.js` | Match, the pairs game (ported from Deb-o-lingo, without her prizes). |
| `build.js` | Build, the sentence game (ported from Mum-o-lingo at v14): frames from `FRAMES` in `content.js` filled with Palabras nouns, and *Now say it* (from Xerra) under a built line. |
| `drill.js` | `startLesson`, `startPractice`, `loadPhrase`, `renderDrill`, level two, the past-tense gate, recording, the banner, `deletePhrase`, `renderComplete`. |
| `score.js` | After an attempt: the comparison, the score card, the waveform and pitch canvases. |
| `ask.js` | `cardChatPanel` (the ask box in the drill, the sheet and the Add review), `chatContext`, the kept notes. |
| `replies.js` | "What might they say back?": showing, fetching and keeping replies. |
| `pictures.js` | Keyword mnemonics: the picture block, the gender cue and field, drawings, the picture prompts, Imagine it again. |
| `add.js` | Add a word (`renderAddWord`) and Add a card (`renderAdd`). |
| `quick.js` | Add phrases (the "quick" section): the ask box, typing one in by hand, the list of his phrases. |
| `setup.js` | Setup: the three steps, the `DAD1-` setup code, every check and its fix-it message. The keys are entered here and nowhere else. |
| `phrases.js` | All Phrases, the phrase sheet (`showPhrase`), the editor (`editPhrase`) and its AI rebuild. |
| `settings.js` | Settings, the version panel, the storage line. |
| `store.js` | All persisted data and its rules: `library`, `settings`, `progress`, `aboutMe`, `attemptScore`, `ASPECTS`, `genderOf`, `matchTally`, IndexedDB. |
| `speech.js` | Azure synthesis and scoring, the browser-voice fallback. Same behaviour in all three apps. |
| `audio.js` | Recorder, Player, the speech detector, waveform and pitch analysis. **Verbatim copy in all three apps.** |
| `card-assistant.js` | The client for every Worker endpoint. |
| `content.js` | `COURSE` (units → lessons → phrases) and Build's `FRAMES`. Hand-written, and the one file that is wholly this app's own. |
| `version.js` | `VERSION`. |

To find where something lives: `grep -n "function name" docs/js/*.js`.

---

## How the app is put together

- **One render loop.** `state` (in `core.js`) says where you are; `render()`
  (in `app.js`) reads it and calls one `renderX()`, which replaces
  `view.innerHTML` and wires its own listeners. To navigate: set `state`,
  call `render()`.
- **`state.tab`** is `learn`, `add`, `add-word`, `match`, `build` or `settings` (there is no
  tab bar; the name is historical). Inside `learn`, **`state.stage`** is
  `path`, `drill` or `complete`, and **`state.section`** is which
  tile you are behind: `null` for home, `practice`, `words`, `past`,
  `phrases`, `quick`. `state.lesson` is the queue being drilled.
- **Tiles are a filter over one path renderer.** `renderPath(section)` draws
  home, Practice, Words and The Past; there is deliberately no second renderer.
- **Course content is code; what Mum does to it is data beside it**, keyed by
  phrase id: her own cards, overrides (a diff of edited fields), favourites,
  attempts, progress, notes, replies, the interview. Read a
  phrase through `library.decorate()` or her edit is invisible.
- **Cards made by features are ordinary cards** carrying a deck name
  (`ABOUT_DECK`, `QUICK_DECK`, `WORDS_DECK`). No flags, no special kinds.
- **Storage** is `localStorage` (`mumolingo.*`) and IndexedDB for blobs
  (recordings, cached model audio, drawings). Export / import in Settings is
  the only backup: if you add a store, add it to both.

---

## Things that have already bitten — check these first

- **`hidden` loses to `display`.** An element whose CSS sets `display: flex`
  needs its own `[hidden] { display: none }` rule (the `.sheet` trap).
- **Never add a listener to `view` inside a render function.** `view` is never
  replaced, so it multiplies. Listeners go on elements the render just made,
  or in the one delegated listener in `app.js`.
- **The lesson queue holds decorated copies, not ids.** After
  `library.setReplies` / `keepNote` the caller assigns the result back onto
  the copy it holds; `setPicture` and `deletePhrase` reach the queue for the
  same reason.
- **Do not call `render()` to update something small in the drill.** It takes
  the attempt and the chat off the screen. Repaint the one element.
- **A value another module must change goes on `state`.** An imported `let` is
  read-only; that is why the recorder is `state.recorder`.
- **`core.js` must not import a page module.** Page modules import each other
  and `app.js` freely (cycles are fine for functions called later), but a
  top-level `const` that needs another page module's `const` at load time
  throws "Cannot access before initialization". The smoke check catches it.
- **A field missing from `EDITABLE` in `store.js` is dropped on save without a
  word** when a course card is edited.
- **"Did the user write this?" cannot be answered by "is it non-empty"** on a
  field the app also writes to. Remember what the app wrote and compare.
- **Stale service worker.** "My change didn't apply" is nearly always this:
  both version strings bumped? The checks run with the worker blocked.
- **Anything added to the drill card must pick a side of the gate.** While a
  question stands (level two, the shape gate) nothing that gives
  the answer may show — Listen, the tip, notes, replies, the ask box.
- **iOS only.** Chromium is where the checks run, not where the app lives.
  Safari has no `SpeechRecognition`, may accept a browser-voice utterance and
  never say it, and may not encode WebP.
- **A DOM assertion proves a control exists; a screenshot proves it can be
  found; only exercising it proves it does anything.** Stub the Worker with
  `page.route` and press the button.

---

## Design decisions to keep

Each has a full argument in `notes/`. Do not reverse one without reading it.

- **The score is the whole phrase** (`attemptScore`): each word the mean of
  its *sounds*, the phrase the mean of its words (an omission is zero), and
  a melody under 60 takes a little off — it never adds. From Deb-o-lingo's
  v76–v77: the weakest word disheartened, and Azure's word scores let an
  English accent through. Xerra keeps the weakest word. `notes/drill.md`.
- **Nothing is locked.** Ticks and the streak record; they never gate.
- **Level two is read off the attempts** (four good goes), and nothing
  demotes.
- **The answer is withheld until you commit**: the Spanish at level two, the
  sentence behind the shape gate.
- **The course is built round one fortnight** — the Christmas trip — and the
  El pasado sentences are Mum's own past, not Deb's.
- **Big Worker outputs get their own endpoint.** `/complete-card` stays small
  and fast; replies, the interview, the batch of cards and the drawing are
  separate calls that can fail separately.
- **Nothing is drawn unasked.** Imagining the scene is the method.
- **Port the machinery between the forks, never the scenes or focusNotes** —
  they are aimed at one mouth and one life.
- **Check audio changes numerically**, on clips with a speech-like crest
  factor, never by recording in a quiet room. `notes/audio.md`.

---

## Running and checking

```bash
cd docs && python3 -m http.server 8765 --bind 127.0.0.1   # http://127.0.0.1:8765
tools/checks/run.sh            # every headless check; serves docs/ itself
tools/checks/run.sh smoke      # one of them
```

`tools/checks/` needs Playwright installed globally (it is not a repo
dependency); `run.sh` sets `NODE_PATH` to the global npm root.

- `smoke.js` walks every page — a lesson with a recording scored by a fake
  Azure, Words and Add a word, the shape gate behind The Past,
  Quick, All Phrases and the editor, Add a card, Settings —
  and fails on any console error.
- `match.js` plays Match: Read and Listen, the pair sizes, the tallies, the
  strip — against a fake Azure that writes down what it was asked to say. Run it after every change: a missing import
  shows up here.
- `pitch-quiet.js`: a quiet take still draws the blue intonation line
  (a fake microphone playing a synthetic phrase).
- `phrase-score.js`: the phrase score's sums, the melody on synthetic
  tunes, and two goes in the drill with a synthetic model clip.
- `score-accents.js`: the score against real takes of eight phrases said
  three ways (best effort, guiri, impression), kept in `fixtures/`.
- `word-say.js`: the hear-one-word buttons, pressed.
- `eleven-voices.js`: the ElevenLabs voices in Settings, the drill asking
  the Worker as family, and Azure standing in when it can't.
- `stale-css.js`: an old stylesheet served first is replaced; the three
  version strings agree.
- `review-fixes.js`: the fixes from Xerra's reviews — the mic on a second
  tap, restore against the real storage quota, a refused save, the restore
  sheet, the cache filter, the download skipping ElevenLabs.
- `codex-review.js`: Codex's review of that port — a backup names its app and
  a sister app's is refused, a take finished after Skip stays with its card,
  and the offline download never reaches ElevenLabs as its rest runs out.
- `history-limit.js`: five goes a phrase, with the same level as
  the whole history gives; a full phone rescued; refused deletes and restores.
- `leftover-audio.js`: a recording no go points at goes after thirty days, and
  not if its go comes back first.
- `take-order.js`: an older take finishing late leaves the newer on screen.
- `ui-refresh.js`: dark-mode lettering measured, the festive look starting and
  ending with the app left open, its ribbon, and nothing scrolling sideways.
- `drill-fixes.js`: the bugs from Xerra's December 2026 review that were here
  too — the Record button mid-take, silent goes, a full phone, sound after
  leaving a page, an English-only word.
- `build.js`: every sentence the frames make (`BUILD_PRINT=1` prints them),
  every hint, a whole round, the tally and the square on home.
- `build-say.js`: Build's *Now say it* — record, Yours, the score and the
  chips, nothing filed.
- `lib.js` has the helpers: `open()` (a fresh phone-sized page, service worker
  blocked, settings seeded under `mumolingo.settings`), `stubWorker()` (answer
  the card assistant), `fakeAzure` (a stand-in Speech SDK), `toneWav()`,
  `tally()`.

**When you add or change a feature, add a check for it** as
`tools/checks/<feature>.js`. What older features were asserted on is in prose
in `notes/checks-history.md`; turn the relevant list into a script when you
next touch that feature.

A static check worth running after moving code between modules (ESLint
installed outside the repo): the `no-undef` rule over `docs/js` must report
nothing.

---

## The sister apps

`dbFSProductions/listen-record-learn` (Xerra, Catalan) came first and holds
the shared Worker; `deb-o-lingo` forked it; this app forked that. `audio.js`
is the same file in all three, `speech.js` the same behaviour, the palette the
same values. Xerra was split into modules at its v130, Deb-o-lingo at its v62
and this app at v29; the module lists differ because the pages do. `notes/project.md` has the lineage
and the deliberate divergences.

---

## Notes index

Read the file before changing the feature. Each is the history and reasoning
as it was written at the time, newest additions at the end.

| file | read it before touching |
|---|---|
| `notes/project.md` | Lineage, the shared origin and what a fork must rename, the two version strings, what is not built, where the forks differ. |
| `notes/home-and-navigation.md` | The header, the six tiles, the path, sections, list colours, page heads. |
| `notes/content.md` | `COURSE`: the trip it is built round, ids, lesson size, focusNotes. |
| `notes/data-and-editing.md` | The stores, overrides, `decorate()`, deleting, the editor and its AI rebuild. |
| `notes/drill.md` | The drill card, the ask panel and kept notes, the phrase score and its melody, level two. |
| `notes/grammar.md` | El pasado: the dot-or-line gate, its colours, its sentences. |
| `notes/vocab-pictures.md` | Palabras, Add a word, keyword pictures, drawings, gender, Imagine it again. |
| `notes/replies-and-add.md` | Replies, the composer, the Add review. |
| `notes/quick.md` | Quick, and what `/complete-card` must be sent. |
| `notes/setup.md` | **Dad-o-lingo's own:** Setup, the setup code, and Add phrases. |
| `notes/about-me.md` | Sobre mí: the interview and its cards. |
| `notes/audio.md` | Listen's silent failures, the trim, playback levelling, crest factor. |
| `notes/checks-history.md` | What each feature was asserted on when it shipped. |

**Keep this file short.** When you finish a piece of work, add the reasoning
to the end of the right `notes/` file and, only if a rule, the map or the
state below changed, update this one.

---

## State

- **v19 / `dadolingo-v19`** — `js/version.js` first, `sw.js` second.
- Home: a red "Finish setting up" bar until Setup is done, the Match strip,
  then five tiles: Practice, Words, Build, Add phrases, and All Phrases
  across the last row; the streak and the cog. The Past has no tile (its code is still here, unreachable); Sobre mí was
  removed at v15.
- The course: Saludos (2 lessons), El restaurante (4), El mercado (3), En bici
  (4) behind Practice, then "Your phrases" — everything Dad adds. Palabras (5
  lessons: question words ×2, restaurant words ×2, bike words) behind Words.
  No cava, no El pasado.
- A fresh install opens on Setup. `notes/setup.md`.
- Default voice is Álvaro (male), since Dad is copying it.
- v4: the blue intonation line draws on quiet takes — the pitch
  tracker's loudness gate is relative to the clip, not fixed. From Xerra's
  v152. `notes/audio.md`.
- v5: the score is the whole phrase — each word by its sounds, a melody
  under 60 costing a little; the weakest word can be heard on its own. From
  Deb-o-lingo's v76–v77. `notes/drill.md`.
- v7: five ElevenLabs voices (Monserrat, Alfonso, Borja, Amparo,
  Immaculada) after Elvira and Álvaro, spoken by the Worker on the family
  key (`account: "family"`); Azure of the same gender stands in whenever
  they can't. Settings' voice card has *Hear it*. From Mum-o-lingo's v35.
  `notes/audio.md`.
- v8: *Mix them up* (on by default) — each phrase its own voice of the
  seven, picked by its text (`voiceFor`); Hear it says a sentence. From
  Mum-o-lingo's v36. `notes/audio.md`.
- v9: a stylesheet from another version is fetched again at start-up
  (`--css-version` in app.css). From Mum-o-lingo's v34. `notes/project.md`.
- v10: Match opens on Listen; a phone that had saved Read is moved once
  (`matchListenSet`). From Mum-o-lingo's v37. `notes/home-and-navigation.md`.
- v11: from Xerra's code reviews (its v181–v182) — a second tap on Record no
  longer leaves the mic open; a backup is checked whole, Settings shows what
  a restore replaces, and one that fails part way is rolled back; a refused
  save is toasted; the service worker clears only `dadolingo-*` caches;
  Download all lesson audio skips the ElevenLabs voices. `notes/project.md`.
- v12: Codex's review of v11 — a backup says which app wrote it, and
  a sister app's (or fin·o·lingo's) is refused; an untagged one is accepted
  with a warning on the sheet. A take finished after Skip is filed and
  scored against its own card; Download all lesson audio is Azure-only
  (`azureClip`), whatever the ElevenLabs rest is doing. `notes/project.md`.
- v13: a take that finishes after a newer take has started is filed
  and scored but never replaces the newer one on screen (`takeSeq`).
  `notes/project.md`.
- v14: Build, the sentence game, from Mum-o-lingo — eight frames of Dad's
  own over his restaurant and bike nouns, a pink square third on home — with
  Xerra's *Now say it* under a built line: Listen, the mic and Yours, scored
  the whole-phrase way with a chip per word that says it, never filed.
  `sayAloud`'s latest call wins, as in Mum's. `notes/home-and-navigation.md`.
- v15: Sobre mí's code removed (`about.js`, its route, `interview` /
  `aboutCards`); it had no tile. The `aboutMe` store stays in the backup.
  `notes/about-me.md`.
- v16: Warm Mediterranean & Tactile UI refresh (Plus Jakarta Sans + Fraunces
  vendored fonts, elevated cards) plus auto-expiring seasonal festive overlay
  (Dec 15 – Jan 11: Navidad / Año Nuevo / Reyes, Perico's golden Three Kings
  crown, `?festive=0 | xmas | newyear | kings` preview switches).
- v17: bugs shared with Xerra (its v189) — the Record button follows the
  recorder, a go Azure heard nothing in no longer counts (`scoringFailed`),
  sound asked for on a page you have left is dropped (`soundTicket`).
  `notes/drill.md`.
- v18: the newest five goes of each phrase are kept, older ones folded into
  `library.past` so levels don't change; a delete or a
  restore the phone refuses changes nothing (backup format 2). From Xerra's
  v190. `notes/project.md`.
- v19: recordings no go has pointed at for thirty days are deleted
  (`library.sweepRecordings`). From Xerra's v191. `notes/project.md`.
