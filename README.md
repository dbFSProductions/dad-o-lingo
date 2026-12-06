# Dad-o-lingo 🦜

A small Spanish trainer made for one student: Dad.

Five-minute lessons for the trip: ordering in a fish restaurant (the
**lubina**), asking for a **Rioja**, buying at the market, and the question
words (*¿qué? ¿dónde? ¿cuándo? ¿cuánto?…*) that school Spanish leaves
half-remembered. And the bike: up through Collserola to Tibidabo, the bike
shop, the café stop, and telling people about Alpe d'Huez. You hear a native voice, record yourself saying it, and the
app shows how close you got.

It starts small on purpose. You add your own phrases as you go.

| On the home screen | What it's for |
|---|---|
| **Match** | A game: pair the Spanish with the English |
| **Practice** | The lessons, in order: Saludos, El restaurante, El mercado, **En bici**, and then **Your phrases** |
| **Words** | Question words, restaurant words and bike words, each with a silly picture to help you remember it |
| **Add phrases** | Type what you want to say, in English. You get it back in Spanish and it's added to Practice |
| **All Phrases** | Every phrase in the app, searchable |

---

## Setting it up (Dad, this bit is for you)

Fin will send you **two things**: a **web link**, and a **setup code** (a long
line starting `DAD1-`). Then do these steps **in this order**:

**1. Put it on your Home Screen**

- Open the link in **Safari**. It has to be Safari; Chrome won't work for this.
- Tap the **Share** button (the square with an arrow pointing up).
- Scroll down, tap **Add to Home Screen**, then **Add**.
- Close Safari and open **Dad-o-lingo** from your Home Screen. It opens on the
  Setup page.

> Do this first. The Home Screen app keeps its own settings, so a code
> you paste while you're still in Safari doesn't carry over.

**2. Paste the setup code**

- Copy the whole code from Fin's message. It's long, so make sure you get
  all of it.
- In the app, press and hold in the box, tap **Paste**, then tap **Use this
  code**.
- Two lines appear. Both should go green with a ✓.

**3. Allow the microphone**

- Tap **Test the microphone**, then **Allow** when the phone asks.

When all three steps are green, tap **Start the first lesson**.

### If something goes red

The red message tells you what's wrong and what to do. The common ones:

| It says | Do this |
|---|---|
| *doesn't look like a setup code* | You copied the wrong thing. Copy the line that starts `DAD1-` |
| *the code is incomplete / cut off* | Part of the code is missing. Copy all of it again |
| *speech key was refused* | Ask Fin for a new code |
| *passcode wasn't accepted* | Ask Fin for a new code |
| *you're offline* | Connect to Wi-Fi and tap the button again |
| *microphone is blocked* | Close the app completely. On the iPhone go to **Settings → Apps → Safari → Microphone** and choose **Ask**. Then open the app again and retry |

Still stuck? Take a screenshot of the Setup page and send it to Fin. You
can get back to Setup at any time with the **cog** (top right) → **Open
Setup**. Until setup is finished, a red **Finish setting up** bar on the home
screen also takes you there.

---

## Using it

- **One lesson a day.** Practice → tap a circle. Listen, then hold the big
  button and say it. The number is the **whole phrase**, built from every
  sound Azure heard; 90 is really good, 75 is understandable. A tune unlike
  the model's costs a few points. Your weakest word is named underneath with
  a button to hear it on its own.
- **Nothing is locked.** Jump straight to *El restaurante* if you're going out
  tonight.
- **Adding phrases.** Tap **Add phrases** and type what you'd like to say, e.g.
  *"is the sea bass for two people?"*. You get the Spanish, a tip on saying
  it, and a Listen button. It goes onto the Practice path under **Your
  phrases**. Don't want it? Tap **Don't keep it**. If you already know the
  Spanish, open **Type it in yourself**.
- **Level 2.** Once you've said a card well four times, it shows you only the
  English and you have to remember the Spanish. **Show me** is there if you're
  stuck.
- **Words** each come with a *sounds like* and a daft picture. *¿Cuándo?* is a
  baker shouting at dough *"when will you RISE?"*. Silly pictures stick.
  Tap **Edit** on any card to write your own.
- **Settings → Export** saves a backup of your progress now and then.

---

## For Fin

### Making Dad's setup code

The code bundles four things: the Azure speech key, the region, the card
builder (Worker) address, and the shared passcode. To make one:

1. Open the deployed app in a browser on your own computer or phone.
2. Go to **Setup → No code? Type the four things in one by one**, fill in the
   four boxes and tap **Save and check**. That also proves the keys work.
3. Tap **For Fin: copy these as a setup code**. Send that code to Dad by
   message, along with the link.

The code is base64, not encryption. It is as secret as the keys inside it, so
don't post it anywhere public. A link of the form
`https://…/dad-o-lingo/#setup=DAD1-…` also works: the code goes in the URL
fragment, which never reaches a server, and it is wiped from the address
bar once read. But the Home Screen app won't see a link opened in Safari, so
pasting the code is the dependable route.

### Deploying

GitHub Pages, from the `main` branch, `/docs` folder: **Settings → Pages →
Build and deployment → Deploy from a branch → `main` / `/docs` → Save**. The
app is then at `https://dbfsproductions.github.io/dad-o-lingo/`.

It uses the same Worker as Mum-o-lingo (in `listen-record-learn`). That Worker
already allows the `dbfsproductions.github.io` origin, so it needs no change.

This is a fork of [Mum-o-lingo](https://github.com/dbFSProductions/mum-o-lingo).
Its storage is prefixed `dadolingo`, so it never shares data with Mum's app on
the same phone. See `CLAUDE.md` for the working notes.

Run it locally:

```bash
cd docs && python3 -m http.server 8765
```
