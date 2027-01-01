import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import { leaveBrowserAsNew } from "./leaveBrowserAsNew";
import "./stubLayout";

afterEach(() => {
  cleanup();
  leaveBrowserAsNew();
});
