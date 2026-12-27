import { face } from "../figures.mjs";
import {
  stroke,
  fill,
  spray,
  oval,
  dots,
  pigment,
  shaded,
  COAL,
  CREAM,
  strokes,
  fineLines,
} from "../paint.mjs";
import { limb, limbs, within, placed } from "../shapes.mjs";
import { rimmed, rimmedLimbs, inked, posed, RUNNING } from "../small_parts.mjs";

const eyeShield = () => {
  const outline =
    "M300 14C372 34 408 120 408 204S372 374 300 394C228 374 192 288 192 204S228 34 300 14Z";
  const arrow = (x, y, turn) =>
    placed(
      x,
      y,
      1,
      turn,
      rimmedLimbs(
        [
          [
            [0, 0, 8],
            [0, -118, 8],
          ],
        ],
        "#f0dcb0",
        COAL,
        6,
      ) + inked("M0-98 20-118V-146L0-128-20-146V-118Z", "#a4281a", "", 5),
    );
  const peeking = face({
    at: [452, 108],
    size: 1.35,
    look: -1,
    skin: "#17100c",
    light: "#8c4a2c",
    hair: "short",
  });
  return (
    spray(300, 204, 260, 230, "#f0b878", 0.6) +
    pigment(
      limbs(
        [
          [
            [470, 420, 100],
            [476, 260, 92],
            [462, 156, 40],
          ],
        ],
        "#17100c",
      ) +
        peeking.paint +
        inked(
          outline,
          "#f0b030",
          spray(250, 130, 70, 110, "#fff0b8", 0.7) + spray(380, 300, 50, 130, "#a4562c", 0.8),
          12,
        ) +
        within(
          fill(outline, "#000"),
          fill("M180 0H420V84C360 104 240 104 180 84Z", "#a4281a") +
            fill("M180 410H420V322C360 302 240 302 180 322Z", "#a4281a"),
        ) +
        inked("M204 204C240 142 360 142 396 204 360 266 240 266 204 204Z", "#f8f0dc", "", 11) +
        oval(300, 204, 44, 46, "#1f6a70") +
        oval(300, 204, 22, 25, COAL) +
        arrow(236, 96, -38) +
        arrow(226, 316, -112) +
        arrow(338, 330, 142) +
        rimmedLimbs(
          [
            [
              [430, 250, 21],
              [400, 246, 17],
            ],
            [
              [432, 276, 21],
              [396, 274, 17],
            ],
            [
              [430, 302, 20],
              [400, 300, 16],
            ],
          ],
          "#3a1a10",
          "#e08a50",
          5,
        ),
    ) +
    fineLines(
      peeking.lines +
        dots([[310, 192]], 7, CREAM) +
        stroke(
          "M236 44 256 68 276 40 300 72 324 40 344 68 364 44M236 364 256 340 276 368 300 336 324 368 344 340 364 364",
          7,
          CREAM,
        ) +
        strokes(
          [
            [448, 320, 52, -6],
            [448, 340, 52, -6],
            [450, 360, 52, -6],
          ],
          6,
          CREAM,
        ),
    )
  );
};

const hollowEyes = () => {
  const outline =
    "M300 26C392 26 424 90 416 168 410 244 364 312 300 318 236 312 190 244 184 168 176 90 208 26 300 26Z";
  const beard = Array.from({ length: 23 }, (unused, k) => {
    const part = (k - 11) / 11;
    return [
      [300 + part * 104, 300 - Math.abs(part) * 78, 12],
      [300 + part * 136, 350 - Math.abs(part) * 40, 10],
      [300 + part * 150 + (k % 3) * 5, 402 - Math.abs(part) * 60, 5],
    ];
  });
  return (
    spray(300, 200, 270, 230, "#c2602c", 0.65) +
    pigment(
      limbs(beard, "#e0b850") +
        rimmed(
          [
            [190, 130, 9],
            [120, 150, 8],
            [60, 230, 7],
            [70, 320, 6],
          ],
          "#f4e8cc",
          COAL,
          5,
        ) +
        rimmed(
          [
            [410, 130, 9],
            [480, 150, 8],
            [540, 230, 7],
            [530, 320, 6],
          ],
          "#f4e8cc",
          COAL,
          5,
        ) +
        inked(
          outline,
          "#b8602c",
          spray(250, 110, 90, 90, "#f8c078", 0.85) + spray(390, 220, 60, 110, "#4a1c0e", 0.9),
          11,
        ) +
        inked(
          "M210 116C230 80 276 88 288 128L280 142C260 124 234 124 214 140ZM390 116C370 80 324 88 312 128L320 142C340 124 366 124 386 140Z",
          "#f4e8cc",
          "",
          5,
        ) +
        oval(246, 162, 35, 25, "#f4e8cc") +
        oval(354, 162, 35, 25, "#f4e8cc") +
        oval(246, 162, 27, 18, "#080403") +
        oval(354, 162, 27, 18, "#080403") +
        inked("M288 130H312L326 214C316 226 284 226 274 214Z", "#d88444", "", 6) +
        inked(
          "M250 252C266 234 334 234 350 252 340 288 260 288 250 252Z",
          "#080403",
          "",
          7,
          "#f4e8cc",
        ) +
        posed({
          at: [524, 336],
          size: 0.9,
          ...RUNNING,
          look: -1,
          skin: "#e8c890",
          pelt: "#a4281a",
          arms: [
            [
              [20, -44],
              [30, -62],
            ],
            [
              [-10, -46],
              [-18, -64],
            ],
          ],
        }) +
        posed({
          at: [76, 344],
          size: 0.9,
          ...RUNNING,
          skin: "#e8c890",
          pelt: "#a4281a",
          arms: [
            [
              [20, -44],
              [30, -62],
            ],
            [
              [-10, -46],
              [-18, -64],
            ],
          ],
        }),
    ) +
    fineLines(
      strokes(
        [-3, -2, -1, 0, 1, 2, 3].map((k) => [300 + k * 24, 44 + Math.abs(k) * 5, k * 2, 28]),
        7,
        "#4a1c0e",
      ) +
        stroke("M206 208 240 220M208 228 240 238M394 208 360 220M392 228 360 238", 8, "#f4e8cc") +
        stroke("M270 250V262M286 246V258M302 245V257M318 246V258M332 250V262", 7, "#f4e8cc"),
    )
  );
};

