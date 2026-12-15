import type { TurnMove } from "./TurnMove";

export function unitTracksOf(moves: ReadonlyArray<TurnMove>): ReadonlyArray<ReadonlyArray<TurnMove>> {
  return moves.reduce<ReadonlyArray<ReadonlyArray<TurnMove>>>((tracks, move) => {
    const index = tracks.map((track) => track.at(-1)?.to).lastIndexOf(move.from);
    return index === -1
      ? [...tracks, [move]]
      : tracks.map((track, trackIndex) => (trackIndex === index ? [...track, move] : track));
  }, []);
}
