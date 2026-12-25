import type { Page } from "@playwright/test";

type OwnNames = () => Promise<ReadonlyArray<string>>;

export async function noteOwnNames(page: Page): Promise<OwnNames> {
  const noted = await page.evaluateHandle(() => {
    const names = new Set<string>();
    function noteName(): void {
      for (const tribe of document.querySelectorAll('[aria-label="Tribes"] li')) {
        const [username, rest] = tribe.textContent.split(" (you)");
        if (username !== undefined && rest !== undefined) {
          names.add(username);
        }
      }
    }
    noteName();
    new MutationObserver(noteName).observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
    return names;
  });
  return async () => noted.evaluate((names) => [...names]);
}
