import { screen } from "@testing-library/react";
import type { HexKey } from "../../shared/HexKey";
import { selectWith } from "./selectWith";

export function selectOnMap(at: HexKey): void {
  selectWith(screen.getByRole("button", { name: `Map hex ${at}` }));
}
