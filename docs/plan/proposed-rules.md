# Proposed rules

Lessons Claude learned that are not in the rules yet (WF-12). Each is written as a rule, with
**Why:** and **Enforced by:**, and tagged:

- `project`: for this project's `rules/`; added once the owner approves.
- `core` or `module: <name>`: for the kit; collected in the next kit session. Write it without
  this project's names, files or numbers, so it can go into the kit as it stands.

### Read the original game files as pictures and as text (`project`)
Every page of the original board game files is read twice: as a picture, for the icons that
carry most costs and rewards, and as text, for the exact words and the brackets. The game's
font does not draw brackets, and an effect in brackets means something different ("the second
time"). Export a Word file to PDF with Word itself, never with another converter, so the
layout matches what the owner sees.
**Why:** the text alone loses the icons ("COST: -2 -2 -1 -1"), and the picture alone loses
the brackets; either one alone transcribes the rules wrongly.
**Enforced by:** judgment.

### Hide SVG parts with CSS, not the `hidden` attribute (`core`)
A part of an SVG drawing marked `hidden` still shows: browsers honour `hidden` only on HTML
elements. Give it a style rule (`svg [hidden] { display: none; }`), and look at every state of
an interactive figure in a browser before publishing it.
**Why:** the rulebook's start hex figure showed all player counts at once, and the owner found
it, not a check.
**Enforced by:** judgment.
