import { build, type Rolldown } from "vite";

type BundledSource = {
  readonly entryCodes: ReadonlyMap<string, string>;
  readonly sharedCode: string;
};

const SHARED_CHUNK = "shared-source";

function chunksOf(built: Awaited<ReturnType<typeof build>>): ReadonlyArray<Rolldown.OutputChunk> {
  const outputs = Array.isArray(built) ? built : "output" in built ? [built] : [];
  return outputs.flatMap(({ output }) => output.filter((file) => file.type === "chunk"));
}

export async function bundleSource(
  files: ReadonlyArray<string>,
  sharedId: string,
): Promise<BundledSource> {
  const chunks = chunksOf(
    await build({
      configFile: false,
      logLevel: "warn",
      build: {
        ssr: true,
        write: false,
        minify: false,
        target: "esnext",
        rolldownOptions: {
          input: Object.fromEntries(files.map((file, index) => [`entry-${String(index)}`, file])),
          external: ["valibot", /^cloudflare:/, /^node:/],
          preserveEntrySignatures: "strict",
          output: {
            format: "es",
            entryFileNames: "[name].js",
            chunkFileNames: `${SHARED_CHUNK}.js`,
            codeSplitting: { groups: [{ name: SHARED_CHUNK, test: /./ }] },
          },
        },
      },
    }),
  );
  const [shared, ...others] = chunks.filter(({ isEntry }) => !isEntry);
  if (shared === undefined || others.length > 0) {
    throw new Error("the source was not bundled into one shared file");
  }
  return {
    sharedCode: shared.code,
    entryCodes: new Map(
      chunks.flatMap(({ facadeModuleId, code }) =>
        facadeModuleId === null
          ? []
          : [[facadeModuleId, code.replaceAll(`"./${shared.fileName}"`, JSON.stringify(sharedId))]],
      ),
    ),
  };
}
