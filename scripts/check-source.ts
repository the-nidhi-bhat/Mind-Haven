import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}
const sources = files("src");
const violations = new Set<string>();
for (const file of [...sources, ...files("public"), ...readdirSync(".")]) {
  if (
    /\.(?:html?|[cm]?jsx?)$/i.test(file) &&
    !["postcss.config.mjs", "eslint.config.mjs"].includes(file)
  )
    violations.add(file);
}
const typed = sources.filter((f) => /\.tsx?$/.test(f));
const pages = typed.filter((f) => f.endsWith("page.tsx"));
if (pages.length !== 34) throw Error("Expected exactly 34 page modules");
for (const file of typed) {
  const text = readFileSync(file, "utf8");
  const tree = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  if (
    /@ts-(?:ignore|nocheck)|\/controllers\/|\bhaven-(ready|loaded)\b|\bControllers\b|\bwindow\.haven\w+|\binvoke\(["']/.test(
      text,
    )
  )
    violations.add(file);
  function visit(node: ts.Node) {
    if (ts.isCallExpression(node)) {
      const call = node.expression.getText(tree);
      const first = node.arguments[0]?.getText(tree);
      if (
        ["eval", "Function"].includes(call) ||
        (/\.createElement$/.test(call) && /^['"]script['"]$/.test(first)) ||
        (/^Reflect\.(get|set)$/.test(call) && first === "window")
      )
        violations.add(file);
    }
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      /^window(?:\.\w+|\[.+\])$/.test(node.left.getText(tree))
    )
      violations.add(file);
    if (
      ts.isNewExpression(node) &&
      node.expression.getText(tree) === "Function"
    )
      violations.add(file);
    if (node.kind === ts.SyntaxKind.AnyKeyword) violations.add(file);
    ts.forEachChild(node, visit);
  }
  visit(tree);
}
if (existsSync("public/controllers") || existsSync("src/app/Controllers.tsx"))
  violations.add("legacy controller layer");
if (violations.size)
  throw Error("Migration violations in " + [...violations].join(", "));
console.log(
  "Source audit passed for " +
    pages.length +
    " pages and " +
    typed.length +
    " TypeScript files under src",
);
