# Design rules for mangostudio.ai

Read this before changing anything visual. The direction is fixed. Change one section at a time, never the whole look.

**Reference:** jtsolutions.ai for structure and level (photograph first, short page, sober). Take the principle, never the layout. Never use a client's website as a design reference.

**Fixed**
- The homepage opens on four full-screen slides (`.vh`): Sichtbarkeit, Automatisierung, Software nach Maß, KI-Sicherheit. Jesu agreed this structure: never replace it. References and new ideas may only make it more beautiful.
- "Ich führe ..." stays: a picture of the trade and three things we would build.
- One client at a time, large: the finished website on the client's own colour (`.cst`). Never a logo on a photograph.
- Homepage at most about 8,000 px tall on a 1440 px screen. To add a section, remove one.
- Headings: Geist 500, up to 50 px, homepage first screen up to 78 px. No giant numbers.
- White, ink #111113, grey #F3F3F3. Orange #FF582D only for the main button and small details. One warm light per page, in the closing block only. No orange panels.
- Every screen needs a picture or a clear task. No empty white screens.

- "Wenn Kunden fragen, sollten Sie die Antwort sein" with the answer card stays on the homepage. It is why Mango exists (Be the answer). The card is drawn by us, names no company and follows the trade picker.
- First screen: "Die KI-Agentur, die Ihnen Kunden bringt und Arbeit abnimmt". Visibility is always the first slide and the first tab, because it is our core.
- "Was wir für Sie bauen" is a showcase: visibility, website, radar, reception. Client stories with a finished website open with that website on screen (`work` in stories.js), captured from the public page, never from a preview.
- Pictures and panels have three round corners and one sharp corner, bottom left (Brand Book p. 69).
- Reviews live in src/data/reviews.js, word for word. English ones are marked as translated.
- Service pages open with "Auf einen Blick" (price, time, what the client owns). Do not cut their text: they are the pages ChatGPT quotes most.
- One dark section plus the photo band, everything else light.

**What the research decided (884 answers in October, 20 questions in 10 trades and 296 keywords in December)**
- Page titles carry the words people search: Webdesign-Agentur, SEO- und GEO-Agentur, Google-Ads-Agentur, KI-Agentur, Website erstellen lassen, Praxismarketing.
- The first sentence of a page says plainly what it is.
- Every trade page has its own "Was entscheidet, wen ChatGPT nennt" (field `named` in content/industries.json). Never the same three points twice.
- Prices are open. No page promises a recommendation by ChatGPT.
- Every doubt a buyer has is answered on /fragen.
- The findings appear as advice. No study, test dates, question lists or competitor names on sales pages.

**Never**
- Founders on the homepage. Measurement dates or method notes on the homepage. Oddies Marine.
- Desk-with-laptop stock photos in a first screen.

**Before publishing:** open the page as a visitor at 1440 px and 390 px and ask three things. Do I know in five seconds what this company does? Is there a picture? Would a business owner book a call?

