async function digestOf(text: string): Promise<ArrayBuffer> {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
}

export async function hasSiteSecret(request: Request, env: Env): Promise<boolean> {
  const secret: unknown = env.SITE_SECRET;
  const given = request.headers.get("Authorization");
  if (typeof secret !== "string" || secret === "" || given === null) {
    return false;
  }
  const [expectedDigest, givenDigest] = await Promise.all([
    digestOf(`Bearer ${secret}`),
    digestOf(given),
  ]);
  return crypto.subtle.timingSafeEqual(expectedDigest, givenDigest);
}
