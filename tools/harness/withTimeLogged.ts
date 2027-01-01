const MILLISECONDS_PER_SECOND = 1000;

export async function withTimeLogged<Value>(part: string, work: Promise<Value>): Promise<Value> {
  const startedAt = performance.now();
  const value = await work;
  const seconds = Math.round((performance.now() - startedAt) / MILLISECONDS_PER_SECOND);
  console.log(`${part} took ${String(seconds)} seconds.`);
  return value;
}
