import { fileURLToPath } from "node:url";

const ORIGIN = "http://paint.localhost";

export const openPainter = async (browser, folderUrl) => {
  const folder = fileURLToPath(folderUrl);
  const page = await browser.newPage();
  page.on("pageerror", (error) => console.error(error.message));
  await page.route(`${ORIGIN}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    return pathname === "/"
      ? route.fulfill({ contentType: "text/html", body: "<!doctype html>" })
      : route.fulfill({ path: `${folder}${pathname.slice(1)}`, contentType: "text/javascript" });
  });
  await page.goto(ORIGIN);
  return page;
};
