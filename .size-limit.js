import { readFileSync } from "node:fs";
import { parse } from "yaml";

const budgets = parse(readFileSync("harness/budgets.yaml", "utf8"));
const manifest = JSON.parse(readFileSync("dist/client/.vite/manifest.json", "utf8"));

function limitOf(id) {
  return `${budgets.find((budget) => budget.id === id).limit} kB`;
}

function filesLoadedFrom(key, isFollowingLazyImports, found = new Set()) {
  const chunk = manifest[key];
  if (found.has(chunk.file)) {
    return found;
  }
  found.add(chunk.file);
  for (const css of chunk.css ?? []) {
    found.add(css);
  }
  const lazyImports = isFollowingLazyImports ? (chunk.dynamicImports ?? []) : [];
  for (const imported of [...(chunk.imports ?? []), ...lazyImports]) {
    filesLoadedFrom(imported, isFollowingLazyImports, found);
  }
  return found;
}

function pathsOf(files) {
  return [...files].map((file) => `dist/client/${file}`);
}

const entry = Object.keys(manifest).find((key) => manifest[key].isEntry);

export default [
  {
    name: "initial download (initial-download)",
    path: pathsOf(filesLoadedFrom(entry, false)),
    limit: limitOf("initial-download"),
    gzip: true,
  },
  {
    name: "game screen code (game-screen-code)",
    path: pathsOf(filesLoadedFrom(entry, true)),
    limit: limitOf("game-screen-code"),
    gzip: true,
  },
];
