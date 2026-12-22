import type { ResolveFnOutput, ResolveHookContext } from "node:module";

type NextResolve = (specifier: string, context?: Partial<ResolveHookContext>) => ResolveFnOutput;

const HAS_EXTENSION = /\.[cm]?[jt]sx?$/;

function isExtensionlessRelative(specifier: string): boolean {
  return specifier.startsWith(".") && !HAS_EXTENSION.test(specifier);
}

export function resolveExtensionlessImports(
  specifier: string,
  context: ResolveHookContext,
  nextResolve: NextResolve,
): ResolveFnOutput {
  if (!isExtensionlessRelative(specifier)) {
    return nextResolve(specifier, context);
  }
  try {
    return nextResolve(specifier, context);
  } catch {
    return nextResolve(`${specifier}.ts`, context);
  }
}
