import ts from "typescript";
import type { ClientSources } from "./ClientSources.ts";

const PAINTED_ELEMENTS = /^(?:h[1-6]|legend|button|ActionButton|a)$/u;
const UNSEEN_ATTRIBUTES =
  /^(?:className|type|href|id|role|key|ref|title|tone|size|src|srcSet|style|aria-.*|on[A-Z].*)$/u;
const SHOWS_ITS_TEXT_AS_IT_IS = ["StatText", "GameIcon"];
const CODE_WORD = /^[a-z]+(?:_[a-z]+)+$/u;
const REPLACED_PART = /\$\d/gu;

function isText(node: ts.Node): node is ts.JsxText | ts.LiteralLikeNode {
  return (
    ts.isJsxText(node) ||
    ts.isStringLiteralLike(node) ||
    ts.isTemplateHead(node) ||
    ts.isTemplateMiddleOrTemplateTail(node)
  );
}

function isComparison(node: ts.Node): boolean {
  return (
    ts.isBinaryExpression(node) &&
    [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(
      node.operatorToken.kind,
    )
  );
}

function isNeverShown(node: ts.Node): boolean {
  return (
    ts.isTypeNode(node) ||
    ts.isThrowStatement(node) ||
    isComparison(node) ||
    (ts.isJsxAttribute(node) && UNSEEN_ATTRIBUTES.test(node.name.getText())) ||
    (ts.isIdentifier(node) && SHOWS_ITS_TEXT_AS_IT_IS.includes(node.text))
  );
}

function shownPartsOf(node: ts.Node): ReadonlyArray<ts.Node> {
  if (ts.isConditionalExpression(node)) {
    return [node.whenTrue, node.whenFalse];
  }
  if (ts.isElementAccessExpression(node) || ts.isPropertyAccessExpression(node)) {
    return [node.expression];
  }
  if (ts.isPropertyAssignment(node)) {
    return [node.initializer];
  }
  const parts: Array<ts.Node> = [];
  ts.forEachChild(node, (part) => {
    parts.push(part);
  });
  return parts;
}

function valuesBehind(name: ts.Identifier, sources: ClientSources): ReadonlyArray<ts.Node> {
  return sources.declarationsOf(name.text, name).flatMap((declaration) => {
    if (ts.isParameter(declaration)) {
      const { parent } = declaration;
      return ts.isFunctionDeclaration(parent) && parent.name !== undefined
        ? sources.valuesOf(parent.name.text, name.text)
        : [];
    }
    if (ts.isVariableDeclaration(declaration)) {
      return declaration.initializer === undefined ? [] : [declaration.initializer];
    }
    return ts.isFunctionDeclaration(declaration) && declaration.body !== undefined
      ? [declaration.body]
      : [];
  });
}

function paintedElementsIn(node: ts.Node): ReadonlyArray<ts.JsxElement> {
  const found: Array<ts.JsxElement> = [];
  function look(at: ts.Node): void {
    if (ts.isJsxElement(at) && PAINTED_ELEMENTS.test(at.openingElement.tagName.getText())) {
      found.push(at);
    }
    ts.forEachChild(at, look);
  }
  look(node);
  return found;
}

export function headingAndButtonTexts(sources: ClientSources): ReadonlyArray<string> {
  const texts = new Set<string>();
  const seen = new Set<ts.Node>();

  function collect(node: ts.Node): void {
    if (seen.has(node) || isNeverShown(node)) {
      return;
    }
    seen.add(node);
    if (isText(node)) {
      texts.add(node.text.replace(REPLACED_PART, "").replace(/\s+/gu, " ").trim());
      return;
    }
    const behind = ts.isIdentifier(node) ? valuesBehind(node, sources) : shownPartsOf(node);
    behind.forEach(collect);
  }

  sources.files.flatMap(paintedElementsIn).forEach((element) => {
    element.children.forEach(collect);
  });
  return [...texts].filter((text) => text !== "" && !CODE_WORD.test(text));
}
