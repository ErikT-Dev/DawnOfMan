import type { FindPanelMemory } from "./FindPanelMemory";

const FIND_PANEL_KEY = "dawn-of-man.find-panel";
const CLOSED = "closed";

export function browserFindPanelMemory(storage: Storage): FindPanelMemory {
  return {
    isClosed: () => storage.getItem(FIND_PANEL_KEY) === CLOSED,
    keepClosed: (isClosed) => {
      if (isClosed) {
        storage.setItem(FIND_PANEL_KEY, CLOSED);
      } else {
        storage.removeItem(FIND_PANEL_KEY);
      }
    },
  };
}
