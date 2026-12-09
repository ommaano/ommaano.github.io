# Notebook Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Omphile's portfolio as six real pages styled as a workbench notebook / hard file, with binder tabs on the right edge.

**Architecture:** Static multi-page site with no build step: six HTML files share one stylesheet and an identical header, tab and footer block. Small scripts are added per page: network device cards, copy email, decoding the obfuscated contact details, and the Windows intro loader on the cover. Page-to-page slides use cross-document View Transitions in CSS only.

**Tech Stack:** HTML, CSS, vanilla JS, and Google Fonts (Schibsted Grotesk, Kalam, DM Mono). Tests use `node --test` with the preinstalled Playwright and a tiny Node static server.

**Spec:** `docs/notebook-design.md` (copied from `/home/user/notebook-design.md` in Task 1). The Figma reference is file `7WFTgQVWwDV8ex3cGtocvp`, frame "Notebook — desktop page".

## Global Constraints

- Colours: paper `#f4ede4`, card `#efe3d6`, cream `#e8d8c9`, slate `#4b607f`, ink `#1d1d1f`, body `#3d3f45`. Orange `#f3701e` only on the primary button (cover "Get in touch" and contact "Copy email").
- Never green: no CSS colour with hue 75–170° and saturation > 0.25.
- No status dots or circular decorations (no `border-radius: 50%`), no numbering, no icon tiles, no white (`#fff`) surfaces.
- Fonts: only Schibsted Grotesk, Kalam (handwritten notes, max one per page) and DM Mono (dates, addresses, commands).
- Tape (`.tape`) only on photos and cards.
- The email and phone are never plain text in any file. They're decoded at runtime from XOR-23 arrays into `window.__ct` (reuse the exact arrays from `/home/user/portfolio-site/index.html` line 392). The phone isn't shown on the page.
- Placeholders are always visibly labelled "Placeholder". Never invent experience, dates or numbers.
- Motion is subtle only, and `prefers-reduced-motion: reduce` disables every animation and transition.
- Layout: desktop paper max 1100px with tabs outside it on the right. At ≤760px, one column and the tabs become a horizontally scrollable row at the top.
- Pages: `index.html` (cover), `experience.html`, `network.html`, `certificates.html`, `projects.html`, `contact.html`. Tab order: Experience, Network, Certificates, Projects, Contact.

## Review Focus

- A phone at 360px wide: there must be no horizontal page scroll on any page, and the tab row scrolls on its own (tested in Task 1 at 360, not just 390).
- Opening a page directly (shared link or refresh on `network.html`): that page's tab is current and no intro plays (Task 1 and Task 2 tests).
- A visitor with JavaScript off: all text, tabs and links still work. Only the email, copy and device switching need JS, and the contact page shows "Turn on JavaScript to see my email" in a `<noscript>` (Task 6 test).
- Keyboard only: tabs and network devices are reachable with Tab and work with Enter. The focus ring is visible in slate (Task 4 test).
- The clipboard is blocked (an insecure context or permission denied): Copy email falls back to selecting the address and says "Press Ctrl+C to copy" (Task 6 test).

---

### Task 1: Project shell, shared stylesheet and tabs

**Files:**
- Create: `notebook-site/` (git init), `docs/notebook-design.md` (copy of the spec), `img/` and `intro/` (copied from `/home/user/portfolio-site/`)
- Create: `css/notebook.css`
- Create: `index.html`, `experience.html`, `network.html`, `certificates.html`, `projects.html`, `contact.html` (shell only: header, tabs, empty `<main class="paper">`, footer)
- Create: `tests/server.js`, `tests/helpers.js`, `tests/shell.test.js`

**Interfaces:**
- Produces, `tests/helpers.js`:
  - `startServer(): Promise<{url: string, close(): Promise<void>}>` serves the repo root on a random port.
  - `openPage(browser, url, {width, height, seenIntro=true, reducedMotion=false, js=true}): Promise<{page, errors: string[]}>`. When `seenIntro` is set, it sets `sessionStorage['om-intro']='1'` before load.
  - `PAGES`: the six file names in tab order, with index first.
- Produces, the shared markup on every page:
  - `<header class="top"><a class="name" href="index.html">Omphile Maano</a></header>`
  - `<nav class="tabs" aria-label="Sections">` with five `<a class="tab">`. The current page's tab gets `aria-current="page"`.
  - `<main class="paper" id="main">`
  - `<footer class="foot">© 2026 Omphile Molefe Maano</footer>`