const shoutingRank = () => {
  const shouter = (x, k) => {
    const skin = ["#17100c", "#e8a860", "#17100c", "#e8a860"][k];
    const light = k % 2 ? "#fbe0a8" : "#8c4a2c";
    return {
      paint:
        rimmed(
          [
            [x + 52, 420, 10],
            [x + 52, 30, 9],
          ],
          "#f0dcb0",
          COAL,
          6,
        ) +
        inked(`M${x + 52}-8 ${x + 68} 32 ${x + 52} 52 ${x + 36} 32Z`, "#f4e8cc", "", 5) +
        rimmed(
          [
            [x + 10, 380, 40],
            [x + 66, 330, 32],
            [x + 54, 262, 24],
          ],
          skin,
          "#3a140a",
          6,
        ) +
        limb(
          [
            [x - 6, 430, 116],
            [x - 4, 350, 96],
            [x, 290, 44],
          ],
          skin,
        ) +
        placed(
          x,
          214,
          1,
          0,
          shaded(
            fill(
              "M-42-60C-20-84 26-76 34-44L50-18 40-10 52-2C46 8 26 12 22 20 28 30 42 32 50 42 44 68-10 68-28 48-48 20-54-30-42-60Z",
              skin,
              `stroke="#3a140a" stroke-width="5"`,
            ),
            spray(10, 0, 50, 60, light, 0.55),
          ) +
            fill("M4 20C16 4 36 0 50 0 42 8 40 32 48 42 30 42 12 36 4 20Z", "#5a0c08") +
            fill("M14 24C24 18 36 22 42 32 34 38 22 34 14 24Z", "#e0402c") +
            fill(
              "M34-58C10-108-64-100-72-46-76 0-66 44-44 64-34 30-34-6-24-34-6-34 20-46 34-58Z",
              COAL,
            ),
        ),
      lines:
        oval(x + 18, 184, 9, 7, CREAM) +
        dots([[x + 21, 184]], 4.4, COAL) +
        stroke(`M${x + 4} 170 ${x + 32} 174`, 5, COAL) +
        stroke(`M${x - 20} 206 ${x} 214M${x - 20} 222 ${x - 2} 228`, 6, k % 2 ? "#a4281a" : CREAM) +
        stroke(`M${x + 26} 219 ${x + 28} 226M${x + 38} 216 ${x + 39} 224`, 6, CREAM) +
        dots(
          [-24, -8, 8, 24].map((dx) => [x + dx, 306 - Math.abs(dx) * 0.2]),
          6,
          CREAM,
        ),
    };
  };
  const rank = [0, 1, 2, 3].map((k) => shouter(72 + k * 142, k));
  return (
    spray(300, 200, 330, 200, "#f0b040", 0.75) +
    pigment(rank.map(({ paint }) => paint).join("")) +
    fineLines(
      rank.map(({ lines }) => lines).join("") +
        strokes(
          [0, 1, 2, 3]
            .flatMap((k) => [
              [150 + k * 142, 196, 14, -8],
              [152 + k * 142, 216, 16, 0],
              [150 + k * 142, 236, 14, 8],
            ])
            .slice(0, 9),
          6,
          "#fbe08a",
        ),
    )
  );
};

export const TECHS = {
  Shield: { seed: 250, draw: eyeShield },
  Mask: { seed: 251, draw: hollowEyes },
  "War Chanting": { seed: 252, draw: shoutingRank },
};
