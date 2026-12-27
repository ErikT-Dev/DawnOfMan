import { face, painted, lined } from "../figures.mjs";
import { stroke, fill, spray, oval, pigment, COAL, fineLines } from "../paint.mjs";
import { placed, around } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { bar, box, puffs } from "../workshop_parts.mjs";
import { helmet, fighter, battlements, spearAt } from "../realm_parts.mjs";

const cityOnHill = () => {
  const home = (x, y, w, h, roof) =>
    box(x, y, w, h, "#fbf0d8", fill(`M${x + w / 2 - 6} ${y + 12}h12v18h-12Z`, COAL), 8) +
    inked(`M${x - 8} ${y}L${x + w / 2} ${y - 32}L${x + w + 8} ${y}Z`, roof, "", 8);
  const tower = (x, y, h) =>
    battlements(x, y, 62, h, 3, "#e8a850", "#fff0c0", "#a86428") +
    fill(`M${x + 24} ${y + 66}v-14q7-12 14 0v14Z`, COAL);
  const field = (d, colour) => inked(d, colour, "", 7);
  return (
    spray(300, 130, 300, 170, "#fff6dc", 0.8) +
    pigment(
      inked(
        "M-20 420C20 330 90 262 170 240H430C510 262 580 330 620 420Z",
        "#6a9a3c",
        spray(240, 290, 200, 60, "#d0e080", 0.7),
        10,
      ) +
        field("M-20 420C-6 372 20 350 40 330L160 352 130 420Z", "#f0c040") +
        field("M160 352 300 358 300 420H130Z", "#a8c850") +
        field("M300 358 452 350 480 420H300Z", "#f0c040") +
        field("M452 350 560 328 620 420H480Z", "#a8c850") +
        bar(300, 96, 300, 10, 8, "#8a5028", 6) +
        inked("M304 10 380 22 352 36 380 52 304 58Z", "#d8301c", "", 7) +
        home(176, 122, 56, 60, "#c8401c") +
        home(376, 118, 56, 60, "#2c7a9a") +
        home(238, 96, 54, 70, "#2c7a9a") +
        home(312, 92, 60, 70, "#c8401c") +
        battlements(130, 156, 340, 104, 10, "#f0bc6a", "#fff4d0", "#b87434") +
        tower(98, 96, 172) +
        tower(440, 96, 172) +
        tower(210, 128, 136) +
        tower(328, 128, 136) +
        inked(
          "M274 262V214Q300 176 326 214V262Z",
          "#4a2410",
          stroke("M287 190V262M313 190V262M274 226H326", 5, "#d8a04c"),
          9,
        ),
    )
  );
};

const longFront = () => {
  const column = (x) =>
    inked(
      `M${x - 15} 140H${x + 15}L${x + 18} 292H${x - 18}Z`,
      "#fbf0d8",
      stroke(`M${x - 5} 146V290M${x + 6} 146V290`, 4, "#c8a878"),
      8,
    ) +
    inked(`M${x - 30} 118H${x + 30}L${x + 16} 144H${x - 16}Z`, "#2c8aa0", "", 8) +
    box(x - 26, 286, 52, 16, "#f0b838", "", 7);
  const guard = (x, look) =>
    fighter(x, 392, 0.62, look, {
      tunic: "#2c8aa0",
      trim: "#f0b838",
      skin: "#e0a060",
      hair: "short",
      cap: helmet("#f0b838", "#fbf0d8"),
      held: spearAt(48, 0, 48, -240),
      arms: [
        [
          [26, -108],
          [48, -118],
        ],
      ],
    });
  const guards = [guard(46, 1), guard(554, -1)];
  return (
    spray(300, 200, 330, 190, "#f0a860", 0.55) +
    pigment(
      box(34, 116, 532, 190, "#4a1c28", "", 10) +
        inked(
          "M250 306V188Q300 134 350 188V306Z",
          "#f8c050",
          spray(300, 250, 50, 60, "#fff4c0", 0.9),
          9,
        ) +
        [70, 146, 222, 378, 454, 530].map(column).join("") +
        box(14, 82, 572, 38, "#f0b838", stroke("M14 101H586", 12, "#d8401c"), 10) +
        inked(
          "M120 82 300 14 480 82Z",
          "#fbf0d8",
          oval(300, 58, 22, 20, "#f0b838") +
            stroke("M262 60Q222 36 184 64M338 60Q378 36 416 64", 9, "#2c8aa0"),
          10,
        ) +
        [0, 1, 2, 3]
          .map((k) => box(196 - k * 32, 302 + k * 24, 208 + k * 64, 25, "#f8e4c0", "", 8))
          .join("") +
        inked(
          "M272 302H328L352 400H248Z",
          "#d8301c",
          stroke("M284 302 264 400M316 302 336 400", 5, "#f0b838"),
          7,
        ) +
        painted(guards),
    ) +
    fineLines(lined(guards))
  );
};

