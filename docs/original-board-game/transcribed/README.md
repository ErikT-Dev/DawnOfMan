# Dawn of Man: faithful transcription of the board game files

This folder is a word-for-word copy of the original board game's files, made readable as plain
text. It interprets nothing and changes nothing: where a file is unclear, the transcription says
so instead of guessing. It is step 1 of 2. Step 2 writes the online game's rules in
`harness/spec/`, using this transcription and the owner's decisions.

The board game is called **Dawn of Man** in its files. The online game is Stone Age.

## How it was made

Each Word file was exported to PDF by Word itself (`../pdf/`), so the layout matches what the
owner sees in Word. Every page was then read twice:

- **as a picture**, for the icons. Most costs and rewards are printed only as icons, and the
  plain text loses them (the rule book's attack cost reads "COST: -2 -2 -1 -1" without them);
- **as text**, for the exact words and for brackets. The game's font (`APREHISTORY.ttf`) does
  not draw brackets: the picture shows `PRODUCTION +1 ⌘ +1 ✿` where the file says
  `PRODUCTION +1 (+1 )`. The brackets matter: the rule book says an effect in brackets is what
  you get "the second time" (see `rules.md`, "Notes on tech effects").

## Sources, newest first

When the files disagree, the newest file wins (owner's decision, 2026-12-06). Every
disagreement is still listed in `conflicts.md`, with the version that wins.

| # | File | Last saved | What it is |
|---|---|---|---|
| 1 | NEW RULES for Dawn of Man 2026 | 2026-12-06 | Plain-text rule changes: craft, traditions, spirit guidance, events, new costs |
| 2 | PT - Tile Cards | 2026-12-06 | The 42 map cards (84 tiles) |
| 3 | PT - Shared Board | 2026-12-06 | The shared score tracks |
| 4 | PT - Help Board (With Counting) v6 | 2026-12-06 | The player board and the counting tracks |
| 5 | PT - Info Cards v10 | 2026-04-11 | Rule summaries, costs, traditions, spirit guidance, events |
| 6 | PT - Tech Cards UPDATE - replacements for some cards v3 | 2026-04-04 | Replacement versions of 30 tech cards (plus empty drafts) |
| 7 | PT - Tech Cards v7 | 2026-02-08 | The 152 tech cards |
| 8 | PT - Event Cards | 2026-02-08 | The 24 type cards that the events point at |
| 9 | PT - Rule Book v3 | 2026-02-06 | The full rule book (the oldest file) |

The `Icons/` folder holds the large icon pictures and `APREHISTORY.ttf` the font; neither carries
rules.

## The files here

| File | Content |
|---|---|
| `README.md` | This file: sources, icon legend, renamed terms |
| `rules.md` | Every rule from every file, by topic, with its source; where files differ, every version |
| `boards.md` | The player board, the counting tracks and the shared board |
| `tiles.yaml` | The 42 tile cards, each with its 2 tiles |
| `tech-cards.yaml` | The 152 tech cards of Tech Cards v7 |
| `tech-card-updates.yaml` | The cards of the UPDATE file, with what changed against v7 |
| `events.md` | The events, the type cards and how they are used |
| `conflicts.md` | Every disagreement between files, every gap and every unclear point |

## Icon legend

The files print these as icons. The transcription writes the name.

| Icon (as drawn) | Name used here | Notes |
|---|---|---|
| hand | **Action** | |
| mask / sun face | **Influence** | |
| paw | **Strength** | |
| eye | **Opportunity** | Called "Courage" in the Rule Book; "Opportunity" in every newer file |
| ⌘-shaped knot | **Skill** | |
| stone arch (two pillars) | **Culture** | |
| half-closed eye | **Morale** | |
| seed / leaf | **Production** | |
| radiating sun | **Research** | |
| spiral | **Birth** | |
| flower cluster | **Food** | |
| wavy line (S-shape) | **Health** | |
| pyramid with sun | **Victory point** | |
| human figure | **[Human]** | unit |
| jaw with teeth | **[Warrior]** | unit |
| feather headdress | **[Leader]** | unit |

The resource names are confirmed by the files themselves: the Help Board labels each counting
track with its icon and its name, and the Tile Cards print the name above the icon.

## Renamed terms

Newer files rename some things. The transcription keeps each file's own word, and `rules.md`
notes the rename.

| Older word | Newer word | Where the newer word first appears |
|---|---|---|
| Courage | Opportunity | Help Board v6, Tile Cards, Info Cards v10 |
| Tech card | Discovery card | Info Cards v10, Tech Cards UPDATE v3 (the cards themselves still say "tech" in v7) |
| Research (a tech) | Discover | Info Cards v10 ("DISCOVER: -1 Research -1 Action") |
| Policy | Tradition | Info Cards v10, NEW RULES 2026 |
| Sex Division Labor | Gender Division | Tech Cards UPDATE v3 |

## Spelling

Card and tech names keep the files' spelling ("Meele Assault", "Balistate", "Libary"), so they
can be found in the originals. Step 2 corrects them.
