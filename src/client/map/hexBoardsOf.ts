import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import { HEX_EFFECT_NAMES } from "../../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../../shared/HexEffect";
import type { HexKey } from "../../shared/HexKey";
import type { LandType } from "../../shared/LandType";
import type { PlayerView } from "../../shared/PlayerView";
import type { Seat } from "../../shared/Seat";
import { domesticationOnHex } from "../domesticationOnHex";
import { settlementOnHex } from "../settlementOnHex";
import { unitOnHex } from "../unitOnHex";
import type { BoardAmount } from "./BoardAmount";
import type { HexBoard } from "./HexBoard";
import type { PieceBadge } from "./PieceBadge";

const LANDS_WITHOUT_A_BOARD: ReadonlyArray<LandType> = ["Sea", "Mountain Belt"];

function amountsOf(printed: HexEffect, own: HexEffect): ReadonlyArray<BoardAmount> {
  return HEX_EFFECT_NAMES.flatMap((name) => {
    const printedAmount = printed[name] ?? 0;
    const amount = own[name] ?? 0;
    return printedAmount === 0 && amount === 0
      ? []
      : [{ name, amount, isImproved: amount > printedAmount }];
  });
}

function badgesOn(view: PlayerView, at: HexKey): ReadonlyArray<PieceBadge> {
  const settlement = settlementOnHex(view, at);
  const unit = unitOnHex(view, at);
  return [
    ...(settlement === null ? [] : [{ piece: "Settlement" as const, isTapped: false }]),
    ...(unit === null ? [] : [{ piece: unit.unit.kind, isTapped: unit.unit.isTapped }]),
  ];
}

function pieceOwnerOn(view: PlayerView, at: HexKey): Seat | null {
  return settlementOnHex(view, at)?.seat ?? unitOnHex(view, at)?.seat ?? null;
}

function boardOf(view: PlayerView, hex: FaceUpHexView, selected: HexKey | null): HexBoard {
  const own = view.own.hexes.find((candidate) => candidate.at === hex.at);
  const pieceOwner = pieceOwnerOn(view, hex.at);
  const occupant = pieceOwner ?? domesticationOnHex(view, hex.at)?.seat ?? null;
  return {
    at: hex.at,
    extra: hex.extra,
    working: hex.forage === "None" ? null : hex.forage,
    amounts: amountsOf(hex.effect, own?.effect ?? hex.effect),
    occupant,
    badges: badgesOn(view, hex.at),
    hasFoodTypeTech: own?.hasFoodTypeTech ?? false,
    isHighlighted: view.turn === view.seat && hex.at === selected && pieceOwner === view.seat,
    eventSpots: hex.eventSpots,
  };
}

export function hexBoardsOf(view: PlayerView, selected: HexKey | null): ReadonlyArray<HexBoard> {
  return view.hexes.flatMap((hex) =>
    hex.kind === "face_up" && !LANDS_WITHOUT_A_BOARD.includes(hex.land)
      ? [boardOf(view, hex, selected)]
      : [],
  );
}
