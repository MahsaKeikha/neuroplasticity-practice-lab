# Practice Lab

[Open the public journal](https://neuroplasticity-practice-lab.mahsa-keikha.chatgpt.site)

A private-on-device journal for a 30-day habit experiment. Choose three small actions, one per ten-day chapter. Keep the cue, change the response and track how many days you practiced.

[Research notes and reading list](RESEARCH.md)

## Use

Open the standalone [index.html](index.html) in a browser or serve this directory with `python3 -m http.server 8000`. No dependency installation or account is required. Run `node test.mjs` to check the state logic with a simulated document.

- The first saved chapter starts day one in your local calendar. Future days can be previewed. The optional timer never records a practice automatically.
- Saved entries use this browser’s local storage. Switching browsers or domains does not carry them over. Local file storage support varies.
- Use **Manage my journal** to export a JSON backup, import it or clear the journal. Keep backups private. They include the observations you typed, in plain text.
- The app has no analytics, server database or form submission. Hosting providers may log ordinary web requests. This public repository contains only code, research notes and fictional examples.

This is a reflection tool. It cannot diagnose conditions, measure neuroplasticity or promise a particular outcome.
