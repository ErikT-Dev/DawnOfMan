import { H, stroke, fill, spray, oval, chance, pigment, COAL, fineLines } from "../paint.mjs";
import { limb, within, around } from "../shapes.mjs";
import { rimmed, inked } from "../small_parts.mjs";
import { inPose } from "../poses.mjs";
import { bar, box, molten, sparks } from "../workshop_parts.mjs";

const fineTools = () => {
  const gold = "#e8a434";
  const shine = (x, y, rx, ry) => spray(x, y, rx, ry, "#fff6cc", 0.98);
  return (
    spray(300, 210, 330, 220, "#4a180c", 0.6) +
    pigment(
      inked(
        "M28 78C180 52 420 60 580 72 562 180 566 290 584 366 420 384 200 380 20 368 40 270 42 170 28 78Z",
        "#1f7a78",
        spray(200, 130, 240, 70, "#5ab8b0", 0.7),
        11,
      ) +
        inked(
          "M76 236C70 140 150 92 246 110 282 118 306 136 318 158 270 138 214 140 176 164 142 186 130 214 128 246Z",
          gold,
          shine(150, 150, 60, 30),
          11,
        ) +
        bar(102, 244, 100, 340, 27, "#8a3a1c", 10) +
        inked(
          "M342 104C380 116 424 116 464 104 452 142 448 172 456 208 420 198 388 198 350 208 358 172 356 142 342 104Z",
          gold,
          shine(396, 140, 34, 26),
          10,
        ) +
        bar(403, 204, 403, 286, 17, "#8a3a1c", 9) +
        oval(403, 312, 25, 25, COAL) +
        oval(403, 312, 18, 18, gold) +
        oval(403, 312, 10, 10, COAL) +
        rimmed(
          [
            [222, 340, 13],
            [214, 260, 14],
            [232, 216, 14],
            [250, 260, 14],
            [244, 340, 13],
          ],
          gold,
          COAL,
          9,
        ) +
        [
          [-26, 0],
          [-8, -8],
          [10, -6],
          [26, 6],
        ]
          .map(([dx, dy]) =>
            rimmed(
              [
                [640, 250 + dx * 1.6, 34],
                [560, 226 + dx, 24],
                [502 + dy, 200 + dx * 1.3, 17],
              ],
              "#3a160e",
              COAL,
              8,
            ),
          )
          .join("") +
        inked("M470 168C490 150 520 156 526 178 520 200 490 212 470 200Z", "#f4e8d0", "", 7),
    ) +
    fineLines(
      stroke("M40 96Q300 74 568 90M34 352Q300 366 572 350", 8, "#f4d890") +
        stroke("M92 266 112 272M92 286 112 292M92 306 112 312", 6, "#f4d890") +
        stroke("M362 118Q403 130 444 118M364 194Q403 184 442 194", 6, "#8a4a14") +
        stroke("M394 232 412 238M394 252 412 258", 5, "#f4d890") +
        stroke("M300 230V206M288 218H312M330 270V254M322 262H338", 5, "#fff6cc"),
    )
  );
};

