import { describe, expect, it } from "vitest";
import { roomConnectionUrl } from "./roomConnectionUrl";

describe("roomConnectionUrl", () => {
  it("uses a secure connection for a secure page and a plain one otherwise", () => {
    expect(roomConnectionUrl("https://dawn.example/game?x=1", "ABC234")).toBe(
      "wss://dawn.example/api/rooms/ABC234/connect",
    );
    expect(roomConnectionUrl("http://localhost:8787/", "ABC234")).toBe(
      "ws://localhost:8787/api/rooms/ABC234/connect",
    );
  });
});
