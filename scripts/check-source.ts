import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}
const app = files("src");
const violations = [...app, ...files("public"), ...readdirSync(".")].filter(
  (p) => /\.(?:html?|jsx?|cjs)$/i.test(p),
);
for (const file of app.filter((p) => /\.tsx?$/.test(p))) {
  const source = readFileSync(file, "utf8");
  if (
    /\/controllers\/|@ts-nocheck|@ts-ignore|window\.havenRecords|Reflect\.get\(window|\binvoke\(["']/.test(
      source,
    )
  )
    violations.push(file);
}
if (violations.length)
  throw Error(
    "Legacy sources or controller references found in " + violations.join(", "),
  );
console.log(
  "Typed source check passed for " +
    app.filter((p) => p.endsWith("page.tsx")).length +
    " pages",
);
