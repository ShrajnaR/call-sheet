# Call Sheet

[![Tests](https://github.com/ShrajnaR/call-sheet/actions/workflows/test.yml/badge.svg)](https://github.com/ShrajnaR/call-sheet/actions/workflows/test.yml)

A call sheet app for film shoots. Enter the shoot day, scenes and cast, and get a clean sheet in time order that opens on any phone. No sign-in.

**Live app:** https://call-sheet-gules.vercel.app

<p>
  <img src="docs/screenshots/sheet.png" width="170" alt="Call sheet view" />
  <img src="docs/screenshots/edit.png" width="170" alt="Edit screen" />
  <img src="docs/screenshots/picker.png" width="170" alt="Time picker" />
  <img src="docs/screenshots/import.png" width="170" alt="Paste a list" />
  <img src="docs/screenshots/print.png" width="170" alt="Print preview" />
</p>

## What it does

- Shoot day: production title, day label, date, location, address, general call time, nearest hospital, notes.
- Scenes (number, heading, description, time) and cast (name, character, call time, note).
- A mobile-first call sheet sorted by time, with an Open in Maps button.
- Separate Edit and Sheet tabs. The sheet is the clean view that crew read.
- Share link: the whole sheet is compressed into the URL. Anyone who opens it sees a read-only sheet and can save a copy to edit.
- Print or save as a one-page A4 PDF.
- Paste a scene list or cast list as plain text, check the preview, then add it.
- Load example fills in a full sample sheet.
- Saved in the browser. Nothing is sent to a server.

## Decisions

- **No backend and no accounts.** There is nothing to go down, and each person's data lives in their own browser, so many people using the app at once cannot interfere with each other.
- **Share links hold the sheet in the URL fragment** (the part after `#`), which browsers never send to a server. A link is a snapshot: share again after a change.
- **One file touches `localStorage`** (`storage.ts`), so a database can replace it later. All incoming data, from storage or from a share link, goes through `sanitize.ts`, so damaged data cannot crash the app.
- **Times are plain `HH:MM` strings in local time**, as on a real call sheet. Missing times sort last and show as TBC.
- **Custom wheel pickers for date and time** replace the native inputs, which are awkward on phones. Built with CSS scroll-snap and the `<dialog>` element, with no UI library.
- **The paste helper is a rule-based parser, not an LLM.** It is free, instant and testable. Lines it cannot read are listed and skipped, never guessed.

## Run locally

```
npm install
npm run dev
```

```
npm test
npm run build
```

## Project structure

```
src/
  types.ts         data model
  time.ts          time parsing, formatting, sorting
  date.ts          date helpers
  sanitize.ts      cleans any incoming data
  storage.ts       the only file that touches localStorage
  useSheet.ts      app state, saving, multi-tab sync
  share.ts         encode and decode share links
  shareAction.ts   native share sheet or copy link
  parser.ts        paste-a-list parser
  example.ts       sample sheet
  maps.ts          Google Maps link
  validate.ts      completeness checks
  components/      forms, sheet view, pickers, dialogs
```

## How I used AI

Built with Claude (claude.ai chat), step by step: scope and architecture first, then the code, then the tests. I created each file, ran the tests and build after every step, and checked the app on a real phone before committing. Product decisions (no backend, wheel pickers, Kerala sample data, one-page print) were made with Claude and reviewed by me. The paste helper uses plain rules, not an LLM.

## Known limits

- Times sort within a single day, so a night shoot that crosses midnight would list 2:00 AM before 10:00 PM.
- A paste list must use common formats (scene number, time, heading, description in any order, separated by `|`, `,` or `-`).
- Share links are snapshots, not live.

## What I cut

- Multiple shoot days and a list of sheets
- Crew and departments
- Weather and sunrise times
- Accounts, live sync and notifications
- LLM-powered import for messy text

## What I would do next

1. A hosted database with short links that always show the latest version.
2. A "seen my call" confirmation per cast member, with WhatsApp or SMS reminders.
3. Multi-day schedules.
4. LLM-assisted import for messy text, behind a small server function.
5. Crew and departments.