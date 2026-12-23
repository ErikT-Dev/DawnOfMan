import * as v from "valibot";

const TURNSTILE_SCHEMA = v.object({ render: v.function(), remove: v.function() });

type Turnstile = v.InferOutput<typeof TURNSTILE_SCHEMA>;

function loadedTurnstile(): Turnstile | null {
  const loaded = v.safeParse(TURNSTILE_SCHEMA, Reflect.get(window, "turnstile"));
  return loaded.success ? loaded.output : null;
}

async function loadScript(scriptUrl: string): Promise<void> {
  const script = document.createElement("script");
  script.setAttribute("src", scriptUrl);
  const settled = new Promise<void>((resolve) => {
    script.addEventListener("load", () => {
      resolve();
    });
    script.addEventListener("error", () => {
      script.remove();
      resolve();
    });
  });
  document.head.append(script);
  return settled;
}

export async function loadTurnstile(scriptUrl: string): Promise<Turnstile | null> {
  if (loadedTurnstile() === null) {
    await loadScript(scriptUrl);
  }
  return loadedTurnstile();
}
