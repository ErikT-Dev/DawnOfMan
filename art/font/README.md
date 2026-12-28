# The painted font

`painted_font.py` makes the site's painted font, `public/fonts/painted-hand.woff2`, and its style
rule, `src/client/styles/paintedFont.css`, from the owner's own font
`docs/original-board-game/APREHISTORY.ttf` (decision D16). It thickens the strokes, makes the
letters 1.36 times as large, puts them on the baseline and adds the marks of `marks.py`, drawn in
the same hand. The style rule lists exactly the characters the file draws; any other character
falls back to the next font.

To add a mark, draw it in `MARKS` in `marks.py` as strokes: points on a brush line, and the brush's
width, in the units of the original font (letters stand on 153 and reach about 720).

The Python packages in `requirements.txt` are not part of the project. Install them in a folder of
their own, outside the project, and run the script from the repository root:

```bash
python -m venv <folder>
<folder>/Scripts/python -m pip install -r art/font/requirements.txt
<folder>/Scripts/python art/font/painted_font.py docs/original-board-game/APREHISTORY.ttf public/fonts/painted-hand.woff2 src/client/styles/paintedFont.css
```

The same input gives the same files.
