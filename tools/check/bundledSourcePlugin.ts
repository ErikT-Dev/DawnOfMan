import type { Plugin } from "vite";
import { bundleSource } from "./bundleSource.ts";
import { sourceFilesIn } from "./sourceFilesIn.ts";

const SHARED_ID = "virtual:bundled-source";
const RESOLVED_SHARED_ID = `\0${SHARED_ID}`;

export function bundledSourcePlugin(folders: ReadonlyArray<string>): Plugin {
  let bundling: ReturnType<typeof bundleSource> | undefined;
  return {
    name: "bundled-source",
    enforce: "pre",
    resolveId: (id) => (id === SHARED_ID ? RESOLVED_SHARED_ID : undefined),
    load: async (id) => {
      bundling ??= bundleSource(sourceFilesIn(folders), SHARED_ID);
      const { sharedCode, entryCodes } = await bundling;
      return id === RESOLVED_SHARED_ID ? sharedCode : entryCodes.get(id);
    },
  };
}
