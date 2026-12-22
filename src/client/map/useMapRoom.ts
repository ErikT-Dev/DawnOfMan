import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { MapRoom } from "./MapRoom";

function measureRoom(room: HTMLElement, area: HTMLElement): MapRoom | null {
  const roomBox = room.getBoundingClientRect();
  const areaBox = area.getBoundingClientRect();
  if (roomBox.width <= 0 || roomBox.height <= 0) {
    return null;
  }
  return {
    width: roomBox.width,
    height: roomBox.height,
    offset: {
      x: roomBox.left + roomBox.width / 2 - (areaBox.left + areaBox.width / 2),
      y: roomBox.top + roomBox.height / 2 - (areaBox.top + areaBox.height / 2),
    },
  };
}

function isSameRoom(first: MapRoom | null, second: MapRoom | null): boolean {
  return (
    first?.width === second?.width &&
    first?.height === second?.height &&
    first?.offset.x === second?.offset.x &&
    first?.offset.y === second?.offset.y
  );
}

type MeasuredRoom = {
  readonly room: MapRoom | null;
  readonly roomRef: RefObject<HTMLDivElement | null>;
  readonly areaRef: RefObject<HTMLDivElement | null>;
};

export function useMapRoom(): MeasuredRoom {
  const roomRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<MapRoom | null>(null);
  useLayoutEffect(() => {
    const roomElement = roomRef.current;
    const areaElement = areaRef.current;
    if (roomElement === null || areaElement === null) {
      return undefined;
    }
    function update(): void {
      if (roomElement === null || areaElement === null) {
        return;
      }
      const measured = measureRoom(roomElement, areaElement);
      setRoom((current) => (isSameRoom(current, measured) ? current : measured));
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(roomElement);
    observer.observe(areaElement);
    return () => {
      observer.disconnect();
    };
  }, []);
  return { room, roomRef, areaRef };
}
