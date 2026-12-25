# Wortzug (德语拼词列车)

A browser puzzle game about German compound words. Germans call a glove a *Handschuh* (hand + shoe) and a light bulb a *Glühbirne* (glow + pear). You couple railway cars into words, then send the train off with the right engine.

The grammar is the game mechanic: **the last car decides the gender**, so its colour (der blue, die red, das green) tells you which engine to use. Get the order wrong and the train will not leave, because in German the last part is the thing itself.

## Play

**Play now: https://thursdayvme-50.github.io/wortzug/** (English: add `?lang=en`)

Or open `index.html`. No install, account, server or network needed. Works on phones and desktop, in Chinese and English (button in the top corner, or `?lang=en`).

- 5 stations from Hamburg to Passau, ending with *Donaudampfschifffahrtsgesellschaftskapitän*
- Endless mode with rising pressure
- 34 requested words and 24 secret ones to collect in the word book

## How it is built

Plain HTML, CSS and JavaScript (ES2017), about 70 KB plus one font.

| File | Role |
| --- | --- |
| `js/words.js` | Word data: parts, linking forms, gender, meanings, levels |
| `js/icons.js` | Every picture, passenger and skyline, drawn as SVG in code |
| `js/game.js` | Rules, yard logic, screens, sound synthesis |
| `css/style.css` | Layout and look |
| `tests/playthrough.py` | A bot that finishes every level on four screen setups and checks that the yard is always solvable |
| `tools/build_baidu.js` | Builds the Chinese-only offline package |

The yard always contains every car the waiting passengers need. Everything else is a decoy, chosen from words in the same level so that wrong combinations look plausible.

Run the tests: `python3 tests/playthrough.py` (needs Playwright and Chrome).

## How AI was used

- **Claude (Opus 5.6)**: game concept, code, SVG artwork, sound design, level and word data, tests, demo video and this README, from the author's brief.
- **Author (Liu Yuzhi)**: competition brief and direction. Background in German linguistics and game localisation.

No generative image, music or voice model was used. The game itself runs no AI model.

## Licences

Code and artwork: MIT. Font: Barlow Condensed, SIL Open Font License 1.1 (`fonts/OFL.txt`).
