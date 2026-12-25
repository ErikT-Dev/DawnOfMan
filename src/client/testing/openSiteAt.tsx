import { render } from "@testing-library/react";
import { vi } from "vitest";
import "../AccountScreen";
import "../HistoryScreen";
import { replaceAddressHash } from "../replaceAddressHash";
import { SiteScreens } from "../SiteScreens";
import { SiteStore } from "../SiteStore";
import { FakeGameRooms } from "./FakeGameRooms";
import type { FakeSite } from "./FakeSite";

export function openSiteAt(hash: string, site: FakeSite): void {
  replaceAddressHash(hash === "" ? "#" : hash);
  render(
    <SiteScreens
      store={new SiteStore(site)}
      gameParts={new FakeGameRooms().parts}
      humanCheck={null}
      onReload={vi.fn()}
    />,
  );
}
