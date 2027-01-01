import type { Seat } from "../../src/shared/Seat.ts";
import type { ServerMessage } from "../../src/shared/ServerMessage.ts";

const ORDER_FIELDS = ["pieceOrder", "nextPieceId"] as const;

export function findOrderLeaks(
  message: ServerMessage,
  text: string,
  receiver: Seat,
): ReadonlyArray<string> {
  const fields = ORDER_FIELDS.filter((field) => text.includes(`"${field}"`)).map(
    (field) => `the field ${field} of a tribe`,
  );
  if (message.type !== "view") {
    return fields;
  }
  const { tribes, own } = message.view;
  const pieces = tribes.flatMap((tribe) => [...tribe.units, ...tribe.settlements]);
  const receiverTribe = tribes.find(({ seat }) => seat === receiver);
  const isOwnOrder = own.pieces.every((piece) =>
    piece.kind === "unit"
      ? receiverTribe?.units.some(({ at }) => at === piece.at)
      : receiverTribe?.settlements.some(({ at }) => at === piece.at),
  );
  return [
    ...fields,
    ...(pieces.some((piece) => "id" in piece) ? ["the number of a tribe's piece"] : []),
    ...(isOwnOrder ? [] : ["another player's order of units and settlements"]),
  ];
}
