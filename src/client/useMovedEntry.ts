import { useEffect, useEffectEvent, useState } from "react";
import { isSameOrder } from "./isSameOrder";
import type { MovedEntry } from "./MovedEntry";
import type { TribeOrder } from "./TribeOrder";

type MovedEntryControl = {
  readonly moved: MovedEntry | null;
  readonly move: (id: number, order: ReadonlyArray<number>) => void;
  readonly finish: () => void;
  readonly cancel: () => void;
};

function withIdsOf(
  order: ReadonlyArray<number>,
  present: ReadonlyArray<number>,
): ReadonlyArray<number> {
  return [
    ...order.filter((id) => present.includes(id)),
    ...present.filter((id) => !order.includes(id)),
  ];
}

export function useMovedEntry(
  present: ReadonlyArray<number>,
  { canChangeNow, change }: TribeOrder,
): MovedEntryControl {
  const [moved, setMoved] = useState<MovedEntry | null>(null);
  const canSend = moved?.step === "to_send" && canChangeNow;
  const send = useEffectEvent((): void => {
    if (moved === null) {
      return;
    }
    const order = withIdsOf(moved.order, present);
    setMoved({ ...moved, step: "sent" });
    if (!isSameOrder(order, present)) {
      change(order);
    }
  });
  useEffect(() => {
    if (canSend) {
      send();
    }
  }, [canSend]);
  return {
    moved,
    move: (id, order) => {
      setMoved({ id, step: "moving", order });
    },
    finish: () => {
      setMoved((current) =>
        current?.step === "moving" ? { ...current, step: "to_send" } : current,
      );
    },
    cancel: () => {
      setMoved(null);
    },
  };
}
