# Phase 18: The new look

Status: done

## Goal

The whole site looks like the approved cave paintings: a painted map over a new background, the
original font, hide buttons, worn boxes, the cave wall behind the lobby, and the new windows, pictures
and rules page (`docs/feedback-notes/2026.12.28 - ready.txt`).

## Covers

Points 1, 2 and 4 to 13 of the note: `screens.md` UI1, UI2.2 to UI2.10 and UI3.1. No rule of the game
changes. Decision D16 (the original font) and D17, which says what the note replaces of D3, D6 to D9, D11, D12,
D14 and D15. `accounts.md` AC2.5 and AC4.1 (the shown colours of a player's icon, and its credit).

## Builds

The note is the brief: read each point in full, and its introduction first. Pictures and scripts are in
`design/sketches/dark-map/` and `design/sketches/dark-backgrounds/` of the main folder (gitignored, so
they exist only there); `APPROVED.md` in each says how the pictures are made and what was measured.
Nothing in the sketch folders goes in as it is: rebuild it by the project's rules.

### The map

1. **A trial in the real game** [the owner looks] (large). Three lands in two versions each, with one
   unit, one settlement, an info board and the fog's edge, painted and drawn as flat pictures on the
   map. Measured: download size, speed while moving and zooming, sharpness at every zoom, tall things
   that overlap the tile above. The owner looks at it before items 2 to 7 start; items 8 to 17
   do not wait for that look.
2. **The lands** (large). All 10 land types in the final colours, about 6 versions each, chosen so that
   two neighbours of one land never show the same picture. Trees stay inside their tile.
3. **Shore, sea, fog and the background** (large). The fog covers only small, uneven parts of the
   edges. The background is `approved-game.png`.
4. **Units, settlements, pens and fields** (large) in every tribe's colour; tapped units; conquest.
5. **Info boards, badges and event tiles** (large). Storm, animals and baskets in several versions.
   Check the purple tribe on the violet storm.
6. **Markers** (large). Tiles to choose, labels, the button on a tile, the selected unit, exhausted
   land and its counter, the small gold mark, and "Stay here".
7. **What is no longer used** (small): the 3D models, their files, code and checks go.

### Everything around the map

8. **The font** (small). One web font file with thicker strokes, made from
   `docs/original-board-game/APREHISTORY.ttf`, limited to the characters it draws. Every heading and
   button text is checked against them; the rest falls back.
9. **Buttons, boxes and fields** (large). Hide, bright ochre, worn dark boxes and text fields, at any
   size, with a look for mouse over, pressed, not available and keyboard focus. Contrast by axe, and by
   hand where text lies over a picture (FE-11); targets of at least 24 px (FE-05).
10. **The game screen's panels** (large): top bar, tribes, chat, Find, stats board and bottom bar, with
    clear space above the icons in the boxes.
11. **The windows** (large): Discoveries, Traditions, match record and menu, calm behind the text.
12. **The lobby and its background** (large). One picture, `approved-lobby.png`; the random choice and
    the 3 old pictures go. The painted title and tent.
13. **All other screens outside a match** (large): waiting room, log-in, account, saved games, match
    history, privacy, maintenance, test room, and the message for a small screen.
14. **Event pictures and players' pictures** (small). The stored colours stay as chosen; only the shown
    ones are toned.
15. **The end of a match** (small), with a city in each colour, and several side by side for a shared
    win. Checked at 1280x720 with a rematch question.
16. **The tab icon** (small).
17. **The rules page** (large): one look, no dark version. Then the rulebook page, made again.

The generators move to `art/`, cut down to what is used, without comments (TS-03).

Nothing deploys between the items: players see the old look until all of the new one is ready.

## Required scenarios

None new for rules. Scenarios and checks that name the old look or the home screen's 3 pictures are
changed on the record (WF-05).

**Measured:** `initial-download`, `game-screen-code`, `game-assets`, `home-pictures` and
`match-pictures`. Their limits are not raised; if a budget's text names the 3D models, its wording is
changed on the record.

## What the owner can try

The whole site in its finished look: lobby, a match from start to end, the windows and the rules page.

## Known gaps

None for the note: after this phase all its 20 points are live.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- Every screen is compared with its approved picture, and every point of the note is ticked off.
- Screenshots of a match at 1280x720, 1920x1080 and 2560x1440, zoomed in, out and at the start.
- Moving and zooming the map is not slower than before the phase, measured the same way.
- After the deploy the note is renamed to `2026.12.28 - deployed.txt`.

## For the owner's approval

No decision here is hard to undo. "Today" is the site as it is live now. "Your pictures" are the pictures you approved for this phase. The numbers in brackets point to `docs/plan/open-questions.md`.

### What players notice

**On the map** (every line here shows up on the map)

- approved (2026-12-30). **Nothing on the map moves by itself.** Today the water moves; in your pictures it is still, and a still map is also faster. Option: moving water. (Q185.3)
- approved (2026-12-30). **Undiscovered water stays under the fog**, although some of your pictures show open sea there, because open sea would give the shoreline away. Option: as in the pictures. (Q185.4)
- approved (2026-12-30). **Where the sea reaches the end of the fog, the water fades out unevenly into the cave wall.** None of your pictures shows this place. Option: more fog around it. (Q212.1)
- approved (2026-12-30). **The peaks of Mountain Belt are a little smaller than in your picture**, because there they reached over the tile above, and the spec keeps trees and rocks inside their own tile. Option: peaks as in the picture. (Q187.1)
- approved (2026-12-30). **On a Mountain Belt or Sea tile with an event, the middle is free of peaks or fish**, as trees make room on the other lands. Option: the event drawn over them. (Q187.2)
- approved (2026-12-30). **The fog never covers a settlement:** its tents and its tribe's outline lie over the fog's edge, which covers only the land around them. Option: the fog over the outline and the tips of the tents. (Q188.1)
- approved (2026-12-30). **A Human beside a settlement stands a little further to the left than in the trial you looked at**, as in your picture. Option: as in the trial. (Q189.3)
- approved (2026-12-30). **Warriors and a Leader beside a settlement, a pen or a field are a little smaller than a Human there**, because they are two or three people and would reach over the next tile. Your picture shows only a Human there. Option: the same size, over the tile's edge. (Q189.1)
- approved (2026-12-30). **When several tribes have a pen or a field on one tile, there is one pen or field with a flag for each tribe.** Your picture shows only one tribe. Option: a small pen for each. (Q190.1)
- approved (2026-12-30). **A pen or field on a tile with a settlement is small, at the front right.** Your picture does not show this. Option: not drawn, only the board says it. (Q190.2)
- approved (2026-12-30). **A board with four amounts shows them in two rows of two**, larger than in one row. Your pictures show at most three. Option: one row, as today, with very small numbers. Shows up in the panel of a selected tile too. (Q191.1)
- approved (2026-12-30). **The green border for a food type you have a tech for** is a rough band of bright green around the board, which your pictures do not show. On the selected unit's board it lies inside the pale border. Option: a green spot behind the food type. (Q191.2)
- approved (2026-12-30). **Event tiles show the same things as today**, in the new style: a deer with a bird and a small animal, a big and a small basket, in 6 versions. Option: only the animals in your pictures. (Q185.5)
- approved (2026-12-30). **The 6 versions also have a grazing deer, a flying bird, 3 shapes of lightning and different baskets**, in the style of your pictures; all birds are ochre. Option: the one deer and bird of the pictures, only in other places. (Q193.3)
- approved (2026-12-30). **Animals and baskets on a tile with a piece stand smaller beside its board**, all on one side when the other side is taken, so that they do not cover the pieces. Your pictures do not show this. Option: none on such tiles. (Q193.1)
- approved (2026-12-30). **A storm lies under a settlement, a pen or a field**, with its rain and lightning over them, so that they stay visible. Option: the clouds over them. (Q190.3)
- approved (2026-12-30). **The fog covers small parts of a storm and of the silver and green edges**, as in your pictures. Today they lie over the fog. Option: over the fog. (Q193.4)
- approved (2026-12-30). **The selected tile has a thinner, rough pale edge with a soft light**, inside the tribe's outline and the silver or green edge of an event, so that all of them show. Your pictures show only the pale border of the board. A tile pointed at in a list has the same edge, brighter. Option: only the border of the board. (Q194.1)
- approved (2026-12-30). **The words on the orange button of a clicked tile are in the painted font**, like the words of other buttons; your picture shows them in the plain font. The labels on the tiles, such as "Move here", stay plain, as in your pictures, and the spec (UI2.1) says so. Option: plain on both. (Q194.2)
- approved (2026-12-30). **"Stay here" is a pale label, a closed tile has a dark brown one, and far out the mark of a tile to choose is a gold pebble.** Your pictures do not show these. Under the mouse a label is brighter, pressed it is darker. Option: other looks. (Q194.3)
- approved (2026-12-30). **A label reached with the keyboard has a pale ring with dark edges in its own round shape.** Option: the thin pale rectangle of before, hard to see on bright land. (Q195.6)
- approved (2026-12-30). **Find shows its tiles with a rough, bright edge** and darkens the others up to their own uneven outline; their boards stay bright, as today. Option: other looks. (Q194.4)
- approved (2026-12-30). **On an exhausted tile, the event keeps its colours**, as the pieces do: the storm, the animals or the baskets. Option: grey as well. (Q195.2)
- approved (2026-12-30). **A mountain or sea tile has no board, so its exhaustion stone lies where the corner of a board would be**, and exhausted sea is grey and cracked too. Your pictures do not show this. Option: the stone in the middle. (Q195.3)
- approved (2026-12-30). **On the yellow tribe's exhaustion stone the tree is dark**, like the icons on its badges, because a pale tree can hardly be seen on yellow. Option: pale on all stones. (Q195.4)

**In the large picture of the selected tile** (every line here shows up in the panel of a selected tile)

- approved (2026-12-30). **The picture is narrower**: the tile has the same shape as on the map, because the paintings are made for that one angle. Option: a second set of paintings for a wider picture. (Q185.15)
- approved (2026-12-30). **The board is smaller when a piece is there**, and further to the right when a unit stands beside a settlement, a pen or a field, so that it does not cover the unit. Option: one large board everywhere. (Q191.3)
- approved (2026-12-30). **The picture shows the event too**: the storm, or the animals or baskets with the coloured edge. Today it does not. The spec (UI2.5) now says that the picture shows the tile's pieces and its event. Option: the land without the event. (Q193.2)
- approved (2026-12-30). **An exhausted tile is grey there, without the stone**; the line "Exhaustion" below it says whose counter it is. Option: the stone there too. (Q195.5)
- approved (2026-12-30). **The pale outline of the picture is rough**, like the one on the map. Option: a clean line. (Q212.3)

**Font, buttons, boxes and players' pictures** (these show up on the whole site, unless the line says where)

- approved (2026-12-30). **The painted font is on the title, headings and the words of buttons.** Counts, costs, amounts and usernames stay plain; a number in a heading, as in "Round 14", is painted. Option: plain numbers everywhere. (Q185.6)
- approved (2026-12-30). **Marks the font does not have**, such as a question mark, are drawn in the same hand where our own headings and buttons use them; any other character shows in the font of today's headings. Option: today's font for all of them. (Q185.7)
- approved (2026-12-30). **The painted letters are about a third larger than the same text size gives today, with thicker strokes.** Both are built into the font file. Option: larger sizes and a drawn outline set for every heading by itself. (Q186.3)
- approved (2026-12-30). **Buttons that offer a resource or an effect keep the plain font**, as those that name a unit do, because the same words are plain everywhere else. The spec (UI2.1) now says so. Option: painted. Shows up on the boards and in the windows of a match. (Q198.1)
- approved (2026-12-30). **How a button changes, which your pictures do not show:** brighter under the mouse, darker when pressed, a pale line around it with the keyboard, dark with grey words when it cannot be used, and a rough golden line when it is chosen. Option: other looks. (Q198.2)
- approved (2026-12-30). **How a field, a choice and a tick box change, which your pictures do not show:** a little lighter under the mouse, a golden outline with the keyboard, golden when chosen or ticked. Option: other looks. (Q199.2)
- approved (2026-12-30). **The dark hide and the sooty boxes are a little browner and lighter**, as in your picture of the lobby. Option: greyer, as they were first made. The hide shows up outside a match, the boxes in a match too. (Q201.3)
- approved (2026-12-30). **A player's two colours can look a little closer together than 3 to 1 when they were chosen right at that limit**, because the stone's light and shade lies over them; the toned colours themselves never go under it, and the spec (AC2.5) now says that this is what counts. Option: such pictures without light and shade. Shows up wherever a player's picture is. (Q192.1)
- approved (2026-12-30). **The tab icon is exactly the tent beside the title**, without the soft dark rim and the slightly brighter colours of its picture. Option: a second drawing with both. Shows up on the browser's tab. (Q202)

**Outside a match**

- approved (2026-12-30). **The site's title is 38 px high on a screen of 1280x720**, 60 px on larger ones as in your picture, so that the lobby still fits. Option: 60 px everywhere. Shows up above the lobby and the other screens. (Q201.2)
- approved (2026-12-30). **The rough golden line marks what is chosen and what asks for attention:** Private or Public, the player's picture, a refusal, the question before a match starts, and a saved game that waits for the player, which has a green line today. Option: a green line for that game. Shows up in the lobby, the waiting room and the account screens. (Q199.1)
- approved (2026-12-30). **The list for the number of players keeps a small arrow**, which your picture of the lobby does not show; without it, it looks like a field to type in. Option: no arrow. Shows up in the lobby. (Q199.3)
- approved (2026-12-30). **A free place in the waiting room has a broken, worn line around it**, as in your picture of Discoveries. Option: a dark box like a player's. (Q204.1)
- approved (2026-12-30). **"Owner" and "Accepted" in the waiting room stand in small dark patches with worn edges.** Option: a green edge for "Accepted". (Q204.3)
- approved (2026-12-30). **A notice above the lobby or the waiting room has the worn golden edge**, such as "The connection was lost". In a match it stays on slate. Option: the panels' plain edge. (Q205.1)
- approved (2026-12-30). **A panel that has the keyboard focus has the worn golden edge.** Option: a clean golden frame around it. Shows up on the account screens, the human check and the list of players online. (Q204.2)
- approved (2026-12-30). **Where a player chooses the colours of their picture, the two colours are shown exactly as chosen, with rough edges;** the picture beside them has the toned colours. Option: toned there too. Shows up in the account settings. (Q204.4)
- approved (2026-12-30). **The buttons in the account settings are a little narrower**, so that an email address fits beside them. Option: as wide as elsewhere. (Q204.5)
- approved (2026-12-30). **The names of the groups in a match record are golden**, like other headings; today they are white. Option: white. Shows up on the record's page and in its window in a match. (Q205.2)
- approved (2026-12-30). **The privacy notice says that the animal pictures were changed**, because their licence asks for it. Option: no line. Shows up on the privacy page. (Q185.9)
- approved (2026-12-30). **The message for a small screen has the painted tent** in place of a plain icon. Option: no picture. Shows up in a window that is too narrow. (Q205.3)
- approved (2026-12-30). **The privacy notice, the maintenance page and the test room still show no site title**, as today. Option: the title with the tent there too. (Q205.4)

**In a match, around the map**

- approved (2026-12-30). **Only the tribe whose turn it is has the golden line in the tribes panel;** the player's own tribe no longer has one of its own, and nobody has it when the match is over. Option: the winners get it then. (Q206.1)
- approved (2026-12-30). **A tribe that has left has a broken, worn line around it** in the tribes panel, like a free place; the spec (UI2.1) says so in place of "dashed". Option: a dark box. (Q206.2)
- approved (2026-12-30). **The stripe in the event's colour below each event in the top bar is a brush stroke**, in the slightly brighter colours of your picture. Option: today's duller colours. (Q206.3)
- approved (2026-12-30). **The event pictures in the top bar are 48 px**, 2 px larger than today, so that they fit inside the box's edge. Option: 54 px, over the edge. (Q206.4)
- approved (2026-12-30). **"Your units" and "Your settlements" in the bottom bar are golden.** Option: today's muted colour. (Q206.5)
- approved (2026-12-30). **At 1280x720 the buttons of the bottom bar and "Close" and "Clear" in Find are a little narrower**, so that every row still fits when a computer draws the text a little wider. Option: more lines there, with less room for the map and the list. (Q212.2)
- approved (2026-12-30). **"Your board" on the stats board is golden, and the headings below it stay muted**, as in your picture. Option: all golden. (Q207.1)
- approved (2026-12-30). **"Card 10" above a card on another tribe's board is in the painted font**, like other headings. Option: plain. (Q207.7)
- approved (2026-12-30). **On screens narrower than 1920 px the number of tiles in "Your tile bonuses" stands below what the bonus gives**, so that "Leafy Greens" stays on one line. Option: a smaller font. Shows up on the stats board. (Q207.5)
- approved (2026-12-30). **On screens narrower than 1920 px the boxes on the stats board have 10 px clear above the icon and 8 below**, in place of 12 and 10, so that no word is cut. Option: 12 and 10 everywhere, and more scrolling. (Q207.6)
- approved (2026-12-30). **The step of a scouting that comes next has the rough golden line and a brown ground, and the numbers stand on small rough patches.** None of your pictures shows it. Option: no brown ground. Shows up at the top of the screen while scouting. (Q207.2)
- approved (2026-12-30). **The vote to close the match and a refused action have the rough golden line**, as notices have outside a match. Option: a plain dark box. Shows up at the top of the stats board and in an open window. (Q207.3)
- approved (2026-12-30). **A chosen chip in Find is ochre with a golden edge and a glow, and its edge turns golden under the mouse.** Option: the look of a chosen button. (Q207.4)
- approved (2026-12-30). **The number of unread messages on the Chat button stands on a small rough patch**, in place of a rounded one. Option: rounded. (Q209.4)

**In the windows of a match**

- approved (2026-12-30). **The 3 cards to take in Discoveries each have a different uneven edge**, as in your picture. Option: the same edge three times. (Q208.1)
- approved (2026-12-30). **The large picture of a tech has uneven edges too**, like the small one on its card. Option: smooth, as today. Shows up when pointing at a tech. (Q208.2)
- approved (2026-12-30). **On screens larger than 1920x1080 the large picture of a tech no longer runs off the screen.** Option: none, it was a fault from before the phase. Shows up when pointing at a tech. (Q208.3)
- approved (2026-12-30). **Discoveries has the same large pictures and text on a small screen**, so at 1280x720 a player scrolls down to their own cards. Option: smaller pictures and text there. (Q208.4)
- approved (2026-12-30). **The line around a free holding place in Discoveries is fainter than around a free place in the waiting room**, as in your picture. Option: the same line. (Q208.5)
- approved (2026-12-30). **When spirit guidance 4 is paid partly in Health, its price takes two lines at the right edge of its button.** Option: a smaller font on one line. Shows up in Traditions when a tribe is short of Food. (Q209.2)
- approved (2026-12-30). **Text no longer sticks out below a message at the bottom of Discoveries or Traditions**, such as a refused action or a vote. Option: none, it was a fault. (Q209.3)
- approved (2026-12-30). **The match record, what "Close match" does and the question before leaving stand in solid dark boxes**, so that no lines of the stone run behind the text. None of your pictures shows them. Option: straight on the slate. Shows up in those windows and in the menu. (Q209.1)

**At the end of a match** (every line here shows up on the card at the end)

- approved (2026-12-30). **When a match ends with nobody left, there is no picture of a city**, because there is no winner. Option: an empty land. (Q185.8)
- approved (2026-12-30). **Players who share a win each have a squarer picture**, with the Leader and Warriors in front of the city, so that 2 to 4 fit side by side. Option: the wide picture made very small. (Q203.1)
- approved (2026-12-30). **The pictures are put together from the map's paintings**, so the land around the city differs a little from your picture (no coast). Option: painted by themselves. (Q203.2)
- approved (2026-12-30). **On screens narrower than 1600 px the card is tighter**, with a smaller title, so that "Leave room" stays in sight. Option: the same as on a large screen. (Q203.3)
- approved (2026-12-30). **The card "You left the match" has the same worn golden edge.** Option: a dark edge. (Q203.4)

**On the rules page** (every line here shows up on that page)

- approved (2026-12-30). **The page has 4 new pictures of the painted map, taken from the game itself**, with a painted name below each land, unit and settlement. They replace the 4 of the old 3D map, which your note does not name. Options: keep the old ones, or drawings made only for the page. (Q185.12, Q211.1)
- approved (2026-12-30). **The picture of the units shows three tribe colours, one for each kind of unit**, and its text describes the painted units. Option: a row with all four colours. (Q211.2)
- approved (2026-12-30). **The cards have the light hide of Discoveries, as your note says; the icons, hexes and figures stand on a paler hide**, as the icons do in your picture. Icons and small texts on the cards are a little darker, so that they can be read. Option: the hide of Discoveries for all of them. (Q210.1)
- approved (2026-12-30). **The buttons and the search field have straighter sides than in your picture**, like the site's other buttons. Option: almost round ones. (Q210.2)
- approved (2026-12-30). **The buttons "All ages" and "Age 0" to "Age 6" above the cards are in the plain font**, as in your picture, although the words on other buttons are painted. The spec (UI2.1) now says so. Option: painted. (Q210.9)
- approved (2026-12-30). **The names of techs and lands are painted, and the kind of forage on a hex is bold in the plain font.** Option: painted too. (Q210.3)
- approved (2026-12-30). **The pictures of the techs have uneven edges**, as in Discoveries; in your picture they are nearly straight. Option: straight edges. (Q210.4)
- approved (2026-12-30). **The message for a small screen and the maintenance message look like those of the other pages.** None of your pictures shows them. Option: plain text on pale hide. (Q210.5)
- approved (2026-12-30). **Players 2, 3 and 4 have lighter colours in the figure of the start hexes**, so that their numbers are easier to read, and so has the attacker in the figure of an escape. Option: today's darker colours. (Q210.6)

### What players do not notice

**How it is made** (nothing of this shows on the site, unless the line says so)

- approved (2026-12-30). **The spec has the new look from the start of the phase**, and decision D17 lists what your note replaces. Option: each part when it is built. Shows up in the spec. (Q185.1)
- approved (2026-12-30). **The map is still drawn with the 3D library**, now with flat pictures, so choosing tiles, the camera and the fog are kept. Option: a new map from the ground up, with a smaller download. (Q185.2)
- approved (2026-12-30). **The small things that your pictures do not show are on one page of pictures**, which you see together with this list. Option: only described in words. The page is `design/sketches/not-drawn-phase-18/index.html`. (Q185.14)
- approved (2026-12-30). **Phase 19 allows the painted font on the site.** It said that no original font may be there, from before you decided to use it. Option: none. Shows up in the plan of phase 19. (Q185.13)
- approved (2026-12-30). **The font was made with a tool that is not part of the project** (3 free Python packages, run once). The game gets only the finished file, 12 KB. Option: a tool installed with the project. (Q186.1)
- approved (2026-12-30). **The wall behind the map is painted at 1920x1080 and enlarged on larger screens**, as in your picture. Option: painted at the full size, a larger file with a finer grain. Shows up behind the map on a screen larger than 1920x1080. (Q188.2)
- approved (2026-12-30). **Every unit has its own painting in each tribe's colour**, 0.26 MB for the 20 new ones. Option: one painting with the colour as a separate layer, fewer files but more to draw. (Q189.2)
- approved (2026-12-30). **Only the flag of a pen or a field has a painting in each tribe's colour**; the pen and the field have one each. Option: 8 paintings. (Q190.4)
- approved (2026-12-30). **The glowing edges of tiles are computed while playing, not painted**, so they are sharp at every zoom and nothing is downloaded. Option: a painting for each. (Q194.5)
- approved (2026-12-30). **The grey and the cracks of an exhausted tile are computed while playing** from its normal painting, so nothing is downloaded. Option: a second painting of each, about 2 MB. (Q195.1)
- approved (2026-12-30). **The rough edges and the stone of the players' pictures are drawn by the browser** over the unchanged animal files, so nothing more is downloaded. Option: 32 redrawn files. (Q192.2)
- approved (2026-12-30). **The licence file of the animal pictures says that they are toned down and have rough edges.** Option: only the privacy notice says it. Shows up in the file beside the pictures. (Q192.3)
- approved (2026-12-30). **The tent beside the title is a drawn file**, so that the tab icon can be the very same drawing. Option: a painted picture. (Q201.1)
- approved (2026-12-30). **The 3D models are gone.** When a painting does not load, a tile shows in its plain colour, and a plain cone in the tribe's colour stands for a unit or a settlement. Option: nothing there, which would hide the unit. Shows up on the map, only when a download fails. (Q190.5, Q196.1)
- approved (2026-12-30). **A board or badge whose painting does not load is a plain box in the tribe's colour**, so its numbers can still be read. Option: the numbers straight on the land. Shows up on the map, only when a download fails. (Q191.4)
- approved (2026-12-30). **The files of the old pale hide are deleted**; the dark hide has taken its place, and the light hide of the cards and the rules page is a new one. Option: keep files that nothing uses. (Q199.4)
- approved (2026-12-30). **The scripts that drew the old 3D pictures of the map are deleted.** Option: keep them. (Q211.3)
- approved (2026-12-30). **The rules page's pictures lie beside it, and its fonts stay inside it.** Option: the painted font beside it too. (Q210.7)
- approved (2026-12-30). **The rules engine reads the text of each card once and adds up the effects on a tile with less work**, so that the check has room. No rule changes: the simulated matches give the same results. Option: the engine as it was, and a slower check. (Q197.6)

**Checks and budgets** (nothing of this shows on the site)

- approved (2026-12-30). **The words of 3 budgets name the new pictures; their limits do not change.** `game-assets` (8 MB) is the map's paintings. `home-pictures` (300 KB) is the lobby's cave wall, the tent, the pictures of panels, buttons and boxes, and the painted font. `match-pictures` (700 KB) is the match's cave wall, the pictures of panels, buttons and boxes, and the event icons. Option: the old words, which name files that are gone. Shows up in the harness report. (Q185.10, Q186.4, Q196.4, Q198.5, Q199.5, Q200, Q201.5, Q204.6, Q206.6, Q208.6)
- approved (2026-12-30). **The reason why the design rule needs no scenario is longer**: the phase's review compares every screen with your pictures. Option: the old words. Shows up in the list of rules without a scenario. (Q185.11)
- approved (2026-12-30). **The check that text can be read also covers the new grounds:** the labels on the map (Q194.6), the buttons (Q198.4), the light hide of the cards (Q208.7) and the pale hide of the rules page (Q210.10). It leaves out text that is fully see-through, because nobody sees it. Option: only by eye. Shows up in the browser tests.
- approved (2026-12-30). **That check does not count the ochre inside the title's letters as their background.** The title on the wall is judged by eye. Option: a title in one plain colour. Shows up in the browser tests. (Q201.4)
- approved (2026-12-30). **The tool `gltf-validator` is removed**: it only checked the files of the 3D models. Option: keep a check with nothing to check. (Q196.2)
- approved (2026-12-30). **The browser test of the rules page is four tests in place of one**, each within the normal time limit; they check the same things. Option: one test with a longer limit. (Q211.4)
- approved (2026-12-30). **The test that a room answers every refused message waits until the room has saved before it sends its messages**, because a busy disk made the answers late. It checks the same, with the same limit. Option: as it was, failing now and then on a busy computer. (Q197.7)

### Protected files

These files decide what the checks measure, so changing them needs your approval (WF-04). `npm run protected` lists every one of them. No limit was raised, and everything that still exists is tested as before. They show up only in the checks and the harness report, and those in `tools/rulebook/` on the rules page.

- approved (2026-12-30). **`package.json`:** the step `npm run models` leaves the check, because the 3D models it checked are deleted; with it go `tools/check/validateModelsTool.ts`, `modelProblems.ts` with its test, `MODELS_FOLDER.ts` and `gltf-validator.d.ts`. Option: a check with nothing to check. (Q196.2)
- approved (2026-12-30). **`package.json` again:** `npm run types` and `npm run lint:format` keep the tools' own caches, because most files do not change between two checks. Option: no caches, and about 26 seconds more for these two steps. (Q197.3)
- approved (2026-12-30). **`vitest.config.ts`:** the engine's and the client's test files share their workers, and the server tests load the source as one bundle, because loading was most of their time. Every test still runs, and coverage counts the same files. Option: each file loaded by itself, slower. (Q197.1, Q197.2)
- approved (2026-12-30). **New in `tools/check/`: `bundleSource.ts`, `bundledSourcePlugin.ts` and `sourceFilesIn.ts`:** they make that bundle. Option: as in the line above. (Q197.2)
- approved (2026-12-30). **New in `tools/check/`: `headingAndButtonTexts.ts` with its test, `indexClientSources.ts`, `ClientSources.ts` and `charactersOfFontFace.ts`:** a test that every heading and button text uses only characters the painted font draws. Option: only by eye. (Q186.2)
- approved (2026-12-30). **`tools/harness/measureGameAssets.ts` with its test, `runProjectChecks.ts` and the new `MAP_PAINTINGS_FOLDER.ts`:** the budget `game-assets` counts the paintings in `public/map/` in place of the 3D models. The limit stays 8 MB. Option: none, the models are gone. (Q185.10, Q196.4)
- approved (2026-12-30). **`tools/harness/HOME_PICTURES.ts` and `measureHomePictures.ts` with its test:** the budget `home-pictures` counts the one cave wall in place of the largest of the 3 old pictures, and also the painted font, the tent and the pictures of buttons, boxes and the broken line. The limit stays 300 KB. Option: leave the new files out, and the budget says too little. (Q185.10, Q186.4, Q198.5, Q199.5, Q200, Q201.5, Q204.6)
- approved (2026-12-30). **`tools/harness/MATCH_PICTURES.ts` and the test `measureMatchPictures.test.ts`:** the budget `match-pictures` counts the new cave wall in place of the drawn sea, and also the pictures of buttons, boxes, the broken line and the light hide of the cards. The limit stays 700 KB. Option: leave the new files out, and the budget says too little. (Q185.10, Q198.5, Q199.5, Q206.6, Q208.6)
- approved (2026-12-30). **`tools/harness/picturesSection.ts` with its test:** the harness report shows the island's screenshots and no longer the pictures of the 3D models. Option: none, the models are gone. (Q196.3)
- approved (2026-12-30). **`tools/harness/waitOnSite.ts` and `moveSiteTimesBack.ts`:** a `wait` in a scenario lasts as long as the scenario says, also on a busy computer. Option: as it was, failing under load. (Q197.4)
- approved (2026-12-30). **`tools/harness/SITE_SERVER.ts` and `seedSiteGiven.ts`:** the tool that plays the site's scenarios looks up the time columns when a server starts, sets a match's end last, and leaves out requests that change nothing. Option: as it was, slower. (Q197.4)
- approved (2026-12-30). **`tools/harness/SITE_SCENARIO_SERVERS.ts`, `tools/simulator/simulateInParallel.ts` and `simulationWorker.ts`:** 5 local servers for the site's scenarios in place of 3, and the simulated matches one by one on half of the computer's threads. The same scenarios and matches. Option: as it was, slower. (Q197.5)
- approved (2026-12-30). **`tools/simulator/findLeaks.ts` and `findShorelineLeaks.ts`:** each message is written out as text once in place of twice. The same checks for hidden information. Option: as it was, slower. (Q197.8)
- approved (2026-12-30). **`tools/rulebook/`, the look of the rules page:** `page/style.css`, `page/cards.js`, `buildRulebookPage.ts`, `readPageAssets.ts`, `renderPageHeader.ts`, `RULEBOOK_PATHS.ts`, and the two messages with their tests (`withLargerScreenMessage.ts`, `withMaintenanceMessage.ts`, new: `siteMessageStyle.ts`). Option: the old look. (Q210, Q211.2)
- approved (2026-12-30). **`tools/rulebook/`, the pictures of the rules page:** the new `PAGE_PICTURES.ts` lists the 14 pictures of its look, and `expectedRulebookFiles.ts` and `checkPublishedRulebook.ts` compare them with the published page too. `withSiteTechPictures.ts` with its test is now `withSitePictures.ts`, for these pictures too, and `writeRulesPageToSite.ts`, which puts the page on the site, uses it. Option: the pictures inside the page. (Q210.7)
- approved (2026-12-30). **`tools/rulebook/buildRulebookPage.test.ts`:** new tests that every picture of the look is published beside the page, that the page has no dark version, and that the painted font draws every painted text. Option: only by eye. (Q210.8)

## Waiting for the owner

- [x] **A look at the trial of the map** (item 1), before items 2 to 7. Needed when 1.2 is done; items 8 to 17.1 go on meanwhile.
  - What: does the painted map look right in the real game, near and far, while moving and zooming?
  - Steps: the coordinator starts the game on this computer from the phase branch and gives the owner the pictures, the measured figures and the address `http://localhost:8787`. The owner opens it, creates a
    room, joins it in a second (private) window, starts the match, and moves and zooms the map. Then the owner says "go on", or what to change.
  - Check: the owner says so. Done 2026-12-29: the owner has looked; items 2 to 7 go on.
- [x] **Publishing the rulebook page again** (item 17.2; claude.ai, "Dawn of Man rules"): the go-ahead. It can be given at any time, also now for the whole phase, as in phase 17. Until the page is published,
  `npm run check` fails at `harness:check` from the moment the page changes.
  - Steps: the owner says yes.
  - Check: the owner says so. Done 2026-12-29: "yes, publish it when it's finished". So it is published once, when 17.2 is finished and its checks pass, without asking again; not after 17.1, whose commit names the one failure of `harness:check`.
- [x] **A look at the rules page on claude.ai** (item 17.2), which Claude could not open. Nothing waits for it.
  - What: does the page show its pictures, above all the cave wall at the top, the pale hide behind the text and the hide of the cards?
  - Steps: open https://claude.ai/artifact/C3ajXJTmhAjnh292wPRuNa, look at the top, then choose "All discovery cards" in the menu.
  - Check: the owner says so. Done 2026-12-30: "Rules are good".
- **To look at with the approval before the deploy** (nothing to do now): one page of pictures of the small things that were not drawn in the approved pictures (Finish, step 1).

No secret, key, account or dashboard setting is needed. Maintenance needs nothing from the owner: `npm run release` switches it on, and the Deploy workflow
switches it off when the deploy succeeds (phase 17, item 10; Q178). The deployer follows "Deploying" in
`docs/plan/README.md`.

## Progress

Written by the starter (2026-12-28).

**Order:** 1.1, 1.2, then the owner's look. Meanwhile, without waiting for it: 8, 9.1, 9.2, 14, 12.1, 12.2, 16, 13.1, 13.2, 10.1, 10.2, 11.1, 11.2, 15, 17.1. As soon as the owner has said "go on", and after the
item then running: 2, 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 6.1, 6.2, 7. Last: 17.2.

What depends on what: 1.1 before 1.2, 15 and 12.2 (it brings the generator of the units, settlements and tent into `art/`); 8 before 9; 9 before 10, 11, 12.2, 13, 15 and 17.1; 12.1 before 17.1; 12.2 before 16 and 13;
11.1 before 17.1 (the light hide of the cards); 2 before 3 to 7; 14 before 5.2 (the same lightning, stag and basket); 7 after 2 to 6; 17.2 after 6 and 17.1. Two small jobs that fit one helper: 14 and 16 after 12.2, 7 and 17.2.

**For every builder:**
- Read the point of the note, its introduction, the part of `APPROVED.md` and Q185 first; then look at the approved pictures of your item only.
- **The sketches** exist only in the main folder and are gitignored: read them, never change, move or delete them. Nothing goes in as it is: the parts that are used are written anew in `art/`, in small files,
  without comments, as `art/tech-pictures/` and `art/event-icons/` are. Where two generators differ, the newest counts: `olive-island.cjs` for the lands, `final-boards.cjs` for the boards.
- **The spec has the new wording already** (Q185.1). When something turns out otherwise, change the spec first, in a `HARNESS:` commit.
- **Views and rules do not change.** `exhaustedBy`, `eventSpot`, the winners and the players' icons are all in the view.
- **The rulebook page** (`npm run harness:check` compares it with the published one) is made from `--font-heading`, `--font-body` and the `--colour-resource-*` and `--colour-stat-*` tokens of `designTokens.css`, the icons in
  `src/client/icons/`, `docs/design/map/` and `tools/rulebook/`. Leave these as they are until item 17; give new things a new name, such as a token of its own for the painted font.
- **Colours and sizes** go into `designTokens.css` (FE-08). Pictures: WebP, with sharp, which is in the project.
- **Contrast:** `e2e/expectReadableOnPanels.ts` finds text by the picture it lies on (`PANEL_PICTURES`). Every new surface that carries text goes on that list. Text on a button counts too. Over a scenery, judge by eye (FE-11).
- **Budgets:** `initial-download` 200 KB, `game-screen-code` 600 KB, `game-assets` 8 MB, `home-pictures` 300 KB, `match-pictures` 700 KB. Look at the harness report after your item and write the figure into your note.
- **Time of the check:** little room is left of its 5 minutes. On 2026-12-28, with only texts changed and `TEMP` and `TMP` in `node_modules/.cache/` on D:, three runs gave: one test of `simulateMatch.test.ts` over its
  5 seconds (it passes alone), everything passed but in 5.17 minutes, and green in 4.66. The first item that adds many tests makes room, without raising a limit or testing less.
- `tools/check/`, `tools/harness/`, `tools/rulebook/`, `package.json`'s check scripts and the check configs are protected (WF-04): one line each under For the owner's approval.
- Browser tests locally: only the spec files of your screen, `--workers=2`, nothing listening on 8787 first (CF-06). The finisher commits the screenshots.

### The map

- [x] **1.1 The trial's paintings** (large). Point 4 and 5.
  - The generator in `art/map/`: the parts of `olive-island.cjs` for three lands in two versions each (take Forest, Highlands and Wetlands: tall trees, crags and pools), a Human, a settlement and one light hide board. Split it so that
    the other lands and pieces can be added later. It must be able to paint one tile alone with transparent edges, not only a whole island.
  - The files in `public/map/` as WebP. `APPROVED.md` measured 15 to 22 KB a tile at 512 px and quality 60. Try other sizes too: a tile is large when zoomed in at 2560x1440.
  - Measure `game-assets` over `public/models/` and `public/map/` together until item 7 (Q185.10).
  - **Done (2026-12-28).** 25 files in `public/map/`, 461 KB together: `forest-`, `highlands-` and `wetlands-` `1` and `2` (19 to 27 KB each), the same six with `-clear` (15 to 24 KB), and `human-`, `settlement-` (34 KB) and `board-`
    `blue`, `red`, `purple` and `yellow`, with `board.webp` for a tile without a tribe (8 to 9 KB each). `game-assets` with the models: 3.28 MB of 8. The average ground colours of the three lands are within 3 of 255 of `approved-land-colours.png`.
  - **More than the item asked:** `-clear` is the same tile without what stands in its middle, because the approved pictures have no trees or crags under a settlement; it is also meant for event tiles, pens and fields. The Human, the settlement and
    the board are in all 4 colours, because a match has at least 2 tribes.
  - **To paint again:** `node art/map/paint_map.mjs` for all (about half a minute, the same bytes each time), or with the starts of names, as in `node art/map/paint_map.mjs forest human-red`. `--out <folder>`, `--size <width of a tile picture>` and `--quality` are for trying
    out. A new land is one file in `art/map/lands/` and a line in `LANDS.mjs`; a new piece is one in `pieces/` and a line in `PAINTINGS.mjs`; the number of versions is `VERSIONS` there.
  - **Size chosen: 512 px at quality 75.** Forest 1 at 384, 512 and 768 px, quality 60: 13, 19 and 32 KB. A tile is at most about 400 px wide in a match (2560x1440, zoomed in fully, by calculation), and there 512 px looks the same as 768. A screen with more pixels than that
    would need 768. At 512 px, 10 lands in 6 versions with their `-clear` ones are about 2.5 MB by estimate.
  - **For 1.2, sizes:** the painter's unit is 1/320 of a tile's width, so 1 unit of the scene is 184.75 of them (320 / √3). All paintings are made for the camera's tilt, so their planes face the camera. In units, from `art/map/paint/frames.mjs`:

    | Painting | Pixels | Width x height | Its point on the map, from the left and the top |
    |---|---|---|---|
    | tile, settlement | 512 x 576 | 336 x 378 (1.819 x 2.046 in the scene) | the tile's middle: 168, 212 |
    | human | 171 x 289 | 112 x 189 (0.606 x 1.023) | the feet: 48, 170 |
    | board | 354 x 232 | 232 x 152, the board itself 200 x 120 as in `BOARD_SIZE.ts` | the board's middle: 116, 76 |

    In the approved pictures the Human's feet are 14 to the left of and 26 below the tile's middle, and on a settled tile 104 to the left and 66 below, at 0.84 of the size. The top of a board is 36 above the middle (211 wide), and with a piece on the tile 27 below it (150 wide).
  - **For 1.2, drawing:** every tile has the same uneven outline, whose opposite sides fit into each other (`art/map/paint/tile_edge.mjs`), so any two tiles join, and the shore of 3.1 can follow it. Measured on 12 tiles put together: no gap at 404 px a tile; at 40 px the lines between tiles are up to 40 % see-through in places, so keep something dark under them. Reeds and tent poles stand out above the tile: draw row by row from the back,
    without the depth test. The settlement has the tribe's rough outline and its trodden earth in the picture, so `HexRing` is not needed under it; it goes on a `-clear` tile. The board has the light and the dark spot behind its two icons and the middle line; icons, numbers and the green of a better
    amount are still drawn over it. Use mipmaps: far out a tile is about 40 px wide.
  - **The fog's edge has no painting.** It is a shape over the tiles and belongs in `FOG_SHADER.ts` (1.2). The approved one is in the last lines of `olive-island.cjs`, from `if (df < 100)`: `tongue`, `t` and `tight` make the small, uneven parts over the land.
  - Only looked at as pictures put together outside the game; nothing in the game shows them yet.
  - The full check was green in 4.58 of its 5 minutes, with `TEMP` and `TMP` in `node_modules/.cache/` on D:. No test was added, only one changed.
- [x] **1.2 The trial in the game** [then the owner looks] (large). UI2.2.
  - **First, before anything changes,** measure today's map on a build of master, with all 84 tiles open, at 1280x720 and 2560x1440: the time per drawn frame while dragging and while zooming, the same way each time, with the
    script kept for the finisher (exit criterion "not slower"). Write the figures here.
  - The three lands, the Human, the settlement, the board and the fog's edge become paintings; all other lands stay as they are. `HexTile.tsx`, `TileShape.tsx`, `PieceMarker.tsx`, `HexBoardPlane.tsx`, `tileModelNameOf.ts`,
    `useMapModels.ts` and `Fog.tsx` with `FOG_SHADER.ts` are where. The camera has one fixed tilt (`CAMERA_TILT.ts`) and never turns, so a painting made for that tilt can stand upright to it. Rows further back are drawn
    first, so that tall things overlap the tile above.
  - Clicking must still hit the tile and not the see-through part of a painting. `drawHexPicture.ts` and `SelectedHexDrawing.tsx` draw the panel's large picture (UI2.5) from the same scene.
  - Write here: download size, time per frame beside today's, sharpness at every zoom, and how overlapping looks. Make pictures near, at the start and far out at 1920x1080 for the owner, in a folder of the scratchpad named here.
  - End with the item under Waiting for the owner. The owner's answer goes under this item, word for word.
  - **Built (2026-12-29); the owner's look is still open.** Forest, Highlands, Wetlands, the standing Human, the settlement, the boards and the fog's edge are paintings, on the map and, but for the fog, in the panel's large picture; everything else is as it was.
    A picture that does not load leaves the 3D model in its place, and the console names it. The code is in `src/client/map/paintings/`.
  - **Pictures for the owner** (1920x1080): `C:\Temp\claude\s\134916115932\scratchpad\trial-pictures\near.png`, `start.png` and `far.png` there, and `later-in-a-match.png`. The start has two players' first tiles, chosen so that all five are painted lands.
  - **Time per drawn frame,** all 84 tiles open, today's map beside the painted one, measured straight after each other on a quiet machine (NVIDIA GT 1030). Each figure is the middle run of 3, in ms: the middle frame, and in brackets the time that 95 % of the frames stay under.

    | Screen | View | Movement | Today's map | Painted map |
    |---|---|---|---|---|
    | 1280x720 | whole map | dragging | 16.7 (32.9) | 16.8 (33.6) |
    | 1280x720 | whole map | zooming | 18.6 (34.0) | 17.8 (32.7) |
    | 1280x720 | near | dragging | 20.0 (35.8) | 19.3 (35.1) |
    | 1280x720 | near | zooming | 19.8 (35.1) | 18.9 (35.3) |
    | 2560x1440 | whole map | dragging | 25.5 (40.4) | 27.0 (40.8) |
    | 2560x1440 | whole map | zooming | 31.7 (53.2) | 31.4 (48.9) |
    | 2560x1440 | near | dragging | 47.4 (61.1) | 36.0 (56.0) |
    | 2560x1440 | near | zooming | 41.0 (59.0) | 35.2 (54.1) |

    No slower beyond the spread between runs: single runs differ by up to 19 ms near and 8 ms on the whole map. The one slower figure, dragging the whole map at 2560x1440, was 1 ms faster and 1 ms slower in two earlier pairs, taken before the last change to the drawing order.
  - **To measure again (the finisher):** `npx playwright test --config map-speed.config.ts`, with nothing else running and nothing on 8787; about 4.5 minutes. The script is `e2e/map-speed/`. On a busy machine the figures are up to three times as high and the 2560x1440 test runs into its
    5 minutes: measure again when it is quiet. For "before", build commit `7ba303d` (its map is master's) and measure it in the same hour.
  - **Download:** the 25 paintings are 461 KB, on top of the 3D models (2.8 MB), which stay until item 7; `game-assets` 3.28 of 8 MB. The map's code grew by 2 KB to 275 KB compressed; `game-screen-code` 445 of 600 KB, `initial-download` 157 of 200 KB.
  - **Sharpness:** looked at far out (a tile about 95 px wide) and zoomed in fully (about 385 px) at 2560x1440, and in between at 1920x1080: sharp in all, so 512 px is enough. The amounts on a board with a piece cannot be read far out, as today.
  - **Overlapping:** tents, spears, reeds and trees stand over the tile above without a cut or a gap; a board lies over the piece's feet. Painted and 3D tiles side by side look mixed, and a silver or green event edge crosses the painted settlement; both go with items 2 to 5.
  - **A fault found and mended:** two neighbours in one row had the same place in the drawing order, so their edges depended on which picture loaded first, and `e2e/undiscoveredMap.spec.ts` failed. Now every tile has its own place (`tileOrderOf.ts`).
  - **Checks:** full check green in 4.56 minutes. Browser tests, run locally: 9 spec files of the map at 1280x720, and `undiscoveredMap`, `island` and `mapView` also at the two larger sizes. All pass on the committed code. The new screenshots are not committed (the finisher's).
  - **For later items:** clicks go to an unseen hex under each painting and an unseen rectangle over each board, never to the painting. A new land is a name in `PAINTED_LANDS.ts`, and the number of versions is `LAND_PAINTING_VERSIONS.ts`. A new layer keeps to `PAINTING_RENDER_ORDERS.ts` plus `tileOrderOf`. The fog's edge reads two
    masks, the fog and the discovered land; over water it is looser than over land (3.2). The picture in the panel is now drawn in the map's own tilt, so its tile is narrower (Q185.15).
  - **The owner's answer (2026-12-29):** "Seems correct so far - parts are still old 3D art of course". Taken as "go on": items 2 to 7 start.
- [x] **2 The lands** (large). Waits for the owner's look. All 10 land types in the colours of `approved-land-colours.png`, about 6 versions each, Sea included.
  - `eventVersionAt.ts` already chooses versions so that neighbours differ (3 groups of neighbours times 2); use it for the lands in place of `variantNameOf.ts`. Test over a whole island that no two neighbours of one land share a picture.
  - Trees, rocks and peaks stay inside their tile (`within` in `olive-island.cjs`). The panel's large picture (UI2.5) shows the painted tile.
  - **Done (2026-12-29),** by two builders. 120 files in `public/map/` (10 lands, 6 versions, each also `-clear`), the whole folder 2.58 MB with the pieces. `landPaintingNameOf.ts` chooses with `eventVersionAt`; a test over every hex of the map checks that no two neighbours share a version, also when one has a
    piece. No picture has a tree, rock or peak more than 4 of the painter's units outside its tile (a tile is 320 wide); only grass and reeds stand out above.
  - **Colours,** compared with patches of `approved-land-colours.png`: the middle colour over the 6 versions is within 9 of 255 of it for Forest, Shrublands and Taiga. Wetlands is up to 16 lighter beside where the board's shadow lies in the approved picture. Tundra matches in one patch (within 5) and is darker in the other,
    where the approved picture has snow and only some versions do. No colour was changed.
  - **Looked at in the game:** the whole island near and far, and the panel's large picture (UI2.5) for 9 lands; Mountain Belt only on the map. The panel still shows the 3D shore beside a coastal tile (3.1).
  - **Checks:** full check green in 4.57 minutes. `game-assets` 5.4 of 8 MB (with the 3D models, until item 7), `game-screen-code` 445 of 600 KB, `initial-download` 157 of 200 KB. `undiscoveredMap`, `island`, `mapView` and `eventSpots` pass at all three sizes (18 tests, local). The new screenshots are not committed (the finisher's).
  - **Differs:** smaller peaks on Mountain Belt, and `-clear` pictures for Mountain Belt and Sea (Q187).
  - **For later items:** `node art/map/paint_map.mjs` paints 3 pictures at a time; the lands take about 1.5 minutes. `-clear` keeps trees and rocks only at the sides, outside 108 of the painter's units from the middle. **3.1:** a Sea tile is open water without a shore or shallows, at the height of the land, so today's 3D shore
    is hidden along it; its water is `art/map/finish/sea_ground.mjs`. The ring still has the 3D water and looks lighter. **5.2:** the lands' versions use `eventVersionAt` too.
- [x] **3.1 Shore and water** (large). Waits for the look. The ring of water, the Sea hexes and the shore along every coastal edge (`coastPiecesOf.ts`, `discoveredSeaOf.ts`, `seaModelNameOf.ts`). Still pictures: `WaterClock.tsx`, `MovingWaterMaterial.ts`
  and what serves only them go (Q185.3). The invariant `views-hide-the-shoreline` and M3.3: nothing of an undiscovered shore shows.
  - **Done (2026-12-29).** The ring of water is the painted Sea, so both have one colour. Along every coastal edge lie three paintings, cut to their tile: `shallows-` and `shore-` (cliff, rocks, seaweed) in the water, named after the side where the land is, and
    `beach-` on the land; 6 sides in 3 versions, 54 files. `coastPiecesOf.ts` chooses them, and only beside a discovered Sea hex or the outside of the island. What stands near a land tile's edge (trees, reeds, rocks) is drawn once more over its beach from a
    `-front` picture, 108 files, or the sand would cut it off. Nothing on the map moves by itself any more.
  - **Looked at in the game** at 1920x1080: far, near, partly discovered, inland water, and the panel's large picture for two coastal lands and a Sea hex. The panel shows the tile's own beach, or a Sea tile's own shore, and nothing outside its outline.
  - **The speed measurement was wrong and is mended.** The moving water drew extra frames, which the script in `e2e/map-speed/` counted, so the figures under 1.2 are too low for both maps and cannot be compared with these; without the moving water the script also
    hung at the end of the zoom. It now asks for reduced motion, which stops the old water too, and never zooms past the end. Measured the same way within an hour and a half, middle frame of 3 runs, in ms (95 % of the frames stay under the figure in brackets):

    | Screen | View | Movement | Before the phase (`7ba303d`) | After item 2 | Now |
    |---|---|---|---|---|---|
    | 1280x720 | whole map | dragging | 23.4 (31.2) | 23.0 (31.5) | 18.6 (26.5) |
    | 1280x720 | whole map | zooming | 25.6 (35.2) | 25.3 (33.2) | 20.2 (27.9) |
    | 1280x720 | near | dragging | 26.5 (34.1) | 26.8 (34.6) | 21.6 (29.3) |
    | 1280x720 | near | zooming | 25.7 (34.4) | 24.5 (33.4) | 19.9 (27.5) |
    | 2560x1440 | whole map | dragging | 31.2 (39.5) | 32.1 (40.6) | 26.8 (34.2) |
    | 2560x1440 | whole map | zooming | 36.9 (47.6) | 38.5 (50.0) | 34.0 (46.8) |
    | 2560x1440 | near | dragging | 42.3 (50.9) | 43.0 (50.1) | 40.0 (47.4) |
    | 2560x1440 | near | zooming | 37.3 (47.8) | 39.2 (50.8) | 33.6 (46.5) |

    The coast alone cost 2 to 7 ms a frame. That is more than won back because the scene is no longer built anew at every step of a drag or zoom (`MapScene` keeps what it drew until something other than the camera changes): keep every property that `GameMap.tsx` gives it the same while only the camera moves.
  - **The finisher** measures `7ba303d` again with the mended `e2e/map-speed/` and `map-speed.config.ts` copied into it.
  - **Download:** 162 new files, 1.57 MB. `game-assets` is 7.0 of 8 MB until item 7 takes the 3D models (2.8 MB) away, so **items 4 and 5 have about 1 MB**; if that is not enough, take `tiles.glb` (2.4 MB, only the reserve for a painting that does not load) away before them. `game-screen-code` 445 of 600 KB, `initial-download` 157 of 200 KB.
  - **Checks:** full check green in 4.62 minutes. `island`, `mapView`, `eventSpots`, `actOnMap` and `undiscoveredMap` pass at all three sizes (local). `undiscoveredMap` first failed: two paintings on one water hex had the same place in the drawing order, so their order depended on which loaded first; now each side has its own place (`coastOrderOf.ts`), and the
    test passed twice at every size. The new screenshots are not committed (the finisher's).
  - **For later items:** `PAINTING_RENDER_ORDERS.ts` has the new layers, and `tileOrderOf` takes smaller steps. A painting can be cut to a smaller outline (`NamedPainting`), so that see-through parts are not drawn. **3.2:** the fog still uses its looser edge over water. **5.2:** the silver, green and storm edges of today's events cover the beach; every painting in one layer needs a place of its own in the drawing order. **7:** `tiles.glb` still
    holds the old shore, sea and coast models, used only when a painting does not load.
- [x] **3.2 Fog and background** (large). Point 2. The fog's uneven edge over the discovered tiles (`FOG_SHADER.ts`, `fogMaskOf.ts`, `drawFogSwirls.ts`); the same shape and size in every match, and undiscovered water stays under it (Q185.4). It must not hide a board, a piece or
  a label.
  - `approved-game.png` as WebP, 2560x1440 (56 KB at quality 55), from the scene `sea` of `approved-generator.cjs`, moved to `art/`. It replaces `public/backgrounds/map-sea.webp`; `art/blender/drawn_sea.mjs` goes. `--colour-map-ground` becomes its middle
    colour. `MATCH_PICTURES.ts`, the text of `match-pictures` (Q185.10), `e2e/hideDrawnSea.ts`, `e2e/undiscoveredMap.spec.ts`.
  - **Done (2026-12-29).** The cave wall is `public/backgrounds/match-wall.webp`, 56 KB (the old sea was 251), painted by `node art/cave-wall/paint_cave_wall.mjs sea` in about 10 seconds; it looks the same as `approved-game.png`. `--colour-map-ground` is its
    average colour. `e2e/hideDrawnSea.ts` is now `hideCaveWall.ts`.
  - **The fog** has the brush strokes and ink lines of the approved pictures in place of soft clouds, computed on the graphics card, so there is no picture to load. Its edges had their final shape since 1.2, over land and over water; they stay. **A fault mended:** the fog cut off
    the tips of a settlement's tents and parts of its outline; now it lies under settlements (Q188.1), and `tileOrderOf.test.tsx` checks the order.
  - **Looked at in the game** at 1920x1080 (whole map, half way and near, partly discovered, and with only the tiles of the pieces discovered) and at 2560x1440 (whole map), beside the approved pictures.
  - **Speed,** on a quiet computer, the middle frame of the middle run of 3, in ms, in the order of the table under 3.1 (its last column in brackets): at 1280x720 18.0 (18.6), 19.2 (20.2), 21.0 (21.6), 19.3 (19.9); at 2560x1440 29.2 (26.8), 34.2 (34.0), 38.8 (40.0), 34.2 (33.6). So it is as fast as after 3.1, but
    for 2 ms while dragging the whole map at 2560x1440, and still faster than before the phase. The fog skips the parts where nothing of it shows.
  - **Checks:** full check green in 4.82 minutes on a quiet computer. While the computer was busy with other programs, every step passed but it took 5.08 to 5.48 minutes, and the commit before this item took 5.15 in the same hour. `match-pictures` 144 of 700 KB, `game-screen-code` 445 of 600 KB, `initial-download` 157 of 200 KB. `undiscoveredMap`, `island` and `mapView` pass at all three sizes (local); `island` at 2560x1440 first failed because the map's list was not there within 5 seconds on the busy computer, and passed when run alone. The new screenshots are not committed (the finisher's).
  - **For 12.1:** add `scenes/hunt.mjs` to `SCENES.mjs`, a `wall/WARM_TONE.mjs` with every field of `SEA_TONE.mjs` (the sketch leaves out those that are 1 or 0: `paintStrength`, `relief` and `crackDepth` are 1, `patchiness` is 0, and its five lights are the default list in `approved-generator.cjs`), a line in
    `WALLS.mjs`, and the land animals beside `SEA_ANIMALS.mjs`. Left out here because the sea does not use them, to be added to `paint_animal.mjs` from the sketch: hair, bristles, worn patches, mane, tusks, `lean`, a tone and a shade pigment for each animal, the pigments `soot` and `chalk` (chalk only for
    tusks), the hunters and the dots. Take the random numbers in the sketch's order, or the picture differs from the approved one.
  - **For 4.2 and 5.2:** what stands on a tile is drawn after `PAINTING_RENDER_ORDERS.fog`, or the fog covers it.
- [x] **4.1 Units** (large). Waits for the look. Human, Warrior and Leader, standing and tapped, in 4 tribe colours (`unitModelNameOf.ts`). One painting with a separate layer for the tribe's colour is smaller than 4 paintings; the approved picture decides.
  A tapped unit sits on the ground (UI2.2). Units on and beside a settlement: `piecePlaceOf.ts`.
  - **Done (2026-12-29).** The tapped Human, and the Warrior and Leader standing and tapped, are painted in 4 colours: 20 files in `public/map/`, 0.26 MB. As in the approved picture, a Warrior is a pair and a Leader stands between two others. The standing Human's files are unchanged.
    One painting for each colour, not a layer (Q189.2). `art/map/people/`: `POSES.mjs` holds the standing and the sitting pose, `UNIT_GROUPS.mjs` who stands where.
  - **Looked at in the game** at 1920x1080, half way and near: every unit in blue and red, alone, on event tiles, beside a settlement, and Warriors beside a pen. Purple and yellow only as pictures outside the game. A unit in the panel's large picture was not looked at.
  - **Beside another piece** (`PAINTED_PLACES.ts`): Warriors and Leader at 0.72 so that they stay inside their tile (Q189.1), the Human 12 units further to the left (Q189.3). The board covers a foot of the one on the right.
  - **Checks:** full check green in 4.76 minutes. `island`, `actOnMap`, `eventSpots`, `undiscoveredMap` and `mapView` pass at all three sizes (21 tests, local). `game-screen-code` 446 of 600 KB, `initial-download` 157 of 200 KB. The map's speed was not measured (the finisher's). The new screenshots are not committed (the finisher's).
  - **For later items:** paintings and models together are 7.23 MB, so **4.2 and 5 have about 0.75 MB** of `game-assets`; `tiles.glb` (2.4 MB) can go first (3.1). **7:** `unitModelNameOf.ts` also names the paintings, so rename it instead of deleting it; `piecePlaceOf.ts` places only 3D models now. **15:** the people for the end of a match are `paintPerson` in `art/map/people/person.mjs`.
- [x] **4.2 Settlements, pens and fields** (large). Settlement, village, city, pen and field in 4 colours; the outline of a settled hex; a conquered settlement or domestication takes the new tribe's colour. Not drawn yet: a unit on a pen or a field.
  - **Done (2026-12-29).** Village and city in 4 colours, the pen, the field and a flag in 4 colours: 14 new files in `public/map/`, 0.38 MB. They look as in the approved picture. The settlement's files are unchanged. A piece's colour comes from the tribe that has it in the view, so a conquered
    settlement changes colour by itself; the outline is part of its painting. Drawings: `art/map/pieces/` and `art/map/animals/` (`beast.mjs` draws the cow and the goat).
  - **Not in the approved picture:** a unit stands at the left of a pen or field, as beside a settlement; one pen or field with a flag for each tribe (Q190.1); a small pen or field beside a settlement (Q190.2), where a pen on dark land is hard to read far out.
  - **A fault mended:** a storm covered the settlement, pen or field on its tile. Now they are drawn over the clouds, under the outline of the selected tile and the glow of a tile to choose (Q190.3); `tileOrderOf.test.tsx` checks it.
  - **`tiles.glb` is gone** with the code that chose its models (Q190.5). `game-assets` is 5.21 of 8 MB, so **item 5 has about 2.7 MB**. A tile whose painting does not load shows in its plain colour; this was not looked at in the game.
  - **Looked at in the game** at 1920x1080, whole map and near: all levels in all 4 colours, pens and fields alone, with units, with two flags, beside settlements and on event tiles; purple and yellow units on the map and in the panel's large picture (UI2.5), with nothing wrong in them.
  - **Checks:** full check green in 4.83 minutes. `island`, `actOnMap`, `eventSpots`, `undiscoveredMap` and `mapView` pass at all three sizes (21 tests, local). `game-screen-code` 446 of 600 KB, `initial-download` 157 of 200 KB. The map's speed was not measured (the finisher's). The new screenshots are not committed (the finisher's).
  - **For later items:** **5.1:** in the panel's large picture the board covers half of a tapped Warrior or Leader beside a settlement, because the board is much larger there than on the map. **5.2:** the lightning crosses a settlement on a storm tile; beasts for the events can go into `art/map/animals/BEASTS.mjs`; keep the clouds under
    `PAINTING_RENDER_ORDERS.settlement`. **6.1:** the ring of the selected tile covers a settlement's outline and the edges of its huts, and pointing at it in the list pales it. **7:** `tile_models.py`, its line in `build.py` and the README, and the tiles in `harness/screens/models/` are still there; `DOMESTICATION_MODEL_NAMES.ts` also names the paintings, so
    rename it; `settlements.glb` and `units.glb` show only when a painting does not load. **15:** the city for the end of a match is `city` in `art/map/pieces/city.mjs`.
- [x] **5.1 Boards and badges** (large). Waits for the look. `hexBoardSvg.ts`, `pieceBadgeSvg.ts`, `heightOfBoard.ts`; UI2.2 and UI2.5. Light hide with a dark border, pebbles for badges, the tribe's colour at the top, the event's bottom border, the green border
  and numbers for techs. The numbers keep the system font (UI2.1). Not drawn yet: the green border of a food type tech. A board with four amounts must stay readable at match size.
  - **Done (2026-12-29).** The badges are painted pebbles, standing and tapped, in 4 colours; the strip under an event tile's board, the pale border of the selected unit's board and the green one of a food type tech are paintings with the board's own outline: 14 new files in `public/map/`,
    51 KB. The boards' files are unchanged. Icons and numbers are drawn over them with worn spots, a better amount on a green brush stroke, all in the approved sizes. Four amounts stand in two rows (Q191.1). `heightOfBoard.ts`, named above, was already gone.
  - **The panel's large picture mended:** the board of a tile with a piece is smaller, and further to the right when a unit stands beside another piece, so the whole unit shows (Q191.3).
  - **A painting that does not load, looked at in the game** (its files blocked): the land shows in its plain colour, on the map and in the panel, with its shore, event, settlement and units on it. **Mended:** without its painting a board had only dark numbers straight on the land; now a board or badge is a plain box there (Q191.4).
    In the panel's picture there is no such box; the lines below it say the same.
  - **Looked at in the game** at 1920x1080 (whole map and near) and 1280x720, in all 4 colours: all borders alone and together, event strips, boards with 1 to 4 amounts, tapped and standing badges. The amounts on a board with a piece cannot be read far out at 1280x720, as before.
  - **Checks:** full check green in 4.62 minutes. `island`, `actOnMap`, `eventSpots`, `undiscoveredMap` and `mapView` pass at all three sizes (21 tests, local). `game-assets` 5.27 of 8 MB, `game-screen-code` 447 of 600 KB, `initial-download` 157 of 200 KB. The map's speed was not measured (the finisher's). The new screenshots are not committed (the finisher's).
  - **For later items:** the worn spots take about 2 ms a board when the board is first drawn (measured outside the game). **5.2:** the strip's three colours are in `art/map/pieces/event_strip.mjs`, for the tile's edges. The purple tribe's unit, badge and board can be told from today's storm. **6.1:** the selected unit's board is done;
    `daubSvg.ts` and `wornPictureSvg.ts` can draw the labels. **6.2:** the exhaustion counter is the pebble of `art/map/pieces/pebble.mjs` with a tree; `PieceBadgeOnBoard.tsx` shows how a stone is placed on a board.
- [x] **5.2 Event tiles** (large). `src/client/map/events/`. Storm, animals and baskets as paintings in 6 versions (UI2.2; two neighbours never have the same small animal), silver and green edges in place of the glow. Take the lightning, stag and
  basket of item 14. Check a purple tribe on the violet storm, and a "Move here" label over an event picture. `e2e/eventSpots.spec.ts`.
  - **Done (2026-12-29).** 26 new files in `public/map/`, 0.51 MB: 6 storms (`storm-N` for the clouds, `storm-N-sky` for rain and lightning), 2 deer, badger, fox, rabbit, 2 birds, 5 baskets, and a silver and a green edge. Drawings in `art/map/events/` and `art/map/animals/`. `eventLayersOf.ts` says what is drawn on a tile, in which
    place and order; `eventRoomOf.ts` where the pieces leave room. A test over every hex of the map checks the 6 versions and that no two neighbours share one. The old drawings, their shaders and the glow are gone.
  - **The edge** is one painting, drawn smaller inside a settlement's outline and inside the ring of the selected tile. Clouds and edges lie under the fog, so its uneven edge covers small parts of them (Q193.4); animals, baskets, rain and lightning lie over it.
  - **More than the item asked:** the panel's large picture shows the event too (Q193.2). `public/event-icons/easy-going.webp` is painted again, with no visible change.
  - **Looked at in the game** at 1920x1080 (whole map, half way and near) and 1280x720, with made-up matches: every event on tiles alone, with a unit, a settlement, a pen, a field and several of them, and at the shore. A purple tribe's outline, board, badge and people can be told from the storm. "Move here" hides the top of a
    storm and the upper part of the baskets, but the event can still be told by its board's strip and what shows beside the label; over animals the label was only seen on tiles with a piece.
  - **Checks:** full check green in 4.62 minutes. `eventSpots`, `island`, `actOnMap`, `undiscoveredMap` and `mapView` pass at all three sizes (21 tests, local). Paintings and models are 5.78 of 8 MB, `game-screen-code` 440 of 600 KB, `initial-download` 158 of 200 KB. The map's speed was not measured (the finisher's). The new screenshots are not committed (the finisher's).
  - **For later items:** **6.1:** the gold ring covers most of an event's edge and its fill pales the storm; when the ring of the selected tile gets thinner, change its size in `eventEdgePlaceOf.ts`. Animals and baskets are drawn over the glow (`eventBesidePieces` in `PAINTING_RENDER_ORDERS.ts`). **6.2:** the deer no longer steps back
    for the exhaustion counter, because the counter moves to the board; until then the old counter covers it. Check the new stone beside the deer, with and without a piece.
- [x] **6.1 Choosing on the map** (large). Waits for the look. `TileGlow.tsx`, `TileButtons.module.css`, `TileStepButtons.tsx`, `ClosedTileLabels.tsx`, `goldTile.ts`, `FoundTile.tsx`: golden torch edge, painted gold label, brighter clicked tile with an orange button, the selected
  unit, the small gold mark, and the edges and shade of Find. Moving has no second button (UI2.2). Not drawn yet: the pale "Stay here", the dark label of a closed tile, the gold mark.
  - **Done (2026-12-29).** The edges of the tiles to choose, the clicked, the selected, the pointed-at and the found tile are one shader (`TORCH_SHADER.ts`) with a look for each in `TORCH_LOOKS.ts`; `tileGlowsOf.ts` says which tile has which, one for each tile, and `edgesOnTile.ts` how far inside it lies.
    7 new files in `public/map/`, 42 KB: 4 labels, 2 marks (`art/map/pieces/label.mjs`) and the shade of Find. The labels are stretched with `border-image`; under each lies its plain colour, for when the painting does not load (not looked at).
  - **The known faults are gone:** a settlement's outline and an event's edge show in full around the selected tile, and nothing pales the storm or the settlement. UI2.5 did not say that the panel's picture shows the event; now it does.
  - **Looked at in the game** at 1920x1080 (near, half way, whole fog), and parts at 1280x720 and 2560x1440: moving, exhausting with a clicked tile, all steps of scouting, Find with and without tiles to choose, a selected and a pointed-at tile with a settlement and an event. A pressed label, the pale mark and the keyboard focus were not looked at.
  - **Checks:** full check green in 4.70 minutes. `actOnMap`, `chooseOnMap`, `scoutOnMap`, `sharedPlace`, `island`, `mapView`, `eventSpots`, `undiscoveredMap` and `tileNames` pass at all three sizes, `clickTargets` at 1280x720 and 2560x1440 (local). After the first four and `clickTargets` only the stretching of the labels changed (no more seam);
    `scoutOnMap` passed again with it. `game-screen-code` 440 of 600 KB, `initial-download` 158 of 200 KB. The map's speed was not measured (the finisher's), and `e2e/map-speed/` has no glowing tiles. The new screenshots are not committed (the finisher's).
  - **For later items:** **9.1:** the orange button on a tile has its own painting and the painted font already; its mouse over and pressed looks are `filter: brightness` in `TileButtons.module.css`, to bring in line with the others. **10.2:** the outline around the panel's large picture is still a clean line (`GameScreen.module.css`). **6.2:** a label covers the top of a tile's piece; check it beside the new counter.
- [x] **6.2 Exhausted land** (small). Grey and cracked, pieces in colour, also with an event or a settlement on it; the counter at the top left of the board (`ExhaustionCounterMarker.tsx`), beside badges.
  - **Done (2026-12-29).** The land, its beach and what stands on it are drawn grey and cracked by a shader (`EXHAUSTED_SHADER.ts`) from the same paintings: `useMapPaintings.ts` keeps an `-exhausted` one of every land and coast painting, and `paintingNameOnHex.ts` chooses. No new file is downloaded. The counter is the pebble of the
    badges with the bare tree of the approved picture (`ExhaustionCounterOnBoard.tsx`); `HexBoardWithStones.tsx` places the board, the badges and the counter.
  - **Looked at in the game** at 1920x1080 (whole map, half way and near), with half of all tiles exhausted: every land, Sea and Mountain Belt, the 4 colours of the stone, all three events, a unit, a pen and a field, the shore, and "Move here" above the stone; in the panel's large picture only an exhausted tile under a storm. Exhausted land under a settlement cannot
    happen (W4.2, W4.3) and was not looked at.
  - **What 6.1 did not see:** a pressed label is darker, and the pale mark is a pale pebble; both are right. **Mended:** the keyboard focus was a pale rectangle, hard to see on bright land, now a pale ring with dark edges in the label's shape; a mark whose painting does not load was invisible, now it is a plain dot. A label whose
    painting does not load can be read on its plain colour.
  - **Speed with 30 glowing tiles:** the glow costs about 2 ms a frame, but the labels were painted anew at every step, 17 ms at 2560x1440, and that was slower than before the phase. **Mended:** each label has a layer of its own (`will-change` in `TileButtons.module.css`). `e2e/map-speed/` now measures without and with 30 tiles to choose, in turn on the
    same page. Middle frame of the middle run of 3, in ms:

    | Screen | View | Movement | Before the phase (`7ba303d`), none / 30 to choose | Before the mending, none / 30 | Now, none / 30 |
    |---|---|---|---|---|---|
    | 1280x720 | whole map | dragging | 22.8 / 25.6 | 17.6 / 22.5 | 17.3 / 21.7 |
    | 1280x720 | whole map | zooming | 24.9 / 27.7 | 18.9 / 26.4 | 19.0 / 24.9 |
    | 1280x720 | near | dragging | 26.2 / 28.7 | 21.0 / 28.6 | 20.8 / 25.7 |
    | 1280x720 | near | zooming | 24.9 / 28.1 | 18.4 / 25.6 | 18.3 / 24.4 |
    | 2560x1440 | whole map | dragging | 29.5 / 40.2 | 26.8 / 46.2 | 28.2 / 32.6 |
    | 2560x1440 | whole map | zooming | 35.8 / 53.2 | 33.9 / 59.7 | 34.2 / 40.7 |
    | 2560x1440 | near | dragging | 41.0 / 58.2 | 39.0 / 65.8 | 38.5 / 44.8 |
    | 2560x1440 | near | zooming | 36.3 / 53.2 | 34.0 / 60.0 | 32.9 / 39.2 |

    So the middle frame is faster than before the phase everywhere. The slowest 5 % of the frames with 30 tiles at 2560x1440 are over 61 to 73 ms now, except for 43 to 51 while dragging the whole map; before the phase they were over 44 to 63. The 2560x1440 column "Before the mending" was measured with a slightly cheaper glow that was not kept, because it changed nothing. A video was playing on the computer at times, so disturbed runs were measured again.
  - **For the finisher:** the figures "before the phase" are these; to measure `7ba303d` again, copy `e2e/map-speed/` and `map-speed.config.ts` into a worktree of it, run `npm run db:migrate:local` there first, and see that nothing is left on 8787. The whole measurement takes about 12 minutes.
  - **Checks:** full check green in 4.65 minutes. `actOnMap`, `chooseOnMap`, `scoutOnMap`, `sharedPlace`, `island`, `mapView`, `eventSpots`, `undiscoveredMap` and `clickTargets` pass at their sizes (36 tests, local); `island` at 2560x1440 first failed because the map's list was not there within 5 seconds, as once in 3.2, and passed when run alone. `game-screen-code` 442 of 600 KB. The new screenshots are not committed (the finisher's).
  - **For later items:** **10.2:** the outline around the panel's large picture is still a clean line. **17.2:** the new pictures of the rules page can show an exhausted tile.
- [x] **7 What is no longer used** (small). After 2 to 6. `public/models/`, `MODEL_FILES.ts` and every model file of `src/client/map/`, `npm run models` with its two files and `gltf-validator` (WF-09, and protected: the check leaves because
  there is nothing left to check), the model scripts of `art/blender/` and their README, `harness/screens/models/`. `game-assets` measures only `public/map/` (Q185.10). `docs/enforcement.md`, `docs/stack.md`. `docs/design/map/` stays until 17.2.
  - **Done (2026-12-29).** All of the above is deleted. `MapModelPart` is now `paintings/MapPainting.ts`, `DOMESTICATION_MODEL_NAMES` is `paintings/DOMESTICATION_PAINTINGS.ts`, and `unitModelNameOf` is part of `unitPaintingNameOf.ts`. `MapArt` and `useMapArt` are gone: the map uses `useMapPaintings`.
  - **What stays:** `PieceMarker.tsx` with `piecePlaceOf.ts`, for a piece whose painting has not loaded, and `MapLights.tsx` with its two tokens, because that cone and the plain tile of `TileShape.tsx` are lit. The design scripts in `art/blender/` stay: `docs/design/map/`, the tab icon and the home backgrounds are made with them.
  - **Looked at in the game** at 1920x1080: the island with every land, unit, settlement, pen and field looks as before and asks for no model file; with the paintings of the Human, the Warrior, the settlements, the pen and the field blocked, cones in the tribe's colour stand in their places.
  - **Download:** 2.8 MB less. `game-assets` 5.4 of 8 MB, now all paintings.
  - **Checks:** full check green in 4.95 minutes, the third run: the first stopped at `roomRejections.test.ts` and the second at `simulateMatch.test.ts` (below), and nothing but the plan's texts changed in between. `harness:check` and `unused` are green in it. `island` passes at 1920x1080 (local). `game-screen-code` 428 of 600 KB (442 before), `initial-download` 158 of 200 KB.
  - **For the finisher:** two tests have little time to spare. `simulateMatch.test.ts` ("an attack waits for its escape", 1.3 seconds alone, 2.2 to 2.5 alone with coverage) took 4.9 to 5.5 seconds of its 5 in four runs of all engine tests with coverage, three of them over, also on a quiet computer; it was over its time
    before this phase's work too (see "Time of the check"). `roomRejections.test.ts` ("closes in a waiting room too") got 27 of 30 answers within its 1 second once and passed in the next 10 runs, 7 of them under load; the cause is not known. Neither the engine nor the server was changed in 6.2 or 7. They need room without a raised limit or less testing.

### Everything around the map

- [x] **8 The font** (small). Point 7; Q185.6 and Q185.7. One WOFF2 file with thicker strokes, 1.36 times today's heading size with a 0.75 px stroke in the approved picture. The font draws only A-Z, a-z, 0-9 and `+ , - . :`; its other characters are empty, so limit
  it with `unicode-range`. Draw the marks that our own headings and buttons use.
  - Python has no fontTools on this computer. A tool for making the font is a development dependency (WF-09), or runs once outside the project with its steps in `art/`.
  - A test lists every fixed heading and button text and fails on a character that is neither in the font nor meant to fall back. Its size counts in `home-pictures`, not in `initial-download` (size-limit counts scripts and styles).
  - **Done (2026-12-29).** `public/fonts/painted-hand.woff2` (12.2 KB) and its style rule `src/client/styles/paintedFont.css`, both written by `art/font/painted_font.py` (steps in its README; Q186). `home-pictures` is 251 KB of 300, `initial-download` 157 KB of 200, `game-screen-code` 445 KB of 600. The full check was green in 4.54 of its 5 minutes, with `TEMP` and `TMP` in `node_modules/.cache/`; the new test takes 0.6 seconds.
    All headings that used Alegreya SC are painted now, with the season, the groups of the match record and the names of cards ("Card 11"); the names of players in headings are plain (`.username` in `GameScreen.module.css`, `.owner .ownerName`).
    The words of buttons are not painted yet: 9.1 brings the buttons to one place first and paints them there.
  - **Differs from the item:** the extra size is in the font file, not in the size tokens, and the file has no empty characters, so `unicode-range` lists exactly what it draws.
  - **For later items, using it:** `font-family: var(--font-painted)`, with today's font size and no stroke, larger size or letter spacing of its own. It is one weight and is never made bold by the browser. The line's height is as before, and the capitals stand in its middle, so the
    paddings of the sketches (4 px more above, 2 less below) are not needed. A text is about 10 to 20 % wider than in Alegreya SC, most of it in the wide spaces. `--font-heading` (Alegreya SC) stays as the fallback and for the rules page; `--letter-spacing-heading` is gone.
  - **For 9.1:** put `--font-painted` on the words of a button and `--font-body` on counts, costs, amounts and usernames in it (UI2.1), and on buttons that name a unit, a settlement or a tile. The font's test already reads every button's text.
  - **For new headings and buttons:** `tools/check/headingAndButtonTexts.test.ts` reads every `h1` to `h6`, `legend`, `button` and `a`, also through properties, constants and functions. Write an apostrophe as `{"'s board"}`, not `&apos;`. A text with a mark the font lacks fails: draw it in `art/font/marks.py`
    or change the text. The font has `? ( ) ' / · ✓ −` and `–` besides its own.
  - **For 10.2 and 11:** headings that look like small labels stay plain ("Card row", "Your cards", "Complete cards", "Learnings" groups, "Resources", "Who can join"); 11.1 and 11.2 compare them with their approved pictures.
  - **For 15:** at 1280x720 "The match is over" takes two lines in its card.
  - **For 17.1:** the rules page builds its fonts itself (`readPageAssets.ts`), so it needs the font file and rule there. The test does not read its headings; today they need only the apostrophe and the `–` of "2–4", which the font has.
- [x] **Room in the check** (small, extra). Before 9.1. `npm run check` took 4.95 of its 5 minutes after item 7; `simulateMatch.test.ts` takes 4.9 to 5.5 s of its 5 in full runs, and `roomRejections.test.ts` once gave 27 of 30 answers within its 1 s, cause not known (it may be a real fault).
  Make them faster at the cause: no raised limit, no fewer games, samples, cases or assertions, no less coverage. Aim: about 4.5 minutes or less, shown by 3 full runs in a row.
  - **Stopped (2026-12-29)** by the coordinator when the 9 minutes were up, without a report: done so far: an unfinished start that bundles the source for the tests, not checked; next: read it, then finish or redo it; uncommitted changes: yes (`vitest.config.ts`, and new in
    `tools/check/`: `bundleSource.ts`, `bundledSourcePlugin.ts`, `sourceFilesIn.ts`). `vitest.config.ts` and `tools/check/` are protected: list them if they stay, and make sure that coverage still counts the same source files.
  - The check run on these uncommitted changes after the stop failed at `harness` (4.74 minutes) on two timed scenarios: "chat: A second message within 2 seconds is refused, not saved and not counted" and "closing: An answer given just within the minute still counts". Cause not looked into: the unfinished changes or slow answers under load; the run on the committed code of item 7 passed both.
  - **Done (2026-12-29).** Three full checks in a row are green in 4.33, 4.32 and 4.29 minutes (4.95 before). After a run without the caches of `tsc` and Prettier, or with many files changed, expect some seconds more; that was not timed as a full check.
    The time went to: a browser page for every client test file, loading the source for every server test file, fixed card texts read again at every step of the engine, and lint, types, simulation and site scenarios together on a full processor.
    - Test files share workers, the server's source is bundled, `tsc` and Prettier keep caches (Q197). The engine reads each card text once and adds up effects with less work; the simulated matches use 17% less computing and give the same results. "An attack waits for its escape" takes 2.1 seconds with coverage.
    - **The two timed scenarios** failed from load, not from the bundle, which the harness does not use: they failed again with other changes, and "The room stays until 24 hours" once too. Their margin is 1 second, and the driver's `wait` used half of it on a quiet computer. Fixed in the driver (Q197.4).
    - **`roomRejections.test.ts` shows no fault in the server.** With the disk of the temp folder kept busy, the answers came up to 3.5 seconds late and all of them arrived (120 sets), and the old test failed in the same way (28 of 29). The likely reason is that a room holds its answers until its earlier write is on the disk (MP-03). The test now waits for that write before it sends; limit and
      assertions are the same.
  - **For later items:** a client test file no longer starts with a fresh browser page or fresh modules: put back what a test changes on `window` (address and storage are done for you). A site scenario with a `wait` takes at least 1 second.
  - **Known, left as it is:** the first site scenario after a tab was closed by maintenance waits about 10 seconds for that tab's close, on one of the 5 servers.
- [x] **9.1 Buttons** (large). Point 6; UI2.1. Hide with uneven edges at any size, bright ochre for the main one, and mouse over, pressed, not available and keyboard focus. `controls.module.css`, `ChoiceButtons.module.css`, `site.module.css` and the buttons in the other modules: bring
  them to one place first. `border-image` is how the slate does it (`--slate-edge`). A list button that names a unit or settlement is small and plain. Targets of 24 px (`e2e/clickTargets.spec.ts`).
  - **Done (2026-12-30),** by two builders; the first was cut off and its work was checked and finished. Every button is made in `src/client/Buttons.module.css`: `hide` (painted words), `plain` (plain font), `main` (ochre) and `chosen`, with all their states; `figures` is the plain font
    for a count, an amount or a username inside a painted button. The other modules keep only size and place and take the look with `composes`. `ButtonText.tsx` paints the words and leaves everything from the first amount on plain. The pictures (24 KB) come from `node art/button-panels/paint_button_panels.mjs`, the same bytes each time (Q198).
  - **Checks:** full check green in 3.55 minutes. `home-pictures` 275 of 300 KB, `match-pictures` 171 of 700, `initial-download` 159 of 200, `game-screen-code` 429 of 600. Browser tests, local: 37 tests of 20 spec files at 1280x720, and `discoveryCards`, `firstPath` and `statsPanel` at the two larger sizes, all pass.
    The states were looked at in the lobby: at rest, under the mouse, pressed, with the keyboard focus and not available. The new screenshots are not committed (the finisher's).
  - **For later items:** a new button takes `composes: hide` (or `plain`, `main`) and no colours, border or states of its own. A small one sets `--button-edge-width: var(--button-edge-width-small)`. The styles are in a CSS layer, so a module's own rule always wins over them. `home-pictures` has 25 KB left until 12.1 takes the old backgrounds out.
  - **For 9.2:** still in the old look because they are not buttons: the choice "Private / Public" (`RoomAccessField`), the colour fields and animal pictures (`AccountSettings`), text fields, selects and tick boxes. They are the last users of `--colour-button`, `--colour-button-hover` and `--colour-button-border`, besides borders.
  - **For 10.2:** the chips of Find keep their old look. In "Your tile bonuses" at 1280x720 "Leafy Greens" takes two lines and is tight in its button.
- [x] **9.2 Boxes, panels and fields** (large). Dark sooty patches, the rough golden line, worn text fields, selects, radio buttons and the hand-drawn tick box; the dark smoked hide panel for the site in place of the pale one (`Hide.module.css`, `Slate.module.css`, `public/hide-panels/`).
  The slate stays in a match.
  - **Done (2026-12-30).** Every box and field is made in `src/client/Boxes.module.css`: `box` (sooty patch), `marked` (golden line), `field` (text field, list and colour field), `tick` and `ring`, with their states. The site's panels are dark smoked hide with light text (`Hide.module.css`), and headings in them are golden, as in `approved-lobby-panels.png`.
    The new look is on all boxes and fields outside a match, on the chat also in a match, and on the tick boxes of Discoveries and trade rewards. The pictures (24 KB with the panel's) come from `node art/boxes/paint_boxes.mjs`; the ring, tick box and arrow are small SVG files drawn by hand in `public/box-edges/`. The slate is unchanged. (Q199)
  - **Not done here, left to their own items:** the other boxes in a match still have the old look: top bar and tribes (10.1), stats board, Find, the tile's panel and scouting (10.2), Discoveries and Traditions (11.1, 11.2), the end of a match (15).
  - **Checks:** full check green in 3.68 minutes. `home-pictures` 208 of 300 KB (275 before, the pale hide was 87 KB), `match-pictures` 182 of 700, `initial-download` 159 of 200, `game-screen-code` 430 of 600. Browser tests, local, all pass: 16 spec files with screens of the site, the chat, the end of a match and Discoveries at 1280x720, and 7 of the site's at the two larger sizes.
    Looked at: lobby, account, waiting room, chat, match record, maintenance and test room. Not looked at in the game: a tick box in Discoveries. The new screenshots are not committed (the finisher's).
  - **For later items:** a new box takes `composes: box` (with `marked` for the golden line) and only size and place of its own; `--box-edge-width` is 14 px, a small one sets `var(--box-edge-width-small)`. The edge is painted over the padding, so keep at least 10 px of it. A box that scrolls needs a real `border-width` (6 px in `RoomChat`), or its text runs over the edge.
    The patch is a `background-color`, and the folder is `box-edges`, not `...-panels`: so `expectReadableOnPanels` counts the patch as a layer on the panel's picture. **11.1, 17.1:** the light hide is not in `public/hide-panels/`. **11.2:** `MatchRecord` no longer needs to know its panel. **10.2:** in the match's chat at 1280x720 the field for a message is narrow.
- [x] **10.1 Top bar, tribes and bottom bar** (large). `approved-whole-screen.png` and its close-up. `GameScreen.module.css` (849 lines). UI1.3: at 1280x720 a tribe's age stays on one line (Q182.2) and both rows of the bottom bar fit, with the painted font too.
  - **Done (2026-12-30).** Each tribe stands in a dark worn box, with the golden line around the one whose turn it is and a broken line around one that has left; the colour squares have rough edges. The event spots are worn boxes with a painted stripe in the event's colour, which had been missing since item 5.1.
    The bottom bar was already right from 8 and 9.1; only its two headings are golden now (Q206). At 1280x720 a tribe's age stays on one line, also beside "23 (+14)", both rows of the bottom bar are whole, and the longest event names fit in the top bar; `statsPanel` checks all three.
  - **Checks:** full check green in 3.64 minutes. `match-pictures` 185 of 700 KB, `initial-download` 160 of 200, `game-screen-code` 431 of 600. Browser tests, local, after the last visual change, all pass: `eventSpots`, `statsPanel`, `closeVoteAndLeaving`, `sharedPlace`, `tribeBoards` and `scoutOnMap` at all three sizes,
    and `clickTargets`, `firstPath`, `everyoneAway`, `endOfMatch` and `turnTimeOut` at 1280x720. Three tests failed at 2560x1440 while a second run was started beside the first and removed its files; alone they pass. The new screenshots are not committed (the finisher's).
  - **For 10.2:** `composes: box` on the slate looks as approved without more; under 1920 px wide use `--box-edge-width: var(--box-edge-width-small)`. `clip-path: var(--brush-stroke)` in `designTokens.css` makes a bar a brush stroke, for Food and Health too; it was tried on a bar 6 px high and up to 170 px long, so look at it on the longer ones.
    `--rough-swatch` with a `border-radius` of a third of the size gives a small rough patch, perhaps for the chips of Find. Still in the old look in `GameScreen.module.css`: `.card` (also used by Discoveries and scouting), `.rejection`, `.hexUnit` and `.hexPicture`. On the board, "Your board" and the headings below it ("Units") are muted; in the
    approved picture "Your board" is golden and "Units" is muted.
  - **For the finisher:** a screenshot of a match can show plain coloured tiles while the map's paintings are still loading; take it again.
- [x] **10.2 Stats board, Find, chat and the tile's panel** (large). `StatsPanel`, `FindPanel`, `RoomChat`, `SharedPlace`, `ScoutingSteps`, `EndOfMatch`'s place excepted (15). Boxes: about 12 px free above the icon and 10 below. Food and Health as brush strokes. Chips for Find. No word cut at any size (UI2.1).
  - **Done (2026-12-30).** The boxes of the stats board, the resources, the large picture of the selected tile, the pieces listed below it, the steps of a scouting and the cards on another tribe's board are dark worn boxes. Food and Health are brush strokes, Find has small uneven chips, and "Your board" is golden.
    The vote to close the match and a refused action have the worn golden line; the box of a refused action is as tall as before. The chat had its look from 9.2; at 1280x720 its field for a message is a little wider (Q207).
  - **Checks:** full check green in 3.75 minutes. `initial-download` 160 of 200 KB, `game-screen-code` 431 of 600; no picture was added. Browser tests, local, after the last visual change, all 48 pass at all three sizes: `statsPanel`, `sharedPlace`, `scoutOnMap`, `tribeBoards`, `closeVoteAndLeaving`, `endOfMatch`, `chat`, `clickTargets` and `dailyLimits`.
    Looked at: these screens at 1280x720 and 1920x1080, the board and the tile's panel at 2560x1440, and another tribe's cards with a price to steal, which no browser test shows. The new screenshots are not committed (the finisher's).
  - **Mended on the way,** both at 1280x720 and found by the new check: "Find on the map" and its "Close" were 11 px too wide for their panel, and a tile bonus "on or next to Waterbody" ran over its place. `partsWiderThanTheirPlace.ts` finds such parts; `statsPanel` and `sharedPlace` use it for the board, the chat, the tile's panel and two rows of Find, and `statsPanel` checks the clear space above the icons.
  - **For 11.1:** `HeldCards` with `.card` and `.cardHeading` in `GameScreen.module.css` shows only the cards on another tribe's board, and is done; the window has its own `.card`. `--rough-swatch` also cuts a light chip behind a food icon (`.tileKindOnPaper` in `StatsPanel.module.css`), and `.icon` in `FindPanel.module.css` is a chip with an edge, made of two cut
    layers so that its count can stick out. The Give up buttons and tick boxes need nothing more.
  - **For 11.1 and 11.2:** `--brush-stroke-long` in `designTokens.css` is for a bar of 200 px and longer, `--brush-stroke` for a short one. A box that sticks to its place over other text needs a ground of its own (`background: var(--slate)`), as `.vote` and `.asked` in `EndOfMatch.module.css` have. `partsWiderThanTheirPlace(locator)` checks a window for cut words; it also reports what sticks out on purpose.
  - **For 11.2:** the vote is done and was looked at in a window too. The box of a refused action is done, but was looked at in the stats panel only.
- [x] **11.1 Discoveries** (large). Point 9, `approved-discoveries.png`. Light hide, calm in the middle (`paint-page.js`, kinds `card` and `pale`), solid dark boxes behind text (`solid`), larger tech pictures with uneven edges, broken outline for a free place, tick box.
  - **Done (2026-12-30).** The cards to take are pieces of light hide, calm in the middle and rough only near their uneven edges; the cards held are dark boxes that hide the lines of the slate, and a free holding place has a faint, broken line. The pictures of the techs are 76 px wide in place of 60, with uneven edges,
    and the text beside them is 15 px in place of 13. The tick box was done in 9.2. The light hide is 3 pictures (20 KB) from `node art/boxes/paint_boxes.mjs`, drawn by `light_hide.mjs` (Q208).
  - **Mended on the way:** on screens larger than 1920x1080 the large picture of a tech ran off the screen for most cards, also before the phase. A new test in `discoveryCards.spec.ts` shows the cards with the longest texts and finds cut words and a large picture that is not whole on the screen.
  - **Checks:** full check green in 4.66 minutes (3.75 at item 10.2; the cause was not looked into). `match-pictures` 205 of 700 KB, `initial-download` 161 of 200, `game-screen-code` 432 of 600. Browser tests, local, after the last visual change, all pass: `discoveryCards` and `techPictures` at all three sizes, `clickTargets` and `closeVoteAndLeaving` at 1280x720.
    Looked at: the window at all three sizes beside the approved picture, with long texts, a choice, mastering and the large picture. Not looked at: a list of complete cards. The new screenshots are not committed (the finisher's).
  - **For 11.2:** a dark box that hides the lines of the slate, for a tradition: `composes: box` with `background-color: var(--colour-soot-solid)`, as `.held` in `DiscoveriesWindow.module.css`; the padding there is 22 px. `showMadeUpView` with a changed view (as in `e2e/viewWithCards.ts`) shows a window with any contents without playing to it,
    and `partsWiderThanTheirPlace` checks it. `GameDialog` itself was not changed; only `.painting` in its styles, which Discoveries alone uses.
  - **For 17.1:** the light hide is `.light` in `Hide.module.css`: `border-image: url("/hide-panels/light-hide.webp") 64 fill / 64px / 6px round`, with `light-hide-2.webp` and `-3` for the neighbours, text in `--colour-text-on-light-hide` and headings in `--colour-heading-on-light-hide`. One picture is ground and edge together and fits any size; a box less than about 140 px high needs
    a smaller width than 64 px, or a thin seam shows across it. Keep about 22 px of padding. The pale hide of the page (`pale` in `paint-page.js`) is not painted yet: give `lightHideColourAt(seed, colours)` its three colours. `clip-path: var(--rough-picture)` with `filter: var(--shadow-around-picture)` on the element around it gives a tech's picture its uneven, dark edge.
- [x] **11.2 Traditions, match record, menu and questions** (large). `approved-traditions.png`; `GameDialog`, `TraditionsWindow`, the match record in a window, leaving, close vote, and the choices that open in a window.
  - **Done (2026-12-30).** Each tradition stands in a solid dark worn box, and the numbers of the spirit guidances are painted, as in the approved picture. The match record, the text below "Close match" and the question before leaving have a solid dark box too. The questions that open in a window (close vote, rematch) had their look from 10.2 and 15 (Q209).
  - **Mended on the way:** text stuck out below a message at the bottom of Discoveries and Traditions. A new test in `traditions.spec.ts` shows Traditions late in a match, with a price in Food and Health and with a refused action, and finds cut words; `endOfMatch` and `closeVoteAndLeaving` look for cut words in the match record and the menu.
  - **Checks:** full check green in 4.42 minutes: the harness 131 seconds, the engine's tests 21, the other tests 77, the rest about 33. It is under 4.5 minutes, so the cause was not looked into; the harness took 102 seconds in the usual run named at 12.2. `initial-download` 161 of 200 KB, `game-screen-code` 432 of 600; no picture was added.
    Browser tests, local, after the last visual change, all 45 pass at all three sizes: `traditions`, `endOfMatch`, `closeVoteAndLeaving`, `discoveryCards`, `chat` and `clickTargets`. The new screenshots are not committed (the finisher's).
    Looked at: Traditions beside the approved picture, a refusal, a vote and a rematch question in a window, the match record, the menu and leaving. The patch behind the number of unread messages was looked at on a made-up page, not in a match.
  - **The rest of a match was looked at for the old look** at 1280x720 (chat, choosing tiles, a unit to lose, a player who left, a refused action) and in the style files. Only the number of unread messages still had it. The number on the Discoveries button keeps its rounded patch, as in the approved picture.
  - **Known, as before the phase:** in the match's chat at 1280x720 the name of a muted player is broken over up to 4 lines beside "Muted" and "Unmute".
  - **For the phase review:** UI2.1 in `screens.md` still says that a tribe that has left has a "dashed" card; since 10.1 it is a broken, worn line (Q206.2).
- [x] **12.1 The home picture** (small). Point 1. `approved-lobby.png` as WebP (185 KB at quality 55), from the scene `hunt` in tone `warm` of the same generator as 3.2. The 3 old pictures, `HOME_PICTURES.ts`, `HomePicture.ts`, `homePictureOfVisit.ts` with its test, `showHomePicture.ts` and
  the scripts `background_*.py`, `backgrounds.py` and `cave_paintings.mjs` go when nothing else uses them; the stored key `dawn-of-man.home-picture` is no longer read. `e2e/homePictures.spec.ts`: the same picture on every screen and every visit, and every screen readable on it. `tools/harness/HOME_PICTURES.ts` with its
  measuring and the text of `home-pictures` (Q185.10).
  - **Done (2026-12-30).** The cave wall is `public/backgrounds/home-wall.webp`, 184 KB, painted by `node art/cave-wall/paint_cave_wall.mjs hunt` in about 13 seconds; it looks the same as `approved-lobby.png`. `HomeScenery.module.css` names it, so no script chooses a picture any more. The match's wall still comes out of the
    same script byte for byte. Each animal has a file of its own in `art/cave-wall/animals/`. Everything the item names is removed; the 4 `background_*.py` had no other user.
  - **Differs from the note of 3.2:** a `patchiness` of 0 still shifted the colour of the rock, so `rock.mjs` leaves the patches out then; the pigment `soot` is not there, because the scene paints nothing with it.
  - **Checks:** full check green in 3.89 minutes. `home-pictures` 244 of 300 KB, `match-pictures` 182 of 700, `initial-download` 159 of 200, `game-screen-code` 430 of 600. Browser tests, local, all pass: `homePictures` at all three sizes, and 10 spec files of the site's screens at 1280x720 (23 tests).
    Looked at: lobby at 1280x720 and 2560x1440, waiting room, sign up, privacy, maintenance and test room. Only the site's title lies straight on the wall, and it is easy to read.
  - **For 12.2:** `home-pictures` has 56 KB left. When the painted tent is a picture of its own, add it to `tools/harness/HOME_PICTURES.ts` and to the budget's text (Q200).
  - **A fault mended on the way:** the first full check failed in `SiteScreens.test.tsx`, not from this item. The last test of `GameScreenSelectedHex.test.tsx` clicks "Sign up", and the test browser follows a link a moment later, after the cleanup; since the test files share workers (Q197) the next file could then open on the sign-up page (2 of 4 tries). That test now waits for the address (0 of 8).
  - **For later items:** a test that clicks a link waits for what the link opens, or for the address, before it ends.
  - **For the finisher:** the new screenshots are not committed. The 9 old ones `harness/screens/homePictures.spec.ts/lobby-on-camp-*`, `-cave-1280x720`, `-cave-1920x1080`, `-cave-2560x1440` and `-dawn-*` belong to a test that is gone: delete them when the new `lobby-on-cave-wall-*` are committed.
- [x] **12.2 The lobby** (large). Point 8, `approved-lobby-panels.png`. Panels, painted title in ochre, the painted tent (from the settlement of 1.1; alone in `tab-icon.png`), lists and fields. The title stays readable over the picture.
  - **Done (2026-12-30).** `SiteTitle.tsx` shows the site's name in ochre with the painted tent beside it, on every screen that `SiteScreens` shows outside a match; in a match the name is only there for screen readers, and the tent is not loaded. The tent is `public/painted-tent.svg` (7 KB), written by `node art/tent/paint_tent.mjs`.
    The panels, lists and fields were already there from 9.2. Beside the approved picture they were too grey, so the hide and the sooty boxes are browner and lighter now, measured against it; this shows on all screens outside a match and in the match's chat (Q201).
  - **Differs from the item:** the tent is drawn after the approved picture, not taken from the settlement of 1.1, whose tent is darker and cannot become an SVG (UI3.2). The panels' edges are less wavy than in the approved picture, and the space between the two panels is 24 px in place of about 40.
  - **Checks:** the full check is green in 3.56 minutes. The run before it, on the same files, passed every step but took 5.84 minutes, over the limit: the harness took 206 seconds in place of 102. The computer had been started 20 minutes earlier; that is the likely cause, not proven.
    `home-pictures` 252 of 300 KB, `initial-download` 159 of 200, `game-screen-code` 430 of 600. Browser tests, local, all pass: `publicRooms`, `homePictures` and `accountScreens` at all three sizes, and 15 spec files at 1280x720 (40 tests). Looked at: the lobby at all three sizes, and the chat in a match. The new screenshots are not committed (the finisher's).
  - **For 16:** `drawTent()` in `art/tent/tent_drawing.mjs` gives the SVG's text; let `paint_tent.mjs` write `public/favicon.svg` from it too, and the PNG with sharp. Its frame is 300 x 280, so a square icon needs another `viewBox`. The approved icon also has a soft dark rim and slightly brighter colours, which the drawing leaves out, because beside the title the shadow is in the style (`--shadow-around-title`).
  - **For 13.1 and 13.2:** the title needs nothing more. The message for a small screen (`LargeScreenPage.tsx`) still has the plain icon of a settlement; the painted tent can take its place. `privacy/`, `maintenance/` and `test-room/` show no title today.
  - **For 17.1:** the title's look is `.name` in `SiteTitle.module.css`: the picture `ochre.webp` inside the letters.
- [x] **13.1 Waiting room and account screens** (large). Waiting room with its chat, sign up, log in, forgotten password, account settings, the icon's choice, the human check.
  - **Done (2026-12-30).** Most of the look was there from 9.1 to 12.2; these screens were looked at one by one and what was still old was replaced (Q204): the free places have a broken, worn line, "Owner" and "Accepted" are small worn patches, a panel with the keyboard focus has the worn golden edge,
    and the two colours of a player's picture have rough edges. The buttons of the account settings are narrower, so that an email address fits on one line beside them again.
  - **Checks:** full check green in 3.72 minutes. `home-pictures` 255 of 300 KB, `initial-download` 160 of 200, `game-screen-code` 431 of 600. Browser tests, local, after the last visual change, all pass: `accountScreens`, `accountSettings`, `waitingRoom`, `humanCheck` and `chat` at all three sizes, and `publicRooms`, `fullRoom` and `clickTargets` at 1280x720.
    Looked at: these screens at 1280x720 and the main ones at 1920x1080, not at 2560x1440. The box to tick in the human check is a stand-in in the tests; the real one is Cloudflare's own, in its dark look. The new screenshots are not committed (the finisher's).
  - **Known, as before the phase:** at 1280x720 the account settings scroll while an address waits to be confirmed, and "Sign up" does a little below a refusal.
  - **For 13.2:** `composes: free` (`Boxes.module.css`) is the broken line for an empty place. Every panel made with `hide` gets the golden edge with the keyboard focus by itself, so take out a module's own `:focus-visible` outline on such a panel. A small mark like "Owner" is a `box` with `--box-edge-width-small` and 4 px 8 px of padding.
    `NoticePanel` and the notice above the waiting room ("The connection was lost") were not changed. The thin lines between rows stay plain, as on the approved stats board.
  - **For 11.1:** `free` is also for the free holding places, whose line is still dashed (`DiscoveriesWindow.module.css`). `free.webp` is then loaded in a match too: add it to `tools/harness/MATCH_PICTURES.ts`. **For 10.1:** `--rough-swatch` in `designTokens.css` is a `clip-path` that gives a colour square rough edges.
- [x] **13.2 The other screens** (large). Saved games, match history and match record as pages, privacy, maintenance, test room, notices, and the message for a small screen. `privacy/`, `maintenance/` and `test-room/` are pages of their own. Also opened over a match (Q170.1). The
  privacy notice's credit gets the line of AC4.1.
  - **Done (2026-12-30).** Most of the look was there from 9.1 to 12.2. New: the privacy notice says that the animal pictures are shown with rough edges and in other colours (AC4.1, Q185.9); the message for a small screen has the painted tent; notices above the lobby and the waiting room
    have the worn golden edge; the names of the groups in a match record are golden (Q205).
  - **Checks:** full check green in 3.75 minutes. `initial-download` 160 of 200 KB, `game-screen-code` 431 of 600; no picture was added. Browser tests, local, after the last visual change, all 45 pass at all three sizes: `savedGames`, `matchHistories`, `maintenance`, `testRoom`, `privacyNotice`, `largerScreenMessage`, `waitingRoom` and `fullRoom`.
    Looked at, besides these screens: the lost connection, a room opened in another tab, a notice in a match, and the match record in its window. Not looked at: the message after an update, which uses the same panel as maintenance. The new screenshots are not committed (the finisher's).
  - **For later items:** a panel made with `hide` gets the golden edge with `--panel-edge: var(--hide-edge-golden)`, because its own `border-image` would lose to the one it takes over. **For 11.2:** the names of the groups in the match record's window are golden already. **For the finisher:** a player's animal can be missing in a
    screenshot of the lobby taken just as that player comes online, because the picture is still loading; take it again.
- [x] **14 Event pictures and players' pictures** (small). Point 10; UI2.3, UI2.9, AC2.5. `public/event-icons/` from `art/event-icons/`, in a worn ring; `small-pictures.cjs` in the sketches. `PlayerIconImage.tsx`: rough edges and earthier colours, drawn over the unchanged SVG files, because
  `tools/check/playerIconPictures.test.ts` allows one shape a file. One pure function tones both colours and tones less when the contrast would fall under 3 to 1 (`contrastBetween.ts`); test it over many random pairs. The account keeps the chosen colours.
  - **Done (2026-12-29).** The 3 event pictures are painted anew by `node art/event-icons/event_icons.mjs` with the map's own brush, 47 KB together, and are 54 px in the top bar in place of 46, in the same space. The stag is a little smaller than in the approved picture, so that its antlers fit in the ring.
    A player's picture is drawn by `PlayerIconImage.tsx` with the filter of `StoneFilter.tsx` (rough edges, light and shade, another grain for each animal); `shownIconColours.ts` tones the colours. All 32 were compared with the approved picture in all 3 sizes.
  - **Looked at in the game** at 1280x720: the top bar, the tribes panel and the choice of an icon.
  - **Checks:** full check green in 4.79 minutes. `accountSettings` and `eventSpots` pass at all three sizes (24 tests, local). `game-screen-code` 448 of 600 KB, `initial-download` 157 of 200 KB, `match-pictures` 147 of 700 KB. The new screenshots are not committed (the finisher's).
  - **For 5.2:** `art/map/events/` has `lightning` (with `isMirrored`), `stormClouds`, `rain` and `basket` (`isFull` for the big one), and `beast` draws the `stag`. They use the painter's units around the tile's middle; the places and sizes from the approved picture are in `art/event-icons/EVENT_SCENES.mjs`. `stormClouds` fills a square, so cut it to the tile with
    `thingReach` of `finishPainting`. Clouds, rain and lightning are apart because rain and lightning lie over a settlement (Q190.3). The bird, fox, rabbit and badger are still to be taken from `SHAPES` in `olive-island.cjs`: `cut` there is `creases` here, drawn as straight lines, so the longer ones need a curve; the badger's `pale` stripes are not supported yet.
  - **For 10.1:** the picture's size and its margin of -4 px are `.eventPicture` in `GameScreen.module.css`. **For 13.2:** the credit in the privacy notice still needs the line of AC4.1.
- [x] **15 The end of a match** (small). Point 11; UI2.1. `EndOfMatch.tsx`. The city with a Leader and Warriors in 4 colours (`winner-scene.png`, `winner-strip.png`), one for each winner, up to 4 side by side; none when nobody is left. At 1280x720 with a rematch question and with 4 winners.
  - **Done (2026-12-30).** `WinnerPictures.tsx` shows a painted city for each winner at the top of the card, in the winner's colour, and none when nobody is left. The card has the worn golden edge and the question for a rematch the dark worn box (`Boxes.module.css`). 8 files, 0.33 MB: `public/map/winner-<colour>.webp` for one winner, `winner-beside-<colour>.webp`
    for a shared win, made by `node art/winner-pictures/paint_winner_pictures.mjs` from the tiles, cities and people in `public/map/` (Q203). Run it again after repainting one of those.
  - **Checks:** full check green in 3.7 minutes. `initial-download` 160 of 200 KB, `game-screen-code` 430 of 600. `game-assets` 5.73 of 8 MB. Browser tests, local, all pass: `endOfMatch` at all three sizes, with a new test of 4 winners with and without the question, and `closeVoteAndLeaving` at 1280x720. `rematch` passed at all three sizes before the last changes to the spaces in the card.
    Looked at: one, two and four winners, nobody left, a refused rematch, the question in the card and in a window. The new screenshots are not committed (the finisher's).
  - **For 10.2 and 11.2:** the card of the close vote (`.vote` in `EndOfMatch.module.css`) and the box of a refused action (`RejectionNotice`), which also shows inside this card, still have the old edge. At 1280x720, "Leave room" is only partly in sight below a refusal, so do not make that box taller.
  - **For 11.2:** the question for a rematch in a window already has its dark worn box, on slate (`.asked`).
- [x] **16 The tab icon** (small). Point 12; UI3.2. `public/favicon.svg` and `.png` from the tent of 12.2, seen at 16 and 32 px on a light and a dark tab. `e2e/firstPage.spec.ts`. `art/blender/tent_icon.py` goes.
  - **Done (2026-12-30).** `node art/tent/paint_tent.mjs` now writes `public/painted-tent.svg`, `public/favicon.svg` (7 KB) and `public/favicon.png` (32 px, 1.7 KB) from the one drawing; the icon only has a square frame. `tent_icon.py` and its line in the README are gone. Looked at in 16 and 32 px, SVG and PNG, on a white and a dark tab:
    the tent, its bands and its doorway are clear on both; at 16 px the poles are faint. `e2e/firstPage.spec.ts` checks that the icon is the same drawing as the tent beside the title (Q202).
  - **Checks:** full check green in 3.79 minutes. The two tab icon tests pass at all three sizes (local). No budget changed.
- [x] **17.1 The rules page's look** (large). Point 13. `tools/rulebook/page/style.css`, `readPageAssets.ts`, `renderPageHeader.ts`. The home picture on top, dark stone menu, dark text on pale hide, light hide cards; `light-dark()` and the dark version go. Two flaws to fix: the search text too close to the field's
  edge, and the dash in "2-4". The published page is one file with files beside it (`expectedRulebookFiles.ts`, `checkPublishedRulebook.ts`): put the pictures beside it, not into it. It fails `harness:check` until 17.2, so when the go-ahead is ticked under
  Waiting for the owner, publish it now too; otherwise commit with that one failure named.
  - **Done (2026-12-30), but not published:** the owner's go-ahead is for one publishing, after 17.2. The top is the lobby's cave wall with the painted title and the tent, the menu is slate, and the rules are dark text on pale hide with painted headings. Cards, hexes, icons and figures stand on pale hide with uneven edges (Q210); since 17.2 the cards have the hide of Discoveries (Q210.1).
    The dark version is gone, and both flaws are fixed: the search text stands 20 px from the edge, and the dash of "2–4" is the one drawn for the font, at the right height. Five new pictures (33 KB): `pale-hide.webp` and 3 `pale-card*.webp` from `node art/boxes/paint_boxes.mjs`, and `pale-edge.webp` from `node art/button-panels/paint_button_panels.mjs`.
  - **Also changed:** the messages for a small screen and for maintenance on the rules page, which would have stood on the pale hide in the old style.
  - **Checks:** the full check fails at `harness:check`, only because the published page is the old one (12 lines, all for `docs/rulebook/published.json`); it stops there, so `npm run test` and `npm run size` were run on their own. Every other step passes. `initial-download` 161 of 200 KB, `game-screen-code` 432 of 600; the lobby and a match load none of the new pictures.
    Browser tests, local, all pass at all three sizes: `rulesPage`, `largerScreenMessage` and `maintenance`. Looked at, at all three sizes on a computer set to dark mode: the page with the menu, the search and the 3 figures in use; and at 420 px wide, as the page on claude.ai can be read on a phone. The new screenshots are not committed (the finisher's).
  - **For the finisher:** the test "the lobby opens the rules page in a new tab" takes about 30 seconds on this computer, 12 of them axe, as before the item; 17.1 gave it 120 seconds; 17.2 took that out again and split the test (Q211.4).
  - **For 17.2:** (1) make the 4 pictures in `docs/design/map/` from the painted map. Keep their file names, or change them in `buildRulebookPage.ts`, its test and `e2e/rulesPage.spec.ts`. The texts beside them in `buildRulebookPage.ts` still describe the 3D pieces, such as "A tapped unit sits on stones": compare each with the new picture.
    A picture is shown 760 px wide on light hide, with corners rounded by `figure.picture img` in `page/style.css`. `art/blender/` and its README go when nothing else needs them (see item 7). (2) `npm run rulebook`; compare the live version and hashes with `docs/rulebook/published.json` first and stop when someone changed the page. (3) Publish to that artifact only, once: `index.html`, the 4 pictures as
    `design/…`, and the 11 files of `tools/rulebook/PAGE_PICTURES.ts` from `public/`, under the same paths (`hide-panels/pale-hide.webp`). The tech pictures have not changed. (4) Look at the live page: that claude.ai shows pictures named in a page's styles was not tried; from a plain folder with the same files they all load. (5) Record the version and all hashes; then the full check is green again.
- [x] **17.2 The rulebook page, made again** (small) [needs the owner's go-ahead]. After 6 and 17.1. New pictures of the painted map in place of the 4 in `docs/design/map/` (Q185.12; `buildRulebookPage.ts` names them), then `npm run rulebook`, publish, and record the version and hashes in
  `docs/rulebook/published.json`, as phase 17's item 9 did.
  - **Done (2026-12-30).** The 4 pictures are of the painted map, made by `npx playwright test -c rules-pictures.config.ts` (`e2e/rules-pictures/`, Q211). `art/blender/` is deleted. The page on claude.ai was updated once, as version `1798632627-7c1a`; before that it was unchanged since the recorded version, and
    `read` stays `owner`. The server says that people from outside the organization have been invited to the page; that was not changed.
  - **Not looked at: the live page.** This computer's tools have no browser that is signed in to claude.ai; a plain one stops at its security check. The server's list shows all 475 files with the same hashes as here, and the same files show every picture when opened from a folder. Whether claude.ai shows the pictures
    named in the page's styles (the cave wall, the hide, the stone) is therefore still open. The owner can see it at a glance at https://claude.ai/artifact/C3ajXJTmhAjnh292wPRuNa.
  - **Both corrections to 17.1 are made** (Q210.1, Q211.4). The longest test of the rules page now takes about 14 seconds.
  - **Seen on the way, not changed:** with every tile open, on an island that reaches far out, the sea tiles at the edge of the fog end in a hard black line against the cave wall (seen with 84 open hexes, seed 11, at the lower right). The picture uses an island without it (seed 221).
  - **Checks:** full check green in 3.72 minutes, `harness:check` included. `initial-download` 161 of 200 KB, `game-screen-code` 432 of 600. Browser tests, local, after the last visual change, all 24 pass at all three sizes: `rulesPage`, `largerScreenMessage` and `maintenance`. Looked at, from a folder, on a computer set to dark mode at 1920x1080: the top, the 4 pictures and the cards. The new screenshots are not committed (the finisher's).

### Finish

Weekly usage at the start: 16 % (shown in a 2x week; the end figure of phase 17) At the end: 51 % shown. This week allows twice the usual usage, so the 35 points count as 70 in the statistics (32 → 102).

For the finisher, besides `phase-helpers.md`:
1. One page of pictures of what was not drawn in the approved pictures, for the owner to see before the deploy (Q185.14): the pale "Stay here", the label of a closed tile, the gold mark when zoomed far out, the green border of a food type tech, a unit on a pen and on a field, the
   versions of the storm, animals and baskets, a button under the mouse, pressed, with keyboard focus and not available, a shared win, the marks added to the font, the tab icon at 16 and 32 px, and the 4 new pictures of the rules page. Its path goes into the report.
2. The time per frame, measured as in item 1.2, beside the figures from before the phase.
3. Every screen beside its approved picture, and every point of the note (1, 2, 4 to 13) ticked off here.

**Finisher, 2026-12-30.**

- **Checks:** `npm run check` green locally in 3.73 minutes (`initial-download` 161 of 200 KB, `game-screen-code` 432 of 600) and `npm run harness:phase-end` green (3.9 minutes). `harness/required.yaml` needs no new entry: the phase adds no scenario.
  `docs/enforcement.md` already names what changed (items 7 and 8).
- **GitHub check of the branch:** run 52749298505 (`a36bd9a5`). `check` and 5 of the 6 browser jobs pass; `browser-tests (1280x720, 2/2)` fails with 2 wrong results, not time-outs, so not run again (F2, F3). The same two tests pass here at 1280x720.
- **Screenshots:** made again at all three sizes and committed; the 9 old `lobby-on-camp`, `-cave` and `-dawn` pictures are deleted. Those that showed plain tiles, because the paintings were still loading, were taken again with a 3 s wait that is not committed; the paintings appear after it.
- **The page of pictures of what was not drawn (step 1):** `design/sketches/not-drawn-phase-18/index.html` (one file; open it in a browser).

**Time per frame (step 2)**, `npx playwright test --config map-speed.config.ts`, the middle frame of the middle run of 3, ms, "no tiles to choose / 30 to choose". The figures before the phase (`7ba303d`) are those of item 6.2 and were not measured again.

| Size, view, movement | Before the phase | Now |
|---|---|---|
| 1280x720, whole map, dragging | 22.8 / 25.6 | 18.4 / 21.2 |
| 1280x720, whole map, zooming | 24.9 / 27.7 | 18.6 / 25.4 |
| 1280x720, near, dragging | 26.2 / 28.7 | 21.0 / 25.4 |
| 1280x720, near, zooming | 24.9 / 28.1 | 18.0 / 25.2 |
| 2560x1440, whole map, dragging | 29.5 / 40.2 | 26.8 / 29.9 |
| 2560x1440, whole map, zooming | 35.8 / 53.2 | 34.6 / 41.1 |
| 2560x1440, near, dragging | 41.0 / 58.2 | 40.1 / 46.4 |
| 2560x1440, near, zooming | 36.3 / 53.2 | 37.9 / 50.2 |

No middle frame is slower than before the phase, except near zooming at 2560x1440 with nothing to choose (37.9 against 36.3, with single runs from 35.1 to 40.5): within the spread of the runs on this computer, which was also doing other work. The slowest 5 % of
frames at 2560x1440 near reach 54 to 114 ms; other runs of the same code on a busier computer went higher still.

**The note, screen by screen (step 3).** Each screenshot of `harness/screens/` was looked at, at all three sizes, the screens with an approved picture beside it. A tick means: as the note and the pictures say, or as a line under "For the owner's approval" says.

- [x] 1 Home screen: the one cave wall of `approved-lobby.png` on the lobby and every screen outside a match; no hand prints; the 3 old pictures are gone.
- [x] 2 Game screen: the cracked blue wall of `approved-game.png`, the whale, octopus and fish on the left, the serpent, turtle and stingray on the right; it stays still under the map.
- [x] 4 Map (`approved-land-and-events`, `-tile-variations`, `-land-colours`, `-whole-map`): lands, trees inside their tile, varied tiles, fog, hide boards, events. F1 is fixed.
- [x] 5 Units, settlements and markers (`approved-units-and-settlements`, `-moving-and-exhausted`, `-scouting`).
- [x] 6 Buttons and boxes (`approved-whole-screen`, `-close`). The look is as drawn; F2 and F3, what did not fit at 1280x720 on GitHub, are fixed.
- [x] 7 Font: painted headings and main buttons, plain small text and unit buttons.
- [x] 8 Lobby and the other screens (`approved-lobby-panels`): dark hide, painted title with the tent, worn fields.
- [x] 9 Discoveries and Traditions (`approved-discoveries`, `-traditions`).
- [x] 10 Event pictures and player pictures (`approved-event-pictures`, `-player-pictures`).
- [x] 11 The end of a match (`approved-end-of-match`): one, two and four winners, and nobody.
- [x] 12 Tab icon (`approved-tab-icon`).
- [x] 13 Rules page (`approved-rules-top`, `-text`, `-cards`). Its look on claude.ai stays the owner's to check ("Waiting for the owner").

**Findings, for a fixer.**

- **F1** With every tile open on an island that reaches far (seed 11, 3 players), the sea ends in a hard black stepped line at the edge of the fog, lower right. Picture: `design/sketches/not-drawn-phase-18/f1-sea-edge.png` (the whole screen:
  `f1-sea-edge-whole.png`).
- **F2** GitHub, 1280x720: `e2e/sharedPlace.spec.ts:94`, step "a search lights up its tiles, also while the chat hides Find": the row of the heading "Find on the map" and "Close" is 5 px wider than its place
  (received `["DIV \"Find on the mapClose\" by 5"]`, expected `[]`).
- **F3** GitHub, 1280x720: `e2e/statsPanel.spec.ts:107`, step "both rows of the bottom bar are whole, with and without a selection": the list's lower edge is at 713 px, expected at most 704.

Findings of the phase review (2026-12-30): ready after fixes; no rule, view, message or save shape changed, and no check got weaker unrecorded.

- **F1, cause (from the code, no fix tested):** `src/client/map/paintings/PaintedTileBase.tsx` draws a solid, almost black cylinder 0.18 high under every tile, and `MapScenery.tsx` puts one under water too. Its side walls show where the water reaches the end of the fog. A flat hex without walls, at least
  for water; the water's hard edge against the cave wall then fades out, or is recorded.
- **F2 and F3, likely cause (not proven):** no room to spare at 1280x720: `.header` in `FindPanel.module.css`, and the buttons in `.pieceRow` in `GameScreen.module.css`, which do not wrap inside. Text a few pixels wider on Linux is enough. Give real slack; do not loosen the tests.
  - **F1 fixed:** the tiles' dark base is flat, without side walls, and the water at the end of the fog fades out unevenly into the wall (Q212.1). Looked at with every tile open, 3 players, seeds 11 and 5, at 1280x720 and 1920x1080, on all sides of the island. The 4 pictures of the rules page
    made again look the same (no point differs by more than 18 of 255), so they were not replaced; the winners' pictures do not use this code.
  - **F2 and F3 fixed:** narrower button sides at 1280x720 (Q212.2). With letters set wider for a moment, by 0.05 em (the heading of Find 9 % wider), both rows of the bottom bar, with and without a selection, and both rows of Find still fit. The tests are unchanged.
    Proof: GitHub run 52777028734 (`6c3d43ee`), all 7 jobs pass. The full check is green locally too, in 4.07 minutes.
- **R1** (should fix) UI2.1 (`harness/spec/screens.md`, last bullet) says the words on buttons are painted, but the tile labels ("Move here", "Stay here", "Uncover"; Q194.2) and "All ages" and "Age 0" to "Age 6" on the rules page are plain, as in the approved pictures. Add both to the exceptions in
  UI2.1 (`HARNESS:`), and the age buttons to Q210 with an approval line.
  - **R1 fixed**: UI2.1 names the labels on the map's tiles and the age buttons of the rules page as exceptions; the age buttons are Q210.9, with an approval line.
- **R2** (should fix) `harness/budgets.yaml`, `match-pictures`, names "the fog's pictures", which do not exist (item 3.2). Remove the words, and correct Q185.10.
  - **R2 fixed**: the words are gone from the budget, and Q185.10 is corrected.
- **R3** (should fix) The faster engine code (`eecc58dd`: `effectTextsOfTech.ts`, `hexNeighbours.ts`, `moveUnit.ts`, `resolveBrackets.ts`, `sumOfHexEffects.ts`; same behaviour) and the changed test `src/server/roomRejections.test.ts` are only in the Progress notes. Add both to Q197, with an approval line each.
  - **R3 fixed**: Q197.6 and Q197.7, with an approval line each. The leak checks' change, which had no entry either, is Q197.8.
- **R4** (should fix) The protected `tools/rulebook/writeRulesPageToSite.ts` is not named under For the owner's approval. Add it to the second `tools/rulebook/` line.
  - **R4 fixed**: named with the pictures of the rules page under Protected files.
- **R5** (suggestion) No approval line for Q186.3 (the font's larger size and thicker strokes are inside the file) and Q199.4 (the old pale hide is gone). Add them, and mark Q198.3 as overtaken by 9.2.
  - **R5 fixed**: approval lines for Q186.3 and Q199.4; Q198.3 is marked as overtaken.
- **R6** (suggestion) AC2.5 does not say that its 3 to 1 holds for the two colours, before the stone's light and shade (Q192.1). Add it.
  - **R6 fixed**: AC2.5 says that the 3 to 1 is that of the two colours, before the stone's light and shade.
- **R7** (suggestion) The outline of the selected tile's large picture (`.hexShape` in `GameScreen.module.css`) is still a clean line beside worn ones. Give it a rough edge, or record that it stays, with an approval line.
  - **R7 fixed**: the outline is rough (Q212.3).
- **R8** (suggestion) `--colour-board-yield` and `--colour-improved-border` in `designTokens.css` lost their last user in this phase. Delete them.
  - **R8 fixed**: both are deleted.

**The section For the owner's approval was read as a whole and written again** (2026-12-30), without changing a decision: grouped by the place where a player sees it, every line with its other option and where it shows up. Lines that a later item had overtaken say what is there now (the 3D models, the event
pictures' size, the event's stripe, the hide and boxes, the 4 pictures of the rules page), and the lines about one budget or one check are one line. Q185.14, Q210.10 and Q197.8 had no line or no entry of their own.

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 19 | 250,455 | 44 | done |
| Builder 1.1 | 15 | 258,731 | 42 | done |
| Builder 1.2 (rest, after a stop) | 33 | 215,148 | 45 | done |
| Builder 8 | 15 | 256,882 | 42 | done |
| Builder 2 (part) | 14 | 245,699 | 35 | stopped by the owner |
| Builder 2 (rest) | 13 | 128,249 | 20 | done |
| Builder 3.1 | 80 | 301,376 | 80 | done |
| Builder 3.2 | 68 | 302,725 | 79 | done |
| Builder 4.1 | 17 | 212,857 | 35 | done |
| Builder 4.2 | 29 | 295,154 | 51 | done |
| Builder 5.1 | 26 | 268,849 | 63 | done |
| Builder 14 | 18 | 220,626 | 43 | done |
| Builder 5.2 | 23 | 314,739 | 54 | done |
| Builder 6.1 | 36 | 310,458 | 61 | done |
| Builder 6.2 and 7 | 138 | 171,354 | 157 | done |
| Builder, room in the check | not known | not known | not known | stopped by the owner |
| Builder, room in the check (rest) | 127 | 306,416 | 106 | done |
| Builder 9.1 (part) | not known | not known | not known | cut off with the session; its work was kept |
| Builder 9.1 (rest) | 22 | 205,745 | 48 | done |
| Builder 9.2 | 21 | 230,852 | 52 | done |
| Builder 12.1 | 17 | 233,550 | 41 | done |
| Builder 12.2 | 22 | 207,642 | 55 | done |
| Builder 16 and 15 | 23 | 213,024 | 45 | done |
| Builder 13.1 | 17 | 205,983 | 39 | done |
| Builder 13.2 | 14 | 207,051 | 43 | done |
| Builder 10.1 | 22 | 208,091 | 40 | done |
| Builder 10.2 | 33 | 256,495 | 56 | done |
| Builder 11.1 | 23 | 242,563 | 51 | done |
| Builder 11.2 | 23 | 234,248 | 48 | done |
| Builder 17.1 | 22 | 283,814 | 57 | done; two corrections go with 17.2 |
| Builder 17.2, with two corrections to 17.1 | 30 | 323,496 | 78 | done |
| Finisher | 108 | 268,349 | 215 | done; 3 findings |
| Phase reviewer | 7 | 340,433 | 53 | done; 8 findings |
| Fixer F1 to F3, R7, R8 | 71 | 247,923 | 82 | done |
| Fixer R1 to R6 and the approval list | 7 | 167,070 | 22 | done |
| Releaser | 25 | 103,057 | 19 | done; ready to deploy |
| Deployer | 14 | 108,301 | 25 | done; no match seen live (human check) |

## Report

Written by the releaser (2026-12-30).

### What was built

- **A painted map** in place of the 3D one: all 10 lands, shore, sea, fog, units and settlements in every tribe's colour, pens, fields, boards, event tiles, the storm and the marks on tiles, over a painted wall.
- **The new look around it:** the painted font, hide buttons, worn boxes, the cave wall behind the lobby and the other screens, the tent as title mark and tab icon.
- **New windows and pictures:** Discoveries, Traditions, the stats board, event pictures, players' pictures and the end of a match.
- **The rules page** in the new look, with 4 new pictures of the painted map. It is published.

All points of your note for this phase (1, 2 and 4 to 13) are ticked off under Finish. No rule of the game, no view, no message and no saved format changed, and there is no database migration.

### Before you approve

The page of pictures of the small things that were not drawn in your approved pictures is `design/sketches/not-drawn-phase-18/index.html`. It exists only on this computer; open it in a browser.

### What to try after the deploy

The lobby, a match from start to end (move and zoom the map, choose a tile, scout, open Discoveries and Traditions, the stats board and the end card) and the rules page.

### Speed of the map

The time per drawn frame, measured by the finisher on this computer (NVIDIA GT 1030), middle frame of the middle run of 3, in ms. Each cell is "no tiles to choose / 30 to choose". The figures were measured before the findings were fixed and were not measured again.

| Size, view, movement | Before the phase | Now |
|---|---|---|
| 1280x720, whole map, dragging | 22.8 / 25.6 | 18.4 / 21.2 |
| 1280x720, whole map, zooming | 24.9 / 27.7 | 18.6 / 25.4 |
| 1280x720, near, dragging | 26.2 / 28.7 | 21.0 / 25.4 |
| 1280x720, near, zooming | 24.9 / 28.1 | 18.0 / 25.2 |
| 2560x1440, whole map, dragging | 29.5 / 40.2 | 26.8 / 29.9 |
| 2560x1440, whole map, zooming | 35.8 / 53.2 | 34.6 / 41.1 |
| 2560x1440, near, dragging | 41.0 / 58.2 | 40.1 / 46.4 |
| 2560x1440, near, zooming | 36.3 / 53.2 | 37.9 / 50.2 |

The map is as fast as before the phase or faster, except near zooming at 2560x1440 with nothing to choose (37.9 against 36.3), which is within the spread of the runs.

### Differences from the phase file

- The 3D models, their check and the scripts that drew the old pictures of the map are deleted.
- The 5-minute check had little room left, so parts of the checks and of the rules engine were made faster. No limit was raised and no rule changed.
- The rules page has 4 new pictures of the painted map, which your note does not name.

### Decisions

All are under **For the owner's approval** above, the protected changes included. None is **hard to undo**.

### The checks

- On this computer, on the final code: `npm run check` green in 4.11 minutes (`initial-download` 161 of 200 KB, `game-screen-code` 432 of 600) and `npm run harness:phase-end` green.
- GitHub checks the branch with the commit that carries this report. You are asked to approve only if that check passes.

### The review

The phase review judged the work ready after fixes, with no rule, view, message or save change and no check made weaker without a record. All findings are fixed.

| Finding | What it was | What happened |
|---|---|---|
| F1 | A hard black stepped line where the sea reaches the end of the fog. | Fixed: the water fades out unevenly. |
| F2 | At 1280 wide on GitHub, the heading row of Find was 5 px too wide. | Fixed: narrower buttons. |
| F3 | At 1280x720 on GitHub, the list in the bottom bar reached 9 px too low. | Fixed: narrower buttons. |
| R1 | The spec did not name the plain tile labels and age buttons. | Fixed: the spec names them. |
| R2 | A budget named pictures of the fog that do not exist. | Fixed. |
| R3 | The faster engine code and a changed test had no decision entry. | Fixed: entries and approval lines added. |
| R4 | One protected file was not named in the approval list. | Fixed. |
| R5 | Two decisions had no approval line. | Fixed. |
| R6 | The spec did not say what its contrast figure for players' colours is measured on. | Fixed. |
| R7 | The outline of the selected tile's large picture was still clean. | Fixed: it is rough. |
| R8 | Two unused colours. | Deleted. |
