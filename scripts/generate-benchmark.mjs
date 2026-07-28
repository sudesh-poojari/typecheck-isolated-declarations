import { mkdir, rm, writeFile } from "node:fs/promises";

const packageNames = ["foo", "bar", "baz", "qux"];
const moduleCount = Number.parseInt(process.env.BENCHMARK_MODULE_COUNT ?? "400", 10);

if (!Number.isInteger(moduleCount) || moduleCount < 1) {
  throw new Error("BENCHMARK_MODULE_COUNT must be a positive integer.");
}

await Promise.all(packageNames.map(async (packageName) => {
  const directory = new URL(`../packages/${packageName}/src/generated/`, import.meta.url);
  await rm(directory, { force: true, recursive: true });
  await mkdir(directory, { recursive: true });

  await Promise.all(Array.from({ length: moduleCount }, async (_, index) => {
    const suffix = String(index).padStart(4, "0");
    const typeName = `${packageName[0].toUpperCase()}${packageName.slice(1)}Generated${suffix}`;
    const functionName = `make${typeName}`;
    const content = `export interface ${typeName} {\n  readonly id: number;\n  readonly label: string;\n}\n\nexport const ${functionName} = (id: number): ${typeName} => ({\n  id,\n  label: "${packageName}-${suffix}"\n});\n`;
    await writeFile(new URL(`${packageName}-${suffix}.ts`, directory), content);
  }));
}));

console.log(`Generated ${moduleCount} isolated-declaration-safe modules in each of ${packageNames.length} packages.`);
