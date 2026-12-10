# Portfolio redesign: the workbench notebook

Approved in Figma: file 7WFTgQVWwDV8ex3cGtocvp, frame "Notebook — desktop page".

## The idea
The page reads like a technician's notebook. It has cream paper, ruled lines and a margin line, with tape only on photos and cards. Each section has at most one handwritten note; everything else is clean type. It should be simple and calm, and interesting in small details.

## Rules
- Colours: paper #f4ede4, card #efe3d6, cream #e8d8c9, slate #4b607f, ink #1d1d1f, body #3d3f45. Orange #f3701e is used only for the main button.
- Never green. No status dots or dot-like circles. No numbering, no icon tiles, no white boxes.
- Fonts: Schibsted Grotesk (text), Kalam (the handwritten notes), DM Mono (dates, addresses, commands). No AI-house fonts.
- No made-up experience or numbers. Anything missing is a clearly labelled placeholder.
- The email is never in the page source as plain text (it's obfuscated and decoded in the browser). Phone number is not shown.
- The Windows intro shows on PC only. On a phone, it goes straight to the page.

## Sections (desktop, 1200 wide)
1. **Hero:** the headline, a short paragraph, the orange button, and the taped graduation photo with the note "That's me at graduation." Below that, a cable carries four labels: Windows setup, Printer drivers, LAN faults, Backups and inventory.
2. **Experience:** dates in the margin (Mar 2022 – Jun 2024). The job is IT Support Assistant / Digital Printer Operator at Justagz and Labels, Krugersdorp. The duties are in four groups: Workstations and support, Network, Printers, Backups and records. There's a placeholder for a work photo. Note: "My first IT job."
3. **Network:** on graph paper. A study model: Internet → Router → Switch, which feeds the PCs, Printer, File server and Access point, with Wireless under the access point. The card beside it shows the selected device: its address, what it does and how to test it. Note: "Click any device."
4. **Certificates:** six taped index cards. A+ and Network+ are marked "Studying". The four earned are the National Certificate (NQF 5, CTU 2022) and the three CIW certificates. Note: "Two still in progress."
5. **Projects:** WinLog, React To-Do App and Movie Store App. Each has a placeholder for a screenshot, the year and type, one line about it and a GitHub link. Note: "Side projects, built to learn."
6. **Contact:** "Get in touch", the roles wanted, the email with a "Copy email" button, GitHub, Johannesburg and the footer.

## Navigation: a hard file, not endless scroll
- The page is a file folder. The hero is the **cover**. Each section is its own **folder** that you open from a tab, like the binder in concept 1.
- Tabs: Experience, Network, Certificates, Projects, Contact. They stick out on the right edge of the paper, stacked and slightly overlapping, in cream with slate text. The open folder's tab is pulled forward and matches the paper colour.
- **Each folder is its own real page:** index.html (cover), experience.html, network.html, certificates.html, projects.html and contact.html. The tabs are plain links, so the back button, sharing a link and search engines all work without any JavaScript.
- Moving between pages: the paper slides in a little (about 250 ms) using the browser's built-in page transitions. Browsers that don't support it simply switch pages, which is fine. There's no 3D page flip.
- Every page has the same header and tabs; only the paper changes. Clicking the name in the top left goes back to the cover.
- The Windows intro plays only on the cover, only on PC, and only on the first visit, so moving between tabs never replays it.
- On a phone, the tabs become one row across the top that you can swipe sideways, with the open tab underlined.

## Motion (subtle only)
- Cable labels swing a few degrees on hover.
- Clicking a network device changes the card, and the selected device turns slate. The keyboard works too: Tab to a device and press Enter.
- Copy email copies the address and shows "Copied" for two seconds.
- Anyone with reduced motion turned on gets no swinging.

## Phone (390 wide)
- One column, with 20px side padding. The margin line moves to 12px, and the dates sit above the job title instead of in the margin.
- The hero photo sits straight (not rotated) under the headline. The cable labels wrap onto two rows.
- Experience: the four duty groups stack. The photo placeholder goes under them.
- Network: the diagram is redrawn top to bottom and shrunk to fit: Internet, Router, Switch, then the four devices in a 2×2 grid, then Wireless. The device card sits under the diagram, not beside it.
- Certificate and project cards: one per row, with a slight tilt kept (±1°).
- Contact: the Copy email button runs the full width of the column.

## Build
A plain HTML/CSS/JS page with no framework, the same as the current site. It reuses the existing images and the Windows intro from /home/user/portfolio-site/.

## Redesign: retro panels + palette (December 2026)

Approved step by step in chat, from previews.

- **Shell:** traditional top nav with folder tabs (Experience, Network, Certificates, Projects, News, Gallery, Contact). Light/Dark/Auto panel switch saved in localStorage `om-panel`.
- **Look:** neo-brutalist 3D blocks on a generated concrete desk. Palette: Iron Core #222A2A, Industrial Aqua #4FBBBC, Rust Signal #EC4624, Heat Marker #F39120, Architectural Cream #E2DAC2. Rust is never behind small text (tested).
- **Fonts:** Schibsted Grotesk, DM Mono, Kalam, Pixelify Sans, Silkscreen, Archivo Black.
- **Home:** HUD title card (types in once per visit), profile + user-profile window, skill chips, news widget, gallery strip (4 pictures), vinyl stickers, desk props at 1360px and wider.
- **News page:** sample rows until the daily feed is set up (hosting still to decide).
- **Gallery page:** moodboard of 7 inspiration pictures by other designers, labelled "Inspiration only · not my work". Viewer with arrow keys and Esc.
- **Music:** YouTube player bar, nothing loads until play, video stays visible while playing. Playlist ID still to add (`js/player-yt.js`, `PLAYLIST_ID`).
- **Unchanged:** Windows intro (PC, first visit), contact obfuscation in `js/ct.js`.
