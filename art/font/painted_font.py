import sys
from pathlib import Path

import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.misc.timeTools import timestampFromString
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

from marks import MARKS, painted_mark

UNITS = 1000
SIZE = 1.36
THICKER = 32
BASELINE = 153
SIDE = 20
ASCENT = 1066
DESCENT = -296
DRAWN_AT = timestampFromString("Tue Dec 29 00:00:00 2026")
NAME = "Painted Hand"


def drawn_letters(font):
    glyphs = font.getGlyphSet()
    letters = {}
    for code, name in font.getBestCmap().items():
        path = pathops.Path()
        glyphs[name].draw(path.getPen(glyphSet=glyphs))
        if len(list(path.segments)) > 0:
            letters[chr(code)] = path
    return letters, glyphs["space"].width


def thickened(path):
    edge = pathops.Path(path)
    edge.stroke(THICKER, pathops.LineCap.ROUND_CAP, pathops.LineJoin.ROUND_JOIN, 4)
    edge.convertConicsToQuads()
    return pathops.op(path, edge, pathops.PathOp.UNION, fix_winding=True)


def glyph_of(path):
    thick = thickened(path)
    left = path.bounds[0]
    placed = thick.transform(SIZE, 0, 0, SIZE, (SIDE - left) * SIZE, -BASELINE * SIZE)
    pen = TTGlyphPen(None)
    placed.draw(pen)
    width = path.bounds[2] - left + 2 * SIDE
    return pen.glyph(dropImpliedOnCurves=True), round(width * SIZE)


def unicode_range(codes):
    runs = []
    for code in sorted(codes):
        if runs and runs[-1][1] == code - 1:
            runs[-1][1] = code
        else:
            runs.append([code, code])
    return ", ".join(f"U+{a:x}" if a == b else f"U+{a:x}-{b:x}" for a, b in runs)


def font_face(codes):
    return f"""@font-face {{
  font-family: "{NAME}";
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url("/fonts/painted-hand.woff2") format("woff2");
  unicode-range: {unicode_range(codes)};
}}
"""


def main(original, font_file, css_file):
    letters, space = drawn_letters(TTFont(original))
    paths = {**letters, **{mark: painted_mark(mark) for mark in MARKS}}
    names = {ord(character): f"uni{ord(character):04X}" for character in paths}
    drawn = {names[ord(character)]: glyph_of(path) for character, path in paths.items()}
    empty = TTGlyphPen(None).glyph()
    drawn = {".notdef": (empty, 0), "space": (empty, round(space * SIZE)), **drawn}
    builder = FontBuilder(UNITS, isTTF=True)
    builder.setupGlyphOrder(list(drawn))
    codes = {32: "space", **names}
    builder.setupCharacterMap(codes)
    builder.setupGlyf({name: glyph for name, (glyph, _) in drawn.items()})
    glyf = builder.font["glyf"]
    builder.setupHorizontalMetrics(
        {name: (width, getattr(glyf[name], "xMin", 0)) for name, (_, width) in drawn.items()}
    )
    builder.setupHorizontalHeader(ascent=ASCENT, descent=DESCENT)
    builder.setupNameTable({"familyName": NAME, "styleName": "Regular"})
    builder.setupOS2(
        sTypoAscender=ASCENT,
        sTypoDescender=DESCENT,
        sTypoLineGap=0,
        usWinAscent=ASCENT,
        usWinDescent=-DESCENT,
        version=4,
        fsSelection=0b11000000,
    )
    builder.setupPost(keepGlyphNames=False)
    builder.font["head"].created = builder.font["head"].modified = DRAWN_AT
    builder.font.recalcTimestamp = False
    builder.font.flavor = "woff2"
    Path(font_file).parent.mkdir(parents=True, exist_ok=True)
    builder.save(font_file)
    Path(css_file).write_text(font_face(codes), encoding="utf-8", newline="\n")


main(*sys.argv[1:])
