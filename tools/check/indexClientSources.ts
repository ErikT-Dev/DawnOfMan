import ts from "typescript";
import type { ClientSources } from "./ClientSources.ts";

type Listed<T> = Map<string, ReadonlyArray<T>>;
type NamedDeclaration = ts.VariableDeclaration | ts.ParameterDeclaration | ts.FunctionDeclaration;

function addTo<T>(list: Listed<T>, key: string, value: T): void {
  list.set(key, [...(list.get(key) ?? []), value]);
}

function namesIn(name: ts.BindingName): ReadonlyArray<string> {
  return ts.isIdentifier(name)
    ? [name.text]
    : name.elements.flatMap((part) => (ts.isBindingElement(part) ? namesIn(part.name) : []));
}

function isNamedDeclaration(node: ts.Node): node is NamedDeclaration {
  return ts.isVariableDeclaration(node) || ts.isParameter(node) || ts.isFunctionDeclaration(node);
}

function isExported(node: NamedDeclaration): boolean {
  return (ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Export) !== 0;
}

export function indexClientSources(texts: Readonly<Record<string, string>>): ClientSources {
  const inFile: Listed<NamedDeclaration> = new Map();
  const exported: Listed<NamedDeclaration> = new Map();
  const values: Listed<ts.Node> = new Map();
  const files = Object.entries(texts).map(([path, text]) =>
    ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true),
  );

  function index(node: ts.Node): void {
    if (isNamedDeclaration(node) && node.name !== undefined) {
      for (const name of namesIn(node.name)) {
        addTo(inFile, `${node.getSourceFile().fileName} ${name}`, node);
        if (isExported(node)) {
          addTo(exported, name, node);
        }
      }
    }
    if (ts.isJsxAttribute(node) && node.initializer !== undefined) {
      const component = node.parent.parent.tagName.getText();
      addTo(values, `${component} ${node.name.getText()}`, node.initializer);
    }
    ts.forEachChild(node, index);
  }

  files.forEach(index);
  return {
    files,
    declarationsOf: (name, usedIn) =>
      inFile.get(`${usedIn.getSourceFile().fileName} ${name}`) ?? exported.get(name) ?? [],
    valuesOf: (component, property) => values.get(`${component} ${property}`) ?? [],
  };
}
