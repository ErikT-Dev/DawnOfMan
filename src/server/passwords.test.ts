import { env } from "cloudflare:workers";
import { afterEach, describe, expect, it, vi } from "vitest";
import { derivePasswordHash } from "./derivePasswordHash";
import { hashPassword } from "./hashPassword";
import { isPasswordOf } from "./isPasswordOf";
import { isValidPassword } from "./isValidPassword";

const MOST_ITERATIONS_CLOUDFLARE_TAKES = 100_000;

afterEach(() => {
  vi.restoreAllMocks();
});

describe("a password", () => {
  it.each([
    [7, false],
    [8, true],
    [64, true],
    [65, false],
  ])("of %i characters is valid: %s", (length, isValid) => {
    expect(isValidPassword("x".repeat(length))).toBe(isValid);
    expect(isValidPassword("\u{1F9A3}".repeat(length))).toBe(isValid);
  });
});

describe("hashing a password", () => {
  it("is PBKDF2 with SHA-256, as published test values show", async () => {
    const hash = await derivePasswordHash("password", "salt", {
      rounds: 1,
      iterationsPerRound: 4096,
    });

    expect(hash).toBe("c5e478d59288c841aa530db6845c4c8d962893a001ce4e11a4963873aa98134a");
  });

  it("takes 600,000 iterations and never more in one call than Cloudflare allows", async () => {
    const deriveBits = vi.spyOn(crypto.subtle, "deriveBits");

    await hashPassword("hunter-gatherer");

    const iterations = deriveBits.mock.calls.map(([algorithm]) =>
      typeof algorithm === "string" ? 0 : (algorithm.iterations ?? 0),
    );
    expect(iterations.reduce((sum, count) => sum + count, 0)).toBe(600_000);
    expect(Math.max(...iterations)).toBeLessThanOrEqual(MOST_ITERATIONS_CLOUDFLARE_TAKES);
  });

  it("does the same work when there is no account", async () => {
    const deriveBits = vi.spyOn(crypto.subtle, "deriveBits");

    expect(await isPasswordOf("hunter-gatherer", null)).toBe(false);

    expect(deriveBits).toHaveBeenCalledTimes(6);
  });

  it("salts each password on its own and holds nothing of it", async () => {
    const [one, other] = await Promise.all([
      hashPassword("hunter-gatherer"),
      hashPassword("hunter-gatherer"),
    ]);

    expect(one).toMatch(/^pbkdf2-sha256:6x100000:[0-9a-f]{32}:[0-9a-f]{64}$/u);
    expect(one).not.toBe(other);
    expect(one).not.toContain("hunter");
  });

  it("still knows a password stored with another number of iterations", async () => {
    const salt = "ab".repeat(16);
    const hash = await derivePasswordHash("old-password", salt, {
      rounds: 2,
      iterationsPerRound: 1000,
    });
    const stored = `pbkdf2-sha256:2x1000:${salt}:${hash}`;

    expect(await isPasswordOf("old-password", stored)).toBe(true);
    expect(await isPasswordOf("new-password", stored)).toBe(false);
  });

  it("refuses a stored text of an unknown form", async () => {
    await expect(isPasswordOf("hunter-gatherer", "plain text")).rejects.toThrow("unknown form");
  });

  it("hashes and compares in a Durable Object", async () => {
    const hasher = env.PASSWORD_HASHERS.getByName("ann");

    const stored = await hasher.hash("hunter-gatherer");

    expect(await hasher.matches("hunter-gatherer", stored)).toBe(true);
    expect(await hasher.matches("Hunter-gatherer", stored)).toBe(false);
  });
});