## Stage and motion (23 Dec 2026)
- Header: a floating white island (`.isl`) that grows downwards into the menu. The picture at the right follows the pointer. The orange button stands beside it on every page.
- Reviews: one large voice in the middle, the next ones at both sides (`.rvc`), on the light grey panel.
- Motion lives in `public/js/motion.js` and `stage.css`: words come into focus, the active slide moves slowly and its work card builds up line by line, photos open when they come into view. One idea per section, no fade-up on everything, and nothing moves for visitors who ask for less motion. All text is in the HTML without JavaScript.
- New blocks use the prefixes `mrn-`, `nvp-`, `isl-`, `rvc-`. Check a new prefix against the old CSS first, short names collide.
- Service and trade pages: "Was wir bauen" is always the bento (`Bento.astro`), one small product scene per item (`src/data/minis.js`, add an entry for every new title). Then the calculator (`Calc.astro`, the visitor's own figures, never a promise), then Peer with the date (`Ask.astro`, update the date only when the page changed).
- The check page shows an example result. Über uns opens with one very large sentence, the moving line of services and pictures from our clients' worlds.

## Moving stage (23 Dec 2026, Jesu's feedback plus an outside critique)
- "People must see things happen." The stage (`Live.astro`, `Stage.astro`, `src/data/live.js`, `live.css`) shows a photograph and a working product scene. Homepage: one per trade, estate agents first. Every service and trade page opens with its own three scenes. New page, new entry in live.js.
- The hero has no card. Only the four slides.
- "Wenn Kunden fragen" is a photo of a hand with a phone; the answer runs on its screen. A typed company name and the chosen trade carry through all scenes, the search and the booking window (sessionStorage, this visit only).
- No growth charts anywhere. Numbers from Search Console are a sentence in the client story.
- Booking opens at once (`Book.astro`, `book.js`), no Calendly on the page. It is a request, Peer confirms.
- Logos: `Logos.astro`, height per logo. Favicon: MS in the letters of the wordmark.
- Founders only as small round portraits. No roof building site, no calculator photos, no landscapes beside quotes, no sentences in quotation marks that nobody said.

## Pages for one search (src/data/landing.js, src/pages/[seite].astro)
One page per thing buyers type, each with its own answer, table, prices, questions and proof. Never clone a page by swapping a city or trade. Region pages only where Mango has its base or a client. `offerFor` decides which page an article sells, `tradeFor` which trade it links to.


## Working demos (Dec 2026)

The homepage and six trade pages show programs the visitor can use, not pictures of cards: `src/components/Demo.astro`, `src/data/demos.js`, `public/js/demo.js`, `src/styles/demo.css`.

- Each demo shows one thing companies in the USA already use and German owners rarely know. An obvious idea (a chat bubble, a page mock-up) is not a demo.
- The visitor does something and the picture answers. It plays once by itself, then belongs to the visitor.
- Names, prices and companies in the demos are examples and never a client's data. Prices say so on screen.
- With reduced motion every demo shows its finished state.
- "Wenn Kunden ChatGPT fragen": four switches rewrite the answer. No grey bars standing in for content, anywhere.

## The 3D town and the 13 demos (23 December 2026)
- `src/scripts/town.js` draws the paper town of the Auftrags-Radar with three.js, loaded only when it is near the screen. `src/components/Radar.astro` holds it.
- Demos live in `Demo.astro` + `demo.js` (first six) and `DemoMore.astro` + `demo-more.js` (the newer ones). All people, firms and prices in them are invented examples, never client or lead names.
- Each demo has its own page under `/demos/<slug>`, written in `src/data/demo-pages.js` with title, description, question with a direct answer, steps, scope, price and FAQ. A new demo needs an entry there, a tab on the homepage if it fits, and a picture `public/m/shot-<key>.webp`.
- The visitor's company name goes into every element with `data-firm`; any input with `data-firm-in` sets it. It stays in the browser tab only.
- Every H1 on a trade page names the trade and the service people search for.

## Photographs and plain words (24 December 2026)
- Homepage order: hero, logos, what we do in three sentences, the visitor's trade, clients, ChatGPT answer, radar, reviews, three steps with prices, questions, booking form beside a photograph.
- `public/m/szene-*.webp` are twelve photographs of people at work, made in one style: German magazine reportage, daylight, nobody looks at the camera, one half of the picture calm so a white card can sit there. New scenes follow the same prompt.
- White cards sit on photographs (`.trd-c`, `.phx-c`, `.fin2-c`). No small toy screens inside photographs, no drawn maps or floor plans.
- `Finanz.astro` is the redrawn Sammatz finance dashboard with example figures, never the client's own.
- `/vorlagen` holds free texts, `src/data/vorlagen.js`. Our own ChatGPT test is `/wissen/studie-wen-chatgpt-empfiehlt`; no business from the test is named.
- Date shown on pages: `src/data/updated.js`.

## 24 December 2026, second pass
- No AI people in large pictures. People come from Unsplash (`bild-*.webp`) or are ourselves. Peer's own photo stands beside the booking form.
- Demos are programs, not photographs: one window, tables, a conversation on the right (`.dsk` in `pro.css`). Every demo on the homepage says who it is for, what it does and how to try it.
- One small corner (12px), cool grey instead of cream, orange only for the action. Photograph beside the words, never under a card.
- Never write how many Google reviews we have, only "4,9 von 5 auf Google".


## Sixth pass, 24 December 2026 (`src/styles/detail.css`, loaded last; wins over everything below)
- Phones: `Phone.astro` only. Thin bezel, titanium edge, small Island, status bar, home line. Never draw another phone frame.
- The three AI answers are screenshots of ChatGPT and Gemini that answered with the invented businesses of the story (ki-dach, ki-makler, ki-praxis, each also as -en). They are called examples in the text. Screenshots that name clients belong on the client's story page.
- One object per card, zoomed in and cut by the edge. The marked sentence (#FFD9CB) is what the AI picks up.
- Interfaces: icon on every field, small coloured tags (rust = topic, green = good), initials in coloured circles, checkboxes, one photo. Selected = white with an outline, never a black box with letters. Chat: the AI in pale rust, the person in white.
- Clients: the result as a sentence ("24-mal so oft"), the numbers below it. No "example figures" label: the dashboard (`Finanz.astro`) belongs to an invented farm instead.
- Logos on a one slow line (`.lgz`), no boxes, no table look (`Logos.astro`). Stories for all ten trades: `weg.js` (three, also on the homepage) and `weg-mehr.js` (seven, three pictures each).
- Icon: `icon-ms.svg` and its PNGs, "Ms" in white on ink.

## Fourth pass, 24 December 2026: the look of our current documents (valid now, replaces the third pass)
- Source: the latest offers, analyses and call decks, not the Brand Book. White or Paper pages, Ink type, very little Rust and Ember.
- Colours: Ink #121212, White, Paper #F5F3EF, Rust #A8380B (italics, small labels on light), Ember #FF582D (buttons, one bar), Line #E3DFD8, Graphite #5F5D5A. No large orange or peach areas.
- Type: Inter Tight (600 headlines, 400 text), Instrument Serif italic for a whole phrase of the headline, JetBrains Mono only for small labels and times. `scripts/satz.mjs` widens single italic words to phrases after the build; add new headlines there (English: content/satz-en.json).
- Black appears once per page as a block with one quiet light in a corner (`.glw`), plus the evening call in the story.
- An AI answer is always an untouched screenshot of ChatGPT, Google or Gemini, taken signed out, in a phone (`Phone.astro`). Never a drawn chat. Google wears a Christmas logo in the current one: take it again in January.
- Pictures of programs look like a program someone uses: window, sidebar, dates, times, names that match across the steps. Sizes in em so that they scale with their stage (`WegBild.astro`, `neu.css`).
- Glass only on what floats over the page: the menu bar and the small notices. Never behind long text, never on cards.
- Every section shows an object (window, phone, sheet, card with a big number). A section of text columns only is unfinished. Same object, same names and times across a page.
- Centred headline, then one stage or a grid of 24px cards on Paper. Results are set as "42 *auf* 1.017" with one sentence of context, never as a chart.
- Language selector DE/EN sits in the menu on every width; `scripts/en.mjs` sets its links and hreflang.
- Demo pictures (`public/m/shot-*.webp`) are taken from the demos and must be taken again when the look changes.

## The brand is back (24 December, third pass, `src/styles/marke.css`, `src/components/Weg.astro`)
- One story: "Sind Sie die Antwort?" The homepage follows one question. Hero, are you the answer (switches and the light), what happens after your name came up (one enquiry, five moments, three trades), clients, try it in your trade, one voice, prices, questions, "Seien Sie die Antwort".
- Every headline is a question a business owner has, or its answer. No drawer labels ("So helfen wir Ihnen", "Das sagen unsere Kunden").
- The Glow (`.glw`) is light coming up when a company becomes the answer. Never the same place twice, never under running text: text sits on a white card.
- Answer card `.acd`, the company name marked in Sunlight (`mark`), the answer word `.aw` only for the word Antwort/answer.
- The Mango corner everywhere: three soft corners, one sharp at the bottom left (`--mc`, `--mb` for buttons).
- Paper (#F5F3EF) instead of cool grey. No black boxes with letters. No stock couple in closing blocks (`Cta.astro` is the Glow).
- One very large headline per section (`.big`), the rest quiet. Client work: one large, two beside each other.
- Demos look like the owner's own software: a list, a document, a phone. No illustrations.
- Changed German texts need a line in tools/en/4.txt and content/en.json.

## After the outside review (24 December 2026)
- Order on the homepage: question, what AI reads, free check, clients, story of one enquiry, demos.
- Say "a handful of businesses", never "one name": our own study shows several names per answer.
- The AI on the phone always says first that it is a digital assistant.
- One contact field for WhatsApp or email (`check-form.js`, `book.js`; the worker gets "per E-Mail" as number).
- Client websites stand on paper, not on client colours. Main button is always ember.
- English: words from CSS sit under `:lang(en)` in detail.css, script words in tools/en/js2.txt, preview pictures are `shot-*-en.webp`.
- Example call: `Anhoeren.astro` plays `anruf-makler(-en).mp3` (Google AI Studio, voices Fola and Jori, free). Seconds in `data-at` belong to the recording; change both together.
- Custom software and CRM start at 1.900 €, depending on the software.

## Dark mode (24 December 2026)
The site follows the visitor's device: light by day, dark by night. Safari 27.3 darkens sites without their own dark look, so we have our own.
- `scripts/dark.mjs` runs at build time and gives every colour in the stylesheets a dark partner. Write CSS as usual, with the brand colours, and the dark version comes with it.
- The dark values and the few exceptions are in `src/styles/dark.css`. Client websites, paper documents and light chat screens stay light on purpose.
- The demo previews have dark twins (`public/m/shot-<name>-dark.webp` and `-dark-en.webp`). Change a demo, renew both.
- Light mode is untouched: without dark mode the browser uses the original colour.

## Peer's walk through the site (24 December 2026, `src/styles/fein.css`)
- The menu has no island any more: clear over the homepage hero, a flat bar everywhere else. The button in it is 40 px high.
- Buttons: a colour runs in from the left on hover (`--go` colour, `--on` text), as on the client shops. Never hide the text: check both looks.
- "Auf einen Blick" is `Blick.astro`: four widgets beside one another. The first part before the comma is large, the rest small.
- Conversations in demos look like WhatsApp (`.wax`), messages on a phone like iMessage, the craftsman's note like the notes app.
- Software lists stay lists, each program with an app icon (`src/data/apps.js`).
- Every client on a result card has a story (`src/data/stories.js`), so every card can be clicked.
- The CRM demo has a fixed height: nothing may move while clicking through the list.
- Pictures of a demo load 1800 px before it comes into view.

## Second walk with Peer (25 December 2026)
- Farm shop: we built no till. Peer set up an emergency Shopify shop for Pavone. The farm has one overview story and four stories of its own (`of:` in `stories.js`), so services can link to the right one.
- Client stories: every part has a picture (`Teil.astro`, third entry in `parts`). Programs of clients are redrawn with invented data (`Finanz`, `PrBoard`, `Buch`, `Cockpit`).
- Trade pages, software list: `[programs, what we build, how it works, what the visitor gets]`. Never a bare "we connect it".
- A quote has one price. No Basis, Komfort, Premium.
- The booking form asks for the website, never the company, and confirms at once; the tick follows when the message has arrived, a failure brings the form back.
- WhatsApp links open in a new tab. The page behind the booking window does not scroll.
- The town on the radar moves only when someone drags it.
- Pictures wipe in only after they have loaded.
- Almost white greys get a dark partner on their own (`rest` in `scripts/dark.mjs`), so hover states stay readable at night.

## 25 December 2026, Peer's list checked sentence by sentence
- Client screens in cards are shown whole (`rahmen.css`), never cut at the edge.
- The three points "Was entscheidet, wen ChatGPT nennt" each carry a drawing: `src/data/wen.js`, `Wen.astro`, `wen.css`.
- Worries ("Kommt Ihnen das bekannt vor?") always stand with their answer: `heard_fix` in `content/industries.json`.
- Program logos: `public/m/app/NAME.webp`, 96 pixels, name in lower case without spaces.
- CRM demo and the WhatsApp look: `crm.css`. Demo previews show the readable part of the screen, not the whole one.
- The header button has the size of the large page button (56), 46 while scrolling.
- `public/_headers` lets browsers keep fonts and pictures. A picture that changes under the same name reaches returning visitors up to a week later, so give it a new name if it matters.

## 25 Dec 2026: Peer's list of 88 points
- `src/styles/liste.css` holds the CSS of this round and loads just before `dark.css`.
- Service pages open with `.phx` (photo, headline, one button), then the demo with its own heading (`.svx`), then `Blick.astro` (three facts and the timeline).
- Case pages: "Das hat gefehlt" (`pain` in `src/data/stories.js`, one line for each entry of `parts`), then every point with "Vorher" and its solution.
- Trade pages: `Build.astro` links each entry to its service page; the software section is a plain list with logos; "Was entscheidet" has a big picture and two short lines.
- No green ticks. Ticks are ember. WhatsApp keeps its own colours.
- Pictures of our screens on small cards (`shot-finanz`, `shot-pr`, `shot-buch`) have dark and English twins. Retake them when the screen changes.

## 31 December 2026: the check and the website plan
- `/kostenloser-check` is the home of the former audit.mangostudio.ai: four questions, one tap each, then the contact fields (`public/js/check-form.js`, `check.css`). Short addresses `/audit` and `/en/audit`. `?src=`, `?website=`, `?von=`, `?thema=` keep working.
- `/website-plan` sells the plan for 39 €. Peer's Stripe payment link goes into `PAY` in `src/data/plan.js`. While it is empty, the order is taken and the link follows by WhatsApp. Stripe sends buyers to `/website-plan/danke`.

## 31 December 2026, second list by Peer
- `r9.css`. Widgets on a photo section take `ton` (blurred colours) instead of a photo. Menu previews: `node tools/menu-bilder.mjs URL` retakes all 40 after a service page changes. `Stimmen karten misch` alternates LinkedIn and Google.

## Website plan and free check (31 December 2026)
- Order on /website-plan: problem, where customers get lost, what they get, before and after, 48 hours, order form with Peer, questions. No poetry ("every morning"), no dashboards, no tinted tiles with a white card inside, no placeholder bars. Each picture shows one concrete situation.
- Invented examples never carry a web address, only a business name.
- /kostenloser-check: one photo per trade fills the screen, the phone answers along. The names in it are examples and labelled as such.
