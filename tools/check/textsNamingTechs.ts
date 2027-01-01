import ts from "typescript";

const TECH = /tech/iu;
const FILE_OR_KEY_NAME = /^(?:\/?[a-z]+(?:[-_/][a-z]+)+\/?|[a-z]+[A-Z]\w*)$/u;

function isTextPart(node: ts.Node): node is ts.LiteralLikeNode {
  return (
    ts.isStringLiteralLike(node) ||
    ts.isJsxText(node) ||
    ts.isTemplateHead(node) ||
    ts.isTemplateMiddleOrTemplateTail(node)
  );
}

function isKindProperty({ parent }: ts.Node): boolean {
  return ts.isPropertyAssignment(parent) && parent.name.getText() === "kind";
}

function isSchemaLiteral({ parent }: ts.Node): boolean {
  return ts.isCallExpression(parent) && parent.expression.getText() === "v.literal";
}

function isReadOnlyByCode(node: ts.Node): boolean {
  const { parent } = node;
  return (
    ts.isImportDeclaration(parent) ||
    ts.isExportDeclaration(parent) ||
    ts.isLiteralTypeNode(parent) ||
    ts.isCaseClause(parent) ||
    ts.isElementAccessExpression(parent) ||
    isKindProperty(node) ||
    isSchemaLiteral(node)
  );
}

export function textsNamingTechs(path: string, source: string): ReadonlyArray<string> {
  const found: Array<string> = [];
  function visit(node: ts.Node): void {
    if (
      isTextPart(node) &&
      TECH.test(node.text) &&
      !FILE_OR_KEY_NAME.test(node.text) &&
      !isReadOnlyByCode(node)
    ) {
      found.push(node.text.trim());
    }
    ts.forEachChild(node, visit);
  }
  visit(ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true));
  return found;
}
