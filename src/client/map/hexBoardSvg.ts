import type { GameIconName } from "../icons/GameIconName";
import { iconColourToken } from "../icons/iconColourToken";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { signedAmount } from "../signedAmount";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import type { BoardAmount } from "./BoardAmount";
import { eventBorderSvg } from "./eventBorderSvg";
import { heightOfBoard } from "./heightOfBoard";
import type { HexBoard } from "./HexBoard";
import { iconSvgGroup } from "./iconSvgGroup";

const EDGE = 5;
const MIDDLE = BOARD_HEIGHT / 2;
const FRAME_Y = 32;
const FRAME_RADIUS = 22;
const AMOUNT_Y = 90;
const DISC_RADIUS = 15;
const AMOUNT_FONT_SIZE = 26;
const DIGIT_WIDTH = 15;
const ITEM_GAP = 10;
const FONT = "font-family=\"'Alegreya Sans', 'Segoe UI', Arial, sans-serif\" font-weight=\"700\"";

function ownIconColour(name: GameIconName): string {
  return readDesignToken(iconColourToken(name, "own-light") ?? "--colour-icon");
}

function frames(board: HexBoard): string {
  const paper = readDesignToken("--colour-paper");
  const ink = readDesignToken("--colour-paper-text");
  const hexagon = [0, 1, 2, 3, 4, 5]
    .map((corner) => {
      const angle = (Math.PI / 3) * corner + Math.PI / 6;
      return `${(138 + FRAME_RADIUS * Math.cos(angle)).toFixed(1)},${(FRAME_Y + FRAME_RADIUS * Math.sin(angle)).toFixed(1)}`;
    })
    .join(" ");
  const working =
    board.working === null
      ? ""
      : iconSvgGroup(board.working, {
          centreX: 138,
          centreY: FRAME_Y,
          size: 28,
          colour: ownIconColour(board.working),
        });
  return [
    `<circle cx="62" cy="${String(FRAME_Y)}" r="${String(FRAME_RADIUS)}" fill="${paper}" stroke="${ink}" stroke-width="2"/>`,
    iconSvgGroup(board.extra, { centreX: 62, centreY: FRAME_Y, size: 38, colour: ink }),
    `<polygon points="${hexagon}" fill="${ink}" stroke="${ink}" stroke-width="2"/>`,
    working,
  ].join("");
}

function amountWidth({ amount }: BoardAmount): number {
  return 2 * DISC_RADIUS + 4 + signedAmount(amount).length * DIGIT_WIDTH;
}

function amountItem(item: BoardAmount, left: number): string {
  const text = signedAmount(item.amount);
  const width = amountWidth(item);
  const discX = left + DISC_RADIUS;
  const highlight = item.isImproved
    ? `<rect x="${String(left - 4)}" y="${String(AMOUNT_Y - 19)}" width="${String(width + 8)}" height="38" rx="7" fill="${readDesignToken("--colour-improved")}" stroke="${readDesignToken("--colour-improved-border")}" stroke-width="2.5"/>`
    : "";
  const textColour = readDesignToken(
    item.isImproved ? "--colour-improved-text" : "--colour-paper-text",
  );
  return [
    highlight,
    `<circle cx="${String(discX)}" cy="${String(AMOUNT_Y)}" r="${String(DISC_RADIUS)}" fill="${readDesignToken("--colour-ground")}"/>`,
    iconSvgGroup(item.name, {
      centreX: discX,
      centreY: AMOUNT_Y,
      size: 20,
      colour: ownIconColour(item.name),
    }),
    `<text x="${String(left + 2 * DISC_RADIUS + 4)}" y="${String(AMOUNT_Y + 9)}" font-size="${String(AMOUNT_FONT_SIZE)}" ${FONT} fill="${textColour}">${text}</text>`,
  ].join("");
}

function leftOf(widths: ReadonlyArray<number>, index: number): number {
  return widths.slice(0, index).reduce((sum, width) => sum + width + ITEM_GAP, 0);
}

function amounts(board: HexBoard): string {
  const widths = board.amounts.map(amountWidth);
  const total = widths.reduce((sum, width) => sum + width, 0) + ITEM_GAP * (widths.length - 1);
  const room = BOARD_WIDTH - 4 * EDGE;
  const scale = Math.min(1, room / Math.max(total, 1));
  const items = board.amounts
    .map((item, index) => amountItem(item, leftOf(widths, index)))
    .join("");
  const offset = (BOARD_WIDTH - total * scale) / 2;
  return `<g transform="translate(${offset.toFixed(1)} ${String(AMOUNT_Y * (1 - scale))}) scale(${scale.toFixed(3)})">${items}</g>`;
}

type BoardBorder = { readonly colour: string; readonly inset: number; readonly width: number };

function bordersOf(board: HexBoard): ReadonlyArray<BoardBorder> {
  const selection = readDesignToken("--colour-selection");
  const foodTypeTech = readDesignToken("--colour-food-type-tech");
  if (board.isHighlighted && board.hasFoodTypeTech) {
    return [
      { colour: selection, inset: EDGE / 2, width: EDGE },
      { colour: foodTypeTech, inset: EDGE * 1.5, width: EDGE },
    ];
  }
  if (board.isHighlighted) {
    return [{ colour: selection, inset: EDGE, width: 2 * EDGE }];
  }
  return board.hasFoodTypeTech
    ? [{ colour: foodTypeTech, inset: EDGE, width: 2 * EDGE }]
    : [{ colour: readDesignToken("--colour-ground"), inset: EDGE, width: EDGE }];
}

function borderRect({ colour, inset, width }: BoardBorder): string {
  return `<rect x="${String(inset)}" y="${String(inset)}" width="${String(BOARD_WIDTH - 2 * inset)}" height="${String(BOARD_HEIGHT - 2 * inset)}" rx="10" fill="none" stroke="${colour}" stroke-width="${String(width)}"/>`;
}

function boardOnly(board: HexBoard): string {
  const top = board.occupant === null ? "--colour-paper-card" : playerColourToken(board.occupant);
  const inner = `x="${String(EDGE)}" y="${String(EDGE)}" width="${String(BOARD_WIDTH - 2 * EDGE)}" height="${String(BOARD_HEIGHT - 2 * EDGE)}" rx="10"`;
  return [
    `<clipPath id="board"><rect ${inner}/></clipPath>`,
    `<g clip-path="url(#board)"><rect width="${String(BOARD_WIDTH)}" height="${String(MIDDLE)}" fill="${readDesignToken(top)}"/>`,
    `<rect y="${String(MIDDLE)}" width="${String(BOARD_WIDTH)}" height="${String(MIDDLE)}" fill="${readDesignToken("--colour-board-yield")}"/></g>`,
    frames(board),
    amounts(board),
    ...bordersOf(board).map(borderRect),
  ].join("");
}

export function hexBoardSvg(board: HexBoard): string {
  const height = heightOfBoard(board);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${String(BOARD_WIDTH * 2)}" height="${String(height * 2)}" viewBox="0 0 ${String(BOARD_WIDTH)} ${String(height)}">`,
    eventBorderSvg(board.eventSpots),
    boardOnly(board),
    "</svg>",
  ].join("");
}