- Produces, CSS classes for later tasks:
  - `.paper` has the ruled lines (32px, slate at 13%) and the margin line (slate at 35%, 96px from the left, 12px at ≤760px). It also has `view-transition-name: paper`.
  - `.graph` is the graph-paper variant (24px grid at 9%).
  - `.note` is Kalam 22px slate, rotated −2°.
  - `.tape` is a slate strip at 28%.
  - `.card` has the card colour, a 1px slate border and a 3px radius.
  - `.ph` is the dashed placeholder.
  - `.mono` is DM Mono.
  - `.btn-cta` is the orange button.
  - `.tilt-l` / `.tilt-r` rotate ±1°.

- [ ] **Step 1: Write the failing tests** in `tests/shell.test.js`:
  - `every page loads without errors`: for each page in `PAGES` at 1440×900, `errors` is `[]`.
  - `nav is identical on every page`: the `.tabs` innerHTML is the same on every page once `aria-current` is removed. The hrefs are `['experience.html','network.html','certificates.html','projects.html','contact.html']`.
  - `name goes back to the cover`: `.top .name` href is `index.html` on every page.
  - `current tab matches the page`: on `network.html`, `[aria-current=page]` has the text `Network`. The cover has no current tab.
  - `tabs sit to the right of the paper on desktop`: at 1440, `.tabs` left ≥ `.paper` right − 8.
  - `tabs become a top row on phones`: at 390 and at 360, `.tabs` top < `.paper` top, all tabs share one `offsetTop`, and `documentElement.scrollWidth <= clientWidth`.
  - `no green and no white in css`: parse every hex and `rgb()` in `css/notebook.css`. No colour has hue 75–170 with saturation > .25, and none is `#fff`/`#ffffff`.
  - `only allowed font families`: the Google Fonts URL in every page contains only `Schibsted+Grotesk`, `Kalam` and `DM+Mono`.
  - `reduced motion turns off transitions`: with `reducedMotion: true`, the computed `transition-duration` of `.tab` is `0s`.
