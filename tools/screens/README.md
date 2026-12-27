# Screen runner

`run.mjs` walks every screen of the web app in headless Chrome, screenshots each one, and fails the
run when a screen throws, renders empty, is missing its content, or when the record -> stop flow
produces no feedback.

## What is real and what is fake

| thing | where it comes from |
|---|---|
| app source | `app/` (copied from the Android build's `assets/`) |
| lesson library | `app/assets/lessons/shadowing/` — 62 lessons + index + en-01, read from disk |
| player page | `app/assets/embed.html`, served over http so YouTube gets a real origin |
| native bridge | faked in `harness.html` (`AndroidStore`) |
| session | faked in `harness.html` (localStorage) |
| speech recognition | fixture: the stub answers `done|hello how are you` |
| network | only same-origin files; every other URL answers "offline in test" |

No audio is recorded and no account is used.

## Checks

- every screen renders content (not empty) with no JS errors and no failed requests
- lesson screens: the sentence text is on screen, the sentence count is at least 4, the player
  area exists, and no "could not load" message is shown
- record flow: tap record, stop it, and require a score ring or a message within ~3.5s
- first open: with no stored level the app opens the home screen and still offers the level test

## Run

    npm i puppeteer-core@23
    CHROME_PATH=$(which google-chrome) node tools/screens/run.mjs

Screenshots land in `screens/` with `index.md` and `report.json`.
