import { test as playwrightTest } from "@playwright/test";

export const test = playwrightTest.extend<{ closesContextsLeftOpen: undefined }>({
  closesContextsLeftOpen: [
    async ({ browser }, use) => {
      await use(undefined);
      await Promise.all(browser.contexts().map(async (context) => context.close()));
    },
    { auto: true },
  ],
});