- [ ] **Step 2: Run** `node --test tests/shell.test.js`. Expected: FAIL (the pages don't exist).
- [ ] **Step 3: Build the shell.** For the tabs on desktop: use `position: fixed` or sticky against the paper's right edge, stack them vertically 140px wide with 6px overlap, cream with slate text. The current tab uses the paper colour and moves 8px left so it looks pulled forward. Page slide in CSS:

  ```css
  @view-transition{navigation:auto}
  ::view-transition-old(paper){animation:180ms ease-in both paper-out}
  ::view-transition-new(paper){animation:250ms ease-out both paper-in}
  @keyframes paper-out{to{opacity:0;transform:translateX(-24px)}}
  @keyframes paper-in{from{opacity:0;transform:translateX(24px)}}
  @media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}*{transition-duration:0s!important;animation:none!important}}
  ```
- [ ] **Step 4: Run** `node --test tests/shell.test.js`. Expected: PASS.
- [ ] **Step 5: Commit:** `git add -A && git commit -m "feat: notebook shell, shared styles and binder tabs"`

### Task 2: Cover page and Windows intro

**Files:**
- Modify: `index.html`
- Create: `js/ct.js`, `js/intro-loader.js`
- Test: `tests/cover.test.js`

**Interfaces:**
- Consumes: the Task 1 helpers and CSS classes.
- Produces:
  - `js/ct.js` defines `window.__ct = {e, t, d}`, using the same XOR-23 arrays as `/home/user/portfolio-site/index.html:392`. It fills any `[data-ct=e]` with the email and sets any `[data-ct=m]` href to `mailto:`. It's loaded on the cover and contact pages only.
  - `js/intro-loader.js` is a port of `/home/user/portfolio-site/index.html:577-604`. It needs `PC` (hover, fine pointer, short screen side ≥ 700), the `om-intro` sessionStorage flag, and `intro-wait`. It loads `intro/intro.css` and `intro/intro.js`, and it's only on the cover.

- [ ] **Step 1: Write the failing tests** in `tests/cover.test.js`:
  - `hero copy`: `h1` reads "I fix the PC, network and printer problems that stop people working." The paragraph reads "Two years of hands-on IT support at a label printing company in Krugersdorp. Now studying for CompTIA A+ and Network+." The `.btn-cta` text is "Get in touch" with href `contact.html`.
  - `graduation photo`: the `img` src matches `omphile-` with `naturalWidth > 0`. There's a `.tape` sibling, and the `.note` text is "That’s me at graduation."
  - `cable labels`: the four `.cable .tag` texts are exactly "Windows setup", "Printer drivers", "LAN faults", "Backups and inventory". At 390, they wrap onto 2 rows (2 distinct `offsetTop` values).
  - `photo is straight on phones`: at 390 the photo frame's computed `transform` is `none`.
  - `intro plays only on a first desktop visit to the cover`:
    - Desktop 1440 with `seenIntro: false` requests `intro/intro.js`.
    - Desktop with `seenIntro: true` doesn't.
    - The `iPhone 13` device doesn't.
    - `network.html` with `seenIntro: false` doesn't.
  - `no contact details in source`: for every page, the raw response text contains neither the decoded email nor the phone digits. Decode them in the test from the arrays in `js/ct.js` by reading the file.
- [ ] **Step 2: Run** `node --test tests/cover.test.js`. Expected: FAIL.
- [ ] **Step 3: Build the cover.**
  - Layout follows Figma concept 4: headline Bold 56 (40 at ≤760), paragraph, button, then the photo rotated −3° with tape and the note.
  - Underneath is a cable line with string-hung tags. Each tag swings with a `rotate(±4deg)` keyframe on hover only, inside `@media (hover:hover)`.
  - Use the `omphile-480.jpg` / `omphile-800.jpg` srcset with width and height attributes.
- [ ] **Step 4: Run** `node --test tests/cover.test.js tests/shell.test.js`. Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -am "feat: cover page with intro loader"` (run `git add` on the new files first).

### Task 3: Experience page

**Files:** Modify `experience.html` and `css/notebook.css`. Test: `tests/experience.test.js`.

**Interfaces:** Consumes the Task 1 classes. Produces nothing new.

- [ ] **Step 1: Write the failing tests:**
  - `job and dates`: the `h1` reads "Experience". The `.role` text is "IT Support Assistant / Digital Printer Operator". The `.company` text is "Justagz and Labels, a label printing company in Krugersdorp". The `time` elements have the datetimes `2022-03` and `2024-06`.
  - `four duty groups`: the `h2` texts are exactly ["Workstations and support","Network","Printers","Backups and records"].
  - `dates in margin on desktop, above title on phone`: at 1440 the `.dates` left is < 96. At 390 the `.dates` bottom is ≤ the `.role` top.
  - `photo placeholder is labelled`: the `.ph` text starts with "Placeholder".
  - `one handwritten note`: `.note` count is 1, with the text "My first IT job."
- [ ] **Step 2: Run** and expect a FAIL.
- [ ] **Step 3: Build it.** The duty text is exact, with a blank line meaning a new paragraph:
  - Workstations and support: "Set up and configured Windows workstations, installed software and connected peripherals." / "Diagnosed and fixed hardware, software and connection problems for staff."
  - Network: "Kept the LAN connected for the production workstations, so downtime stayed low and shared resources stayed available."
  - Printers: "Installed printer drivers, configured printer software and troubleshot faults." / "Operated the Roland large-format printers that produced labels and printed material for clients."
  - Backups and records: "Ran routine system backups and data integrity checks." / "Kept the IT asset inventory and the records of hardware and supplies up to date."
  - Placeholder: "Placeholder. A photo from work goes here, if I’m allowed to share one: the printers, the network cabinet or my desk."

  Use a 2×2 grid on desktop and a stack on phones, with the placeholder last on phones.
- [ ] **Step 4: Run** `node --test tests/`. Expected: PASS.
- [ ] **Step 5: Commit:** `feat: experience page`

### Task 4: Network page

**Files:** Modify `network.html` and `css/notebook.css`. Create `js/network.js`. Test: `tests/network.test.js`.

**Interfaces:**
- Consumes: `.graph`, `.card`, `.tape`, `.note` and `.mono`.
- Produces:
  - Each device is a `<button class="dev" data-dev="router" aria-pressed>` in `.diagram`.
  - The card is `<section class="dev-card card" aria-live="polite">` with `.dev-name`, `.dev-ip`, `.dev-what`, `.dev-cmd` and `.dev-tip`.
  - `js/network.js` exports nothing. It holds `const DEVICES = {id: {name, ip, what, cmd, tip}}` and `select(id)`.
  - Without JS, the page shows the Router card as static HTML.

Device data (exact copy):

| id | name | ip | what | cmd | tip |
|---|---|---|---|---|---|
| internet | Internet | (none) | The outside world. The office reaches it through the router. | ping 8.8.8.8 | If the router answers but this doesn’t, call the internet provider. |
| router | Router | 192.168.1.1 | Connects the office to the internet and hands out addresses to the PCs. | ping 192.168.1.1 | No reply? Check the cable, then the switch. |
| switch | Switch | 192.168.1.2 | Connects every wired device in the office so they can talk to each other. | ping 192.168.1.2 | Check the port lights first. A dark port means a cable or port fault. |
| pcs | Office PCs | DHCP | Get their address automatically from the router. | ipconfig /all | An address starting 169.254 means the PC didn’t get one from the router. |
| printer | Printer | 192.168.1.20 | Shared by everyone. A fixed address means the PCs can always find it. | ping 192.168.1.20 | Answers but won’t print? Check the queue and the driver. |
| server | File server | 192.168.1.10 | Holds the shared folders and the backups. | ping 192.168.1.10 | Then open \\192.168.1.10 in File Explorer. |
| ap | Access point | 192.168.1.3 | Gives laptops and phones Wi-Fi on the same network. | ping 192.168.1.3 | Wi-Fi connected but no internet? Test the router next. |
| wireless | Wireless | laptops, phones | Laptops and phones on Wi-Fi get their addresses from the router too. | ipconfig | Forget the network and join again before anything else. |

- [ ] **Step 1: Write the failing tests:**
  - `title and intro`: the `h1` reads "How an office network fits together". The paragraph reads "A study model based on what I’m learning for Network+. It isn’t a map of a real company." The `.note` reads "Click any device."
  - `router is selected first`: the `[aria-pressed=true]` element is `router`, and `.dev-cmd` reads "ping 192.168.1.1".
  - `clicking a device swaps the card`: after clicking `printer`, `.dev-name` reads "Printer", `.dev-ip` reads "192.168.1.20" and only `printer` has `aria-pressed=true`. Do this for all eight ids against the table.
  - `keyboard works`: focus `[data-dev=switch]` and press Enter, and the card shows "Switch". The `outline-color` of `:focus-visible` resolves to slate `rgb(75, 96, 127)`.
  - `selected device turns slate`: the selected `.dev` background is `rgb(75, 96, 127)`.
  - `phone layout`: at 390 the four devices form 2 columns (2 distinct `offsetLeft` values among pcs, printer, server and ap). `.dev-card` top is > `.diagram` bottom, and there's no horizontal overflow at 360.
  - `works without JS`: with `js: false`, `.dev-name` reads "Router".
- [ ] **Step 2: Run** and expect a FAIL.
- [ ] **Step 3: Build it.**
  - The diagram uses a CSS grid: rows for Internet, Router, Switch, the 4 devices, then Wireless under the AP. Cables are 2px slate pseudo-element lines, and the Internet→Router and AP→Wireless lines are dashed. Devices are rectangles with a 4px radius.
  - The card sits on the right at desktop, rotated 1.5° with tape, and under the diagram at ≤760px.
- [ ] **Step 4: Run** `node --test tests/`. Expected: PASS.
- [ ] **Step 5: Commit:** `feat: interactive network page`

### Task 5: Certificates and Projects pages

**Files:** Modify `certificates.html`, `projects.html` and `css/notebook.css`. Test: `tests/cards.test.js`.

**Interfaces:** Consumes `.card`, `.tape`, `.ph`, `.note`, `.mono`, `.tilt-l` and `.tilt-r`.

- [ ] **Step 1: Write the failing tests:**
  - `six certificate cards in order`: the `.cert h2` texts are ["CompTIA A+","CompTIA Network+","National Certificate: IT / System Development, NQF Level 5","CIW Web Design Specialist","CIW Web Foundation Associate","CIW E-Commerce Specialist"].
  - `studying labels`: exactly 2 `.studying` labels, on the first two cards, with the text "Studying". The A+ card shows "Planned for 2026". The issuer on the NQF card is "CTU Training Solutions, Potchefstroom" and the year is "2022". The CIW years are 2021, 2020 and 2020.
  - `cert note`: `.note` reads "Two still in progress."
  - `three projects`: the `h2` texts are ["WinLog","React To-Do App","Movie Store App"]. The meta texts are ["2025 · Personal project","2025 · Personal project","2021 · Group project at college"]. Each `.ph` starts with "Placeholder". WinLog and To-Do each have a link with the text "View the code on GitHub" whose href starts with `https://github.com/ommaanotech-sys`. Movie Store has no link.
  - `projects note`: `.note` reads "Side projects, built to learn."
  - `columns`: at 1440 there are 3 distinct card `offsetLeft` values on both pages. At 390 there's 1.
- [ ] **Step 2: Run** and expect a FAIL.
- [ ] **Step 3: Build both pages.**
  - The project descriptions are exact:
    - WinLog: "A daily wins tracker. React, Supabase, the Claude API and Recharts."
    - To-Do: "A task list I built while learning React hooks."
    - Movie Store: "A web app on top of a SQL database for a movie store."
  - The exact WinLog and To-Do repo URLs are in the old site (`grep -o 'github.com/ommaanotech-sys[^"]*' /home/user/portfolio-site/index.html`).
- [ ] **Step 4: Run** `node --test tests/`. Expected: PASS.
- [ ] **Step 5: Commit:** `feat: certificates and projects pages`

### Task 6: Contact page and Copy email

**Files:** Modify `contact.html` and `css/notebook.css`. Create `js/copy-email.js`. Test: `tests/contact.test.js`.

**Interfaces:**
- Consumes: `window.__ct.e` from `js/ct.js`.
- Produces:
  - `js/copy-email.js` binds `#copyEmail`.
  - On success, the button text becomes "Copied" for 2000 ms, then goes back to "Copy email".
  - On failure, it selects the `[data-ct=e]` text and shows "Press Ctrl+C to copy" in `#copyStatus` (`aria-live="polite"`).

- [ ] **Step 1: Write the failing tests:**
  - `copy`: `h1` reads "Get in touch". The paragraph reads "I’m looking for a junior IT support, helpdesk or network support role." The `.note` reads "Happy to talk." The GitHub link text is "github.com/ommaanotech-sys", and "Johannesburg" is present.
  - `email shown from __ct`: `[data-ct=e]` text equals `window.__ct.e`, and the `mailto:` href equals `'mailto:'+__ct.e`.
  - `copy works`: grant `clipboard-read`/`clipboard-write` and click `#copyEmail`. The clipboard equals `__ct.e`, and the button reads "Copied". After 2100 ms it reads "Copy email".
  - `copy fallback`: override `navigator.clipboard.writeText` to reject. After the click, `#copyStatus` reads "Press Ctrl+C to copy" and `getSelection().toString()` equals `__ct.e`.
  - `no JS`: with `js: false`, the `noscript` text "Turn on JavaScript to see my email" is visible.
  - `button is the only orange`: across all pages, only `.btn-cta` elements have the computed background `rgb(243, 112, 30)`.
- [ ] **Step 2: Run** and expect a FAIL.
- [ ] **Step 3: Build it.** At ≤760px the `#copyEmail` button is full width.
- [ ] **Step 4: Run** `node --test tests/`. Expected: PASS.
- [ ] **Step 5: Commit:** `feat: contact page with copy email`

### Task 7: Visual check and hand-off

**Files:** Create `tests/shots.js` (not part of `node --test`).

- [ ] **Step 1: Write the screenshot script.** `node tests/shots.js` saves a full-page PNG of every page at 1440×900 (deviceScaleFactor 1), at iPhone 13 and at iPhone SE to `/tmp/claude-0/s/764268800949/scratchpad/qa/nb/`. It prints any page errors.
- [ ] **Step 2: Look at each screenshot.** Check it against the Figma frame and the Global Constraints: no overlaps, tabs on the right, one note per page, tape only on photos and cards. Fix anything you find and re-run `node --test tests/`. Expected: all PASS.
- [ ] **Step 3: Commit:** `chore: screenshots and visual fixes`
- [ ] **Step 4: Don't publish.** Report to the user with the screenshots. Publishing to the existing artifact `b2906d75-4a10-4ed0-a024-ffaf6f3e44c4` happens only after they say yes.
