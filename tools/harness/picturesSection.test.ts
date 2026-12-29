import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { picturesSection } from "./picturesSection.ts";

it("shows every island screenshot linked from the report folder", () => {
  const report = mkdtempSync(join(tmpdir(), "pictures-"));
  const screens = join(report, "screens");
  mkdirSync(join(screens, "island.spec.ts"), { recursive: true });
  writeFileSync(join(screens, "island.spec.ts", "island-close-1280x720.webp"), "");
  writeFileSync(join(screens, "island.spec.ts", "notes.txt"), "");
  writeFileSync(join(screens, "island.spec.ts", "island-whole-1280x720.webp"), "");
  const { html } = picturesSection(screens, report);
  expect(html.match(/<img /gu)).toHaveLength(2);
  expect(html.indexOf('src="screens/island.spec.ts/island-close-1280x720.webp"')).toBeLessThan(
    html.indexOf('src="screens/island.spec.ts/island-whole-1280x720.webp"'),
  );
  expect(html).not.toContain("notes.txt");
});

it("says none yet when there are no pictures", () => {
  const { html } = picturesSection(join(tmpdir(), "no-such-screens"), tmpdir());
  expect(html.match(/None yet\./gu)).toHaveLength(1);
});
