// Add phrases (the Quick tile): type what you want to say, get a card.

import { COURSE_LANGUAGE } from "./content.js";
import { library, settings, QUICK_DECK, ABOUT_DECK, WORDS_DECK } from "./store.js";
import { cardAssistant } from "./card-assistant.js";
import { autosize, esc, homeLink, sayAloud, state, toast, view } from "./core.js";
import { startPractice } from "./drill.js";
import { showPhrase } from "./phrases.js";

/* Add phrases — how Dad grows his course.

   Mum's Quick was "the phrase you need in the next thirty seconds". Dad's
   course starts small on purpose, so this tile is the way it grows: type what
   you want to be able to say — in English, or a half-remembered school-Spanish
   attempt — and it comes back as a proper card: corrected Spanish, the
   English, a pronunciation tip. It is saved as it arrives into QUICK_DECK,
   and unlike Mum's app those cards *are* on the Practice path, under "Your
   phrases" (see `ownUnit` in path.js), so adding one extends the course.

   "Don't keep it" is the one-tap undo. With no card builder set up, or if he
   would rather, "Type it in yourself" saves a card from his own two lines. */
export function renderQuick() {
  view.innerHTML = `
    <header class="home-head section-head">
      <div class="wordmark">Add phrases</div>
      ${homeLink()}
    </header>
    <p class="muted section-intro">Type something you'd like to be able to say. It comes back in Spanish
      and goes onto your Practice path, under <b>Your phrases</b>.</p>
    ${
      settings.hasAssistant
        ? `<div class="card">
             <label class="field"><span>What do you want to say? (English is fine)</span>
               <textarea id="quick-ask" lang="en-GB" rows="2"
                 placeholder="e.g. Is the sea bass for two people?"></textarea></label>
             <label class="field"><span>Where would you say it?</span>
               <input type="text" id="quick-where" lang="en-GB" autocomplete="off" value="${esc(state.quickWhere || "")}"></label>
             <button class="btn btn-primary" id="quick-go" style="width:100%">Make it Spanish</button>
             <div class="notice bad" id="quick-error" hidden></div>
           </div>`
        : `<div class="notice">Making the Spanish for you needs the <b>card builder</b>, which isn't set up yet.
             <button class="link" data-open-setup>Go to Setup</button> — or type the Spanish in yourself below.</div>`
    }
    <div id="quick-answer"></div>

    <details class="card" id="quick-manual" ${settings.hasAssistant ? "" : "open"}>
      <summary class="small"><b>Type it in yourself</b> — if you already know the Spanish</summary>
      <label class="field" style="margin-top:10px"><span>Spanish</span>
        <input type="text" id="quick-es" lang="es-ES" autocomplete="off" placeholder="¿Tienen mesa para dos?"></label>
      <label class="field"><span>English</span>
        <input type="text" id="quick-en" lang="en-GB" autocomplete="off" placeholder="Have you got a table for two?"></label>
      <button class="btn" id="quick-save" style="width:100%">Add it</button>
    </details>

    <div id="quick-recent"></div>`;

  document.getElementById("quick-go")?.addEventListener("click", ask);
  /* Where you are outlasts one question, so the place stays in its box after
     an answer and on `state` across a visit to the drill and back. It goes to
     the Worker as `situation`, which it reads alongside `ask`. */
  document.getElementById("quick-where")?.addEventListener("input", (event) => {
    state.quickWhere = event.target.value;
  });
  document.getElementById("quick-save").addEventListener("click", saveOwn);
  paintAnswer();
  paintRecent();

  /* Painted in place rather than through render(): a re-render here would
     throw away what you are looking at. */
  function paintAnswer() {
    const box = document.getElementById("quick-answer");
    /* Looked up again rather than trusted: the card can be deleted from its own
       phrase sheet while `state.quick` goes on holding the object it was. */
    const phrase = state.quick && library.phraseById(state.quick.id);
    if (!phrase) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = `
      <div class="card quick-card striped" style="--hue:var(--orange)">
        <p class="quick-phrase" lang="${esc(COURSE_LANGUAGE)}">${esc(phrase.text)}</p>
        <p class="quick-english">${esc(phrase.translation)}</p>
        <button class="btn btn-primary quick-listen" data-quick-say>Listen</button>
        ${phrase.focusNote ? `<div class="focus-note"><strong>Tip</strong><span>${esc(phrase.focusNote)}</span></div>` : ""}
        ${phrase.usageNote ? `<p class="small muted" style="margin:10px 0 0">${esc(phrase.usageNote)}</p>` : ""}
        <p class="small muted quick-kept">✓ Added to Practice, under <b>Your phrases</b>.</p>
        <div class="btn-row">
          <button class="btn" data-quick-drill>Practise it now</button>
          <button class="link btn-danger" data-quick-drop>Don't keep it</button>
        </div>
      </div>`;

    const say = box.querySelector("[data-quick-say]");
    say.addEventListener("click", () => sayAloud(say, phrase.text));
    box.querySelector("[data-quick-drill]").addEventListener("click", () => {
      const queue = added();
      const at = queue.findIndex((p) => p.id === phrase.id);
      state.quick = null;
      startPractice(at > 0 ? [...queue.slice(at), ...queue.slice(0, at)] : queue);
    });
    box.querySelector("[data-quick-drop]").addEventListener("click", async () => {
      if (!(await library.removePhrase(phrase.id))) return; // Said by the save that failed.
      state.quick = null;
      paintAnswer();
      paintRecent();
      toast("Thrown away.");
    });
  }

  /* Everything he has added that lands on the path — the same filter as
     `ownUnit` in path.js, so this list and "Your phrases" agree. */
  function added() {
    return library
      .ownPhrases()
      .filter((p) => p.text.trim() && p.deck !== ABOUT_DECK && p.deck !== WORDS_DECK);
  }

  function paintRecent() {
    const box = document.getElementById("quick-recent");
    const recent = added()
      .filter((p) => p.id !== state.quick?.id)
      .reverse();
    if (!recent.length) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = `
      <div class="section-label">Your phrases · ${recent.length}</div>
      <div class="rows rows-spaced">
        ${recent
          .map(
            (phrase) => `
              <div class="row striped" style="--hue:var(--orange)">
                <button class="row-open" data-quick-open="${esc(phrase.id)}">
                  <span class="row-main">
                    <span class="row-title">${esc(phrase.text)}</span>
                    <span class="row-sub">${esc(phrase.translation)}</span>
                  </span>
                  <span class="chev">›</span>
                </button>
              </div>`
          )
          .join("")}
      </div>`;
    box.querySelectorAll("[data-quick-open]").forEach((button) =>
      button.addEventListener("click", () => {
        const phrase = library.phraseById(button.dataset.quickOpen);
        if (phrase) showPhrase(phrase);
      })
    );
  }

  function saveOwn() {
    const es = document.getElementById("quick-es");
    const en = document.getElementById("quick-en");
    if (!es.value.trim()) {
      es.focus();
      toast("Type the Spanish first.");
      return;
    }
    state.quick = library.addPhrase({
      text: es.value.trim(),
      translation: en.value.trim(),
      deck: QUICK_DECK,
    });
    es.value = "";
    en.value = "";
    paintAnswer();
    paintRecent();
    document.getElementById("quick-answer").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function ask() {
    const field = document.getElementById("quick-ask");
    const line = field.value.trim();
    const where = (document.getElementById("quick-where")?.value || "").trim();
    const button = document.getElementById("quick-go");
    const errorBox = document.getElementById("quick-error");
    if (!line) {
      field.focus();
      return;
    }
    errorBox.hidden = true;
    button.disabled = true;
    button.innerHTML = `<span class="spinner"></span> Working it out…`;
    try {
      /* deck, languageCode and languageName are required by the Worker's
         validateDraft — leaving them off returns 400 "Choose a language and
         deck", which is how Mum's Quick once shipped broken. */
      const result = await cardAssistant.complete(
        {
          target: "",
          english: "",
          situation: where,
          ask: line,
          deck: QUICK_DECK,
          languageCode: COURSE_LANGUAGE,
          languageName: "Spanish (Spain)",
        },
        settings
      );
      if (state.section !== "quick") return;
      if (!result.text?.trim()) throw new Error("Nothing came back. Try asking again.");
      state.quick = library.addPhrase({
        text: result.text,
        translation: result.translation || line,
        deck: QUICK_DECK,
        situation: result.situation || where || null,
        usageNote: result.usageNote || null,
        focusNote: result.focusNote || null,
      });
      field.value = "";
      autosize(field);
      paintAnswer();
      paintRecent();
    } catch (error) {
      if (state.section !== "quick") return;
      errorBox.innerHTML = `${esc(error.message)}
        ${error.status === 401 || error.status === 403 || error.unreachable
          ? ` <button class="link" data-open-setup>Check Setup</button>` : ""}`;
      errorBox.hidden = false;
    } finally {
      if (state.section === "quick") {
        button.disabled = false;
        button.textContent = "Make it Spanish";
      }
    }
  }
}
