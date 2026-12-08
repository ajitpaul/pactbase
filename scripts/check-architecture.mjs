import ts from "typescript";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const root = resolve("src");
function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (/\.tsx?$/.test(path)) yield path;
  }
}
const parts = (path) => relative(root, path).split(sep);
const errors = [];
for (const file of walk(root)) {
  const from = parts(file);
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  function visit(node) {
    let specifier;
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
      specifier = node.moduleSpecifier;
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      specifier = node.arguments[0];
    }
    if (specifier && ts.isStringLiteralLike(specifier) && specifier.text.startsWith(".")) {
      const to = parts(resolve(dirname(file), specifier.text));
      const shared = ["components", "lib", "stores"].includes(from[0]);
      const forbidden =
        (shared && ["features", "routes", "app", "app.tsx"].includes(to[0])) ||
        (from[0] === "features" && to[0] === "routes") ||
        (from[0] === "features" && to[0] === "features" && from[1] !== to[1]);
      if (forbidden) {
        const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
        errors.push(relative(root, file) + ":" + line + " forbidden import " + specifier.text);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Architecture boundaries passed.");
}
