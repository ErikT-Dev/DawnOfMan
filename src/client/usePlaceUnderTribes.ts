import { useState } from "react";
import type { FindPanelMemory } from "./FindPanelMemory";
import type { PlaceUnderTribes } from "./PlaceUnderTribes";

type OpenChat = {
  readonly isChatOpen: boolean;
  readonly onCloseChat: () => void;
};

export function usePlaceUnderTribes(
  memory: FindPanelMemory,
  { isChatOpen, onCloseChat }: OpenChat,
): PlaceUnderTribes {
  const [isFindKeptOpen, setIsFindKeptOpen] = useState(() => !memory.isClosed());
  const [isFindOverTile, setIsFindOverTile] = useState(false);
  function keepFind(isOpen: boolean): void {
    memory.keepClosed(!isOpen);
    setIsFindKeptOpen(isOpen);
  }
  return {
    isChatOpen,
    isFindKeptOpen,
    isFindOverTile,
    isTileCovered: isChatOpen || isFindOverTile,
    uncoverTile: () => {
      setIsFindOverTile(false);
      if (isChatOpen) {
        onCloseChat();
      }
    },
    uncoverTileUnlessChatIsOpen: () => {
      setIsFindOverTile(false);
    },
    openFind: () => {
      setIsFindOverTile(true);
      keepFind(true);
      if (isChatOpen) {
        onCloseChat();
      }
    },
    keepFindClosed: () => {
      keepFind(false);
    },
  };
}
