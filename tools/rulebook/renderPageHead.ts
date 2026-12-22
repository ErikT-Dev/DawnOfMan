import type { PageAssets } from "./PageAssets.ts";

const DESCRIPTION =
  "The complete rulebook of Dawn of Man, a prehistoric strategy game for 2 to 4 players on a map of 84 hexes, with every rule numbered, the game's own icons, hex diagrams and searchable lists of every hex and every illustrated discovery card.";

export function renderPageHead(assets: PageAssets): string {
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>Dawn of Man rules</title>",
    `<meta name="claude:search" content="${DESCRIPTION}">`,
    `<style>\n${assets.style}\n</style>`,
    `<script>\n${assets.headScript}\n</script>`,
    "</head>",
  ].join("\n");
}
