export type SiteFetch = (
  url: string,
  init: { readonly method: "POST"; readonly body: string },
) => Promise<{ readonly text: () => Promise<string> }>;