const lionThrone = () => {
  const lion = (x, look) =>
    placed(
      x,
      0,
      1,
      0,
      inked("M-30 236H34V392H-30Z", "#d89428", "", 9) +
        rimmed(
          [
            [6, 372, 34],
            [34, 388, 24],
          ],
          "#f0b838",
        ) +
        puffs(
          around(9, 4, 228, 36, 36).map(([atX, atY]) => [atX, atY, 17]),
          "#a8501c",
        ) +
        oval(8, 228, 35, 34, COAL) +
        oval(8, 228, 30, 29, "#f8c850") +
        oval(26, 240, 19, 15, "#fbe8a8"),
      look,
    );
  const lionFace = (x, look) =>
    placed(
      x,
      0,
      1,
      0,
      oval(14, 220, 5, 5, COAL) +
        fill("M28 230H44L38 240Z", COAL) +
        stroke("M36 240V248M20 250Q30 256 42 248", 4, COAL),
      look,
    );
  const ruler = face({
    at: [300, 116],
    size: 1.5,
    isFront: true,
    skin: "#b86a38",
    light: "#f8b880",
    hair: "long",
    mark: "#d8301c",
  });
  const noble = (x, look, robe) =>
    placed(
      x,
      384,
      1.05,
      0,
      inked(
        "M-62 6C-66-34-40-66-6-62 20-58 30-40 24-22L40 8Z",
        robe,
        spray(-20, -40, 30, 20, "#fff0c0", 0.5),
        9,
      ) +
        rimmed(
          [
            [12, -40, 18],
            [40, -14, 15],
            [58, 0, 13],
          ],
          "#c87a48",
        ) +
        oval(32, -48, 21, 20, COAL) +
        oval(38, -42, 15, 15, "#c87a48"),
      look,
    );
  return (
    spray(300, 190, 280, 210, "#f0a030", 0.85) +
    pigment(
      inked(
        "M196 392V70Q200 16 300 10 400 16 404 70V392Z",
        "#c8861c",
        spray(300, 80, 100, 80, "#fff0a0", 0.6),
        11,
      ) +
        inked("M216 392V84Q222 36 300 32 378 36 384 84V392Z", "#8a1c24", "", 7) +
        ruler.paint +
        inked(
          "M226 400C214 320 216 210 250 178Q300 158 350 178C384 210 386 320 374 400Z",
          "#5a2a8a",
          spray(290, 230, 60, 70, "#c890f0", 0.7) + fill("M284 168H316L324 404H276Z", "#f0b838"),
          10,
        ) +
        inked("M240 196Q300 236 360 196L352 172Q300 198 248 172Z", "#fbf4e0", "", 8) +
        inked(
          "M252 88 244 28 276 54 300 14 324 54 356 28 348 88Q300 74 252 88Z",
          "#ffd040",
          spray(290, 50, 40, 20, "#fffbd0", 0.9),
          9,
        ) +
        [
          [274, 72],
          [300, 68],
          [326, 72],
        ]
          .map(([x, y], k) => oval(x, y, 7, 7, ["#2c8ad0", "#d8301c", "#2c8ad0"][k]))
          .join("") +
        lion(196, -1) +
        lion(404, 1) +
        rimmed(
          [
            [240, 206, 34],
            [214, 254, 28],
            [196, 208, 20],
          ].slice(0, 2),
          "#5a2a8a",
        ) +
        rimmed(
          [
            [360, 206, 34],
            [386, 254, 28],
          ],
          "#5a2a8a",
        ) +
        noble(84, 1, "#2c8a90") +
        noble(516, -1, "#c8401c"),
    ) +
    fineLines(ruler.lines + lionFace(196, -1) + lionFace(404, 1))
  );
};

export const TECHS = {
  "City State": { seed: 386, draw: cityOnHill },
  Palace: { seed: 387, draw: longFront },
  Monarchy: { seed: 388, draw: lionThrone },
};
