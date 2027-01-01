import { useRef, type RefObject } from "react";
import type { PlayerView } from "../shared/PlayerView";
import { entryBoxesIn } from "./entryBoxesIn";
import type { EntryReordering } from "./EntryReordering";
import type { HeldEntry } from "./HeldEntry";
import type { ListPoint } from "./ListPoint";
import { placeUnderPointer } from "./placeUnderPointer";
import { tribeEntriesOf } from "./tribeEntriesOf";
import type { TribeEntry } from "./TribeEntry";
import type { TribeOrder } from "./TribeOrder";
import { waitingEntryId } from "./waitingEntryId";
import { useEscapeKey } from "./useEscapeKey";
import { useHeldEntry } from "./useHeldEntry";
import { useMovedAside } from "./useMovedAside";
import { useMovedEntry } from "./useMovedEntry";
import { withIdAt } from "./withIdAt";

type TribeReordering = {
  readonly listRef: RefObject<HTMLUListElement | null>;
  readonly entries: ReadonlyArray<TribeEntry>;
  readonly lifted: HeldEntry | null;
  readonly announcement: string;
  readonly reordering: EntryReordering;
};

function announcementOf(entries: ReadonlyArray<TribeEntry>, movedId: number | null): string {
  const moved = entries.find(({ id }) => id === movedId);
  return moved === undefined
    ? ""
    : `${moved.name} is now ${String(moved.number)} of ${String(entries.length)}.`;
}

export function useTribeReordering(view: PlayerView, tribeOrder: TribeOrder): TribeReordering {
  const listRef = useRef<HTMLUListElement>(null);
  const present = view.own.pieces.map(({ id }) => id);
  const { moved, move, finish, cancel } = useMovedEntry(present, tribeOrder);
  const isMoving = moved !== null && moved.step !== "sent";
  const entries = tribeEntriesOf(view, isMoving ? moved.order : (tribeOrder.waiting ?? present));
  const order = entries.map(({ id }) => id);
  const rememberPlaces = useMovedAside(listRef, moved === null ? -1 : order.indexOf(moved.id));
  function moveTo(id: number, place: number): void {
    const next = withIdAt(order, id, Math.max(0, Math.min(place, order.length - 1)));
    if (next.indexOf(id) !== order.indexOf(id)) {
      rememberPlaces();
    }
    move(id, next);
  }
  function dragTo(id: number, pointer: ListPoint): void {
    const boxes = entryBoxesIn(listRef.current, order);
    moveTo(id, placeUnderPointer(boxes, id, pointer));
  }
  const { lifted, press, letGo, wasDragged } = useHeldEntry({
    onDrag: dragTo,
    onDrop: (id, pointer) => {
      dragTo(id, pointer);
      finish();
    },
    onCancel: cancel,
  });
  useEscapeKey(
    moved?.step === "moving"
      ? () => {
          letGo();
          cancel();
        }
      : null,
  );
  return {
    listRef,
    entries,
    lifted,
    announcement: announcementOf(entries, moved?.id ?? null),
    reordering: {
      liftedId: lifted?.id ?? null,
      waitingId: waitingEntryId(moved, tribeOrder),
      press,
      wasDragged,
      step: (id, by) => {
        moveTo(id, order.indexOf(id) + by);
      },
      finish,
    },
  };
}
