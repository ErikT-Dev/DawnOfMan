import * as v from "valibot";

const PIECES_SCHEMA = v.looseObject({
  units: v.array(v.looseObject({})),
  settlements: v.array(v.looseObject({})),
});

const OLD_STATE_SCHEMA = v.looseObject({
  game: v.looseObject({
    tribes: v.array(
      v.looseObject({
        ...PIECES_SCHEMA.entries,
        departure: v.optional(v.nullable(PIECES_SCHEMA), null),
      }),
    ),
  }),
});

type Pieces = v.InferOutput<typeof PIECES_SCHEMA>;

function withIds({ units, settlements }: Pieces): Pieces {
  return {
    units: units.map((unit, index) => ({ ...unit, id: 1 + index })),
    settlements: settlements.map((settlement, index) => ({
      ...settlement,
      id: 1 + units.length + index,
    })),
  };
}

export function withPieceOrder(savedState: unknown): unknown {
  const state = v.parse(OLD_STATE_SCHEMA, savedState);
  const tribes = state.game.tribes.map((tribe) => {
    const pieceCount = tribe.units.length + tribe.settlements.length;
    const { departure } = tribe;
    return {
      ...tribe,
      ...withIds(tribe),
      pieceOrder: [...Array(pieceCount).keys()].map((index) => 1 + index),
      nextPieceId: 1 + pieceCount,
      departure: departure === null ? null : { ...departure, ...withIds(departure) },
    };
  });
  return { ...state, game: { ...state.game, tribes } };
}
