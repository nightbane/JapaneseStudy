# Genki Study Tools

Small, mobile-first study tools for learning Japanese alongside the *Genki* textbooks.
Plain static HTML, CSS and vanilla JavaScript — no build step, no sign-up. Settings are saved in the browser.




**Live site:** [https://japanesestudy.net/](https://japanesestudy.net/)

Old site: [https://japanesestudy.dallan-simper.workers.dev/](https://japanesestudy.dallan-simper.workers.dev/)

## Tools

- **Kana Flashcards** (`kana.html`) — see a hiragana/katakana character and type its romaji, or use flip mode. Missed cards come back later in the round.
- **Draw Kana** (`drawkana.html`) — see a sound and script, draw the kana with your finger, then compare it against an overlay of the real character.
- **Kanji by Chapter** (`kanji.html`, `kanjidetail.html`) — Genki kanji (currently chapters 3–6), each broken into named parts (radicals) with a memory story, readings and Genki vocabulary.
- **Why Learn Radicals?** (`radicals.html`) — why learning kanji by their parts works, like learning English with an alphabet.

## Project layout

```
wwwroot/            the deployed site
  css/site.css      shared look and feel
  script/site.js    shared helpers
  script/kana-data.js   kana list + setup helpers (kana pages)
  script/kanji-data.js  kanji and radical data (kanji pages)
```

To run locally, serve `wwwroot/` with any static server, e.g. `python -m http.server --directory wwwroot`.

Made for personal study; anyone who finds it useful is welcome to use it. Not affiliated with The Japan Times or the Genki textbooks.
