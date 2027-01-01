import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type PointerEvent as ButtonPointerEvent,
} from "react";
import { DRAG_DISTANCE } from "./DRAG_DISTANCE";
import type { HeldEntry } from "./HeldEntry";
import type { ListPoint } from "./ListPoint";

type HeldEntrySteps = {
  readonly onDrag: (id: number, pointer: ListPoint) => void;
  readonly onDrop: (id: number, pointer: ListPoint) => void;
  readonly onCancel: () => void;
};

type HeldEntryControl = {
  readonly lifted: HeldEntry | null;
  readonly press: (id: number, event: ButtonPointerEvent<HTMLButtonElement>) => void;
  readonly letGo: () => void;
  readonly wasDragged: () => boolean;
};

const PRIMARY_BUTTON = 0;

function isDragTo({ pressedAt, liftedTo }: HeldEntry, { x, y }: ListPoint): boolean {
  return liftedTo !== null || Math.hypot(x - pressedAt.x, y - pressedAt.y) >= DRAG_DISTANCE;
}

export function useHeldEntry(steps: HeldEntrySteps): HeldEntryControl {
  const [held, setHeld] = useState<HeldEntry | null>(null);
  const hasDragged = useRef(false);
  const isHeld = held !== null;
  const follow = useEffectEvent(({ clientX: x, clientY: y }: PointerEvent): void => {
    if (held !== null && isDragTo(held, { x, y })) {
      hasDragged.current = true;
      setHeld({ ...held, liftedTo: { x, y } });
      steps.onDrag(held.id, { x, y });
    }
  });
  const drop = useEffectEvent(({ clientX: x, clientY: y }: PointerEvent): void => {
    setHeld(null);
    if (held !== null && isDragTo(held, { x, y })) {
      hasDragged.current = true;
      steps.onDrop(held.id, { x, y });
    }
  });
  const cancel = useEffectEvent((): void => {
    setHeld(null);
    steps.onCancel();
  });
  useEffect(() => {
    if (!isHeld) {
      return undefined;
    }
    function whenMoved(event: PointerEvent): void {
      follow(event);
    }
    function whenReleased(event: PointerEvent): void {
      drop(event);
    }
    function whenCancelled(): void {
      cancel();
    }
    window.addEventListener("pointermove", whenMoved);
    window.addEventListener("pointerup", whenReleased);
    window.addEventListener("pointercancel", whenCancelled);
    return () => {
      window.removeEventListener("pointermove", whenMoved);
      window.removeEventListener("pointerup", whenReleased);
      window.removeEventListener("pointercancel", whenCancelled);
    };
  }, [isHeld]);
  return {
    lifted: held !== null && held.liftedTo !== null ? held : null,
    press: (id, { button, clientX: x, clientY: y, currentTarget }) => {
      hasDragged.current = false;
      if (button === PRIMARY_BUTTON) {
        const { left, top } = currentTarget.getBoundingClientRect();
        const grip = { x: x - left, y: y - top };
        setHeld({ id, pressedAt: { x, y }, grip, liftedTo: null });
      }
    },
    letGo: () => {
      setHeld(null);
    },
    wasDragged: () => hasDragged.current,
  };
}