const pouredBronze = () => {
  const caster = inPose("standing", {
    at: [494, 232],
    size: 1,
    look: -1,
    skin: "#5a1f12",
    light: "#e07838",
    pelt: "#17100c",
    hair: "short",
    arms: [
      [
        [56, -40],
        [116, -62],
      ],
      [
        [34, -30],
        [96, -54],
      ],
    ],
  });
  const ingot = (x, y) =>
    inked(
      `M${x - 44} ${y + 16}L${x - 30} ${y - 14}H${x + 30}L${x + 44} ${y + 16}Z`,
      "#e8a434",
      spray(x - 10, y - 6, 24, 10, "#fff6cc", 0.95),
      8,
    );
  return (
    spray(270, 210, 230, 180, "#e8701c", 0.85) +
    pigment(
      stroke("M-10 396H612", 14, "#5a3a24") +
        molten([
          [262, 128, 28],
          [238, 150, 30],
          [226, 210, 29],
          [224, 300, 32],
        ]) +
        caster.paint +
        inked(
          "M430 128C424 66 452 28 494 30 536 40 546 90 540 142 520 152 500 148 494 130 492 100 474 84 454 92 446 106 442 122 442 140Z",
          "#8a2418",
          spray(500, 60, 24, 24, "#e87848", 0.8),
          9,
        ) +
        bar(330, 122, 400, 172, 16, "#8a5a30") +
        inked(
          "M254 128C246 100 262 74 288 68L354 84C362 124 344 158 306 162 282 160 262 148 254 128Z",
          "#6a645e",
          spray(300, 96, 24, 30, "#c8c0b8", 0.8),
          11,
        ) +
        limb(
          [
            [262, 122, 16],
            [286, 82, 12],
          ],
          "#f8b830",
        ) +
        box(120, 292, 216, 96, "#c8a078", spray(170, 320, 60, 40, "#fbe8c8", 0.8), 12) +
        fill("M180 300H270L252 340H198Z", "#17100c") +
        fill("M188 302H262L250 332H202Z", "#f8a02c") +
        bar(224, 340, 224, 372, 14, "#f8a02c", 7, "#a81c0c") +
        ingot(58, 370) +
        ingot(54, 334),
    ) +
    fineLines(
      caster.lines +
        sparks(61, 24, 226, 280, 150, 110, "#d8401c", -3.1, 0) +
        stroke("M134 312V372M322 312V372", 6, "#6a3a1c"),
    )
  );
};

const starIngot = () => {
  const points = (r, inner) =>
    around(10, 300, 196, 1, 1, -Math.PI / 2, Math.PI * 1.5).map(([x, y], k) => {
      const reach = k % 2 === 0 ? r : inner;
      return `${(300 + (x - 300) * reach).toFixed(1)} ${(196 + (y - 196) * reach).toFixed(1)}`;
    });
  const next = chance(116);
  const gravel = Array.from({ length: 130 }, (unused, k) => {
    const [x, y, r] = [next() * 600, 40 + next() * 370, 13 + next() * 15];
    return (
      oval(x, y, r + 4, r * 0.75 + 4, "#0e0a0a") +
      oval(x, y, r, r * 0.75, ["#3a3230", "#2a2424", "#4a3e38", "#5a3a2a"][k % 4])
    );
  }).join("");
  const star = `M${points(178, 82).join("L")}Z`;
  return (
    pigment(
      gravel +
        spray(300, 200, 240, 200, "#0e0a0a", 0.8) +
        fill(star, "#dfe8ee", `stroke="${COAL}" stroke-width="20" stroke-linejoin="round"`) +
        within(
          fill(star, COAL),
          spray(250, 130, 110, 100, "#ffffff", 0.98) + spray(370, 290, 110, 90, "#6a8498", 0.9),
        ) +
        [
          [60, 330, 28, "#c8a078"],
          [118, 372, 22, "#8a9aa8"],
          [40, 384, 20, "#d8c8b8"],
          [500, 380, 24, "#a8684a"],
        ]
          .map(
            ([x, y, r, colour]) =>
              oval(x, y, r + 5, r * 0.75 + 5, COAL) + oval(x, y, r, r * 0.75, colour),
          )
          .join("") +
        bar(522, 60, 522, 150, 9, "#e8a838", 6) +
        bar(466, 66, 578, 54, 10, "#e8a838", 6) +
        inked("M444 122H492C488 142 448 142 444 122Z", "#e8a838", "", 6) +
        inked("M552 108H596C592 128 556 128 552 108Z", "#e8a838", "", 6),
    ) +
    fineLines(
      stroke(
        around(5, 300, 196, 132, 132, -Math.PI / 2, Math.PI * 1.5)
          .map(([x, y]) => `M300 196L${x.toFixed(1)} ${y.toFixed(1)}`)
          .join(""),
        6,
        "#8aa0b0",
      ) +
        oval(300, 196, 24, 24, "#8aa0b0") +
        oval(300, 196, 15, 15, "#f8fcff") +
        stroke("M468 68 448 118M468 68 488 118M576 56 556 104M576 56 592 104", 4, "#f4d890") +
        stroke("M92 60V96M74 78H110M150 120V140M140 130H160", 6, "#ffffff"),
    )
  );
};

export const TECHS = {
  "Bronze Tools": { seed: 343, draw: fineTools },
  Bronze: { seed: 344, draw: pouredBronze },
  Tin: { seed: 345, draw: starIngot },
};
